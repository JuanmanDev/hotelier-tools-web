---
title: "n8n e Little Hotelier: receba as chegadas de amanhã por e-mail todos os dias (com código)"
seoTitle: "n8n + Little Hotelier: e-mail diário de chegadas"
description: "Crie um fluxo no n8n que lê as chegadas de amanhã do Little Hotelier e as envia por e-mail à receção. Passo a passo, com código pronto a copiar."
date: 2026-11-26
updated: 2026-12-28
category: api
tags: [n8n, automatização, fluxo de trabalho, little hotelier, api, chegadas, receção, no-code]
keywords: [n8n little hotelier, automatização little hotelier n8n, automatização hotel n8n, fluxo api hotel n8n, e-mail chegadas diárias hotel, n8n http request api hotel, automatização receção hotel n8n, hotelier tools n8n]
feature: automations
demoPath: /daily/arrivals
cover: /images/blog/demo/en/daily-lists-arrivals.webp
coverAlt: "Listas do dia no Hotelier Tools, separador Chegadas para 7 de novembro de 2026: dois hóspedes de demonstração com os respetivos quartos, horas de chegada, saldo em dívida e uma etiqueta Saldo em dívida"
faq:
  - q: "É preciso escrever código para usar o n8n com o Little Hotelier?"
    a: "Escrever, não: copiar. O nó HTTP Request faz a chamada sem código, e o nó Code deste fluxo é um único bloco que se cola tal como está. Se quiser outro texto no e-mail, altere apenas as frases dentro das aspas."
  - q: "Que endpoint da API chama o fluxo?"
    a: "GET /api/v1/daily/day, com a data de amanhã no parâmetro date. Devolve as chegadas, partidas e hóspedes alojados desse dia. A chave precisa da permissão reservations.view, e o acesso só leitura chega."
  - q: "Onde se guarda a chave de API no n8n?"
    a: "Numa credencial do n8n do tipo Header Auth, com o nome Authorization e o valor Bearer seguido da sua chave htk_. Não a escreva diretamente no nó, porque qualquer pessoa que consiga abrir o fluxo irá vê-la lá."
  - q: "O fluxo envia mensagens aos hóspedes?"
    a: "Não. Apenas lê as chegadas e envia um e-mail à sua equipa. Com uma chave de só leitura, também não consegue alterar nenhuma reserva."
  - q: "E se a chamada à API falhar às 7 da manhã?"
    a: "Ative Retry On Fail no nó HTTP Request e crie um segundo fluxo com um Error Trigger que o avise. Se não chegar nenhum e-mail, nem sequer um com zero chegadas, é porque o fluxo não funcionou."
---

