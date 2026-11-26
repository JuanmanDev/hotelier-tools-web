---
title: "Revisión con IA de los correos que recibe tu hotel: buzón del hotel, API y qué comprobar tú mismo"
seoTitle: "Revisión con IA de correos del hotel: buzón y API (2026)"
description: "Cómo funciona el buzón del hotel en Hotelier Tools, cómo la IA clasifica el correo, cómo leer mensajes por la API y qué debe decidir una persona."
date: 2026-11-26
category: ai
tags: [ia, correo, buzón del hotel, operaciones, api, automatización, operaciones del hotel]
keywords: [revisión correos hotel ia, api buzón hotel, clasificación correos hotel ia, automatización bandeja de entrada hotel, listar correos hotel api, correo del hotel facturas ia, correos que recibes hotelier tools]
feature: ai-assistant
demoPath: /developer/rest-api
cover: /images/blog/demo/en/hotel-email-address-list.webp
coverAlt: "Lista de direcciones de correo del hotel en Hotelier Tools con las direcciones que reciben el correo de proveedores y del equipo, cada una con su estado y un menú de acciones"
faq:
  - q: "¿Qué es el buzón del hotel en Hotelier Tools?"
    a: "Una dirección dedicada a tu alojamiento que recibe facturas de proveedores y otro correo. Hotelier Tools lista los mensajes mediante su API y su panel, y cada mensaje recibe un resultado como importado, duplicado o retenido."
  - q: "¿Qué hace la revisión de un correo con IA?"
    a: "Lee el mensaje y ofrece un resumen y una categoría sugerida, para que el equipo vea primero el correo importante. Una persona sigue decidiendo qué se hace con él."
  - q: "¿Puedo leer el correo del hotel desde código?"
    a: "Sí. GET /received-invoices/hotel-mail/messages lista los mensajes recibidos, con paginación mediante nextCursor. La clave necesita received_invoices.view."
  - q: "¿Puedo cambiar la dirección de correo del hotel?"
    a: "Sí, con POST /received-invoices/hotel-mail/rotate. Es una escritura, y los proveedores que sigan usando la dirección anterior dejarán de llegar a tu buzón, así que avisa antes al equipo y a tus proveedores."
  - q: "¿La IA responde a estos correos automáticamente?"
    a: "No. La revisión y las sugerencias no son respuestas. Enviar correo a proveedores o huéspedes es una acción aparte que aprueba una persona."
---

Un hotel recibe más correo del que nadie quiere leer: facturas de proveedores, avisos de reservas, preguntas de empresas que quieren venderte algo y alguna urgencia real de vez en cuando. Hotelier Tools da a cada alojamiento su propia dirección de recepción, lee con IA lo que llega y pone el buzón a disposición a través del panel y de la API. Esta guía explica cómo encajan las piezas, cómo leer el correo desde código y dónde sigue teniendo que decidir una persona.

Configuración relacionada: [la guía de la dirección de correo del hotel](/blog/hotel-email-address) y [facturas de proveedores por correo](/blog/supplier-invoices-by-email).

## Tres partes

1. **La dirección.** Una dirección propia del alojamiento que das a proveedores y a quienes envían facturas. Es una dirección de recepción, así que la usas para el correo entrante.
2. **El buzón.** Una lista de los mensajes que han llegado, con su estado y el proveedor o remitente del que vienen.
3. **La revisión con IA.** Para el correo del equipo, el sistema lee cada mensaje y ofrece un resumen corto y una categoría sugerida. La categoría te ayuda a ordenar; no actúa.

## Leer el buzón desde código

Las rutas del buzón del hotel están bajo `received-invoices/hotel-mail` en la especificación y necesitan `received_invoices.view`.

| Llamada | Qué hace |
|---|---|
| `GET /received-invoices/hotel-mail` | Devuelve la dirección del alojamiento, si está configurada y si se retiró una anterior |
| `POST /received-invoices/hotel-mail/address` | Crea la dirección del alojamiento |
| `GET /received-invoices/hotel-mail/messages` | Lista los mensajes recibidos, del más reciente al más antiguo, con los filtros `limit` (hasta 100), `before` y `held` y un `nextCursor` para paginar |
| `POST /received-invoices/hotel-mail/rotate` | Sustituye la dirección (ver más abajo) |

