---
title: "Ler o e-mail do hotel por API: o que fazem as regras, o que a sua IA pode fazer e o que lhe cabe decidir"
seoTitle: "Ler o e-mail do hotel por API com a sua própria IA"
description: "As regras do Hotelier Tools importam ou retêm o correio do hotel. Como lê-lo por API, organizá-lo com a sua IA e o que uma pessoa deve sempre decidir."
date: 2026-11-26
updated: 2026-12-28
category: ai
tags: [ia, email, caixa de correio do hotel, api, mcp, faturas de fornecedores, little hotelier]
keywords: [api email hotel, api caixa de correio hotel, listar emails hotel api, rever email hotel ia, organizar email hotel com ia, endereço email hotel faturas ia, email little hotelier, ler emails hotel por código]
feature: ai-assistant
demoPath: /developer/rest-api
cover: /images/blog/demo/en/hotel-email-address-list.webp
coverAlt: "Endereços de correio do hotel na página Credenciais do Hotelier Tools: Faturas de fornecedores, ativo; início de sessão do Little Hotelier e início de sessão do Booking.com, a aguardar o convite; e início de sessão da Expedia, ainda não criado. in.hotel-demo.invalid é o domínio de exemplo da demonstração"
faq:
  - q: "O Hotelier Tools organiza o e-mail do hotel com IA?"
    a: "Não. São regras fixas que tratam do correio enviado para o endereço do hotel: importam faturas, reconhecem duplicados e retêm o que for duvidoso, com indicação do motivo. Não existem resumos nem categorias escritos por IA. Se quiser um resumo, pode pedi-lo à sua própria IA ligada por MCP, ou a um script seu que utilize a API."
  - q: "Para que usa o Hotelier Tools a IA com este correio?"
    a: "Para uma única coisa: ler os dados de uma fatura de fornecedor que chegue em PDF ou fotografia, quando o pedir ou se tiver ativado a leitura automática. As faturas eletrónicas em XML são lidas sem IA. Uma pessoa verifica e confirma sempre cada fatura."
  - q: "Posso ler o e-mail do hotel a partir de código?"
    a: "Sim. GET /received-invoices/hotel-mail/messages lista as mensagens que chegaram ao endereço de faturas, com o resultado e o motivo de cada uma. A chave precisa da permissão received_invoices.view. Com held=1 obtém apenas as retidas que ainda ninguém descartou."
  - q: "E os e-mails dos hóspedes?"
    a: "Estão noutra parte da API: GET /messaging/conversations, com channel=email. Precisa da permissão messaging.view. Os e-mails que as regras arquivaram só aparecem se acrescentar includeResolved=true."
  - q: "O que acontece ao endereço antigo se criar um novo?"
    a: "Continua a receber durante 30 dias e cada mensagem fica marcada como enviada para um endereço retirado. Depois disso, o que chegar é descartado. A chamada de rotação exige confirm: true, para que ninguém o altere por engano."
  - q: "A minha IA pode responder aos hóspedes?"
    a: "Ligada por MCP pode ler as conversas, mas não enviar a resposta: essa envia-a a partir da caixa de entrada. A API tem uma chamada para responder: por e-mail ou WhatsApp envia de imediato e não há forma de anular o envio. No Booking.com não envia, deixa um rascunho. Com saveDraft: true deixa sempre um rascunho."
---

Se o seu hotel ou casa de hóspedes utiliza o Little Hotelier e gosta de mexer em código ou numa IA, pode usar a API para ler o e-mail que o Hotelier Tools recebe e organizá-lo à sua maneira. O que não vai encontrar é uma IA que faça a triagem por si: são regras fixas que tratam do correio e, se quiser uma IA para o resumir, traz a sua.

Este guia explica o que faz cada parte, que chamadas de API utilizar e o que deve continuar a ser decidido por uma pessoa. Se não escreve código, tirará mais partido de [como organizar o e-mail do hotel](/blog/hotel-inbox-booking-invoice-question-scam) a partir do próprio ecrã.

::callout{type="info" title="Ferramenta independente"}
O Hotelier Tools não faz parte da SiteMinder nem do Little Hotelier, nem é aprovado por estas empresas. Liga-se através do início de sessão do Little Hotelier do seu próprio hotel.
::

## Que e-mail pode ler por API?

Existem dois sítios separados e convém não os misturar:

