---
title: "Conecta n8n a Little Hotelier: tres recetas para recepción con una clave de solo lectura"
seoTitle: "Conectar n8n a Little Hotelier: tres recetas para recepción"
description: "Conecta n8n a Little Hotelier con la API de Hotelier Tools: clave de solo lectura, prueba, tres recetas con código y opciones si no sabes programar."
date: 2026-11-26
updated: 2026-12-28
category: api
tags: [n8n, mcp, api, automatización, little hotelier, integraciones, recepción, sin código]
keywords: [n8n little hotelier, conectar n8n pms hotel, n8n little hotelier api, automatizar recepción hotel n8n, integración n8n little hotelier, n8n servidor mcp hotel, clave api solo lectura hotel, n8n mcp client tool]
feature: automations
demoPath: /daily/departures
cover: /images/blog/demo/es/daily-lists-departures.webp
coverAlt: "Listados del día en Hotelier Tools, pestaña Salidas del 7 de noviembre de 2026: dos huéspedes de demostración, los dos con la etiqueta Sin factura y uno de ellos sin habitación asignada"
faq:
  - q: "¿Puede n8n conectarse directamente a Little Hotelier?"
    a: "No hemos encontrado una API pública de Little Hotelier que un alojamiento pueda usar para sus propias reservas. n8n se conecta a la API o al servidor MCP de Hotelier Tools con tu clave, y Hotelier Tools lee tu alojamiento en Little Hotelier."
  - q: "¿Hay un nodo oficial de Little Hotelier o de Hotelier Tools para n8n?"
    a: "De Hotelier Tools, no. Se usa el nodo HTTP Request que n8n trae de serie, con una credencial Header Auth. No es una integración oficial de n8n ni de Little Hotelier."
  - q: "¿Puede n8n cambiar algo en mi Little Hotelier?"
    a: "Con una clave de solo lectura, no: cualquier intento de cambio recibe un error 403 con el código key_read_only. Con una clave de acceso completo sí podría, así que para informes elige siempre Solo lectura."
  - q: "¿Dónde pongo la clave de API en n8n?"
    a: "En una credencial Header Auth, con el nombre Authorization y el valor Bearer seguido de tu clave htk_. Todos los nodos usan esa credencial, así que si cambias la clave la actualizas en un solo sitio."
  - q: "¿Necesito inteligencia artificial para estas recetas?"
    a: "No. Las tres recetas leen datos, filtran una lista y mandan un email. La IA solo entra si conectas un agente por MCP, y es opcional."
  - q: "¿Y si no sé programar?"
    a: "Mira antes los Listados del día y las Comprobaciones automáticas de Hotelier Tools, que cubren buena parte sin montar nada. Si aun así quieres n8n, el único código es un bloque para copiar y pegar en cada receta."
---

Para conectar n8n a Little Hotelier necesitas un intermediario: Hotelier Tools lee las reservas de tu hotel en Little Hotelier y se las da a n8n por una API. En esta guía lo montas con una clave que solo puede leer y tres recetas que una recepción pequeña usa de verdad: llegadas sin habitación, saldos por cobrar y salidas sin factura.

La escena es conocida. Son las ocho, hay dos personas en el mostrador, suena el teléfono, y la reserva de las once no tiene habitación asignada. El dato estaba en Little Hotelier desde ayer. Nadie lo miró, porque nadie tiene como oficio mirar una pantalla por si acaso. n8n sí: es un programa que hace una tarea a una hora fija y te manda el resultado.

¿Prefieres no tocar nada técnico? Más abajo tienes una sección para ti: hay formas de resolver casi todo esto sin n8n.

## Lo que necesitas antes de empezar

- **Little Hotelier conectado a Hotelier Tools**, en **Credenciales**.
- **Una cuenta de n8n**, en su nube o en tu propio servidor.
- **Permiso para crear claves** en Hotelier Tools. El propietario lo tiene.
- **Un nodo de correo** en n8n que ya puedas usar, como Send Email, Gmail u Outlook.

