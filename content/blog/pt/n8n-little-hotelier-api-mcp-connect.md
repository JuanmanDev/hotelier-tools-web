---
title: "Ligar o n8n ao Little Hotelier: três receitas para a receção com chave só de leitura"
seoTitle: "Ligar o n8n ao Little Hotelier: 3 receitas de receção"
description: "Ligue o n8n ao Little Hotelier com a API do Hotelier Tools: chave só de leitura, chamada de teste, três receitas com código e opções sem programar."
date: 2026-11-26
updated: 2026-12-28
category: api
tags: [n8n, mcp, api, automatização, little hotelier, integrações, receção, sem código]
keywords: [n8n little hotelier, ligar n8n little hotelier, integração little hotelier n8n, api little hotelier n8n, n8n pms hotel, automatização receção hotel n8n, servidor mcp hotel n8n, n8n mcp client tool, chave api só leitura hotel]
feature: automations
demoPath: /daily/departures
cover: /images/blog/demo/en/daily-lists-departures.webp
coverAlt: "Listas do dia no Hotelier Tools, separador de partidas de 7 de novembro de 2026: dois hóspedes de demonstração, ambos assinalados como sem fatura, um deles sem quarto atribuído"
faq:
  - q: "O n8n pode ligar-se diretamente ao Little Hotelier?"
    a: "Não encontrámos uma API pública do Little Hotelier que um alojamento possa usar para as suas próprias reservas. O n8n liga-se à API ou ao servidor MCP do Hotelier Tools com a sua chave, e o Hotelier Tools lê os dados do seu alojamento no Little Hotelier."
  - q: "Existe um nó oficial do Little Hotelier ou do Hotelier Tools para o n8n?"
    a: "Não para o Hotelier Tools. Usa-se o nó HTTP Request incluído no n8n, com uma credencial Header Auth. Não é uma integração oficial do n8n nem do Little Hotelier."
  - q: "O n8n pode alterar alguma coisa no meu Little Hotelier?"
    a: "Não com uma chave só de leitura: qualquer tentativa de alteração devolve um erro 403 com o código key_read_only. Com uma chave de acesso total poderia fazê-lo, por isso para relatórios escolha sempre Só leitura."
  - q: "Onde coloco a chave de API no n8n?"
    a: "Numa credencial Header Auth, com o nome Authorization e o valor Bearer seguido da sua chave htk_. Todos os nós usam essa credencial; se trocar a chave, basta atualizá-la num único sítio."
  - q: "Preciso de inteligência artificial para estas receitas?"
    a: "Não. As três receitas leem dados, filtram uma lista e enviam um e-mail. A IA só entra se ligar um agente através de MCP, e isso é opcional."
  - q: "E se eu não souber programar?"
    a: "Veja primeiro as Listas do dia e as Verificações automáticas no Hotelier Tools, que cobrem boa parte disto sem nada para construir. Se ainda assim quiser usar o n8n, o único código é um bloco para copiar e colar em cada receita."
---

Se o seu pequeno hotel, casa de hóspedes ou B&B usa o Little Hotelier, pode ligar o n8n, mas precisa de um intermediário: o Hotelier Tools lê as suas reservas no Little Hotelier e entrega-as ao n8n através de uma API. Neste guia configura essa ligação com uma chave que só lê dados, mais três receitas que uma pequena receção usa mesmo: chegadas sem quarto, saldos por cobrar e partidas sem fatura.

Conhece a cena. São oito da manhã, há duas pessoas na receção, o telefone toca e a reserva das onze não tem quarto atribuído. Essa informação estava no Little Hotelier desde ontem. Ninguém reparou, porque o trabalho de ninguém é ficar a olhar para um ecrã por via das dúvidas. Esse é um trabalho para o n8n: um programa que executa uma tarefa a uma hora marcada e lhe envia o resultado.

Prefere não mexer em nada técnico? Mais abaixo há uma secção pensada para si: consegue resolver a maior parte disto sem o n8n.

## O que precisa antes de começar

