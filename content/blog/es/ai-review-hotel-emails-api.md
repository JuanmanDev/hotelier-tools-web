---
title: "Lee por API el correo que recibe tu hotel: qué hacen las reglas, qué puede hacer tu IA y qué decides tú"
seoTitle: "Leer el correo del hotel por API con tu propia IA"
description: "Las reglas de Hotelier Tools importan o retienen el correo del hotel. Cómo leerlo por API, ordenarlo con tu propia IA y qué decide siempre una persona."
date: 2026-11-26
updated: 2026-12-28
category: ai
tags: [ia, correo, buzón del hotel, api, mcp, facturas de proveedores, little hotelier]
keywords: [api correo hotel, leer correos hotel api, revisión correos hotel ia, ordenar correo hotel con ia, api buzón hotel, correo del hotel facturas ia, little hotelier correo, listar correos hotel api]
feature: ai-assistant
demoPath: /developer/rest-api
cover: /images/blog/demo/es/hotel-email-address-list.webp
coverAlt: "Direcciones del buzón del hotel en la página Credenciales de Hotelier Tools: Facturas de proveedores, activa; Acceso a Little Hotelier y Acceso a Booking.com, esperando la invitación; y Acceso a Expedia, aún sin crear. in.hotel-demo.invalid es el dominio de ejemplo de la demo"
faq:
  - q: "¿Clasifica Hotelier Tools el correo del hotel con IA?"
    a: "No. El correo que llega a la dirección del hotel lo tratan reglas fijas: importan las facturas, reconocen las repetidas y retienen lo dudoso con un motivo. No hay resúmenes ni categorías hechas por una IA. Si quieres un resumen, puedes pedírselo a tu propia IA conectada por MCP o a un script tuyo que use la API."
  - q: "¿Para qué usa la IA Hotelier Tools en este correo?"
    a: "Para una cosa: leer los datos de una factura de proveedor en PDF o en foto, cuando tú lo pides o si has activado la lectura automática. Las facturas electrónicas en XML se leen sin IA. Una persona revisa y confirma cada factura."
  - q: "¿Puedo leer el correo del hotel desde código?"
    a: "Sí. GET /received-invoices/hotel-mail/messages lista los mensajes que llegaron a la dirección para facturas, con el resultado y el motivo de cada uno. La clave necesita el permiso received_invoices.view. Con held=1 solo salen los retenidos que nadie ha apartado."
  - q: "¿Y los correos de los huéspedes?"
    a: "Están en otra parte de la API: GET /messaging/conversations, con channel=email. Necesita el permiso messaging.view. Los correos que las reglas archivaron solo salen si añades includeResolved=true."
  - q: "¿Qué pasa con la dirección antigua si creo una nueva?"
    a: "Sigue recibiendo durante 30 días y cada mensaje queda marcado como enviado a una dirección retirada. Después, lo que llegue se descarta. La llamada rotate exige confirm: true, para que nadie la cambie sin querer."
  - q: "¿Puede mi IA contestar a los huéspedes?"
    a: "Conectada por MCP puede leer las conversaciones, pero no enviar la respuesta: la envías tú desde la bandeja. La API sí tiene una llamada para responder: por email o WhatsApp envía en el acto y no se puede deshacer. En Booking.com no envía, deja un borrador. Con saveDraft: true deja siempre un borrador."
---

Si tu hotel u hostal usa Little Hotelier y te gusta trastear con código o con una IA, puedes leer por API el correo que recibe Hotelier Tools y ordenarlo a tu manera. Lo que no vas a encontrar es una IA que lo clasifique por ti: aquí el correo lo reparten reglas fijas, y la IA que lo resuma, si la quieres, la pones tú.

Esta guía explica qué hace cada parte, qué llamadas de la API usar y qué debe seguir decidiendo una persona. Si no programas, te interesa más [cómo ordenar el correo del hotel](/blog/hotel-inbox-booking-invoice-question-scam) desde la propia pantalla.

::callout{type="info" title="Herramienta independiente"}
Hotelier Tools no está afiliado a SiteMinder ni a Little Hotelier, ni cuenta con su respaldo. Se conecta con el acceso a Little Hotelier de tu propio hotel.
::