A mano se hace así: abres Little Hotelier, filtras las llegadas, entras en las dudosas y miras el saldo de cada una. Funciona. El fallo no es de Little Hotelier, es que depende de que alguien se acuerde. Y a fecha de diciembre de 2026 no hemos encontrado una API pública que un hotel pueda usar con sus propias reservas; te lo contamos en [¿tiene Little Hotelier una API?](/blog/little-hotelier-api).

## Paso 1: crea una clave de solo lectura

1. En Hotelier Tools, abre **API y MCP > Claves API** (`/developer/api-keys`).
2. En **Generar una clave nueva**, escribe un nombre que reconozcas dentro de un año: `n8n recepción`.
3. En **Qué puede hacer**, elige **Solo lectura**.
4. En **Caduca a los**, elige **365 días** si el flujo va a correr a diario. Apunta la fecha en tu calendario: la clave no se renueva sola.
5. Pulsa **Generar clave** y cópiala. No se vuelve a mostrar.

¿Por qué solo lectura? Porque un informe no necesita permiso para cambiar nada. Si alguien copia la clave, o si un día pegas en n8n un flujo que has encontrado por ahí, un intento de cambio choca con un error 403 (`key_read_only`).

Dos cosas más sobre esa clave. Vale para **un solo alojamiento**: si llevas dos, crea dos claves. Y ve lo que ve la persona que la creó, así que sigue siendo delicada: da acceso a nombres de huéspedes e importes. No la mandes por WhatsApp ni la pegues en una nota.

## Paso 2: guarda la clave en n8n y prueba la conexión

1. En n8n, crea una credencial de tipo **Header Auth** y llámala `Hotelier Tools`.
2. En el nombre de la cabecera escribe `Authorization`.
3. En el valor escribe `Bearer htk_TU_CLAVE`, con un espacio después de `Bearer`.
4. En un flujo nuevo, añade un nodo **HTTP Request** con estos datos:

| Ajuste | Valor |
|---|---|
| Method | GET |
| URL | `https://dashboard.hotelier.tools/api/v1/account/context` |
| Authentication | Generic Credential Type > Header Auth > `Hotelier Tools` |

Ejecútalo. Si responde, ya estáis hablando. Si sale un **401**, revisa la cabecera: mira primero si falta la palabra `Bearer` o el espacio.

## La llamada que sirve para las tres recetas

Las tres recetas usan la misma dirección y solo cambian el día:

`GET https://dashboard.hotelier.tools/api/v1/daily/day?date=2027-01-15`

Devuelve el día completo dentro de `data`: `arrivals` (llegadas), `departures` (salidas), `inHouse` (quien sigue alojado) y `housekeeping` (limpieza). Son los mismos datos que ves en **Listados del día** (`/daily`), así que puedes comparar el email con la pantalla. Las reservas canceladas no aparecen.

::screenshot{src="/images/blog/demo/es/daily-lists-arrivals.webp" alt="Listados del día en Hotelier Tools, pestaña Llegadas del 7 de noviembre de 2026, con dos huéspedes de demostración, su habitación, la hora de llegada, el importe pendiente y la etiqueta Pendiente de cobro en uno de ellos" caption="Lo que n8n recibe es esto mismo, sin la pantalla. Compara los dos la primera vez." path="/daily/arrivals"}
::

Cada receta tiene cuatro nodos, siempre en este orden:

1. **Schedule Trigger**, con la hora a la que quieres el email.
2. **HTTP Request**, con la credencial `Hotelier Tools`, la dirección de arriba sin la parte de `?date=` y, en **Send Query Parameters**, un parámetro llamado `date`. Su valor se escribe como expresión, no como texto fijo.
3. **Code**, en modo **Run Once for All Items**, con el bloque de la receta.
4. **Send Email**, con `{{ $json.asunto }}` en el asunto y `{{ $json.texto }}` en el texto.