- **Little Hotelier ligado ao Hotelier Tools**, em **Credenciais**.
- **Uma conta no n8n**, na nuvem deles ou no seu próprio servidor.
- **Permissão para criar chaves** no Hotelier Tools. O proprietário tem-na.
- **Um nó de e-mail** no n8n que já consiga usar, como Send Email, Gmail ou Outlook.

À mão funciona assim: abre o Little Hotelier, filtra as chegadas, abre as que geram dúvidas e confirma cada saldo. Resulta. O ponto fraco não é o Little Hotelier, é alguém ter de se lembrar. E, em dezembro de 2026, não encontrámos uma API pública que um hotel possa usar com as suas próprias reservas; explicamos em [o Little Hotelier tem API?](/blog/little-hotelier-api).

## Passo 1: criar uma chave só de leitura

1. No Hotelier Tools, abra **API e MCP > Chaves de API** (`/developer/api-keys`).
2. Em **Gerar uma nova chave**, escreva um nome que ainda reconheça daqui a um ano: `n8n receção`.
3. Em **O que pode fazer**, escolha **Só leitura**.
4. Em **Expira após**, escolha **365 dias** se o fluxo vai correr todos os dias. Aponte a data no calendário: a chave não se renova sozinha.
5. Prima **Gerar chave** e copie-a. Não volta a ser mostrada.

Porquê só de leitura? Porque um relatório não precisa de permissão para alterar nada. Se alguém copiar a chave, ou se um dia colar no n8n um fluxo que encontrou por aí, qualquer tentativa de alteração devolve um erro 403 (`key_read_only`).

Mais duas coisas sobre essa chave. Funciona apenas para **um alojamento**: se gere dois, crie duas chaves. E vê o mesmo que a pessoa que a criou, pelo que continua a ser sensível: dá acesso a nomes de hóspedes e valores. Não a envie por WhatsApp nem a guarde numa nota.

## Passo 2: guardar a chave no n8n e testar a ligação

1. No n8n, crie uma credencial **Header Auth** e dê-lhe o nome `Hotelier Tools`.
2. Como nome do cabeçalho, escreva `Authorization`.
3. Como valor, escreva `Bearer htk_A_SUA_CHAVE`, com um espaço depois de `Bearer`.
4. Num novo fluxo, adicione um nó **HTTP Request** com estas definições:

| Definição | Valor |
|---|---|
| Method | GET |
| URL | `https://dashboard.hotelier.tools/api/v1/account/context` |
| Authentication | Generic Credential Type > Header Auth > `Hotelier Tools` |

Execute-o. Se responder, já estão a comunicar. Se receber um **401**, verifique o cabeçalho: procure primeiro se falta `Bearer` ou o espaço.

## A chamada única por detrás das três receitas

Todas as três receitas usam o mesmo endereço e mudam apenas o dia:

`GET https://dashboard.hotelier.tools/api/v1/daily/day?date=2027-01-15`

Devolve o dia inteiro dentro de `data`: `arrivals`, `departures`, `inHouse` (hóspedes que continuam alojados) e `housekeeping`. É a mesma informação que vê em **Listas do dia** (`/daily`), por isso pode comparar o e-mail com o ecrã. As reservas canceladas não aparecem.

::screenshot{src="/images/blog/demo/en/daily-lists-arrivals.webp" alt="Listas do dia no Hotelier Tools, separador de chegadas de 7 de novembro de 2026, com dois hóspedes de demonstração, os respetivos quartos, horas de chegada, saldo em dívida e uma etiqueta Saldo em dívida num deles" caption="É isto que o n8n recebe, sem o ecrã. Compare os dois na primeira vez." path="/daily/arrivals"}
::

Cada receita tem quatro nós, sempre por esta ordem:

1. **Schedule Trigger**, configurado para a hora a que quer receber o e-mail.
2. **HTTP Request**, com a credencial `Hotelier Tools`, o endereço acima sem a parte `?date=` e, em **Send Query Parameters**, um parâmetro chamado `date`. O seu valor escreve-se como expressão, não como texto fixo.
3. **Code**, no modo **Run Once for All Items**, com o bloco da receita.
4. **Send Email**, com `{{ $json.subject }}` no assunto e `{{ $json.text }}` no corpo do texto.