Cada mensaje tiene los campos `receivedAt`, `source`, `purpose` (`inv`, `lh`, `bk` o `ex`), `fromAddress`, `fromName`, `subject`, `kind`, `outcome` (`imported`, `duplicate`, `held`, `failed`, `accepted`, `read` o `forwarded`) y un `reason` cuando procede.

```bash [curl]
curl -s "https://dashboard.hotelier.tools/api/v1/received-invoices/hotel-mail/messages?limit=30"   -H "Authorization: Bearer $HT_API_KEY"
```

El campo `fromAddress` es, en palabras de la propia especificación, "una afirmación, nunca una prueba de quién lo envió". Un mensaje puede mostrar el nombre de un proveedor y venir de cualquiera. Usa el remitente solo para ordenar el correo, nunca para decidir que un pago o un cambio bancario es auténtico.

Un pequeño script de clasificación puede agrupar por remitente la última página de mensajes, para que el equipo vea primero las fuentes más grandes:

```js [triage.mjs]
const res = await fetch(
  "https://dashboard.hotelier.tools/api/v1/received-invoices/hotel-mail/messages?limit=100",
  { headers: { Authorization: `Bearer ${process.env.HT_API_KEY}` } }
);
const body = await res.json();
if (!res.ok) throw new Error(`${res.status} ${body.data?.code ?? ""}`);

const bySender = new Map();
for (const m of body.items) {
  const key = m.fromAddress ?? "unknown";
  bySender.set(key, (bySender.get(key) ?? 0) + 1);
}
console.log([...bySender].sort((a, b) => b[1] - a[1]).slice(0, 10));
if (body.nextCursor) console.log("More pages: pass before=" + body.nextCursor);
```

## Para qué sirve bien la revisión con IA

- **Ordenar.** Las facturas, los avisos de reservas y el spam acaban en montones distintos.
- **Resúmenes.** Un correo largo de un proveedor se convierte en dos líneas.
- **Detectar urgencias.** Un mensaje sobre un pago fallido o una carretera cortada puede subir al primer puesto.

Para lo que no sirve: decidir por ti. Un resumen puede ser erróneo, y una categoría sugerida es una suposición. Mantén el mensaje original a un clic de distancia.

::callout{type="note" title="Revisar no es responder"}
La revisión con IA nunca envía un mensaje. Responder a un proveedor o a un huésped es una acción aparte que inicia y comprueba una persona.
::

## Cambiar la dirección

El endpoint rotate genera una dirección nueva. Cualquier proveedor que siga usando la anterior dejará de llegar a tu buzón, así que trátalo como cambiar tu dirección postal:

1. Avisa primero al equipo.
2. Da la dirección nueva a tus principales proveedores y a quienes envían facturas.
3. Haz la rotación solo cuando el paso 2 esté en marcha, y conserva la dirección antigua un tiempo si puedes.

## Quién hace qué

| Tarea | IA | Persona |
|---|---|---|
| Recoger el correo entrante | Sí | Compartir la dirección |
| Resumir y categorizar | Sí | Revisar lo importante |
| Decidir qué hacer | No | Sí |
| Responder a un proveedor o huésped | No | Sí |
| Cambiar la dirección | No | Sí |

## Resumen

- Cada alojamiento tiene una dirección de recepción; el correo llega a un único buzón.
- La API lista direcciones y mensajes; consulta la especificación para ver las rutas y permisos exactos.
- La IA ofrece resúmenes y categorías solo como sugerencias.
- Las respuestas y los cambios de dirección son decisiones de las personas.

Siguiente: [cómo la IA lee las facturas de proveedores](/blog/ai-read-supplier-invoices-api), o [autenticación de la API](/blog/hotel-api-authentication-api-keys) para configurar tu clave.