Antes de seguir, abre los ajustes del flujo y pon la zona horaria de tu hotel en **Timezone**. Si no, «mañana» puede ser el día de otra ciudad.

## Tres recetas útiles para recepción

### Receta 1: llegadas de mañana sin habitación asignada

**Cuándo:** cada tarde a las 18:00. **Valor de `date`:** `{{ $now.plus({ days: 1 }).toFormat('yyyy-MM-dd') }}`

```js [Code: llegadas sin habitación]
const dia = $input.first().json.data;
const filas = dia.arrivals.filter(r => r.flags.includes('no_room'));

const lineas = filas.map(r =>
  `- ${r.guestName} | ${r.roomTypes.join(', ') || 'tipo sin leer'} | ${r.bookingReference}`);

return [{ json: {
  asunto: `Llegadas sin habitación (${dia.date}): ${filas.length}`,
  texto: filas.length
    ? `Asigna estas habitaciones en Little Hotelier:\n\n${lineas.join('\n')}`
    : `Todas las llegadas del ${dia.date} tienen habitación.`,
} }];
```

El email, con huéspedes inventados, queda así:

> **Llegadas sin habitación (2027-01-15): 2**
>
> Asigna estas habitaciones en Little Hotelier:
>
> - Marino, Onur | Doble estándar | EJEMPLO-1042
> - Vidal, Clara | Individual | EJEMPLO-1057

Una reserva de tres habitaciones con una sola sin asignar también sale. Es a propósito.

### Receta 2: salidas de hoy con saldo pendiente

**Cuándo:** cada mañana a las 07:30. **Valor de `date`:** `{{ $now.toFormat('yyyy-MM-dd') }}`

```js [Code: saldos pendientes]
const dia = $input.first().json.data;
const importe = n => (n === null
  ? 'importe sin leer'
  : `${n.toFixed(2).replace('.', ',')} ${dia.currency ?? ''}`.trim());

const filas = dia.departures.filter(r => r.flags.includes('unpaid'));
const sinLeer = dia.departures.filter(
  r => r.balanceDue === null && !r.flags.includes('unpaid'));

const lineas = filas.map(r =>
  `- Hab. ${r.rooms.join(', ') || 'sin asignar'} | ${r.guestName} | ${importe(r.balanceDue)}`);
const aviso = sinLeer.length
  ? `\n\nSaldo sin leer en ${sinLeer.length} salida(s): míralas a mano.` : '';

return [{ json: {
  asunto: `Por cobrar antes de la salida (${dia.date}): ${filas.length}`,
  texto: (filas.length
    ? lineas.join('\n')
    : 'Ninguna salida de hoy con saldo pendiente.') + aviso,
} }];
```

Fíjate en `sinLeer`. Si la API no pudo leer un saldo, devuelve `null`. Eso significa «no lo sé», no «cero». Un informe que confunde las dos cosas es peor que no tener informe.

¿Lo prefieres a la llegada? Cambia `dia.departures` por `dia.arrivals` en las dos líneas, y el texto del asunto.

### Receta 3: salidas de ayer sin factura

**Cuándo:** cada mañana a las 09:00. **Valor de `date`:** `{{ $now.minus({ days: 1 }).toFormat('yyyy-MM-dd') }}`

```js [Code: salidas sin factura]
const dia = $input.first().json.data;
const sinFactura = dia.departures.filter(r => r.invoiceStatus === 'not_invoiced');
const sinDato = dia.departures.filter(r => r.invoiceStatus === 'unknown');

const linea = r => `- ${r.guestName} | ${r.bookingReference}`;
const partes = [];
if (sinFactura.length) partes.push(`Sin factura:\n${sinFactura.map(linea).join('\n')}`);
if (sinDato.length) partes.push(`Sin dato, míralas a mano:\n${sinDato.map(linea).join('\n')}`);

return [{ json: {
  asunto: `Salidas de ayer sin factura (${dia.date}): ${sinFactura.length}`,
  texto: partes.join('\n\n') || 'Todas las salidas de ayer tienen factura.',
} }];
```

