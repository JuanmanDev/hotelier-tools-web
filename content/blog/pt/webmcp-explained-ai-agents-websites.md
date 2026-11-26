---
title: "WebMCP explicado: como os sites dão aos agentes de IA as suas próprias ferramentas (e o que isso significa para os hotéis)"
seoTitle: "WebMCP explicado: ferramentas de sites para agentes de IA (2026)"
description: "O WebMCP deixa uma página oferecer ferramentas próprias a agentes de IA. O que diz o draft, como funciona o registerTool, suporte nos browsers e hotéis."
date: 2026-11-25
category: ai
tags: [webmcp, mcp, agentes de ia, browser, site de hotel, seo]
keywords: [webmcp, o que é webmcp, webmcp explicado, navigator.modelContext, document.modelContext, registerTool webmcp, webmcp vs mcp, ferramentas de site para agentes de ia, webmcp site de hotel, webmcp chrome]
feature: api-mcp
demoPath: /developer/mcp-setup
cover: /images/blog/demo/en/mcp-setup.webp
coverAlt: "Página de configuração do MCP no Hotelier Tools com uma explicação de O que é o MCP e separadores de configuração de clientes, usada aqui como ilustração de como os clientes de IA se ligam às ferramentas"
faq:
  - q: "O que é o WebMCP numa frase?"
    a: "O WebMCP é uma API de browser em draft que permite a uma página web registar ferramentas JavaScript, com nomes, descrições e esquemas de entrada, para que um agente de IA a correr no mesmo browser as possa chamar enquanto o visitante está nessa página."
  - q: "O WebMCP é o mesmo que o MCP?"
    a: "Não. O MCP liga um cliente de IA a um servidor através de uma rede. O WebMCP liga um agente dentro da página a ferramentas que a própria página declara no browser. Ambos usam a ideia de uma ferramenta com nome, descrição e esquema de entrada, por isso um site pode oferecer os dois."
  - q: "O WebMCP é um padrão do W3C?"
    a: "Ainda não. O documento atual é um Draft Community Group Report do Web Machine Learning Community Group, datado de 24 de novembro de 2026. Indica que não é um Padrão W3C e que não está na Standards Track."
  - q: "Que browsers suportam o WebMCP?"
    a: "O Chrome lançou uma pré-visualização inicial e um origin trial, e o Edge tem-no atrás de uma flag. As fontes que consultámos não mostraram compromissos firmes do Firefox ou do Safari. Consulte as notas de lançamento do próprio browser antes de construir algo de que um visitante dependa."
  - q: "Um hotel deve adicionar já o WebMCP ao seu site de reservas?"
    a: "Apenas como experiência. Use-o para testar se a disponibilidade e as tarifas podem ser lidas através de ferramentas, mantenha o formulário de reservas normal como caminho que funciona e nunca deixe uma ferramenta cobrar um pagamento ou cancelar uma reserva sem o hóspede o confirmar."
---

O WebMCP é uma API de browser proposta que permite a uma página web descrever as suas próprias ações a um agente de IA. Em vez de um agente adivinhar que botão clicar num formulário de reservas, a página regista uma ferramenta como `check_availability`, com uma descrição em linguagem simples e um esquema para as suas entradas. O agente lê essa lista, chama a ferramenta e recebe dados estruturados. Continua a ser um draft, por isso trate tudo o que se segue como um retrato de finais de novembro de 2026.

Este artigo explica o que diz o draft, como é o código, em que ponto está o suporte dos browsers e o que pode significar para o site de um hotel. Para o padrão do lado do servidor que liga o Claude e o ChatGPT a software como um sistema de gestão hoteleira (PMS), leia primeiro [o que é um servidor MCP](/blog/what-is-mcp-server-hotels).

## O WebMCP num parágrafo

Um separador do browser já consegue executar JavaScript que fala com a página. O WebMCP acrescenta um lugar padrão para publicar esse JavaScript como **ferramentas**. Uma ferramenta tem um `name`, uma `description`, um `inputSchema` (JSON Schema para os seus argumentos) e uma função `execute`. Qualquer agente a que o browser permita ver a página pode listar essas ferramentas e chamá-las, normalmente em nome do visitante que ali está.