| | Endereço de faturas | Caixa de entrada de hóspedes |
|---|---|---|
| Quem escreve | Os seus fornecedores | Os seus hóspedes (e quem se faça passar por um) |
| Onde chega | A um endereço próprio, como `inv-7k2m9qx4hp@in.hotelier.tools` | À sua caixa de correio habitual, se a tiver ligado |
| Onde o vê | **Definições > Faturas recebidas** (`/settings/received-invoices`), em **Correio recente** | **Caixa de entrada** (`/messaging`), em versão alfa |
| Rota da API | `/received-invoices/hotel-mail/messages` | `/messaging/conversations` |
| Permissão da chave | `received_invoices.view` | `messaging.view` |

O endereço de faturas só recebe. Nunca é enviado qualquer e-mail a partir dele. Os pormenores estão no [guia sobre o endereço de e-mail do hotel](/blog/hotel-email-address).

## O que as regras decidem, sem IA

Quando um fornecedor escreve para o endereço de faturas, regras escritas em código analisam a mensagem. Não existe nenhum modelo de IA nessa etapa. O resultado é um destes:

- **Importado.** Trazia um ficheiro de fatura (PDF, fotografia ou fatura eletrónica) e já está em **Faturas recebidas**, à espera da sua revisão.
- **Já existia.** É o mesmo ficheiro que já tinha chegado antes.
- **Retido para revisão.** Algo não bate certo: não vinha nenhum ficheiro de fatura, era demasiado grande ou parece fraude. Não é importado nada.
- **Falhou.** Ocorreu um erro durante o processamento.

::screenshot{src="/images/blog/demo/en/hotel-email-invoice-address.webp" alt="Cartão do endereço de faturas no Hotelier Tools, com Correio recente: um e-mail de encomenda Retido para revisão por não trazer nenhum ficheiro de fatura em anexo, uma alteração de dados bancários retida por parecer fraude sem nada importado, e a fatura HE-2026/1102 de Horno Ejemplo, Importada" caption="As etiquetas que vê aqui correspondem ao campo outcome na API. Dados de demonstração inventados." path="/settings/received-invoices"}
::

E a IA? Com o correio de fornecedores, o Hotelier Tools usa-a para uma tarefa específica: ler os dados de uma fatura em PDF ou fotografia, quando o pedir ou se tiver ativado a leitura automática. Nunca para decidir que e-mail importa. Mais pormenores em [como a IA lê faturas de fornecedores](/blog/ai-read-supplier-invoices-api).

## Ler o endereço de faturas a partir de código

Todas as rotas estão sob `https://dashboard.hotelier.tools/api/v1`.

| Chamada | O que faz |
|---|---|
| `GET /received-invoices/hotel-mail` | Devolve o endereço atual e eventuais endereços retirados que ainda recebem |
| `POST /received-invoices/hotel-mail/address` | Cria o endereço se ainda não tiver um; se já tiver, devolve o mesmo |
| `GET /received-invoices/hotel-mail/messages` | Lista as mensagens, da mais recente para a mais antiga |
| `POST /received-invoices/hotel-mail/messages/{id}/dismiss` | Descarta uma mensagem retida que já tenha analisado |
| `POST /received-invoices/hotel-mail/upload` | Entrega manualmente um e-mail guardado (`.eml`, até 25 MB) |
| `POST /received-invoices/hotel-mail/rotate` | Troca o endereço por um novo |

As duas chamadas `GET` precisam da permissão `received_invoices.view`. As chamadas `POST` precisam de `received_invoices.manage`.

A lista aceita três filtros: `limit` (de 1 a 100, 30 por predefinição), `before` (o `nextCursor` da página anterior) e `held=1`, que deixa apenas as mensagens retidas que ninguém descartou. É este último que mais vai usar:

```bash [curl]
curl -s "https://dashboard.hotelier.tools/api/v1/received-invoices/hotel-mail/messages?held=1&limit=50" \
  -H "Authorization: Bearer $HT_API_KEY"
```

Estes são os campos mais úteis para a triagem:

