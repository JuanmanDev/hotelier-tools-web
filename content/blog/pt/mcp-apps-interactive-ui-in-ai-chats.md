---
title: "MCP Apps explicado: ecrãs interativos de ferramentas dentro do Claude e de outros chats de IA"
seoTitle: "MCP Apps explicado: interface interativa em chats de IA (2026)"
description: "O MCP Apps deixa uma ferramenta mostrar um ecrã interativo no chat de IA. Como funcionam o recurso ui://, o _meta.ui e a sandbox, e o que um hotel pode criar."
date: 2026-11-25
category: ai
tags: [mcp apps, mcp, ui, claude, chatgpt, agentes de ia, software hoteleiro]
keywords: [mcp apps, mcp apps explicado, recurso ui://, text/html;profile=mcp-app, mcp ui resource, ferramenta mcp interativa, mcp apps claude, mcp apps chatgpt, extensão mcp apps, io.modelcontextprotocol/ui]
feature: api-mcp
demoPath: /developer/mcp-setup
cover: /images/blog/demo/en/mcp-oauth-consent-card.webp
coverAlt: "Cartão de consentimento mostrado durante o fluxo de início de sessão MCP no Hotelier Tools, com as permissões pedidas listadas e a escolha entre Allow e Deny, usado aqui como exemplo de um pequeno cartão interativo dentro de um fluxo de IA"
faq:
  - q: "O que são as MCP Apps?"
    a: "O MCP Apps é uma extensão opcional oficial do Model Context Protocol. Permite a uma ferramenta devolver um ecrã HTML interativo, como uma tabela, um formulário ou um gráfico, que o anfitrião de IA mostra dentro do chat num iframe em sandbox."
  - q: "Como é que uma ferramenta se liga à sua interface?"
    a: "Os metadados da ferramenta incluem _meta.ui.resourceUri com um endereço ui://. O servidor serve esse endereço através de resources/read como text/html;profile=mcp-app. O anfitrião carrega o HTML num iframe em sandbox e troca mensagens JSON-RPC com ele através de postMessage."
  - q: "Todos os clientes de IA mostram MCP Apps?"
    a: "Não. Os anfitriões têm de negociar a extensão. A especificação diz que uma ferramenta sem suporte do anfitrião funciona como uma ferramenta só de texto, por isso os servidores devem devolver sempre também uma resposta de texto útil. Consulte a documentação de cada cliente para ver o suporte atual."
  - q: "As MCP Apps são seguras?"
    a: "A especificação exige iframes em sandbox, uma Content Security Policy construída a partir dos domínios declarados pelo recurso e o bloqueio de ligações a domínios não declarados. As apps não devem presumir que as permissões de câmara, microfone ou localização são concedidas."
  - q: "Uma MCP App pode alterar os meus dados?"
    a: "Pode chamar ferramentas, e uma ferramenta só para a app pode ficar escondida do modelo. Qualquer alteração passa sempre pelas ferramentas do próprio servidor, por isso mantenha as verificações de escrita, as aprovações e as confirmações que usaria numa chamada de ferramenta normal."
---

Uma MCP App é uma ferramenta que responde com um pequeno ecrã interativo, e não apenas com texto. Peça a um assistente de IA as chegadas desta semana e, em vez de um parágrafo, recebe uma tabela ordenável que pode filtrar, com botões que voltam a chamar o mesmo servidor. O ecrã corre dentro do chat, numa sandbox, e é definido pelo servidor MCP.

Este artigo explica como funciona o MCP Apps na especificação, o que um programador tem de construir, quais são as regras de segurança e o que um hotel poderia fazer com ele. A especificação é recente, por isso consulte a versão atual antes de construir seja o que for.

## De onde vem o MCP Apps

O MCP Apps começou como uma proposta (SEP-1865) que juntou dois esforços anteriores: o projeto comunitário MCP-UI e o Apps SDK da OpenAI. O resultado é uma extensão opcional com o identificador `io.modelcontextprotocol/ui`. A versão que lemos tem data de **2026-01-26**, e o draft do repositório continua a mexer-se.

Por ser uma extensão, um cliente e um servidor têm de concordar em usá-la. Um cliente anuncia o suporte durante a configuração. Se não o fizer, o servidor deve recorrer a uma resposta de texto simples.

## As três partes de uma MCP App

1. **Uma ferramenta** que faz o trabalho, como `list_arrivals`. Como qualquer ferramenta MCP, tem um nome, uma descrição e um esquema de entrada.
2. **Um recurso de interface** com um endereço `ui://`, como `ui://hotel-desk/arrivals`. O servidor devolve o seu HTML quando o anfitrião o pede com `resources/read`.
3. **Uma ligação** entre os dois. O `_meta` da ferramenta aponta para o recurso.

As regras de ligação da especificação, em resumo:

- O tipo MIME do recurso é `text/html;profile=mcp-app`. O conteúdo tem de ser um documento HTML5 válido, enviado como texto ou base64.
- A ferramenta liga-se a ele com `_meta.ui.resourceUri`. A chave antiga `_meta["ui/resourceUri"]` está obsoleta e "will be removed before GA".
- `_meta.ui.visibility` indica quem pode ver a ferramenta: `"model"` (a IA pode escolhê-la) e/ou `"app"` (o próprio ecrã pode chamá-la). Por omissão, ambos.
- Os anfitriões não devem oferecer uma ferramenta ao modelo a menos que inclua `"model"`, e têm de recusar chamadas de uma app a uma ferramenta que não tenha `"app"`.

Uma definição de ferramenta simplificada fica assim:

```json [tool definition]
{
  "name": "list_arrivals",
  "description": "List reservations arriving between two dates, with payment status.",
  "inputSchema": {
    "type": "object",
    "properties": {
      "startDate": { "type": "string", "format": "date" },
      "endDate":   { "type": "string", "format": "date" }
    },
    "required": ["startDate", "endDate"]
  },
  "_meta": {
    "ui": {
      "resourceUri": "ui://hotel-desk/arrivals",
      "visibility": ["model", "app"]
    }
  }
}
```

## Como o ecrã fala com o anfitrião

O HTML corre num iframe. O iframe e o anfitrião trocam mensagens **JSON-RPC 2.0** através de `postMessage`. A especificação nomeia as mensagens que verá com mais frequência:

- **Arranque:** a vista envia `ui/initialize` e depois `ui/notifications/initialized`. O anfitrião não deve enviar nada à vista antes de receber essa notificação.
- **Dados a entrar:** o anfitrião envia `ui/notifications/tool-input` e depois `ui/notifications/tool-result`. Um `tool-input-partial` opcional pode transmitir os argumentos enquanto ainda estão a chegar.
- **Chamadas para fora:** a vista pode usar as chamadas padrão `tools/call` e `resources/read`, além de `ui/open-link`, `ui/message`, `ui/request-display-mode` (`inline`, `fullscreen` ou `pip`) e `ui/update-model-context`.
- **Dimensão e encerramento:** `ui/notifications/size-changed` e `ui/resource-teardown`.

Raramente escreverá isto à mão. O SDK oficial `@modelcontextprotocol/ext-apps` encapsula-o, e a sua documentação é o sítio por onde começar.

## Regras de segurança com que pode contar

A especificação é estrita quanto à sandbox:

- **Iframes em sandbox.** Todo o conteúdo da vista "MUST be rendered in sandboxed iframes with restricted permissions." Nos anfitriões web, a vista fica atrás de um proxy numa origem diferente.
- **CSP por omissão.** Se o recurso não declarar uma, o anfitrião usa uma política restritiva: `default-src 'none'`, sem ligações de rede (`connect-src 'none'`), e imagens, scripts e estilos apenas da mesma origem ou de `data:` quando indicado.
- **Só domínios declarados.** `_meta.ui.csp` pode listar `connectDomains`, `resourceDomains`, `frameDomains` e `baseUriDomains`. Tudo o que não for declarado é bloqueado, e os anfitriões não devem afrouxar a política.
- **Permissões.** `_meta.ui.permissions` pode pedir `camera`, `microphone`, `geolocation` ou `clipboardWrite`. Os anfitriões podem concedê-las, e as apps não devem presumir que o serão.

Leia o resto da secção de segurança da especificação antes de publicar uma app pública. Também pede aos anfitriões que limitem o uso de CPU e de memória pelas vistas.

## O que um hotel poderia construir com isto

Uma MCP App faz sentido quando uma tabela, um formulário ou um calendário é mais claro do que um parágrafo. Bons candidatos para um hotel:

- **Painel de chegadas.** `list_arrivals` devolve uma tabela com etiquetas de estado. Os botões só podem chamar `send_invoice` se o servidor o permitir às apps.
- **Calendário de disponibilidade.** Uma grelha mensal de ocupação, com uma ferramenta só de leitura por trás.
- **Verificação de fatura.** Um cartão para uma reserva que mostra se existe uma fatura e porque ainda não se pode emitir uma.

Mantenha as escritas atrás de confirmação. Um botão de app que altera uma reserva deve passar pelo mesmo passo de proposta e depois aplicação que o servidor MCP do Hotelier Tools usa para as alterações, para que nunca se envie um email a um hóspede por engano.

## Que clientes o suportam?

Não conseguimos confirmar o suporte atual de todos os clientes. Os próprios exemplos da especificação nomeiam o Claude Desktop como anfitrião. O Apps SDK da OpenAI foi uma das fontes da extensão, mas não encontrámos uma declaração firme sobre o suporte atual do ChatGPT ao MCP Apps no material que consultámos. Antes de depender de uma app, teste-a no cliente que a equipa dos seus hóspedes realmente usa e certifique-se de que a resposta de texto sozinha continua a ser útil.

## Como isto se relaciona com o servidor MCP do Hotelier Tools

O servidor MCP do Hotelier Tools dá ao Claude, ao ChatGPT, ao Cursor e ao VS Code mais de 100 ferramentas para hotéis, hoje como texto e resultados estruturados. O Hotelier Tools não anunciou ecrãs interativos de MCP Apps. Se quer a configuração que funciona agora, siga [o guia de configuração do MCP](/blog/little-hotelier-mcp-claude-code-cursor-vscode) e consulte [o que é um servidor MCP](/blog/what-is-mcp-server-hotels) se os termos forem novos.

::prompt{label="Claude"}
Mostra-me as chegadas desta semana numa tabela que eu possa ordenar, com o estado do pagamento.
::

::screenshot{src="/images/blog/demo/en/mcp-setup-demo-live.jpg" alt="Página de configuração MCP na demo do Hotelier Tools: explicação O que é MCP? e separadores de configuração para Claude Desktop, VS Code, Cursor e Custom / SDK" caption="Escolha o separador do seu cliente e copie a configuração. A demo mostra um endereço de exemplo; use o seu." path="/developer/mcp-setup" width="1568" height="744"}
::

::callout{type="tip" title="Mantenha sempre a resposta de texto"}
Nem todos os anfitriões mostram apps. Devolva um breve resumo em texto em cada resultado de ferramenta, para que a resposta continue a funcionar num cliente que só mostra texto.
::

## Resumo

- O MCP Apps é uma extensão MCP opcional oficial (`io.modelcontextprotocol/ui`, versão da especificação 2026-01-26) para ecrãs interativos de ferramentas.
- Uma ferramenta aponta para um recurso `ui://` através de `_meta.ui.resourceUri`. O recurso é servido como `text/html;profile=mcp-app`.
- O ecrã corre num iframe em sandbox e fala com o anfitrião com JSON-RPC sobre `postMessage`.
- Os domínios CSP declarados são o único acesso à rede permitido. As permissões são pedidos, não garantias.
- Devolva sempre também uma resposta de texto e mantenha as escritas atrás das mesmas verificações de qualquer outra ferramenta.