A ideia é a mesma do MCP: dar nome às ações, descrevê-las e deixar o modelo escolher. A diferença está em onde vivem as ferramentas. As ferramentas MCP estão num servidor. As ferramentas WebMCP estão dentro da página, por isso podem usar a sessão do visitante, os cookies e o que já está no ecrã.

## O que diz hoje o draft da especificação

Com base no Draft Community Group Report, estas são as partes com mais probabilidade de interessar a um programador:

- **O ponto de entrada é `document.modelContext`.** As primeiras versões do Chrome lançaram `navigator.modelContext`, e os guias mais antigos ainda o usam. O draft atual define a API em `Document`, por isso o código deve verificar ambos enquanto o nome não estabiliza.
- **`registerTool(tool, options)`** adiciona uma ferramenta e devolve uma Promise. Não existe um `unregisterTool` separado. Remove-se uma ferramenta abortando o `AbortSignal` que passa em `options.signal`.
- **`getTools()`** lista as ferramentas que um chamador pode ver. **`executeTool()`** chama uma.
- **Os nomes das ferramentas** têm entre 1 e 128 caracteres: letras, dígitos, `_`, `-` e `.`.
- **As anotações** dizem aos agentes que cuidado ter. `readOnlyHint` marca uma ferramenta que não altera nada. `consequentialHint` marca uma com efeito no mundo real, como um pagamento, para que um agente possa perguntar primeiro ao utilizador. A especificação diz que são meramente indicativas e que os agentes não devem fiar-se apenas no que um site afirma sobre as suas próprias ferramentas.
- **`exposedTo`** permite a um site limitar que origens podem ver uma ferramenta, o que importa se a sua página estiver incorporada noutros sites.
- **Eventos** como `ontoolchange` avisam a página de que a lista de ferramentas mudou.
- **Permissões.** A permissão `tools` pode ser delegada a iframes com `allow="tools"`, ou desligada com um cabeçalho `Permissions-Policy`.

O draft não define um ecrã de consentimento. Isso fica a cargo do browser e do agente. Também não tem atributos HTML declarativos para formulários na versão que lemos, por isso as ferramentas são registadas a partir de JavaScript.

## Como é o código

Isto é um esboço da forma do draft para uma página de reservas de hotel. Consulte o draft do editor antes de publicar, porque os nomes e os tipos de retorno ainda podem mudar.

```js [booking-page.js]
const controller = new AbortController();

await document.modelContext.registerTool({
  name: "check_availability",
  description: "Check whether rooms are free between two dates and return the lowest price per night.",
  inputSchema: {
    type: "object",
    properties: {
      checkIn:  { type: "string", format: "date", description: "Arrival date, YYYY-MM-DD" },
      checkOut: { type: "string", format: "date", description: "Departure date, YYYY-MM-DD" },
      guests:   { type: "integer", minimum: 1, default: 2 }
    },
    required: ["checkIn", "checkOut"]
  },
  annotations: { readOnlyHint: true },
  execute: async ({ checkIn, checkOut, guests = 2 }) => {
    const res = await fetch(`/api/availability?checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}`);
    return JSON.stringify(await res.json());
  }
}, { signal: controller.signal });

// Later, when the widget goes away:
controller.abort();
```

Repare no que a ferramenta não faz. Não reserva nada. Uma ferramenta de reservas seria uma ferramenta separada com `consequentialHint: true`, e o formulário normal continuaria a pedir ao hóspede que confirmasse.

## Em que ponto está o suporte dos browsers

- **O Chrome** lançou o WebMCP numa pré-visualização inicial e num origin trial. É o sítio para experimentar.
- **O Edge** tem-no atrás de uma flag.
- **O Firefox e o Safari** não se tinham comprometido com ele nas fontes que consultámos.
- **Agentes de IA.** Uma auditoria de maio de 2026 indicou que nenhum dos principais agentes alojados chamava diretamente estas ferramentas dentro da página. A maioria dos agentes ainda chega aos sites através de capturas de ecrã, cliques e servidores MCP, por isso uma ferramenta WebMCP ainda não é uma forma de ser descoberto por um assistente generalista.