La receta avisa, pero no factura. Con una clave de solo lectura no podría, y está bien así: una factura con el dato equivocado cuesta más de arreglar que de emitir. Para emitir las que falten, mira [cómo generar las facturas de un mes de una vez](/blog/download-all-little-hotelier-invoices).

La página **Errores** de Hotelier Tools, la que explica por qué no se pudo emitir cada factura, no se puede leer por ahora desde la API v1. Esa se mira en la pantalla.

### Por qué conviene mandar el email aunque salga cero

Las tres recetas escriben también cuando no hay nada que hacer. Un email que dice «0» confirma que el flujo funciona. Si solo escribe cuando hay problemas, el silencio puede querer decir dos cosas, y una de ellas es que lleva una semana roto.

## Si no sabes programar

Tienes tres caminos, de menos a más trabajo.

**1. Usa lo que ya está hecho.** En Hotelier Tools, **Listados del día** (`/daily`) enseña llegadas, salidas, alojados y limpieza de cualquier día, y se imprime entero. Las **Comprobaciones automáticas** revisan las reservas próximas y avisan por email de lo que falta, como una habitación sin asignar o un pago pendiente. Están en beta. Para muchas recepciones es suficiente: mira [los listados diarios](/blog/little-hotelier-daily-lists) y [la lista de tareas de recepción](/blog/hotel-front-desk-checklist-automation).

**2. Pregúntaselo a una IA.** El **Chat IA** de Hotelier Tools (beta) entiende «¿quién llega mañana sin habitación?». También puedes [conectar Gemini, Grok o Codex](/blog/connect-gemini-grok-codex-to-little-hotelier). Es cómodo para dudas sueltas, pero tienes que acordarte de preguntar.

**3. Pide que te lo monten.** Copia este encargo y dáselo a tu informático, a tu sobrina o a tu asistente de IA:

::prompt{label="Encargo para quien te lo monte"}
Necesito un flujo de n8n con cuatro nodos: Schedule Trigger cada día a las 18:00 (zona horaria de mi hotel), HTTP Request GET a https://dashboard.hotelier.tools/api/v1/daily/day con el parámetro date en la fecha de mañana (AAAA-MM-DD), Code y Send Email. La clave va en una credencial Header Auth, nunca en el nodo, y es de solo lectura. El nodo Code lee data.arrivals, se queda con las reservas cuyo campo flags contiene "no_room" y escribe un email en español con el nombre, el tipo de habitación y la referencia. Tiene que enviarse aunque haya cero. Si falla, quiero recibir un aviso.
::

No pongas la clave en el encargo. Créala tú y escríbela tú en la credencial de n8n. Si no puedes, crea una para esa persona y pulsa **Revocar** cuando termine.

## Conectar un agente de n8n por MCP

Las recetas de arriba hacen siempre lo mismo. Si quieres un agente que elija qué consultar según la pregunta, n8n tiene el nodo **MCP Client Tool**. MCP es una forma estándar de dar herramientas a una IA.

| | API con HTTP Request | MCP con un agente |
|---|---|---|
| Sirve para | Informes a una hora fija | Preguntas que cambian cada vez |
| Quién decide la llamada | Tú | El agente |
| Resultado | Siempre la misma lista | Puede variar |
| Necesita IA | No | Sí, con tu propio modelo en n8n |

Los ajustes son estos:

- **Endpoint:** `https://dashboard.hotelier.tools/api/mcp`
- **Server Transport:** HTTP Streamable
- **Authentication:** Bearer Auth, con tu clave `htk_`
- **Tools to Include:** elige **Selected** y marca solo las que leen

