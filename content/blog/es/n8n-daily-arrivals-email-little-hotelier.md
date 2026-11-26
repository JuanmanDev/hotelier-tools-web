---
title: "Flujo de n8n: recibe por correo las llegadas de mañana de Little Hotelier cada mañana (con el código)"
seoTitle: "n8n + Little Hotelier: correo diario de llegadas (2026)"
description: "Crea un flujo de n8n que llama cada mañana a la API de Hotelier Tools, filtra las llegadas de mañana y las envía a recepción. Guía nodo a nodo con código."
date: 2026-11-26
category: api
tags: [n8n, automatización, flujo de trabajo, little hotelier, api, llegadas, recepción, sin código]
keywords: [n8n little hotelier, automatización hotel n8n, automatización little hotelier n8n, flujo n8n api hotel, correo diario de llegadas hotel, n8n http request api hotel, automatización recepción hotel n8n, hotelier tools n8n]
feature: automations
demoPath: /developer/rest-api
cover: /images/blog/demo/en/daily-lists-arrivals.webp
coverAlt: "Lista diaria de llegadas en Hotelier Tools con los huéspedes que hacen el check-in hoy, sus tipos de habitación y etiquetas de estado"
faq:
  - q: "¿Necesito escribir código para usar n8n con Little Hotelier?"
    a: "No mucho. El nodo HTTP Request hace la llamada a la API sin código. Este flujo usa un nodo Code corto para el filtro, que también puedes hacer con los nodos If y Filter integrados de n8n."
  - q: "¿A qué endpoint de la API llama el flujo?"
    a: "A GET /reservations con startDate y endDate establecidos en mañana, más status=confirmed. Necesita el permiso reservations.view en la clave."
  - q: "¿Dónde guardo la clave de API en n8n?"
    a: "En una credencial de n8n de tipo Header Auth, con el nombre Authorization y el valor Bearer seguido de tu clave htk_. No escribas la clave en el propio nodo, porque el nodo lo ve cualquiera que pueda editar el flujo."
  - q: "¿El flujo enviará mensajes a los huéspedes?"
    a: "No en esta versión. Solo lee reservas y envía un correo a tu equipo. Añadir un mensaje a los huéspedes es un paso aparte que necesita su propia aprobación."
  - q: "¿Y si la llamada a la API falla a las 7 de la mañana?"
    a: "Activa Retry On Fail en el nodo HTTP Request con una espera corta y añade una rama de error que te envíe por correo el código del error. Un flujo que falla en silencio es peor que uno que llega tarde."
---

