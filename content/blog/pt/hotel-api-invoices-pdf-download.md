---
title: "Faturas de hotel através da API: ler o resumo, gerar uma fatura e descarregar o PDF (com código)"
seoTitle: "Faturas de hotel via API: gerar e descarregar PDF (código)"
description: "Leia o resumo de faturas de uma reserva, gere uma fatura em segurança e descarregue o PDF com a API da Hotelier Tools. Código em curl e Node.js incluído."
date: 2026-11-26
category: api
tags: [api, faturas, pdf, reservas, código, little hotelier, contabilidade]
keywords: [api faturas hotel, api faturas little hotelier, descarregar pdf fatura hotel api, gerar fatura api hotel, automatização faturação hotel, endpoint pdf fatura reserva, api faturas hotelier tools]
feature: invoicing
demoPath: /developer/rest-api
cover: /images/blog/demo/en/invoice-at-checkout.webp
coverAlt: "Fatura no check-out na Hotelier Tools com o passo de emissão da fatura de uma reserva, os dados do hóspede e a opção de descarregar a fatura"
faq:
  - q: "Que endpoint mostra as faturas de uma reserva?"
    a: "GET /reservations/{id}/invoices devolve o resumo de faturas dessa reserva. Leia-o antes de gerar o que quer que seja."
  - q: "Como gero uma fatura através da API?"
    a: "POST /reservations/{id}/invoices. Exige a permissão invoicing.issue. Cada chamada pode criar outra fatura, por isso leia primeiro o resumo."
  - q: "Como descarrego o PDF?"
    a: "GET /reservations/{id}/invoices/{invoiceId}/download devolve o PDF de uma fatura. Envie o cabeçalho Authorization e guarde os bytes da resposta num ficheiro."
  - q: "O que faz o indicador send?"
    a: "Envia a fatura por email ao hóspede. Deixe-o desligado em testes e scripts, a menos que o hóspede deva receber o documento de imediato."
  - q: "Para que serve o indicador force?"
    a: "Ignora um aviso que o servidor mostra, como um possível duplicado. Use-o só depois de uma pessoa ter lido o aviso."
---

As faturas são o sítio onde um erro de API custa mais. Uma chamada repetida pode criar um segundo documento, e um indicador `send` envia um email a um hóspede. Este guia mostra como ler o resumo de faturas, gerar uma e descarregar o PDF, com as verificações que mantêm o processo seguro. Os exemplos usam curl e Node.js 22+.

Comece com uma chave que tenha a permissão `invoicing.issue` para gerar e `reservations.view` para ler. Veja [autenticação da API](/blog/hotel-api-authentication-api-keys).

## Passo 1: ler primeiro o resumo

Leia sempre antes de escrever. O resumo mostra o que já existe para a reserva.

```bash [curl]
curl -s "https://dashboard.hotelier.tools/api/v1/reservations/{id}/invoices" \
  -H "Authorization: Bearer $HT_API_KEY"
```

Se a reserva já tiver uma fatura, pare aí, a menos que tenha um motivo para criar outra. O endpoint de escrita não verifica por si.

## Passo 2: gerar uma fatura, sem a enviar

```js [generate-invoice.mjs]
const BASE = "https://dashboard.hotelier.tools/api/v1";
const H = {
  Authorization: `Bearer ${process.env.HT_API_KEY}`,
  "Content-Type": "application/json",
};
const reservationId = process.argv[2];
if (!reservationId) throw new Error("Usage: node generate-invoice.mjs <reservationId>");

// 1. Read the summary.
const summaryRes = await fetch(`${BASE}/reservations/${reservationId}/invoices`, { headers: H });
const summary = await summaryRes.json();
if (!summaryRes.ok) throw new Error(`summary ${summaryRes.status} ${summary.data?.code ?? ""}`);
console.log("Existing invoices:", JSON.stringify(summary).slice(0, 500));

// 2. Generate, without sending the guest an email.
const res = await fetch(`${BASE}/reservations/${reservationId}/invoices`, {
  method: "POST",
  headers: H,
  body: JSON.stringify({ send: false }),
});
const body = await res.json();
if (res.status === 402) throw new Error(`Plan does not include invoicing: ${body.data?.code}`);
if (res.status === 403) throw new Error(`Role lacks ${body.data?.permission}`);
if (!res.ok) throw new Error(`generate ${res.status} ${body.data?.code ?? ""} ${body.statusMessage ?? ""}`);
console.log("Created:", JSON.stringify(body).slice(0, 500));
```