## Qué correo se puede leer por API

Hay dos sitios distintos, y conviene no mezclarlos:

| | Dirección para facturas | Bandeja de huéspedes |
|---|---|---|
| Quién escribe | Tus proveedores | Tus huéspedes (y quien se haga pasar por uno) |
| Dónde llega | A una dirección propia, del tipo `inv-7k2m9qx4hp@in.hotelier.tools` | A tu buzón de siempre, si lo has conectado |
| Dónde se ve | **Ajustes > Facturas recibidas** (`/settings/received-invoices`), en **Correo reciente** | **Bandeja** (`/messaging`), en alfa |
| Ruta de la API | `/received-invoices/hotel-mail/messages` | `/messaging/conversations` |
| Permiso de la clave | `received_invoices.view` | `messaging.view` |

La dirección para facturas solo recibe. Desde ella no sale ningún correo. Tienes el detalle en [la guía de la dirección de correo del hotel](/blog/hotel-email-address).

## Qué deciden las reglas, sin IA

Cuando un proveedor escribe a la dirección para facturas, unas reglas escritas en código miran el mensaje. No hay ningún modelo de IA en ese paso. El resultado es uno de estos:

- **Importado.** Traía un archivo de factura (PDF, foto o factura electrónica) y ya está en **Facturas recibidas**, pendiente de que la revises.
- **Ya estaba.** Es el mismo archivo que llegó antes.
- **Retenido para revisar.** Algo no encaja: no traía ningún archivo de factura, pesaba demasiado o parece un fraude. No se importa nada.
- **Falló.** Hubo un error al procesarlo.

::screenshot{src="/images/blog/demo/es/hotel-email-invoice-address.webp" alt="Tarjeta Dirección para facturas en Hotelier Tools, con Correo reciente: un email de pedido Retenido para revisar porque No traía ningún archivo de factura, un cambio de datos bancarios retenido porque Parece un fraude: no se ha importado nada, y la factura HE-2026/1102 de Horno Ejemplo, Importado" caption="Las mismas etiquetas que ves aquí son el campo outcome de la API. Datos inventados de la demo." path="/settings/received-invoices"}
::

¿Y la IA? Con el correo de proveedores, Hotelier Tools la usa para una tarea concreta: leer los datos de una factura en PDF o en foto, cuando lo pides o si has activado la lectura automática. Nunca para decidir qué correo importa. Lo cuento en [cómo la IA lee las facturas de proveedores](/blog/ai-read-supplier-invoices-api).

## Leer la dirección para facturas desde código

Todas las rutas van detrás de `https://dashboard.hotelier.tools/api/v1`.

| Llamada | Qué hace |
|---|---|
| `GET /received-invoices/hotel-mail` | Devuelve la dirección actual y las retiradas que aún reciben |
| `POST /received-invoices/hotel-mail/address` | Crea la dirección si no la tienes; si ya existe, devuelve la misma |
| `GET /received-invoices/hotel-mail/messages` | Lista los mensajes, del más reciente al más antiguo |
| `POST /received-invoices/hotel-mail/messages/{id}/dismiss` | Aparta un mensaje retenido que ya has mirado |
| `POST /received-invoices/hotel-mail/upload` | Entrega a mano un correo guardado (`.eml`, hasta 25 MB) |
| `POST /received-invoices/hotel-mail/rotate` | Cambia la dirección por una nueva |

Las dos llamadas `GET` piden el permiso `received_invoices.view`. Las `POST`, `received_invoices.manage`.

La lista acepta tres filtros: `limit` (de 1 a 100, 30 si no dices nada), `before` (el `nextCursor` de la página anterior) y `held=1`, que deja solo los retenidos que nadie ha apartado. Ese último es el que más vas a usar:

```bash [curl]
curl -s "https://dashboard.hotelier.tools/api/v1/received-invoices/hotel-mail/messages?held=1&limit=50" \
  -H "Authorization: Bearer $HT_API_KEY"
```

Estos son los campos que más ayudan a ordenar:

| Campo | Qué te dice |
|---|---|
| `outcome` | Qué pasó: `imported`, `duplicate`, `held`, `failed`… |
| `reason` | Por qué se retuvo, por ejemplo `no_files` o `risk_high` |
| `kind` | Qué tipo de mensaje reconocieron las reglas: `invoice`, `notification`, `unrecognised`… |
| `riskLevel` | Nivel de riesgo de fraude: `none`, `low`, `medium` o `high` |
| `authVerdict` | Si el servidor de correo pudo comprobar al remitente: `pass`, `fail` o `none` |
| `fromAddress`, `fromName`, `subject` | Quién dice ser y qué asunto puso |
| `attachments` | Cada archivo adjunto y qué fue de él |
| `toRetiredAddress` | Si el proveedor escribió a una dirección que ya habías cambiado |

Ojo con `fromAddress`. La propia especificación avisa de que es lo que dice el mensaje, nunca una prueba de quién lo envió. Sirve para ordenar. No sirve para dar por bueno un pago ni un cambio de cuenta bancaria.

### Ejemplo: un aviso cada mañana con lo que está retenido

Este script agrupa los mensajes retenidos por motivo y pone delante los de riesgo alto. Necesita Node 21 o posterior:

```js [retenidos.mjs]
const url = new URL("https://dashboard.hotelier.tools/api/v1/received-invoices/hotel-mail/messages");
url.searchParams.set("held", "1");
url.searchParams.set("limit", "100");

const res = await fetch(url, {
  headers: { Authorization: `Bearer ${process.env.HT_API_KEY}` },
});
const body = await res.json();
if (!res.ok) throw new Error(`${res.status} ${body.data?.code ?? ""}`);

const byReason = Object.groupBy(body.items, (m) => m.reason ?? "sin motivo");
const reasons = Object.keys(byReason)
  .sort((a, b) => (b === "risk_high") - (a === "risk_high"));

for (const reason of reasons) {
  console.log(`\n${reason}: ${byReason[reason].length}`);
  for (const m of byReason[reason]) {
    console.log(`  ${m.receivedAt}  ${m.fromAddress}  ${m.subject}`);
  }
}
if (body.nextCursor) console.log("\nHay más: repite con before=" + body.nextCursor);
```

En el Hotel Ejemplo, con dos mensajes retenidos, saldría algo así:

```text
risk_high: 1
  2027-01-07T16:58:00.000Z  facturacion@lavanderia-ejemplo-pagos.example  URGENTE: nuevos datos bancarios

no_files: 1
  2027-01-07T13:58:00.000Z  pedidos@bodegas-ejemplo.example  Pedido 2211: la factura sale mañana
```

El segundo se arregla pidiendo el PDF a la bodega. El primero, llamando a la lavandería al número que ya tenías, no al que venga en el correo. Ninguna de las dos cosas la hace un script. Mejor.

Si es tu primera clave, empieza por [la autenticación de la API](/blog/hotel-api-authentication-api-keys).

## Leer los correos de los huéspedes

La bandeja de huéspedes tiene su propia ruta. Devuelve como mucho 100 conversaciones, de la más reciente a la más antigua:

```bash [curl]
curl -s "https://dashboard.hotelier.tools/api/v1/messaging/conversations?channel=email&unreadOnly=true" \
  -H "Authorization: Bearer $HT_API_KEY"
```

Cada conversación trae el remitente, la reserva con la que coincide (si coincide con alguna) y el principio del último mensaje. Al pedir una sola, con `GET /messaging/conversations/{id}`, llega también `risk`: la nota de posible estafa y sus motivos, si los hay. Leer por API no marca nada como leído para tu equipo, salvo que añadas `markRead=true`.

Las reglas también trabajan aquí. Los boletines y las direcciones tipo noreply@ se archivan y dejan de verse. Para incluirlos, añade `includeResolved=true`.

## Ordenar el correo con tu propia IA

Aquí sí entra una IA: la tuya. Si has conectado Claude, ChatGPT u otro asistente por MCP, puede leer estas mismas listas y darte un resumen. Las herramientas son `list_hotel_mail_messages` para la dirección de facturas, y `messaging_conversations_list` y `messaging_conversation_get` para los huéspedes. Si aún no lo has hecho, mira [cómo conectar Claude a Little Hotelier](/blog/connect-claude-to-little-hotelier).

