---
title: "Facturas de hotel con la API: lee el resumen, genera una factura y descarga el PDF (con código)"
seoTitle: "Facturas de hotel con la API: generar y descargar PDF"
description: "Lee el resumen de facturas de una reserva, genera una factura con seguridad y descarga su PDF con la API de Hotelier Tools. Incluye código en curl y Node.js."
date: 2026-11-26
category: api
tags: [api, facturas, pdf, reservas, código, little hotelier, contabilidad]
keywords: [api facturas hotel, api facturas little hotelier, descargar factura hotel pdf api, generar factura api hotel, automatización facturación hotel, endpoint pdf factura reserva, api facturas hotelier tools]
feature: invoicing
demoPath: /developer/rest-api
cover: /images/blog/demo/en/invoice-at-checkout.webp
coverAlt: "Factura en el check-out en Hotelier Tools con el paso de emisión de la factura de una reserva, los datos del huésped y la opción de descargar la factura"
faq:
  - q: "¿Qué endpoint muestra las facturas de una reserva?"
    a: "GET /reservations/{id}/invoices devuelve el resumen de facturas de esa reserva. Léelo antes de generar nada."
  - q: "¿Cómo genero una factura mediante la API?"
    a: "POST /reservations/{id}/invoices. Necesita el permiso invoicing.issue. Cada llamada puede crear otra factura, así que lee antes el resumen."
  - q: "¿Cómo descargo el PDF?"
    a: "GET /reservations/{id}/invoices/{invoiceId}/download devuelve el PDF de una factura. Envía tu cabecera Authorization y guarda los bytes de la respuesta en un archivo."
  - q: "¿Qué hace el indicador send?"
    a: "Envía la factura por correo al huésped. Déjalo desactivado en pruebas y scripts, salvo que el huésped deba recibir el documento de inmediato."
  - q: "¿Para qué sirve el indicador force?"
    a: "Anula una advertencia que muestra el servidor, como un posible duplicado. Úsalo solo después de que una persona haya leído la advertencia."
---

Las facturas son donde un error con la API sale más caro. Una llamada repetida puede crear un segundo documento, y un indicador `send` envía un correo a un huésped. Esta guía muestra cómo leer el resumen de una factura, generar una y descargar el PDF, con las comprobaciones que mantienen el proceso seguro. Los ejemplos usan curl y Node.js 22+.

Empieza con una clave que tenga el permiso `invoicing.issue` para generar y `reservations.view` para leer. Consulta [autenticación de la API](/blog/hotel-api-authentication-api-keys).

## Paso 1: lee primero el resumen

Lee siempre antes de escribir. El resumen muestra lo que ya existe para la reserva.

```bash [curl]
curl -s "https://dashboard.hotelier.tools/api/v1/reservations/{id}/invoices" \
  -H "Authorization: Bearer $HT_API_KEY"
```

Si la reserva ya tiene una factura, detente ahí salvo que tengas un motivo para crear otra. El endpoint de escritura no lo comprueba por ti.

## Paso 2: genera una factura, sin enviarla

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

El cuerpo acepta los indicadores `force` y `send`. Déjalos desactivados en los scripts. Usa `send: true` solo cuando el huésped deba recibir la factura ahora, y solo después de que una persona haya aceptado ese flujo de trabajo.

## Paso 3: descarga el PDF

La descarga necesita `invoicing.view`. Usa el ID de factura del resumen o de la respuesta de generación. Guarda los bytes en un archivo en lugar de imprimirlos.

```bash [curl]
curl -s -o invoice.pdf \
  "https://dashboard.hotelier.tools/api/v1/reservations/{id}/invoices/{invoiceId}/download" \
  -H "Authorization: Bearer $HT_API_KEY"
file invoice.pdf   # should report a PDF document, not JSON
```

Si el archivo contiene JSON, la llamada falló. Ábrelo en un editor de texto y lee `data.code`.

## Exportación por lotes para la gestoría

Para un mes de facturas, recorre las reservas que ya conoces, no todas las reservas del alojamiento. Haz pausas entre llamadas y guarda un registro de lo que creas, para que una nueva ejecución no duplique documentos.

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

Crea primero la carpeta `invoices`, o la escritura fallará.

## Lo que puede salir mal

- **Facturas duplicadas.** Dos scripts, o un script y una persona, generaron factura para la misma estancia. Lee el resumen antes de cada llamada de generación.
- **Correos a huéspedes por error.** Dejar `send` activado en una prueba. Prueba con una reserva tuya y con `send` en false.
- **Emisor equivocado.** Si usas emisores de factura para otra empresa, comprueba primero el emisor de la reserva. Los endpoints de emisores de factura son independientes de esta ruta.
- **Errores de plan y de rol.** Un 402 significa que el plan no incluye la función. Un 403 significa que tu rol no tiene `invoicing.issue`. Ninguno es un fallo de tu código.

## Resumen

- Lee el resumen antes de cualquier escritura.
- `POST /reservations/{id}/invoices` crea un documento cada vez; mantén `send` y `force` desactivados en los scripts.
- `GET .../download` devuelve el PDF; comprueba el tipo de archivo tras guardarlo.
- Procesa por lotes con pausas y un registro para que las nuevas ejecuciones no dupliquen.

Relacionado: [límites de peticiones y reintentos](/blog/hotel-api-rate-limits-retries-errors) y la [guía de factura en el check-out](/blog/send-invoice-to-guest-at-checkout) para el flujo desde el panel.
