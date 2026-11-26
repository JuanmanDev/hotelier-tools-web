---
title: "API REST do Hotelier Tools: a especificação OpenAPI, todos os grupos de endpoints e como a chamar"
seoTitle: "API REST e especificação OpenAPI do Hotelier Tools (2026)"
description: "Especificação da API do Hotelier Tools: 205 caminhos, 244 operações em 27 grupos, autenticação Bearer com chaves htk_, códigos de erro, limites e exemplos curl."
date: 2026-11-25
category: api
tags: [api, rest, openapi, swagger, little hotelier, programadores, referência]
keywords: [api hotelier tools, openapi hotelier tools, openapi json hotelier tools, referência api rest little hotelier, endpoints api little hotelier, openapi little hotelier, especificação openapi api hotel, autenticação api little hotelier, limite de pedidos api little hotelier]
feature: api-mcp
demoPath: /developer/rest-api
cover: /images/blog/demo/en/rest-api-reference.webp
coverAlt: "Página de referência da API REST no Hotelier Tools com os grupos de endpoints, os seus métodos e caminhos, e uma secção de explorador interativo por baixo"
faq:
  - q: "Onde está a especificação OpenAPI do Hotelier Tools?"
    a: "Em https://dashboard.hotelier.tools/api/v1/openapi.json. É OpenAPI 3.0.3, com o título Hotelier Tools API, versão 1.0.0, e pode carregá-la no Swagger UI, no Postman, no Insomnia ou em qualquer gerador de código."
  - q: "Como me autentico na API do Hotelier Tools?"
    a: "Envie Authorization: Bearer htk_YOUR_KEY. Crie a chave em Developer, API & MCP, API Keys. Uma chave atua numa propriedade, como a pessoa que a criou, com o perfil atual dessa pessoa. Só /health, /openapi.json e GET /methods são públicos."
  - q: "O que significam os códigos de estado?"
    a: "401 significa que a chave falta ou é inválida. 403 significa que o seu perfil não permite a operação (data.code é permission_denied). 402 significa que o plano não inclui a funcionalidade. 409 account_mismatch significa que a chave pertence a outra propriedade. 429 é o limite de pedidos. Leia data.code em vez da mensagem."
  - q: "Qual é o limite de pedidos?"
    a: "100 pedidos por minuto por endereço IP. As respostas trazem X-RateLimit-Limit, X-RateLimit-Remaining e X-RateLimit-Reset. Um 429 inclui também Retry-After."
  - q: "Posso criar reservas através da API?"
    a: "Sim, com POST /reservations, que exige reservations.edit. Se a resposta for 502 com create_uncertain, a reserva pode já existir, por isso verifique antes de enviar o pedido outra vez."
  - q: "A API é estável?"
    a: "Está em beta. A especificação e a lista de métodos podem mudar, por isso fixe a sua integração a uma data e consulte a especificação antes de cada versão. Ainda não há chave de sandbox pública nem SDK oficial."
---

A API REST do Hotelier Tools dá à sua propriedade do Little Hotelier uma interface JSON sobre HTTPS. A sua descrição OpenAPI pública está em **https://dashboard.hotelier.tools/api/v1/openapi.json**. Lista **205 caminhos e 244 operações** em **27 grupos**, com 84 tipos de dados com nome. Esta página explica como a especificação está organizada, como autenticar, o que significam os erros e como fazer a primeira chamada.

Se só quer a versão curta, leia primeiro [o Little Hotelier tem API?](/blog/little-hotelier-api). Para o lado da IA, veja [o que é um servidor MCP](/blog/what-is-mcp-server-hotels) e [o guia de configuração do MCP](/blog/little-hotelier-mcp-claude-code-cursor-vscode).

::callout{type="note" title="API independente, não uma API oficial da SiteMinder"}
O Hotelier Tools não é afiliado nem recomendado pela SiteMinder ou pelo Little Hotelier. A API usa o próprio login do Little Hotelier da sua propriedade. O seu estado é beta, e a especificação diz que `/api/v1` pertence à funcionalidade API & MCP do plano Pro. Consulte os preços antes de construir sobre ela.
::

