---
title: "Ligar o n8n ao Little Hotelier: a REST API, o servidor MCP e uma configuração segura (com exemplos)"
seoTitle: "Ligar o n8n ao Little Hotelier: API e MCP (2026)"
description: "Ligue o n8n ao Little Hotelier pela REST API ou pelo servidor MCP da Hotelier Tools: credenciais, chamada de teste, novas tentativas, paginação e segurança."
date: 2026-11-26
category: api
tags: [n8n, mcp, api, automatização, little hotelier, integrações, programadores, no-code]
keywords: [api n8n little hotelier, ligar n8n pms hotel, servidor mcp n8n hotel, integração n8n little hotelier, little hotelier n8n, ligação api hotel n8n, n8n mcp client tool, configuração hotelier tools n8n]
feature: automations
demoPath: /developer/mcp-setup
cover: /images/blog/demo/en/mcp-setup.webp
coverAlt: "Página de configuração do MCP na Hotelier Tools com o endereço do servidor, o marcador da chave Bearer e separadores de configuração de clientes para ligar um cliente de IA"
faq:
  - q: "O n8n pode ligar-se diretamente ao Little Hotelier?"
    a: "O Little Hotelier não oferece uma API pública aos proprietários. O n8n liga-se através da REST API da Hotelier Tools ou do seu servidor MCP, usando a sua chave de API da Hotelier Tools, que age na sua propriedade do Little Hotelier com as suas permissões."
  - q: "Qual é a diferença entre a ligação REST e a ligação MCP no n8n?"
    a: "A ligação REST usa o nó HTTP Request e endpoints fixos que escolhe, por isso o fluxo é previsível. A ligação MCP deixa um agente de IA dentro do n8n escolher as ferramentas. Use REST para tarefas agendadas e MCP para fluxos do tipo agente que reveja com cuidado."
  - q: "Onde coloco a chave de API no n8n?"
    a: "Numa credencial Header Auth com o nome Authorization e o valor Bearer htk_... Reutilize essa credencial em todos os nós HTTP Request, para mudar a chave num só sítio."
  - q: "Um agente n8n pode fazer alterações no Little Hotelier?"
    a: "Sim, se a chave tiver permissões de escrita e o agente chamar uma ferramenta de escrita. As ferramentas de escrita são executadas assim que são chamadas, sem cartão de aprovação, por isso mantenha os agentes em ferramentas de leitura, a menos que uma pessoa reveja cada passo."
  - q: "Como testo primeiro a ligação?"
    a: "Chame GET /account/context com um nó HTTP Request. Devolve como quem a chave age e se a conta está em boa situação, e não precisa de mais dados."
---

O n8n é a ferramenta a que muitas equipas de hotel recorrem quando querem automatização sem um programador de prevenção: um agendamento, alguns nós e um email ou uma folha de cálculo no fim. Este guia mostra como ligar o n8n ao Little Hotelier através da Hotelier Tools, seja com a REST API para tarefas agendadas previsíveis, seja com o servidor MCP para fluxos do tipo agente. Cobre credenciais, uma primeira chamada de teste, novas tentativas e os erros que causam falhas silenciosas.

Leia primeiro [autenticação da API](/blog/hotel-api-authentication-api-keys) para criar uma chave. O próprio Little Hotelier não oferece uma API aos proprietários, por isso este caminho é o que deve usar. Veja [o Little Hotelier tem uma API?](/blog/little-hotelier-api) para o contexto.

## Escolher REST ou MCP

| | REST com HTTP Request | MCP com um nó de cliente MCP |
|---|---|---|
| Ideal para | Agendamentos, relatórios, sincronização para uma folha ou base de dados | Um agente que responde a perguntas ou escolhe passos |
| Quem decide as chamadas | Você, no fluxo | O agente, a partir das ferramentas que o servidor oferece |
| Previsibilidade | Alta: mesmo endpoint, mesmos campos | Menor: o agente pode escolher ferramentas diferentes |
| Risco de escrita | Você controla cada escrita | As escritas são executadas assim que o agente as chama |
| Comece com | [Listar reservas](/blog/hotel-api-list-reservations-code) | [A lista de ferramentas](/blog/hotelier-tools-mcp-tools-list) |

Comece com REST. Acrescente MCP quando souber que perguntas quer que um agente responda.

## Opção 1: REST com o nó HTTP Request

### Criar a credencial

No n8n, crie uma credencial **Header Auth** com o nome `Hotelier Tools`:

- Nome do cabeçalho: `Authorization`
- Valor do cabeçalho: `Bearer htk_YOUR_KEY`

Todos os nós HTTP Request usam esta credencial. Se a chave mudar, atualiza um só sítio.

### Testar com o endpoint da conta

Acrescente um nó **HTTP Request** com:

- Método: `GET`
- URL: `https://dashboard.hotelier.tools/api/v1/account/context`
- Authentication: Generic Credential Type, Header Auth, `Hotelier Tools`

Execute-o. Uma resposta saudável diz como quem a chave age. Se receber 401, o valor do cabeçalho está errado. Se receber 403, a chave não tem uma permissão para o passo seguinte.

### Chamar o endpoint de reservas

Use `GET /reservations` com `startDate` e `endDate` nos parâmetros de consulta, como mostrado em [o fluxo n8n de chegadas](/blog/n8n-daily-arrivals-email-little-hotelier). Mantenha a janela curta. O endpoint devolve até 100 linhas por chamada, e as linhas estão em `data`.

### Fazer o nó tolerar soluços

No nó HTTP Request, abra **Settings** e defina:

- **Retry On Fail:** ativo, três tentativas, com 60 segundos de intervalo
- **Continue On Fail:** só se um nó posterior verificar erros; caso contrário, deixe desligado

Repita leituras à vontade. Não acrescente novas tentativas a um nó que cria uma reserva ou envia uma mensagem, porque uma repetição pode duplicar a ação. [O guia de limites e novas tentativas](/blog/hotel-api-rate-limits-retries-errors) explica o caso `create_uncertain`.

### Dividir períodos longos num nó Loop

Para obter um mês, use um nó **Split In Batches** ou **Loop Over Items** com uma lista de janelas semanais e um curto nó **Wait** entre chamadas. A API permite 100 pedidos por minuto por IP, por isso uma chamada por janela fica confortavelmente dentro do limite.

Aqui fica um nó Code que constrói as janelas, que pode colar à frente do ciclo:

```js [Code node: weekly windows]
// Produces one item per 7-day window starting from a date, for a month or more.
const start = new Date($json.startDate + 'T00:00:00Z');
const weeks = Number($json.weeks ?? 4);
const items = [];
for (let i = 0; i < weeks; i++) {
  const s = new Date(start); s.setUTCDate(s.getUTCDate() + i * 7);
  const e = new Date(s);     e.setUTCDate(e.getUTCDate() + 7);
  items.push({ json: {
    startDate: s.toISOString().slice(0, 10),
    endDate: e.toISOString().slice(0, 10),
  }});
}
return items;
```

Mapeie `startDate` e `endDate` de cada item para os parâmetros de consulta do nó HTTP Request.

## Opção 2: MCP no n8n

As versões recentes do n8n incluem um nó de cliente MCP. As etiquetas exatas mudam entre versões, por isso consulte a documentação da sua versão para o nó MCP Client Tool. As definições de que precisa são as mesmas em todo o lado:

- **Endpoint:** `https://dashboard.hotelier.tools/api/mcp`
- **Transport:** HTTP streamable (a página de configuração do MCP mostra o valor atual)
- **Authentication:** um cabeçalho com o nome `Authorization` com `Bearer htk_YOUR_KEY`

Ligue-o a um nó AI Agent e dê ao agente uma instrução clara, por exemplo: "Responde a perguntas sobre chegadas e quartos. Usa apenas ferramentas de leitura. Nunca alteres uma reserva."

::callout{type="warning" title="As ferramentas de escrita são executadas sem cartão de aprovação"}
Dentro do painel da Hotelier Tools, uma alteração espera que uma pessoa a aprove. Através do MCP, uma ferramenta de escrita é executada assim que o agente a chama. Dê ao agente uma chave só com permissões de leitura, a menos que uma pessoa reveja cada passo antes de o agente agir.
::

## Lista de verificação de segurança

- Guarde a chave numa credencial, nunca em parâmetros de nós nem em notas.
- Crie uma chave para o n8n e chame-lhe `n8n-production`, para a poder revogar isoladamente.
- Dê a essa chave apenas as permissões de que os fluxos precisam.
- Use uma chave separada para testes, com uma propriedade de teste se tiver uma.
- Exporte os fluxos sem credenciais e verifique qualquer exportação antes de a partilhar.

## Resolução de problemas

- **O nó funciona no editor mas não no agendamento.** Verifique o fuso horário do fluxo e se o fluxo está ativo.
- **Resultados vazios.** Imprima a resposta completa uma vez e verifique a janela de datas e o filtro `status`.
- **Erros que não consegue explicar.** Leia `data.code` no corpo da resposta. É mais fiável do que a mensagem.

## Resumo

- Use credenciais Header Auth com `Authorization: Bearer htk_...`.
- Teste com `GET /account/context` antes de mais nada.
- Use REST para trabalho agendado e repita apenas leituras.
- Use MCP para agentes, com permissões de leitura, a menos que uma pessoa aprove cada escrita.

A seguir: [o fluxo de chegadas diárias](/blog/n8n-daily-arrivals-email-little-hotelier) ou [a lista completa de ferramentas MCP](/blog/hotelier-tools-mcp-tools-list).
