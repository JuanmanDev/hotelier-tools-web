---
title: "Como ligar o Gemini, o Grok ou o Codex ao Little Hotelier: o que cada um permite"
seoTitle: "Ligar Gemini, Grok ou Codex ao Little Hotelier (MCP)"
description: "Ligue o Codex, o Grok ou o Antigravity da Google ao seu alojamento no Little Hotelier: o que cada app permite, os passos, acesso só leitura e limites."
date: 2026-12-28
category: ai
tags: [gemini, grok, codex, antigravity, mcp, little hotelier]
keywords: [ligar gemini ao little hotelier, ligar grok ao little hotelier, codex little hotelier, antigravity mcp, conector personalizado grok, codex mcp, gemini mcp hotel, servidor mcp little hotelier]
feature: api-mcp
demoPath: /developer/mcp-setup
cover: /images/blog/demo/en/developer-portal.webp
coverAlt: "Portal de programadores do Hotelier Tools com quatro cartões: REST API & Swagger, Configuração MCP, Chaves de API e métodos LH, e a secção Autenticação abaixo"
faq:
  - q: "É possível ligar a app Gemini ao Little Hotelier fora dos Estados Unidos?"
    a: "Ainda não. Em 26 de dezembro de 2026, a ajuda da Google indica que as apps personalizadas no Gemini exigem estar nos Estados Unidos, ser maior de idade, usar uma conta Google pessoal e ter o histórico de atividade ativo, e que só funcionam em inglês. A outra via da Google, o Antigravity, já inclui Espanha na sua lista de países."
  - q: "O Gemini CLI ainda funciona?"
    a: "Apenas para alguns utilizadores. Desde 18 de junho de 2026, a Google deixou de servir contas gratuitas ou Google AI Pro e Ultra no Gemini CLI: passou-as para o Antigravity CLI. O Gemini CLI mantém-se para licenças empresariais Gemini Code Assist e para chaves de API pagas."
  - q: "Testaram estas ligações?"
    a: "Uma delas: em 26 de dezembro de 2026 ligámos o Grok no terminal, com uma chave, à demonstração pública, e ele respondeu quem chegava e quem tinha valores em dívida. Não testámos o Codex, o Antigravity, o grok.com nem o início de sessão no navegador: esses passos vêm da documentação oficial de cada empresa."
  - q: "O Grok ou o Codex podem alterar as minhas reservas no Little Hotelier?"
    a: "Com Acesso total, sim: notas, check-in, preços e mais, e a alteração acontece assim que a IA chama a ferramenta. Com Só leitura, não. Devolver dinheiro, emitir faturas, criar links de pagamento e enviar o inquérito de ocupação do INE (para hotéis em Espanha) estão bloqueados por defeito para qualquer IA externa."
  - q: "Trata-se de uma integração oficial do Little Hotelier, da Google, do Grok ou da OpenAI?"
    a: "Não. O Hotelier Tools é um produto independente, sem qualquer ligação a nenhuma dessas empresas. Utiliza o MCP, uma norma aberta que essas aplicações suportam para ligar servidores de terceiros."
---

Se o seu hotel usa o Little Hotelier, sim: pode consultar as suas reservas a partir do Codex, do Grok e do Antigravity, a ferramenta da Google que usa o Gemini. A ligação passa pelo Hotelier Tools: indica à sua IA o endereço `https://dashboard.hotelier.tools/api/mcp`, inicia sessão e marca **Só leitura**. A exceção é a app Gemini, no telemóvel e em gemini.google.com: a Google só permite adicionar servidores próprios nos Estados Unidos e em inglês.

Este passo intermédio é necessário porque o Little Hotelier não oferece um servidor MCP próprio (em outubro de 2026). Se MCP lhe soa a matrícula de carro, leia primeiro [o que é um servidor MCP](/blog/what-is-mcp-server-hotels) e volte aqui.

::callout{type="info" title="O que verificámos e o que não verificámos"}
Em 26 de dezembro de 2026 lemos a documentação oficial da Google, do Grok e da OpenAI e comparámo-la com o que o nosso servidor suporta. No mesmo dia ligámos o **Grok no terminal, com uma chave,** à nossa demonstração pública: perguntámos quem chegava e quem tinha valores por pagar, e respondeu em cerca de 25 segundos. **Não testámos o Codex, o Antigravity, o grok.com nem o início de sessão através do navegador.** Os nomes dos menus seguem essa documentação e podem mudar.
::

## O que muda na receção