Antes de avançar, abra as definições do fluxo e configure o fuso horário do hotel em **Timezone**. Caso contrário, «amanhã» pode ser o dia de outra cidade.

## Três receitas úteis para a receção

### Receita 1: chegadas de amanhã sem quarto atribuído

**Quando:** todos os dias às 18:00. **Valor de `date`:** `{{ $now.plus({ days: 1 }).toFormat('yyyy-MM-dd') }}`

```js [Code: chegadas sem quarto]
const day = $input.first().json.data;
const rows = day.arrivals.filter(r => r.flags.includes('no_room'));

const lines = rows.map(r =>
  `- ${r.guestName} | ${r.roomTypes.join(', ') || 'tipo não lido'} | ${r.bookingReference}`);

return [{ json: {
  subject: `Chegadas sem quarto (${day.date}): ${rows.length}`,
  text: rows.length
    ? `Atribua estes quartos no Little Hotelier:\n\n${lines.join('\n')}`
    : `Todas as chegadas de ${day.date} têm quarto atribuído.`,
} }];
```

Com hóspedes fictícios, o e-mail fica assim:

> **Chegadas sem quarto (2027-01-15): 2**
>
> Atribua estes quartos no Little Hotelier:
>
> - Marino, Onur | Duplo standard | EXAMPLE-1042
> - Vidal, Clara | Individual | EXAMPLE-1057

Uma reserva de três quartos com apenas um quarto por atribuir também aparece. É intencional.

### Receita 2: partidas de hoje com saldo por cobrar

**Quando:** todas as manhãs às 07:30. **Valor de `date`:** `{{ $now.toFormat('yyyy-MM-dd') }}`

```js [Code: saldos por cobrar]
const day = $input.first().json.data;
const amount = n => (n === null
  ? 'valor não lido'
  : `${n.toFixed(2)} ${day.currency ?? ''}`.trim());

const rows = day.departures.filter(r => r.flags.includes('unpaid'));
const unread = day.departures.filter(
  r => r.balanceDue === null && !r.flags.includes('unpaid'));

const lines = rows.map(r =>
  `- Quarto ${r.rooms.join(', ') || 'não atribuído'} | ${r.guestName} | ${amount(r.balanceDue)}`);
const warning = unread.length
  ? `\n\nSaldo não lido em ${unread.length} partida(s): verifique manualmente.` : '';

return [{ json: {
  subject: `Por cobrar antes do check-out (${day.date}): ${rows.length}`,
  text: (rows.length
    ? lines.join('\n')
    : 'Sem partidas hoje com valores por pagar.') + warning,
} }];
```

Repare em `unread`. Se a API não conseguiu ler um saldo, devolve `null`. Isso significa «não sei», não «zero». Um relatório que confunde os dois é pior do que não ter relatório.

Prefere receber isto nas chegadas? Troque `day.departures` por `day.arrivals` nas duas linhas e ajuste o texto do assunto.

### Receita 3: partidas de ontem sem fatura

**Quando:** todas as manhãs às 09:00. **Valor de `date`:** `{{ $now.minus({ days: 1 }).toFormat('yyyy-MM-dd') }}`

```js [Code: partidas sem fatura]
const day = $input.first().json.data;
const notInvoiced = day.departures.filter(r => r.invoiceStatus === 'not_invoiced');
const noData = day.departures.filter(r => r.invoiceStatus === 'unknown');

const line = r => `- ${r.guestName} | ${r.bookingReference}`;
const parts = [];
if (notInvoiced.length) parts.push(`Sem fatura:\n${notInvoiced.map(line).join('\n')}`);
if (noData.length) parts.push(`Sem dados, verificar manualmente:\n${noData.map(line).join('\n')}`);

return [{ json: {
  subject: `Partidas de ontem sem fatura (${day.date}): ${notInvoiced.length}`,
  text: parts.join('\n\n') || 'Todas as partidas de ontem têm fatura.',
} }];
```