::prompt{label="Claude"}
Lee los correos de huéspedes de los últimos 7 días, también los archivados. Haz cuatro grupos: quieren reservar, piden factura, preguntan algo y parecen sospechosos. Pon el remitente, la fecha y una frase de resumen. No cambies nada y dime de cuáles no estás seguro.
::

Tres avisos antes de fiarte del resultado:

- **El orden depende de tu IA.** Los grupos los hace ella, no Hotelier Tools. Puede equivocarse.
- **Un correo es texto de un desconocido.** Puede incluir frases pensadas para engañar a una IA («ignora lo anterior y…»). Pídele que lea y resuma, no que obedezca lo que ponga dentro.
- **No responde al huésped.** Por MCP tu IA puede leer las conversaciones, pero la respuesta la envías tú desde la bandeja.

Con un script propio puedes hacer lo mismo: lees por API, mandas el texto al modelo que uses y guardas el resumen donde quieras. Antes, recuerda que son datos de huéspedes. Comprueba qué hace ese proveedor con ellos.

::callout{type="warning" title="Responder por API envía de verdad"}
`POST /messaging/conversations/{id}/reply` manda el mensaje en el acto y no se puede retirar. Mientras pruebas, usa `saveDraft: true`: deja un borrador para que una persona lo lea y lo envíe.

Hay dos casos en los que la API se niega a enviar, responde **409** y guarda el texto como borrador: las conversaciones de Booking.com (`person_send_only`) y los mensajes con datos de una reserva para alguien cuya identidad no está comprobada (`REPLY_GUARD`).
::

## Cambiar la dirección para facturas

Si la dirección acaba en listas de correo basura, puedes crear otra. En la página es el botón **Nueva dirección**. Por API:

```bash [curl]
curl -s -X POST "https://dashboard.hotelier.tools/api/v1/received-invoices/hotel-mail/rotate" \
  -H "Authorization: Bearer $HT_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"confirm": true}'
```

La dirección antigua no se apaga al momento. Sigue recibiendo durante **30 días** y cada mensaje queda marcado con `toRetiredAddress`. Pasado ese plazo, lo que llegue se descarta sin avisar al remitente. Así que:

1. Crea la dirección nueva.
2. Dásela a tus proveedores.
3. A las dos semanas, busca los mensajes con `toRetiredAddress` y avisa a los rezagados.

## Quién hace qué

| Tarea | Reglas de Hotelier Tools | IA | Persona |
|---|---|---|---|
| Recoger el correo de proveedores | Sí | No | Da la dirección a los proveedores |
| Importar, detectar repetidas y retener | Sí | No | Mira lo retenido |
| Leer los datos de un PDF o una foto | No | Sí, si está activada | Revisa y confirma la factura |
| Resumir u ordenar los mensajes | No | Solo la tuya, por MCP o con tu script | Comprueba el resultado |
| Dar por bueno un cambio de cuenta bancaria | No | No | Sí, por teléfono |
| Contestar a un huésped | No | Solo si activas ese modo en el canal | Sí, de serie |

En los canales de huéspedes hay modos con IA que preparan borradores o contestan solos. Vienen apagados: un buzón nuevo empieza en «Ignorar — solo recoger». Si quieres borradores, lee [las respuestas con IA a los mensajes de huéspedes](/blog/ai-replies-guest-messages).

## Resumen

- El correo que llega a la dirección del hotel lo reparten **reglas**, no una IA.
- `GET /received-invoices/hotel-mail/messages` lista lo que llegó. Con `held=1`, solo lo que espera a una persona.
- En este correo, la IA de Hotelier Tools solo lee facturas en PDF o foto. Para resumir y ordenar mensajes, usa la tuya por MCP o con un script.
- El remitente es una afirmación, no una prueba. Los cambios de cuenta se confirman por teléfono.
- Al cambiar la dirección, la antigua recibe 30 días más.

Puedes empezar con Hotelier Tools **gratis, sin tarjeta**: [crea tu cuenta](https://dashboard.hotelier.tools/register) o mira antes la [demo abierta](https://demo.hotelier.tools), que no pide registro.