Em resumo, vale a pena perceber e prototipar o WebMCP já, mas ainda não é um canal com que se possa contar para reservas.

## O que pode significar para o site de um hotel

O site de um hotel já tem os dados de que um agente precisaria: quartos, tarifas, datas e políticas. Fazem sentido três experiências:

1. **Disponibilidade só de leitura.** Exponha `check_availability` com `readOnlyHint: true`, apoiada no mesmo motor que o formulário de reservas usa, para que a resposta coincida com o que um hóspede veria.
2. **Perguntas sobre políticas.** Uma ferramenta `get_cancellation_policy` que devolve o texto do seu plano tarifário, com a data da última atualização.
3. **Passagem para uma pessoa.** Uma ferramenta `request_callback` que abre o seu formulário de contacto com as datas já preenchidas.

Mantenha os passos de pagamento e cancelamento nas suas páginas de checkout normais, onde o hóspede vê o preço e clica para confirmar.

## O WebMCP e o resto da sua configuração de IA

O WebMCP não substitui o servidor MCP que permite ao Claude ou ao ChatGPT ler os dados da sua propriedade. Os dois resolvem problemas diferentes:

| | Servidor MCP | Ferramentas WebMCP |
|---|---|---|
| Onde vivem as ferramentas | Num servidor que você gere ou a que se liga | No separador do browser do visitante |
| Quem as chama | Um cliente de IA como o Claude, o ChatGPT, o Cursor | Um agente a correr nessa página |
| Precisa de o visitante estar na sua página | Não | Sim |
| Uso típico num hotel | "Que reservas chegam esta semana?" | "Há quartos livres na próxima sexta?" no site de reservas |
| Estado (finais de 2026) | Em produção em muitos clientes | Draft, pré-visualização inicial nos browsers |

Para ligar os dados do Little Hotelier a um assistente de IA hoje, use o servidor MCP descrito nos [guias de configuração do MCP](/blog/little-hotelier-mcp-claude-code-cursor-vscode). Para o lado REST, veja a [referência da API do Hotelier Tools](/blog/hotelier-tools-openapi-rest-api-reference).

::callout{type="note" title="Consulte o draft antes de construir"}
A API WebMCP continua a mudar. O documento que lemos tinha data de 24 de novembro de 2026 e muda nomes entre drafts. Faça deteção de funcionalidade de `document.modelContext` e `navigator.modelContext`, mantenha o caminho alternativo a funcionar sem quaisquer ferramentas e releia a especificação antes de cada versão.
::

## Lista de verificação de segurança e privacidade

- Marque com `readOnlyHint: true` tudo o que apenas lê dados, e com `consequentialHint: true` tudo o que gasta dinheiro ou altera uma reserva.
- Valide todas as entradas no servidor, não só no esquema. Um agente pode enviar qualquer valor.
- Devolva apenas o que um hóspede pode ver. Não devolva nomes, telefones nem dados de pagamento de outros hóspedes.
- Use `exposedTo` se a sua página não deve poder ser chamada a partir de outros sites.
- Registe as chamadas às ferramentas para poder ver o que um agente pediu.

## Resumo

- O WebMCP é uma API de browser em draft para ferramentas de IA ao nível da página, ainda não é um Padrão W3C.
- O draft atual usa `document.modelContext.registerTool()`; as versões antigas usavam `navigator.modelContext`.
- O Chrome tem uma pré-visualização inicial, e o resto do mercado de browsers não se comprometeu.
- Para hotéis, comece por ferramentas de disponibilidade e de políticas só de leitura numa página de teste, e mantenha as reservas e os pagamentos no seu fluxo normal, confirmado por uma pessoa.
- Para o acesso da IA aos dados da sua propriedade hoje, use um servidor MCP e, para software à medida, a API REST.