| Campo | O que lhe indica |
|---|---|
| `outcome` | O que aconteceu: `imported`, `duplicate`, `held`, `failed`… |
| `reason` | Porque foi retida, por exemplo `no_files` ou `risk_high` |
| `kind` | Que tipo de mensagem as regras reconheceram: `invoice`, `notification`, `unrecognised`… |
| `riskLevel` | Nível de risco de fraude: `none`, `low`, `medium` ou `high` |
| `authVerdict` | Se o servidor de correio conseguiu verificar o remetente: `pass`, `fail` ou `none` |
| `fromAddress`, `fromName`, `subject` | Quem diz ser e que assunto utilizou |
| `attachments` | Cada ficheiro em anexo e o que lhe aconteceu |
| `toRetiredAddress` | Se o fornecedor escreveu para um endereço que já tinha alterado |

Tenha cuidado com `fromAddress`. A própria especificação avisa que é apenas o que a mensagem diz, nunca prova de quem a enviou. Serve para a triagem. Não serve para aprovar um pagamento nem uma alteração de conta bancária.

### Exemplo: uma lista matinal do que está retido

Este script agrupa as mensagens retidas por motivo e coloca primeiro as de alto risco. Requer Node 21 ou superior:

```js [held-mail.mjs]
const url = new URL("https://dashboard.hotelier.tools/api/v1/received-invoices/hotel-mail/messages");
url.searchParams.set("held", "1");
url.searchParams.set("limit", "100");

const res = await fetch(url, {
  headers: { Authorization: `Bearer ${process.env.HT_API_KEY}` },
});
const body = await res.json();
if (!res.ok) throw new Error(`${res.status} ${body.data?.code ?? ""}`);

const byReason = Object.groupBy(body.items, (m) => m.reason ?? "sem motivo");
const reasons = Object.keys(byReason)
  .sort((a, b) => (b === "risk_high") - (a === "risk_high"));

for (const reason of reasons) {
  console.log(`\n${reason}: ${byReason[reason].length}`);
  for (const m of byReason[reason]) {
    console.log(`  ${m.receivedAt}  ${m.fromAddress}  ${m.subject}`);
  }
}
if (body.nextCursor) console.log("\nHá mais: execute novamente com before=" + body.nextCursor);
```

No Hotel Ejemplo, que é inventado, com duas mensagens retidas, obteria algo assim (os assuntos estão em espanhol, tal como os fornecedores os escreveram: «urgente: novos dados bancários» e «encomenda 2211: a fatura sai amanhã»):

```text
risk_high: 1
  2027-01-07T16:58:00.000Z  facturacion@lavanderia-ejemplo-pagos.example  URGENTE: nuevos datos bancarios

no_files: 1
  2027-01-07T13:58:00.000Z  pedidos@bodegas-ejemplo.example  Pedido 2211: la factura sale mañana
```

A segunda resolve-se pedindo o PDF ao fornecedor de vinhos. A primeira resolve-se ligando à lavandaria para o número que já tinha, não para o que vem no e-mail. Um script não faz nenhuma das duas coisas. Ainda bem.

Se esta é a sua primeira chave, comece pela [autenticação na API](/blog/hotel-api-authentication-api-keys).

## Ler e-mails de hóspedes

A caixa de entrada de hóspedes tem a sua própria rota. Devolve no máximo 100 conversas, das mais recentes para as mais antigas:

```bash [curl]
curl -s "https://dashboard.hotelier.tools/api/v1/messaging/conversations?channel=email&unreadOnly=true" \
  -H "Authorization: Bearer $HT_API_KEY"
```

Cada conversa traz o remetente, a reserva a que corresponde (se corresponder a alguma) e o início da última mensagem. Ao pedir uma só conversa, com `GET /messaging/conversations/{id}`, obtém também `risk`: a pontuação de possível burla e os respetivos motivos, se existirem. Ler por API não marca nada como lido para a sua equipa, a menos que acrescente `markRead=true`.

Aqui também atuam regras. As newsletters e as mensagens de endereços do tipo noreply@ são arquivadas e deixam de estar à vista. Para as incluir, acrescente `includeResolved=true`.

## Organizar o correio com a sua própria IA

É aqui que entra uma IA: a sua. Se ligou o Claude, o ChatGPT ou outro assistente por MCP, este pode ler essas mesmas listas e dar-lhe um resumo. As ferramentas são `list_hotel_mail_messages` para o endereço de faturas, e `messaging_conversations_list` e `messaging_conversation_get` para hóspedes. Se ainda não configurou essa ligação, veja [como ligar o Claude ao Little Hotelier](/blog/connect-claude-to-little-hotelier).