O corpo aceita os indicadores `force` e `send`. Mantenha ambos desligados nos scripts. Use `send: true` apenas quando o hóspede tiver de receber a fatura agora, e só depois de uma pessoa ter aceitado esse fluxo.

## Passo 3: descarregar o PDF

O download exige `invoicing.view`. Use o ID da fatura do resumo ou da resposta de geração. Guarde os bytes num ficheiro em vez de os imprimir.

```bash [curl]
curl -s -o invoice.pdf \
  "https://dashboard.hotelier.tools/api/v1/reservations/{id}/invoices/{invoiceId}/download" \
  -H "Authorization: Bearer $HT_API_KEY"
file invoice.pdf   # should report a PDF document, not JSON
```

Se o ficheiro contiver JSON, a chamada falhou. Abra-o num editor de texto e leia `data.code`.

## Exportação em lote para um contabilista

Para um mês de faturas, percorra as reservas que já conhece, não todas as reservas da propriedade. Faça pausas entre chamadas e guarde um registo do que criou, para que uma nova execução não duplique documentos.

```js [batch-download.mjs]
import { writeFile } from "node:fs/promises";

const BASE = "https://dashboard.hotelier.tools/api/v1";
const H = { Authorization: `Bearer ${process.env.HT_API_KEY}` };

async function downloadInvoice(reservationId, invoiceId) {
  const res = await fetch(`${BASE}/reservations/${reservationId}/invoices/${invoiceId}/download`, { headers: H });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(`${reservationId}/${invoiceId}: ${res.status} ${body.data?.code ?? ""}`);
  }
  const bytes = Buffer.from(await res.arrayBuffer());
  await writeFile(`invoices/${reservationId}-${invoiceId}.pdf`, bytes);
}

// Example pairs; in practice load them from the summary calls above.
const pairs = [["123", "456"]];
for (const [r, i] of pairs) {
  await downloadInvoice(r, i);
  await new Promise((resolve) => setTimeout(resolve, 700)); // stay well under 100 requests per minute
}
```

Crie primeiro a pasta `invoices`, ou a escrita falha.

## O que costuma correr mal

- **Faturas duplicadas.** Dois scripts, ou um script e uma pessoa, geraram para a mesma estadia. Leia o resumo antes de cada chamada de geração.
- **Emails a hóspedes por engano.** Deixar `send` ligado num teste. Teste com uma reserva sua, com `send` desligado.
- **Emissor errado.** Se usa emissores de faturas para outra empresa, verifique primeiro o emissor da reserva. Os endpoints de emissores de faturas são separados deste caminho.
- **Erros de plano e de perfil.** 402 significa que o plano não inclui a funcionalidade. 403 significa que o seu perfil não tem `invoicing.issue`. Nenhum dos dois é um erro do seu código.

## Resumo

- Leia o resumo antes de qualquer escrita.
- `POST /reservations/{id}/invoices` cria um documento de cada vez; mantenha `send` e `force` desligados nos scripts.
- `GET .../download` devolve o PDF; verifique o tipo de ficheiro depois de o guardar.
- Faça lotes com pausas e um registo para que as novas execuções não dupliquem.

Relacionados: [limites e novas tentativas](/blog/hotel-api-rate-limits-retries-errors) e o [guia da fatura no check-out](/blog/send-invoice-to-guest-at-checkout) para o fluxo no painel.