## Onde encontrar a especificação

- **OpenAPI JSON:** `https://dashboard.hotelier.tools/api/v1/openapi.json`. Versão 3.0.3, título "Hotelier Tools API", versão 1.0.0, contacto de suporte support@hotelier.tools.
- **Servidores:** a especificação lista `https://dashboard.hotelier.tools/api/v1` como produção e `/api/v1` como servidor relativo para o anfitrião atual.
- **Explorador interativo:** a página REST API em Developer, **REST API & Swagger** (`/developer/rest-api`), com modelos de código.

Importe o JSON para o Swagger UI, o Postman, o Insomnia ou um gerador de código à sua escolha. A especificação é também a lista mais exata de parâmetros, porque este artigo não repete todos os campos.

::demo-cta{path="/developer/rest-api"}
::

::screenshot{src="/images/blog/demo/en/rest-api-demo-live.jpg" alt="Página REST API e Swagger na demo do Hotelier Tools: aviso de instância de demonstração, caixa de autorização rápida para um token Bearer, URL base https://demo.hotelier.tools/api/v1 e modelos de código para cURL, JavaScript, Python e PowerShell" caption="A página REST API na demo: cole uma chave em Autorização rápida para testar o explorador, ou copie um modelo de código." path="/developer/rest-api" width="1568" height="744"}
::

## Autenticação

Todos os endpoints, exceto `GET /health`, `GET /openapi.json` e `GET /methods`, precisam de um token Bearer. São aceites dois tipos:

- **Chave de API**, a começar por `htk_`, enviada como `Authorization: Bearer htk_xxxxxxxx`. Crie uma em **Developer > API & MCP > API Keys**. Pode ter até 10 chaves.
- **JWT do Supabase** de uma sessão de browser, usado pelo próprio painel do Hotelier Tools.

Uma chave está ligada a uma propriedade e atua como a pessoa que a criou, com o perfil **atual** dessa pessoa. Três consequências importam na prática:

1. Uma chave de receção pode fazer o que a receção pode fazer, e nada mais.
2. Se alguém for removido da equipa, as suas chaves deixam de funcionar no pedido seguinte.
3. Não envia um cabeçalho de propriedade. Uma chave de outra propriedade devolve `409 account_mismatch`.

Cada operação indica o que precisa, tanto na sua descrição ("Access") como numa extensão `x-permission`. Exemplos incluem `reservations.view`, `reservations.edit`, `invoicing.issue`, `pricing.view` e `invoice_links.manage`. A especificação liga a um documento de permissões do projeto, onde pode ver que perfil tem que permissão.

Guarde a chave numa variável de ambiente, não num ficheiro que faça commit:

::screenshot{src="/images/blog/demo/en/api-keys-demo-live.jpg" alt="Página de chaves API na demo do Hotelier Tools: guia de quatro passos, formulário para gerar uma chave nova com campo de nome e botão, e a lista de chaves ativas" caption="Dê a cada chave o nome da ferramenta que a usa. A chave aparece uma única vez, na criação, e pode ser revogada a qualquer momento." path="/developer/api-keys" width="1568" height="744"}
::

```bash [Terminal]
export HT_API_KEY="htk_YOUR_KEY"
curl -s https://dashboard.hotelier.tools/api/v1/reservations?startDate=2027-01-01&endDate=2027-01-07&limit=20 \
  -H "Authorization: Bearer $HT_API_KEY"
```

## Erros

Os erros partilham uma só forma:

```json [error body]
{
  "statusCode": 403,
  "statusMessage": "Forbidden",
  "data": { "code": "permission_denied", "permission": "invoicing.issue" }
}
```

Leia `data.code`, não a frase, porque a frase pode mudar. Os códigos de estado com significado:

| Estado | Significado |
|---|---|
| 400 | Pedido inválido ou parâmetro em falta |
| 401 | A credencial falta ou é inválida. Só este estado significa isso. |
| 402 | O plano não inclui isto (`plan_blocked`), ou todos os lugares estão ocupados (`seat_limit`). Apenas onde o servidor impõe planos. |
| 403 | O seu perfil não tem a permissão (`permission_denied`, com `data.permission`), ou a ação é exclusiva do proprietário |
| 404 | Não encontrado. Um registo de outra propriedade recebe a mesma resposta. |
| 409 | O estado atual recusa-o, por exemplo `already_member` ou `link_closed`, ou `account_mismatch` para uma chave de outra propriedade |
| 422 | Parâmetros de consulta inválidos |
| 423 | O início de sessão no Little Hotelier está em pausa para esta propriedade após logins falhados (`lh_frozen`). Nada foi tentado. |
| 429 | Limite de pedidos atingido. Respeite `Retry-After`. |
| 500 | Erro inesperado do lado do servidor |
| 502 | O Little Hotelier não respondeu (`lh_unavailable`), ou um email falhou (`email_failed`, nada mudou). Em `POST /reservations`, `create_uncertain` significa que a reserva pode existir, por isso verifique antes de reenviar. |
| 503 | O servidor não consegue fazê-lo agora, por exemplo o serviço de email está em baixo (`invite_email_failed`) |

A especificação define estas como respostas partilhadas: BadRequest, Unauthorized, PaymentRequired, Forbidden, NotFound, Conflict, ValidationError, Locked, RateLimited, InternalError, BadGateway e ServiceUnavailable.

## Limite de pedidos

O limite é de **100 pedidos por minuto por endereço IP**. Cada resposta traz:

- `X-RateLimit-Limit`: o seu teto
- `X-RateLimit-Remaining`: chamadas restantes na janela
- `X-RateLimit-Reset`: quando a janela é reposta

Quando o atinge, recebe `429` com `Retry-After`. Agrupe as leituras, por exemplo um `GET /reservations` por janela de datas, e não uma chamada por reserva.

## Os grupos de endpoints

A tabela lista cada grupo da especificação, o seu número de operações e o que abrange. As contagens são de operações, não de caminhos.

| Grupo | Ops | O que abrange |
|---|---|---|
| Reservations | 24 | Listar, criar, ler e alterar reservas, faturas e o dia da receção |
| Methods | 26 | Métodos do Little Hotelier descobertos automaticamente, executados por nome |
| Received invoices | 19 | Faturas de fornecedores: carregar, ler com IA, estado, exportar para o contabilista |
| Guest invoice links | 23 | Ligações que permitem aos hóspedes preencher os dados de faturação, e revisão do que enviam |
| Team | 12 | Membros, convites, perfis personalizados e o registo de auditoria da equipa |
| Property | 13 | Dados da propriedade, nomes, perfil do hóspede e traduções com IA, publicados no Little Hotelier |
| INE survey | 13 | Registo do estabelecimento, relatórios de ocupação guardados, validação e envio ao INE |
| Invoice on leave | 8 | Faturação automática: adesão, a tarefa diária e o seu resumo |
| Payment reminders | 8 | Regras de lembretes, pré-visualizações, envios e um registo |
| Promo codes | 11 | Códigos promocionais do site, pré-visualizações, escritas com registo, pausa e retoma |
| Invoice issuers | 11 | Emissores de faturas, logótipos e faturação de uma estadia em nome de outra empresa |
| Guest register | 10 | Chegadas, estado do registo policial e ligações de check-in |
| Emails you receive | 5 | Emails da equipa, a revisão dos mesmos com IA e subscrições |
| Guest messaging | 6 | Caixa de entrada de hóspedes, conversas de reservas e respostas |
| Availability queue | 6 | Espera por datas esgotadas: fila, executar agora e definições |
| Automated checks | 5 | Problemas encontrados pelas verificações, resolver, reverificar e eliminar |
| Do-not-rebook list | 5 | Lista de vigilância de hóspedes e verificações contra uma reserva |
| Hotel mailbox | 6 | O endereço de faturas que recebe o correio de fornecedores |
| Payments | 7 | Ligações de pagamento, definições de pré-pagamento das OTA |
| Expedia payments | 5 | Estadias Expedia Collect e pedidos de pagamento |
| Price recommendations | 4 | Preços recomendados, recalcular, aplicar e o registo de preços |
| Competitor prices | 4 | Preços da concorrência, paridade de canais e pedidos de recolha |
| Pricing | 3 | Regras de preços e preços com inventário |
| Extra beds | 4 | Definições de camas extra e chegadas que precisam de cama ou berço |
| Scheduled tasks | 3 | Tarefas em segundo plano: verificar, agendar, pausar e executar agora |
| Guests | 1 | Pesquisar hóspedes por nome, telefone, email ou referência de reserva |
| Account | 1 | Quem a chave representa e onde |
| System | 1 | Verificação de estado (público) |