Sem ligação, o trabalho é seu. Abre o Little Hotelier, vê as chegadas, abre cada reserva para verificar o saldo e o quarto e, se quiser ajuda da IA, copia a lista e cola-a no chat. Dez minutos depois entra uma nova reserva e a sua lista já ficou desatualizada.

Com a ligação, a própria IA vai buscar esses dados quando pergunta. Não exporta nem cola nada, e a resposta vem do Little Hotelier, com alguns minutos de atraso no máximo nas listas do dia.

## Que IA deve usar?

| App | Plano necessário, segundo a documentação | Pergunta antes de alterar algo? |
|---|---|---|
| **Codex** (app de computador do ChatGPT, terminal ou editor) | Terminal e editor: Plus e superiores. App de computador: também Free e Go, conforme for disponibilizado | Depende de como o configurar |
| **Grok** em grok.com | Todos os utilizadores. Em Business e Enterprise, um administrador adiciona-o primeiro | A página de conectores não o indica |
| **Grok** no terminal | A página de MCP não o indica | Por defeito, um filtro automático decide o que passa |
| **Antigravity** (Google) | Tem planos gratuitos e pagos. Espanha consta da lista de países | Sim, por defeito |
| **Gemini CLI** | Licenças empresariais ou chaves pagas | Sim, por defeito |
| **App Gemini** | Estados Unidos, inglês e conta pessoal | Sim, segundo a Google |