A receita avisa, mas não fatura. Com uma chave só de leitura nem poderia, e ainda bem: uma fatura com dados errados dá mais trabalho a corrigir do que a emitir. Para emitir as que faltam, veja [como criar um mês de faturas de uma só vez](/blog/download-all-little-hotelier-invoices).

A página **Erros** no Hotelier Tools, aquela que explica porque é que cada fatura não pôde ser emitida, ainda não pode ser lida através da API v1. Essa consulta-se no ecrã.

### Porquê enviar o e-mail mesmo quando o resultado é zero

Todas as três receitas enviam-lhe e-mail mesmo quando não há nada a fazer. Um e-mail a dizer «0» confirma que o fluxo está a funcionar. Se só escrevesse quando houvesse um problema, o silêncio podia significar duas coisas, e uma delas é que está avariado há uma semana.

## Se não sabe programar

Tem três caminhos, do que dá menos trabalho ao que dá mais.

**1. Usar o que já está pronto.** No Hotelier Tools, **Listas do dia** (`/daily`) mostra chegadas, partidas, hóspedes alojados e limpeza para qualquer dia, e imprime tudo. As **Verificações automáticas** percorrem as próximas reservas e enviam-lhe um e-mail com o que falta, como um quarto por atribuir ou um pagamento pendente. Estão em beta. Para muitas receções isso basta: veja [as listas do dia](/blog/little-hotelier-daily-lists) e [a checklist de receção](/blog/hotel-front-desk-checklist-automation).

**2. Perguntar a uma IA.** O **Chat de IA** do Hotelier Tools (beta) entende «quem chega amanhã sem quarto?». Também pode [ligar o Gemini, o Grok ou o Codex](/blog/connect-gemini-grok-codex-to-little-hotelier). É prático para perguntas pontuais, mas tem de se lembrar de perguntar.

**3. Pedir a alguém para o montar.** Copie este resumo e entregue-o ao seu técnico de informática, à sua sobrinha ou ao seu assistente de IA:

::prompt{label="Resumo para quem vai montar o fluxo"}
Preciso de um fluxo no n8n com quatro nós: Schedule Trigger todos os dias às 18:00 (no fuso horário do meu hotel), HTTP Request GET para https://dashboard.hotelier.tools/api/v1/daily/day com o parâmetro date definido para a data de amanhã (YYYY-MM-DD), Code e Send Email. A chave fica numa credencial Header Auth, nunca no nó, e é só de leitura. O nó Code lê data.arrivals, filtra as reservas cujo campo flags contém "no_room" e escreve um e-mail em português com o nome, o tipo de quarto e a referência. Deve ser enviado mesmo quando há zero resultados. Se falhar, quero ser avisado.
::

Não coloque a chave no resumo. Crie-a e introduza-a pessoalmente na credencial do n8n. Se não conseguir, crie uma chave para essa pessoa e prima **Revogar** quando terminar.

## Como ligar um agente do n8n através de MCP

As receitas acima fazem sempre a mesma coisa. Se quiser um agente que decida o que consultar conforme a pergunta, o n8n tem o nó **MCP Client Tool**. O MCP é uma forma normalizada de dar ferramentas a uma IA.

| | API com HTTP Request | MCP com um agente |
|---|---|---|
| Bom para | Relatórios a uma hora fixa | Perguntas que mudam de cada vez |
| Quem decide a chamada | O utilizador | O agente |
| Resultado | Sempre a mesma lista | Pode variar |
| Precisa de IA | Não | Sim, com o seu próprio modelo no n8n |

Estas são as definições:

- **Endpoint:** `https://dashboard.hotelier.tools/api/mcp`
- **Server Transport:** HTTP Streamable
- **Authentication** (tipo de autenticação): Bearer Auth, com a sua chave `htk_`
- **Tools to Include:** escolha **Selected** e assinale apenas as de leitura