Se o seu hotel, alojamento local ou casa de hóspedes usa o Little Hotelier, este fluxo do [n8n](https://n8n.io) envia-lhe todos os dias por e-mail as chegadas de amanhã: nome, quarto, hora de chegada e o que ainda falta pagar. Lê os dados através da API do Hotelier Tools, usa quatro nós e não altera nada nas reservas.

Na maioria das receções, esta lista é feita à mão. Alguém abre o Little Hotelier, filtra as chegadas, anota quem chega tarde e verifica se faltam pagamentos. Quase todos os dias corre bem. O dia em que corre mal costuma ser o dia da família que chega às onze da noite e do quarto que ninguém atribuiu.

Antes de montar seja o que for, uma alternativa: se só quiser ver ou imprimir a lista, **Listas do dia** (`/daily`) já a tem, sem precisar do n8n. Está explicado em [listas diárias do Little Hotelier](/blog/little-hotelier-daily-lists). Este fluxo serve para quando quer que a lista venha ter consigo.

## Do que precisa

- Little Hotelier ligado ao Hotelier Tools, em **Credenciais**.
- Uma conta n8n, na nuvem deles ou no seu próprio servidor.
- Um nó de e-mail que já funcione: Send Email, Gmail ou Outlook.
- Uma chave do Hotelier Tools. Em **API e MCP > Chaves de API** (`/developer/api-keys`), escolha **Só leitura** em **O que pode fazer** e **365 dias** em **Expira após**. Prima **Gerar chave** e copie-a, porque não volta a ser mostrada.

## O que o fluxo faz

1. **Schedule Trigger** arranca às 07:00.
2. **HTTP Request** pede ao Hotelier Tools as chegadas de amanhã.
3. **Code** escreve o e-mail com as chegadas.
4. **Send Email** envia-o para a receção.

## Passo 1: guardar a chave como credencial

1. No n8n, crie uma nova credencial **Header Auth**.
2. Dê-lhe o nome `Hotelier Tools`.
3. Nome do cabeçalho: `Authorization`.
4. Valor do cabeçalho: `Bearer htk_A_SUA_CHAVE`, com um espaço depois de `Bearer`.

Assim, a chave não fica escrita dentro do nó, onde qualquer pessoa que abra o fluxo a veria.

## Passo 2: definir a hora e o fuso horário

Adicione um **Schedule Trigger** que corra todos os dias às 07:00.

Depois abra as definições do fluxo e escolha a zona do seu hotel em **Timezone**, por exemplo `Europe/London`. É fácil esquecer-se disto. Sem isso, as 07:00 podem ser as 07:00 de Nova Iorque, e o «amanhã» também.

## Passo 3: pedir as chegadas de amanhã

Adicione um nó **HTTP Request** a seguir ao gatilho:

| Definição | Valor |
|---|---|
| Method | GET |
| URL | `https://dashboard.hotelier.tools/api/v1/daily/day` |
| Authentication | Generic Credential Type > Header Auth > `Hotelier Tools` |
| Send Query Parameters | On |
| Nome do parâmetro | `date` |
| Valor do parâmetro, como expressão | `{{ $now.plus({ days: 1 }).toFormat('yyyy-MM-dd') }}` |

Em **Settings**, ative **Retry On Fail** com 3 tentativas. A espera máxima entre tentativas no n8n é de 5 segundos: chega para uma falha breve de ligação, não para uma interrupção longa.

Execute o nó. Na resposta, as chegadas vêm em `data.arrivals`, e cada uma tem estes campos:

| Campo | O que é | Atenção |
|---|---|---|
| `guestName` | Apelido e nome próprio | |
| `rooms` | Quartos atribuídos | Vazio se não houver nenhum |
| `roomTypes` | Tipos de quarto | |
| `nights` | Noites da estadia | |
| `adults`, `children`, `infants` | Pessoas | `null` se não foi possível ler |
| `eta` | Hora de chegada, tal como o Little Hotelier a indica | `null` se o hóspede não disse |
| `balanceDue` | Valor ainda por pagar | `null` significa «não lido», não zero |
| `flags` | Avisos, como `no_room` ou `unpaid` | |

As reservas canceladas não entram na lista.

::screenshot{src="/images/blog/demo/en/daily-lists-arrivals.webp" alt="Listas do dia no Hotelier Tools, separador Chegadas para 7 de novembro de 2026, com as colunas Hóspede, Quarto, Hóspedes, Estadia, Canal, Hora de chegada, Saldo em dívida, Check-in online e Notas" caption="As mesmas chegadas no Hotelier Tools. Abra a data de amanhã e compare com o que o n8n recebe." path="/daily/arrivals"}
::

## Passo 4: escrever o e-mail

Adicione um nó **Code** no modo **Run Once for All Items** e cole isto:

```js [Code: chegadas de amanhã]
const day = $input.first().json.data;
const [year, month, number] = day.date.split('-');
const months = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
  'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const date = `${Number(number)} de ${months[Number(month) - 1]} de ${year}`;

const count = (n, one, many) => `${n} ${n === 1 ? one : many}`;

const money = n => (n === null
  ? 'não lido, confirme no Little Hotelier'
  : `${n.toFixed(2)} ${day.currency ?? ''}`.trim());

const people = r => {
  if (r.adults === null) return 'número de hóspedes não lido';
  const parts = [count(r.adults, 'adulto', 'adultos')];
  if (r.children) parts.push(count(r.children, 'criança', 'crianças'));
  if (r.infants) parts.push(count(r.infants, 'bebé', 'bebés'));
  return parts.join(', ');
};

const room = r => {
  const parts = [...r.rooms];
  if (r.flags.includes('no_room')) parts.push('POR ATRIBUIR');
  return parts.join(' + ') || 'não lido';
};

const cards = day.arrivals.map(r => [
  r.guestName || 'Hóspede sem nome',
  `  Quarto: ${room(r)} (${r.roomTypes.join(', ') || 'tipo não lido'})`,
  `  Estadia: ${r.nights === null ? 'noites não lidas' : count(r.nights, 'noite', 'noites')}, ${people(r)}`,
  `  Hora de chegada: ${r.eta ?? 'não indicada'}`,
  `  Por pagar: ${money(r.balanceDue)}`,
  `  Reserva: ${r.bookingReference}`,
].join('\n'));

const total = day.arrivals.length;

return [{ json: {
  subject: `Chegadas de amanhã (${date}): ${total}`,
  text: total
    ? `Bom dia,\n\nAmanhã, ${date}, temos ${count(total, 'chegada', 'chegadas')}.\n\n${cards.join('\n\n')}`
    : `Bom dia,\n\nAmanhã, ${date}, não há chegadas.`,
} }];
```

Este código não adivinha nada. Se faltar um dado, diz que falta. E se não chegar ninguém, escreve na mesma, para saber que o fluxo correu.

## Passo 5: enviar por e-mail à receção

Adicione um nó **Send Email** (ou Gmail, ou Outlook) e preencha:

- **To Email:** o endereço da receção
- **Subject:** `{{ $json.subject }}`
- **Email Format:** texto simples, não HTML, para preservar as quebras de linha
- **Text:** `{{ $json.text }}`

### O e-mail que vai receber

Os hóspedes são fictícios.

**Assunto:** Chegadas de amanhã (15 de janeiro de 2027): 3

```text [Exemplo de e-mail]
Bom dia,

Amanhã, 15 de janeiro de 2027, temos 3 chegadas.

Berg, Emma
  Quarto: 201 (Duplo standard)
  Estadia: 5 noites, 1 adulto
  Hora de chegada: 17:00
  Por pagar: 342.78 EUR
  Reserva: EXAMPLE-1031

Marino, Onur
  Quarto: 104 (Individual)
  Estadia: 2 noites, 1 adulto
  Hora de chegada: não indicada
  Por pagar: 0.00 EUR
  Reserva: EXAMPLE-1036

Vidal, Clara
  Quarto: POR ATRIBUIR (Familiar)
  Estadia: 3 noites, 2 adultos, 1 criança
  Hora de chegada: 23:00
  Por pagar: 96.00 EUR
  Reserva: EXAMPLE-1042
```

Com essa lista, às sete e cinco já sabe três coisas: a Clara precisa de um quarto, é preciso ligar ao Onur para saber a que horas chega, e alguém tem de estar por lá às onze da noite.

## Como testar o fluxo antes de o publicar

1. Coloque o seu próprio endereço em **To Email**.
2. Prima **Execute workflow**.
3. Abra **Listas do dia > Chegadas** na data de amanhã e compare: o mesmo número de chegadas, os mesmos quartos, os mesmos valores.
4. Experimente um dia sem chegadas: escreva uma data fixa no parâmetro `date`.
5. Volte a colocar a expressão, mude o endereço para o da receção e publique o fluxo. Em versões mais antigas do n8n, isto é um interruptor chamado **Active**.

Escrevemos o fluxo a partir da documentação da API e do n8n, mas não o executámos numa instalação real do n8n. Não salte este teste.

## Erros e o que vigiar

- **401.** A chave foi mal copiada, expirou ou foi revogada. Crie outra e atualize a credencial.
- **403 com `permission_denied`.** Falta a permissão `reservations.view` na chave. Verifique a função de quem a criou.
- **409 com `lh_not_connected`.** Ainda é preciso ligar o Little Hotelier em **Credenciais**.
- **423 com `lh_frozen`.** O acesso ao Little Hotelier está em pausa após inícios de sessão falhados. Resolva-o no Hotelier Tools antes de voltar a executar o fluxo.
- **502 com `lh_unavailable`.** O Little Hotelier não respondeu. Costuma passar: volte a executar o fluxo daí a pouco.
- **Zero chegadas num dia cheio.** Confirme que data foi enviada em `date` e que fuso horário o fluxo está a usar.

Crie um segundo fluxo que comece com **Error Trigger** e lhe envie um e-mail, e escolha-o como fluxo de erro nas definições do primeiro.

## Melhorias fáceis e sem risco

- **Uma segunda execução mais tarde no dia.** Uma reserva feita ao meio-dia para amanhã não estava no e-mail das sete. Adicione outra hora no Schedule Trigger, por exemplo 20:00.
- **Partidas.** Estão na mesma resposta, em `data.departures`. [As três receitas de n8n para a receção](/blog/n8n-little-hotelier-api-mcp-connect) têm o código para saldos por pagar e partidas sem fatura.
- **Outro canal.** Troque o Send Email pelo nó da aplicação de mensagens que a sua equipa lê. O texto é o mesmo.

Mantenha o fluxo só de leitura. Escrever a um hóspede ou alterar uma reserva é decisão de uma pessoa. E, como o e-mail leva nomes e valores, envie-o apenas para endereços do hotel.

::callout{type="info" title="Ferramenta independente"}
O Hotelier Tools não está associado à SiteMinder, ao Little Hotelier nem ao n8n, nem tem o aval de qualquer deles. Não existe um nó oficial para o n8n: este fluxo utiliza o nó normal HTTP Request. O portal de programadores está em fase alfa e pode sofrer alterações.
::

Pode começar a usar o Hotelier Tools **grátis, sem cartão**: [crie a sua conta](https://dashboard.hotelier.tools/register), ou veja primeiro a [demonstração aberta](https://demo.hotelier.tools), que não exige registo.

## Resumo

- Quatro nós: Schedule Trigger, HTTP Request, Code e Send Email.
- A chamada é `GET /api/v1/daily/day` com a data de amanhã, e as chegadas vêm em `data.arrivals`.
- Use uma chave só de leitura, guardada numa credencial Header Auth.
- Defina o fuso horário do fluxo. Sem ele, «amanhã» pode ser outro dia.
- Envie o e-mail mesmo quando há zero chegadas e crie um fluxo de erro que o avise.
- Compare o primeiro e-mail com **Listas do dia** antes de publicar.