Fontes verificadas em 26 de dezembro de 2026: [planos do Codex](https://learn.chatgpt.com/docs/pricing), [conectores do Grok](https://docs.grok.com/grok/connectors), [permissões do Grok no terminal](https://docs.grok.com/build/features/permissions), [MCP no Antigravity](https://antigravity.google/docs/mcp), [Gemini CLI](https://github.com/google-gemini/gemini-cli) e [apps personalizadas no Gemini](https://support.google.com/gemini/answer/17209137?hl=en).

Em resumo:

- **Já usa o Grok no navegador:** é o caminho mais curto, um formulário e um endereço.
- **Já usa a app de computador do ChatGPT:** experimente o Codex nas definições, sem precisar de terminal.
- **Usa o Gemini ou prefere ficar na Google:** Antigravity, no computador.
- **Tanto lhe faz qual usar:** comece pelo Claude ou pelo ChatGPT. O Codex e o Antigravity foram feitos para programadores, e por vezes nota-se.

## Antes de começar

### O endereço do servidor

Precisa de três coisas:

1. **Little Hotelier ligado** no Hotelier Tools, em **Credenciais** (`/credentials`).
2. **Um utilizador com acesso à API.** Por defeito, o Proprietário, o Administrador e o Gestor têm-no. A Receção não tem.
3. **O endereço do servidor**, o mesmo para todas as apps: `https://dashboard.hotelier.tools/api/mcp`

Também o encontra no menu, em **API e MCP → Configuração MCP** (`/developer/mcp-setup`). A ligação MCP está em fase beta.

### Acesso só leitura e validade

Na primeira vez que a sua IA se ligar, abre-se uma página do Hotelier Tools no navegador: **Autorizar acesso MCP**. É o ecrã mais importante de todo o processo.

1. Inicie sessão com os seus dados do Hotelier Tools.
2. Se tiver vários alojamentos, escolha um em **Alojamento**. Cada ligação funciona apenas para um.
3. Em **O que pode fazer**, marque **Só leitura**. Atenção: **Acesso total** vem marcado de início.
4. Em **Expira após**, escolha 30, 90, 180 ou 365 dias.
5. Carregue em **Permitir acesso**.

Porquê tanta insistência no Só leitura? Dentro do painel do Hotelier Tools, cada alteração proposta pela IA espera pelo seu clique. Fora do painel não existe esse cartão de confirmação: se o Grok ou o Codex chamarem uma ferramenta que escreve, ela executa. O único travão é a pergunta que a própria app lhe fizer e, como mostra a tabela, nem todas perguntam da mesma forma.

Dois pormenores. O modo Só leitura limita esta ligação, não o seu acesso ao Little Hotelier. E não pode ser alterado mais tarde: se um dia quiser Acesso total, terá de criar outra ligação.

### Iniciar sessão ou usar uma chave

Iniciar sessão através do navegador é o mais simples. A outra opção é uma chave de API: ajuda quando a app não consegue abrir ou concluir corretamente essa janela, e foi assim que testámos o Grok.

1. Abra **API e MCP → Chaves de API** (`/developer/api-keys`).
2. Em **Gerar uma nova chave**, escreva um nome fácil de reconhecer, como `codex-front-desk`.
3. Marque **Só leitura**, escolha **Expira após** e carregue em **Gerar chave**.
4. Copie-a de imediato: não volta a ser mostrada. Começa por `htk_`.

Trate-a como a chave mestra do hotel. Não a cole num chat nem a envie por WhatsApp.

## Como ligar o Gemini ao Little Hotelier

### É possível fazê-lo com a app Gemini?

Apenas se estiver nos Estados Unidos, pelo que não funciona a partir de Espanha nem de qualquer outro país da Europa. A Google permite adicionar uma «app personalizada» com o endereço de um servidor MCP, mas [a sua página de ajuda](https://support.google.com/gemini/answer/17209137?hl=en) exige que esteja nos Estados Unidos, tenha mais de 18 anos, inicie sessão com uma conta pessoal (as contas profissionais não contam) e tenha o histórico de atividade ativo. Além disso, só funciona em inglês.

Se o seu hotel ficar nos Estados Unidos, o caminho é gemini.google.com, **Settings → Connected Apps → Add a custom app**, e colar o endereço.

### Antigravity, passo a passo no computador

O [Antigravity](https://antigravity.google/docs/mcp) é a plataforma de agentes da Google. Funciona em Windows, macOS e Linux. A app móvel não está disponível no Espaço Económico Europeu, pelo que deve fazer isto num computador.

1. Na barra lateral, abra **Plugins → Installed** e procure **MCP Servers**.
2. Se não vir essa secção, vá a **Settings → General → Interface Layout** e escolha **Software Engineering**. A vista **Knowledge Work** oculta-a.
3. Carregue em **Add MCP Server** (**+**) e depois em **+ Custom**.
4. Em **Server URL**, cole `https://dashboard.hotelier.tools/api/mcp` e carregue em **Continue**.
5. Dê-lhe o nome `hotelier-tools`, deixe **OAuth client** em **Automatic** e carregue em **Add**.
6. Carregue em **Authenticate**. No navegador, marque **Só leitura** e carregue em **Permitir acesso**.
7. Copie o código que aparece e cole-o em **Enter authorization code**. Seja rápido: o nosso código dura um minuto. Carregue em **Submit**.

Por defeito, o Antigravity pede autorização antes de usar qualquer ferramenta de um servidor MCP. Deixe assim.

### Antigravity no terminal

Se preferir a janela preta, o comando é `agy`. Com uma chave:

```bash [Terminal]
agy mcp add --type http -H "Authorization: Bearer htk_YOUR_API_KEY" hotelier-tools https://dashboard.hotelier.tools/api/mcp
```

Para iniciar sessão sem chave, retire a parte `-H "…"`, abra `agy`, escreva `/mcp`, escolha o servidor e carregue em **Authenticate**. Se guardar a chave, esta fica escrita num ficheiro no seu computador (`~/.gemini/config/mcp_config.json`). Mais uma razão para a configurar como só leitura.

### Gemini CLI: apenas para empresas

Muitos guias continuam a remeter para o Gemini CLI. A Google [anunciou a mudança](https://developers.googleblog.com/an-important-update-transitioning-gemini-cli-to-antigravity-cli/) em maio de 2026: desde 18 de junho de 2026 deixou de servir contas gratuitas e planos Google AI Pro e Ultra. Continua disponível para licenças Gemini Code Assist Standard e Enterprise e para chaves de API pagas.

Se for o seu caso, a configuração está em [Claude Code, Cursor, VS Code e Gemini CLI](/blog/little-hotelier-mcp-claude-code-cursor-vscode). Não copie esse ficheiro tal como está para o Antigravity: o Gemini CLI usa `httpUrl` e o Antigravity usa `serverUrl`.

## Como ligar o Codex ao Little Hotelier

O Codex é o agente da OpenAI. Segundo [a sua documentação](https://learn.chatgpt.com/docs/extend/mcp), a app de computador do ChatGPT, o terminal e a extensão de editor partilham a mesma lista de servidores: configure num deles e funciona nos três.

### Na app de computador

1. Abra **Settings → MCP servers** e carregue em **Add server**.
2. Escreva `hotelier-tools`, escolha **Streamable HTTP** e cole `https://dashboard.hotelier.tools/api/mcp`.
3. Guarde e carregue em **Restart**.
4. Na lista, carregue em **Authenticate**. Na página do Hotelier Tools, marque **Só leitura** e carregue em **Permitir acesso**.
5. Na caixa de texto, escreva `/mcp` para confirmar que está ligado.

### No terminal

```bash [Terminal]
codex mcp add hotelier-tools --url https://dashboard.hotelier.tools/api/mcp
codex mcp login hotelier-tools
```

O segundo comando abre o navegador: marque **Só leitura** e carregue em **Permitir acesso**. Se o início de sessão nunca ficar concluído, use uma chave. Guarde-a numa variável chamada `HT_API_KEY` (em Windows, `setx HT_API_KEY "htk_YOUR_API_KEY"`; em macOS, `export HT_API_KEY="htk_YOUR_API_KEY"` dentro de `~/.zshrc`), abra um novo terminal e edite o ficheiro de configuração:

```toml [~/.codex/config.toml]
[mcp_servers.hotelier-tools]
url = "https://dashboard.hotelier.tools/api/mcp"
bearer_token_env_var = "HT_API_KEY"
default_tools_approval_mode = "writes"
```

A última linha faz com que o Codex pergunte antes de usar qualquer ferramenta que não esteja marcada como só leitura. No Hotelier Tools, as ferramentas que apenas leem têm essa marca.

## Como ligar o Grok ao Little Hotelier

### Em grok.com

A [documentação do Grok](https://docs.grok.com/grok/connectors) indica que os conectores estão disponíveis para todos os utilizadores e que pode ligar o seu próprio servidor MCP:

1. Aceda a [grok.com/connectors](https://grok.com/connectors).
2. Carregue em **New Connector** e escolha **Custom**.
3. Cole `https://dashboard.hotelier.tools/api/mcp` e conclua o início de sessão pedido.
4. Na página do Hotelier Tools, marque **Só leitura** e carregue em **Permitir acesso**.

No Grok Business e Enterprise, [um administrador adiciona-o primeiro](https://docs.grok.com/grok/connector-management) através de **+ Add Connector → Other**. Depois, cada pessoa liga a sua própria conta.

Essa página não indica se o Grok pede confirmação antes de alterar algo num servidor adicionado por si. Até confirmar por si próprio, ligue-o apenas como **Só leitura**.

### No terminal

O Grok também tem uma versão de terminal, o [Grok Build](https://docs.grok.com/build/features/mcp-servers):

```bash [Terminal]
grok mcp add --transport http hotelier-tools https://dashboard.hotelier.tools/api/mcp
```

Na primeira vez que o usar, abre-se o navegador para iniciar sessão. Marque **Só leitura**, como antes.

Com uma chave, que foi como o testámos, o comando é este (certifique-se de que a chave é só leitura):

```bash [Terminal]
grok mcp add --transport http -H "Authorization: Bearer htk_YOUR_API_KEY" hotelier-tools https://dashboard.hotelier.tools/api/mcp
```

`grok mcp doctor hotelier-tools` indica o que está errado, se houver algum problema. A chave fica guardada em `~/.grok/config.toml`, pelo que não deve partilhar esse ficheiro.

Aqui o modo por defeito é automático: um filtro aprova o que considera seguro. Para que peça confirmação, coloque `permission_mode = "ask"` na secção `[ui]` de `~/.grok/config.toml`.

## Claude e ChatGPT

Estes dois têm os seus próprios guias, com todos os ecrãs explicados: [ligar o Claude ao Little Hotelier](/blog/connect-claude-to-little-hotelier) e [ligar o ChatGPT ao Little Hotelier](/blog/connect-chatgpt-to-little-hotelier). No ChatGPT, o que pode fazer depende do seu plano.

## A sua primeira pergunta

Comece por algo cuja resposta já sabe. Assim confirma a ligação e, já agora, verifica se a IA sabe fazer contas.

::prompt{label="Codex, Grok ou Antigravity"}
Usando o Hotelier Tools, quem chega amanhã? Dá-me uma tabela com hóspede, noites, quarto atribuído e valor por pagar. Coloca em primeiro lugar quem tiver algo em falta e diz-me que data verificaste.
::

Um exemplo inventado do Hostal Tres Limones, que também não existe:

| Hóspede | Noites | Quarto | Por pagar |
|---|---|---|---|
| Kenji Tanaka | 3 | Sem atribuir | 186 € |
| Sophie Laurent | 1 | 7 | 62 € |
| Marta Ibáñez | 2 | 4 | 0 € |

A Marta está pronta. A Sophie deve 62 €. Ao Kenji falta-lhe tanto o quarto como o pagamento, e é melhor sabê-lo hoje do que amanhã com a mala na receção. São 248 € por cobrar no total.

A IA avisa, mas não atribui o quarto: não tem ferramenta para isso. A atribuição é feita por si no Little Hotelier. Nas primeiras vezes, compare a tabela com **Listas do dia** (`/daily`).

Assim que funcionar, encontra mais perguntas em [25 prompts para um dia na receção](/blog/ai-prompts-little-hotelier-recipes).

## O que uma IA externa pode e não pode fazer

Com **Só leitura**, a IA vê o mesmo que o utilizador: reservas, saldos, faturas, preços, problemas. Não altera nada.

Com **Acesso total**, a IA pode, entre outras coisas, adicionar notas internas, fazer check-in ou check-out de hóspedes e escrever preços no Little Hotelier. Antes de chegar aí, leia [como configurar o Little Hotelier com a sua IA](/blog/configure-little-hotelier-with-ai).

Em nenhum dos casos a IA pode devolver dinheiro, emitir ou reenviar uma fatura, criar um link de pagamento, convidar alguém para a equipa ou enviar o inquérito do INE (o inquérito oficial de ocupação, para hotéis em Espanha). Estas ações estão bloqueadas por defeito para qualquer IA externa.

### Para onde vão os dados dos seus hóspedes?

Para a empresa por trás da IA que usa. Nomes, datas e valores passam a fazer parte da conversa e são tratados pela Google, pelo Grok ou pela OpenAI segundo os termos do seu plano. Verifique se o seu plano usa as conversas para treinar modelos e desative essa opção se puder. O seu hotel continua a ser responsável por esses dados, pelo que só deve pedir o estritamente necessário.

## Se a ligação falhar

| O que vê | Causa provável | O que fazer |
|---|---|---|
| Erro 401 | O acesso expirou ou foi revogado, ou a chave foi mal copiada | Ligue novamente ou gere outra chave |
| «No Little Hotelier credentials configured» | O Little Hotelier ainda não está ligado | Ligue-o em **Credenciais** (`/credentials`) |
| Erro 403 `api_access_not_allowed` | A sua função não tem acesso à API | Peça-o ao proprietário |
| Erro 403 `permission_denied` | A sua função não tem permissão para essa ação em concreto | Peça-a ao proprietário |
| Erro 423 `lh_frozen` | O início de sessão no Little Hotelier foi pausado após tentativas falhadas | Verifique o utilizador e a palavra-passe em **Credenciais** antes de tentar novamente |
| `key_read_only` | A IA tentou alterar algo com acesso Só leitura | Nada: funcionou |
| O Antigravity rejeita o código | Passou mais de um minuto | Carregue em **Authenticate** e cole mais depressa |
| O Antigravity não aceita `httpUrl` | Copiou a configuração do Gemini CLI | Mude para `serverUrl` |
| O início de sessão nunca termina | A app e o navegador não se estão a entender | Use uma chave só leitura |

Para cortar o acesso, abra **API e MCP → Chaves de API** e carregue em **Revogar** em **Chaves ativas**. O que a IA já leu permanece nessa conversa.

::callout{type="info" title="Ferramenta independente"}
O Hotelier Tools não está associado ao Little Hotelier, à SiteMinder, à Google, ao Grok nem à OpenAI, nem tem o aval de qualquer deles. Liga-se usando o acesso ao Little Hotelier do seu próprio alojamento.
::

Pode começar a usar o Hotelier Tools **grátis, sem cartão**: [crie a sua conta](https://dashboard.hotelier.tools/register) ou veja primeiro a [demonstração aberta](https://demo.hotelier.tools), que não exige registo.

## Resumo

- O **Codex** e o **Grok** aceitam o seu próprio servidor MCP, com início de sessão ou chave. O endereço é `https://dashboard.hotelier.tools/api/mcp`.
- Com a **Google**, a via fora dos Estados Unidos é o **Antigravity** (Espanha consta da lista de países; verifique o seu). A app Gemini só o permite nos Estados Unidos e o Gemini CLI é agora para empresas e chaves pagas.
- Testámos o Grok no terminal, com uma chave, na demonstração. Os restantes passos vêm da documentação oficial, verificada em 26 de dezembro de 2026.
- Marque **Só leitura** ao autorizar: fora do painel, o Hotelier Tools não pede confirmação das alterações. Se a sua app também não perguntar, elas acontecem logo.
- Primeira pergunta: quem chega amanhã, quem deve dinheiro e quem está sem quarto.