::callout{type="warning" title="Através de MCP não existe cartão de aprovação"}
Dentro do painel do Hotelier Tools, qualquer alteração espera que uma pessoa a aprove. Através de MCP, uma ferramenta de escrita corre assim que o agente a chama. Use também aqui a chave só de leitura: assim, mesmo que o agente se engane, não consegue alterar nada.
::

A ligação MCP está em beta. [A lista de ferramentas MCP](/blog/hotelier-tools-mcp-tools-list) mostra o que cada uma faz.

## Novas tentativas, erros e os dados dos seus hóspedes

No nó HTTP Request, abra **Settings**:

- **Retry On Fail:** ative-o com 3 tentativas. O n8n espera no máximo 5 segundos entre cada uma, pelo que resolve um tropeço momentâneo, não uma falha prolongada.
- **On Error:** deixe em **Stop Workflow**. Um fluxo que continua sem dados acaba por enviar um falso «tudo certo».

Crie também um fluxo que comece com **Error Trigger** e lhe envie um aviso, e escolha-o como fluxo de erro nas definições de cada receita.

| Erro | O que costuma ser | O que fazer |
|---|---|---|
| 401 | Chave mal copiada, expirada ou revogada | Crie outra e atualize a credencial |
| 403 `permission_denied` | Falta uma permissão à chave | Verifique a função de quem a criou |
| 409 `lh_not_connected` | O Little Hotelier não está ligado | Ligue-o em **Credenciais** |
| 423 `lh_frozen` | Início de sessão pausado após tentativas falhadas | Confirme o início de sessão em **Credenciais** antes de tentar de novo |
| 429 | Mais de 100 chamadas num minuto a partir do seu IP | Espace os fluxos no tempo |
| 502 `lh_unavailable` | O Little Hotelier não respondeu | Volte a tentar dentro de momentos |

O código exato está em `data.code`, dentro da resposta. Há mais pormenores no [guia de limites e novas tentativas](/blog/hotel-api-rate-limits-retries-errors).

E quanto aos dados: o n8n guarda o que passa por cada fluxo, e aqui isso significa nomes e valores. Nas definições do fluxo, defina **Save successful production executions** como **Do not save**. Envie os e-mails apenas para endereços do hotel.

## Limites que convém conhecer

- **O n8n pergunta; não é avisado.** O Hotelier Tools ainda não notifica outros programas quando entra uma reserva. É por isso que as receitas correm de forma agendada.
- **As receitas usam os campos documentados da API, mas não as testámos num n8n real.** Prima **Execute workflow** e compare o resultado com **Listas do dia** antes de as publicar. Os nomes das definições mudam um pouco entre versões do n8n.
- **Os dados podem ter alguns minutos de atraso.** O dia fica guardado por um curto período para não estar a consultar o Little Hotelier a cada chamada.
- **O portal de programadores está em alfa.** Pode sofrer alterações.
- **Não existe nó nem modelo oficial** no catálogo do n8n.

::callout{type="info" title="Ferramenta independente"}
O Hotelier Tools é um produto independente. Não faz parte da SiteMinder, do Little Hotelier nem do n8n, nem é aprovado por estas empresas.
::

Pode começar a usar o Hotelier Tools **grátis, sem cartão**: [crie a sua conta](https://dashboard.hotelier.tools/register) ou espreite primeiro a [demonstração aberta](https://demo.hotelier.tools), que não precisa de registo.

## Resumo

- Crie uma chave em **API e MCP > Chaves de API** com **Só leitura** e guarde-a numa credencial Header Auth no n8n.
- Uma única chamada, `GET /daily/day`, devolve as chegadas, partidas e saldos de um dia.
- Três receitas: chegadas sem quarto, saldos de hoje e partidas de ontem sem fatura.
- `null` e `unknown` significam «não sei». Trate-os em separado.
- Se não sabe programar, comece por **Listas do dia** e **Verificações automáticas**.
- Através de MCP, use uma chave só de leitura e escolha as ferramentas à mão.

Próximo passo: [o e-mail diário com as chegadas de amanhã](/blog/n8n-daily-arrivals-email-little-hotelier), explicado nó a nó.