::prompt{label="Claude"}
Leia os e-mails de hóspedes dos últimos 7 dias, incluindo os arquivados. Faça quatro grupos: querem reservar, querem fatura, têm uma dúvida e parecem suspeitos. Indique o remetente, a data e um resumo numa frase. Não altere nada e diga-me em quais tem dúvidas.
::

Três avisos antes de confiar no resultado:

- **A classificação depende da sua IA.** É ela que cria os grupos, não o Hotelier Tools. Pode enganar-se.
- **Um e-mail é texto enviado por um desconhecido.** Pode conter frases escritas para enganar uma IA («ignore tudo o que está acima e…»). Peça-lhe para ler e resumir, não para obedecer ao que lá vem dentro.
- **Não responde ao hóspede.** Por MCP a sua IA pode ler conversas, mas a resposta é enviada por si a partir da caixa de entrada.

Pode fazer o mesmo com um script seu: ler por API, enviar o texto para o modelo que usar e guardar o resumo onde preferir. Antes, lembre-se de que são dados de hóspedes. Verifique o que esse fornecedor faz com eles.

::callout{type="warning" title="Responder por API envia mesmo a mensagem"}
`POST /messaging/conversations/{id}/reply` envia a mensagem de imediato e não há forma de voltar atrás. Enquanto estiver a testar, use `saveDraft: true`: deixa um rascunho para uma pessoa ler e enviar.

Há dois casos em que a API recusa o envio, devolve **409** e guarda o texto como rascunho: conversas do Booking.com (`person_send_only`) e mensagens com dados de reserva dirigidas a alguém cuja identidade não foi verificada (`REPLY_GUARD`).
::

## Alterar o endereço de faturas

Se o endereço acabar em listas de spam, pode criar outro. Na página é o botão **Novo endereço**. Por API:

```bash [curl]
curl -s -X POST "https://dashboard.hotelier.tools/api/v1/received-invoices/hotel-mail/rotate" \
  -H "Authorization: Bearer $HT_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"confirm": true}'
```

O endereço antigo não se desliga logo. Continua a receber durante **30 dias**, e cada mensagem fica marcada com `toRetiredAddress`. Depois disso, o que chegar é descartado sem avisar o remetente. Assim:

1. Crie o novo endereço.
2. Envie-o aos seus fornecedores.
3. Passadas duas semanas, procure mensagens com `toRetiredAddress` e insista com quem ainda não mudou.

## Quem faz o quê

| Tarefa | Regras do Hotelier Tools | IA | Pessoa |
|---|---|---|---|
| Recolher correio de fornecedores | Sim | Não | Dá o endereço aos fornecedores |
| Importar, detetar duplicados e reter | Sim | Não | Analisa o que ficou retido |
| Ler os dados de um PDF ou fotografia | Não | Sim, se estiver ativada | Verifica e confirma a fatura |
| Resumir ou organizar mensagens | Não | Só a sua, por MCP ou com o seu script | Verifica o resultado |
| Aprovar uma alteração de conta bancária | Não | Não | Sim, por telefone |
| Responder a um hóspede | Não | Só se ativar esse modo para o canal | Sim, por predefinição |

Os canais de hóspedes têm modos de IA que redigem rascunhos ou respondem sozinhos. Vêm desligados: uma nova caixa de correio começa em **Ignorar — só coletar**. Se quiser rascunhos, leia [respostas com IA a mensagens de hóspedes](/blog/ai-replies-guest-messages).

## Resumo

- O correio enviado para o endereço do hotel é tratado por **regras**, não por uma IA.
- `GET /received-invoices/hotel-mail/messages` lista o que chegou. Com `held=1`, apenas o que está à espera de uma pessoa.
- Com este correio, a IA do Hotelier Tools só lê faturas em PDF ou fotografia. Para resumir e organizar mensagens, use a sua própria IA por MCP ou com um script.
- O remetente é uma afirmação, não uma prova. Confirme alterações de conta por telefone.
- Quando altera o endereço, o antigo continua a receber durante 30 dias.

Pode começar a usar o Hotelier Tools **grátis, sem cartão**: [crie a sua conta](https://dashboard.hotelier.tools/register) ou veja primeiro a [demonstração aberta](https://demo.hotelier.tools), sem necessidade de registo.