La mayoría de las recepciones empiezan el día con la misma pregunta: quién llega hoy o mañana y qué necesita. Este tutorial crea un flujo en [n8n](https://n8n.io) que consulta cada mañana la API de Hotelier Tools, se queda con las llegadas confirmadas de mañana y envía la lista por correo al equipo. Lleva unos 20 minutos, usa solo el endpoint de reservas y funciona sin que abras el panel.

Necesitas una instancia de n8n (en la nube o alojada por ti), una clave de API de Hotelier Tools con `reservations.view` y un nodo de correo que ya uses. Para la clave, sigue [autenticación de la API](/blog/hotel-api-authentication-api-keys).

## Qué hace el flujo

1. **Schedule Trigger** se activa a las 07:00 cada día.
2. **HTTP Request** llama a `GET /reservations` para mañana con `status=confirmed`.
3. **Code** conserva solo las filas cuyo check-in es mañana y da formato a una lista corta.
4. **Send Email** envía la lista por correo a recepción.

## Paso 1: guarda la clave como credencial

1. En n8n, abre **Credentials, Create credential** y elige **Header Auth**.
2. Nombre: `Hotelier Tools`.
3. Nombre de la cabecera: `Authorization`.
4. Valor de la cabecera: `Bearer htk_YOUR_KEY`.

Guardar la clave como credencial la mantiene fuera del nodo, fuera de los flujos exportados y fuera de los registros que ven las personas al editar el flujo.

## Paso 2: la programación

Añade un **Schedule Trigger** con la regla "todos los días a las 07:00" en la zona horaria de tu hotel. Configura también la zona horaria del flujo en sus ajustes, para que las 07:00 sean la hora local.

## Paso 3: el nodo HTTP Request

Añade un nodo **HTTP Request** después del disparador:

| Ajuste | Valor |
|---|---|
| Method | GET |
| URL | `https://dashboard.hotelier.tools/api/v1/reservations` |
| Authentication | Generic Credential Type, luego Header Auth, luego **Hotelier Tools** |
| Send Query Parameters | On |
| `startDate` | `{{ $now.plus({ days: 1 }).toFormat('yyyy-MM-dd') }}` |
| `endDate` | `{{ $now.plus({ days: 2 }).toFormat('yyyy-MM-dd') }}` |
| `status` | `confirmed` |
| `limit` | `100` |

En **Settings** de este nodo, activa **Retry On Fail** con tres intentos y una espera de 60 segundos. Así un pequeño fallo momentáneo de Little Hotelier no detiene el correo de la mañana.

Ejecuta el nodo una vez. La salida tiene los campos `success`, `count` y `data`, y las reservas están en `data`. Cada reserva tiene `guestName`, `status`, `checkIn`, `checkOut`, `roomType` y `totalAmount`. Revisa tu propia salida, porque el esquema dice que su forma puede variar.

::screenshot{src="/images/blog/demo/en/daily-lists-arrivals.webp" alt="Lista diaria de llegadas en Hotelier Tools con nombres de huéspedes, tipos de habitación y etiquetas de estado de los huéspedes que hacen el check-in hoy" caption="Las mismas llegadas que enviarás por correo desde n8n, mostradas en el panel para que puedas comparar los totales de un día." path="/daily-lists"}
::

## Paso 4: filtra en un nodo Code

Añade un nodo **Code** en modo "Run Once for All Items" y pega esto:

```js [Code node]
// Keep only reservations whose check-in is tomorrow, and build one text line per guest.
const tomorrow = $now.plus({ days: 1 }).toFormat('yyyy-MM-dd');
const rows = ($input.first().json.data ?? []).filter(r => r.checkIn === tomorrow);

const lines = rows
  .sort((a, b) => String(a.roomType ?? '').localeCompare(String(b.roomType ?? '')))
  .map(r => `- ${r.guestName ?? 'Guest'} | ${r.roomType ?? 'room type not set'} | ${r.status}`);

return [{
  json: {
    date: tomorrow,
    count: rows.length,
    subject: `Arrivals tomorrow (${tomorrow}): ${rows.length}`,
    body: rows.length
      ? `Confirmed arrivals for ${tomorrow}:\n\n${lines.join('\n')}`
      : `No confirmed arrivals for ${tomorrow}.`,
  },
}];
```

Aquí importan dos detalles. El filtro compara `checkIn` como una cadena `YYYY-MM-DD` simple, así que no hay sorpresas de zona horaria. Y un día sin llegadas también envía un correo, lo que le indica al equipo que el flujo se ejecutó.

## Paso 5: envía el correo

Añade un nodo **Send Email** (o Gmail, Outlook o Slack, el que lea el equipo). Asigna:

- **To:** la dirección de recepción
- **Subject:** `{{ $json.subject }}`
- **Text:** `{{ $json.body }}`

Envíate una prueba a ti mismo y después activa el flujo.

## Errores y qué vigilar

- **401 Unauthorized.** La credencial es incorrecta o la clave se revocó. Crea una clave nueva y actualiza la credencial, no los nodos.
- **403 con `permission_denied`.** La clave no tiene `reservations.view`. Lee `data.permission` en el cuerpo del error.
- **429.** Demasiadas llamadas en un minuto. Un flujo diario nunca debería llegar a esto, así que comprueba que ningún otro script comparte la IP.
- **Cero filas en un día con mucha actividad.** Comprueba que el estado de la reserva es `confirmed` y no otro. Confirma también la ventana de fechas en la salida.

Añade un flujo con **Error Trigger** que te envíe un correo cuando este falle. Una lista matinal que nunca llega es fácil de pasar por alto.

## Mejóralo, sin hacerlo arriesgado

- Añade un segundo correo con las salidas de la mañana siguiente, con el mismo patrón y `checkOut`.
- Envía la lista a Slack en lugar de por correo con la misma salida del nodo Code.
- Mantén el flujo de solo lectura. Un mensaje a los huéspedes o un cambio en una reserva debería ser un paso aparte y deliberado, con la aprobación de una persona.

Para las demás formas de conectar n8n, lee [n8n y Little Hotelier: conectar la API y el servidor MCP](/blog/n8n-little-hotelier-api-mcp-connect). Para los detalles de la llamada, consulta [listar reservas con código](/blog/hotel-api-list-reservations-code).

## Resumen

- Schedule, HTTP Request, Code, Email: cuatro nodos.
- La clave vive en una credencial Header Auth, nunca en un nodo.
- Filtra por `checkIn` como cadena de fecha y envía un correo incluso cuando la lista está vacía.
- Activa los reintentos y un flujo de errores, y mantenlo de solo lectura.