### Algumas chamadas para começar

- `GET /reservations?startDate=&endDate=&status=&limit=`: janela de check-in, até 100 por chamada (por omissão 50). Precisa de `reservations.view`.
- `GET /reservations/{id}`: uma reserva por ID numérico ou UUID.
- `GET /reservations/{id}/invoices` e `POST /reservations/{id}/invoices`: ler o resumo de faturas, ou gerar uma. Gerar precisa de `invoicing.issue`, e o seu corpo aceita as flags `force` e `send`. `send` envia um email ao hóspede, por isso use-a com cuidado.
- `GET /reservations/{id}/invoices/{invoiceId}/download`: o PDF de uma fatura.
- `GET /prices?startDate=&endDate=`: preços e inventário para um intervalo de datas (ambas obrigatórias).
- `GET /guests?query=`: pesquisa por nome, telefone, email e referência de reserva, com paginação.
- `GET /room-types?startDate=`: tipos de quarto e o seu inventário a partir de uma data de início.
- `GET /methods` e `POST /methods/{methodName}`: descobrir e executar os métodos do Little Hotelier. `GET /methods` é público, por isso um cliente de IA pode listá-los sem chave.

O esquema `Reservation` é descrito como "shape may vary" e traz `id`, `guestName`, `status` (`confirmed`, `cancelled`, `checked_in`, `checked_out` ou `no_show`), `checkIn`, `checkOut`, `roomType` e `totalAmount`. Verifique a resposta real para cada campo de que precisar.

## Escritas e o que requer cuidado

As chamadas de leitura não alteram nada. As chamadas de escrita alteram dados reais no Little Hotelier:

- Criar uma fatura é repetível: cada `POST /reservations/{id}/invoices` pode criar outra. Leia primeiro o resumo.
- Os emails para hóspedes e para a equipa são reais. As operações `send`, `email` e `submit-ine` entregam mensagens ou declarações.
- As escritas de preços, como `POST /price-recommendations/apply`, alteram o que os hóspedes pagam.
- As ligações de pagamento e os lembretes podem chegar aos hóspedes.

Use os endpoints `preview` onde existam (lembretes de pagamento, códigos promocionais, ofertas de ligações de fatura) e reserve a flag `force` para os casos em que uma pessoa leu o aviso.

## Verificações rápidas em código

```js [Node 22+]
const res = await fetch("https://dashboard.hotelier.tools/api/v1/reservations?startDate=2027-01-01&endDate=2027-01-07&limit=20", {
  headers: { Authorization: `Bearer ${process.env.HT_API_KEY}` }
});
if (res.status === 429) console.log("Wait", res.headers.get("Retry-After"), "seconds");
const body = await res.json();
if (!res.ok) console.error(body.data?.code, body.statusMessage);
```

## Resumo

- A especificação está em `https://dashboard.hotelier.tools/api/v1/openapi.json`: OpenAPI 3.0.3, 205 caminhos, 244 operações, 27 grupos.
- Autentique-se com `Authorization: Bearer htk_...`. A chave atua como o seu criador, com o perfil atual dessa pessoa.
- Leia `data.code` nos erros. 401 é autenticação, 403 é permissão, 402 é plano.
- O limite é de 100 pedidos por minuto por IP, com `Retry-After` no 429.
- As escritas alteram dados reais, por isso use os passos de pré-visualização e confirmação.
- A API está em beta. Fixe o seu código a uma data e volte a verificar a especificação antes de cada versão.