::callout{type="warning" title="Por MCP no hay tarjeta de aprobación"}
Dentro del panel de Hotelier Tools, un cambio espera a que una persona lo apruebe. Por MCP, una herramienta que escribe se ejecuta en cuanto el agente la llama. Usa la clave de solo lectura también aquí: así, aunque el agente se equivoque, no puede cambiar nada.
::

La conexión MCP está en beta. En [la lista de herramientas MCP](/blog/hotelier-tools-mcp-tools-list) ves qué hace cada una.

## Reintentos, errores y datos de tus huéspedes

En el nodo HTTP Request, abre **Settings**:

- **Retry On Fail:** actívalo con 3 intentos. n8n espera como máximo 5 segundos entre uno y otro, así que arregla un tropiezo, no una caída larga.
- **On Error:** deja **Stop Workflow**. Un flujo que sigue adelante sin datos acaba enviando un «todo bien» falso.

Crea también un flujo que empiece con **Error Trigger** y te escriba, y elígelo como flujo de error en los ajustes de cada receta.

| Error | Qué suele ser | Qué haces |
|---|---|---|
| 401 | Clave mal copiada, caducada o revocada | Crea otra y cambia la credencial |
| 403 `permission_denied` | A la clave le falta un permiso | Revisa el rol de quien la creó |
| 409 `lh_not_connected` | Little Hotelier no está conectado | Conéctalo en **Credenciales** |
| 423 `lh_frozen` | Acceso en pausa tras inicios de sesión fallidos | Revisa el acceso en **Credenciales** antes de repetir |
| 429 | Más de 100 llamadas en un minuto desde tu IP | Separa los flujos |
| 502 `lh_unavailable` | Little Hotelier no ha respondido | Vuelve a probar en un rato |

El código exacto está en `data.code`, dentro de la respuesta. Hay más detalle en [la guía de límites y reintentos](/blog/hotel-api-rate-limits-retries-errors).

Y los datos: n8n guarda lo que pasa por cada flujo, y aquí pasan nombres e importes. En los ajustes del flujo, pon **Save successful production executions** en **Do not save**. Envía los emails solo a direcciones del hotel.

## Límites que conviene saber

- **n8n pregunta, no recibe avisos.** Hotelier Tools todavía no avisa a otros programas cuando entra una reserva. Por eso las recetas van por horario.
- **Las recetas usan los campos documentados de la API, pero no las hemos ejecutado en un n8n real.** Pulsa **Execute workflow** y compara el resultado con **Listados del día** antes de publicarlas. Los nombres de los ajustes cambian un poco entre versiones de n8n.
- **La lectura puede tener unos minutos.** El día se guarda un momento para no preguntar a Little Hotelier en cada llamada.
- **El portal para desarrolladores está en alfa.** Puede cambiar.
- **No hay nodo ni plantilla oficial** en el catálogo de n8n.

::callout{type="info" title="Herramienta independiente"}
Hotelier Tools es un producto independiente. No está afiliado a SiteMinder, a Little Hotelier ni a n8n, ni cuenta con su respaldo.
::

Puedes empezar con Hotelier Tools **gratis, sin tarjeta**: [crea tu cuenta](https://dashboard.hotelier.tools/register) o mira antes la [demo abierta](https://demo.hotelier.tools), que no pide registro.

## Resumen

- Crea una clave en **API y MCP > Claves API** con **Solo lectura** y guárdala en una credencial Header Auth de n8n.
- Una sola llamada, `GET /daily/day`, te da las llegadas, las salidas y los saldos de un día.
- Tres recetas: llegadas sin habitación, saldos de hoy y salidas de ayer sin factura.
- `null` y `unknown` significan «no lo sé». Trátalos aparte.
- Si no sabes programar, empieza por **Listados del día** y **Comprobaciones automáticas**.
- Por MCP, clave de solo lectura y herramientas elegidas a mano.

Siguiente paso: [el email diario con las llegadas de mañana](/blog/n8n-daily-arrivals-email-little-hotelier), explicado nodo a nodo.
