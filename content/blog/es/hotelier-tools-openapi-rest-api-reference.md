---
title: "API REST de Hotelier Tools: la especificación OpenAPI, cada grupo de endpoints y cómo llamarla"
seoTitle: "API REST y especificación OpenAPI de Hotelier Tools (2026)"
description: "Especificación de la API de Hotelier Tools: 205 rutas, 244 operaciones en 27 grupos, autenticación Bearer con claves htk_, errores, límites y ejemplos curl."
date: 2026-11-25
category: api
tags: [api, rest, openapi, swagger, little hotelier, desarrolladores, referencia]
keywords: [api hotelier tools, hotelier tools openapi, hotelier tools openapi json, referencia api rest little hotelier, endpoints api little hotelier, little hotelier openapi, especificación openapi api hotel, autenticación api little hotelier, límite de peticiones api little hotelier]
feature: api-mcp
demoPath: /developer/rest-api
cover: /images/blog/demo/en/rest-api-reference.webp
coverAlt: "Página de referencia de la API REST en Hotelier Tools con los grupos de endpoints, sus métodos y rutas, y una sección de explorador interactivo debajo"
faq:
  - q: "¿Dónde está la especificación OpenAPI de Hotelier Tools?"
    a: "En https://dashboard.hotelier.tools/api/v1/openapi.json. Es OpenAPI 3.0.3, con el título Hotelier Tools API, versión 1.0.0, y puede cargarla en Swagger UI, Postman, Insomnia o cualquier generador de código."
  - q: "¿Cómo me autentico en la API de Hotelier Tools?"
    a: "Envíe Authorization: Bearer htk_YOUR_KEY. Cree la clave en Developer, API & MCP, API Keys. Una clave actúa sobre un solo alojamiento, como la persona que la creó, con el rol actual de esa persona. Solo /health, /openapi.json y GET /methods son públicos."
  - q: "¿Qué significan los códigos de estado?"
    a: "401 significa que la clave falta o no es válida. 403 significa que su rol no permite la operación (data.code es permission_denied). 402 significa que el plan no incluye la función. 409 account_mismatch significa que la clave pertenece a otro alojamiento. 429 es el límite de peticiones. Lea data.code en lugar del mensaje."
  - q: "¿Cuál es el límite de peticiones?"
    a: "100 peticiones por minuto por dirección IP. Las respuestas incluyen X-RateLimit-Limit, X-RateLimit-Remaining y X-RateLimit-Reset. Un 429 incluye además Retry-After."
  - q: "¿Puedo crear reservas a través de la API?"
    a: "Sí, con POST /reservations, que requiere reservations.edit. Si la respuesta es 502 con create_uncertain, es posible que la reserva ya exista, así que compruébelo antes de volver a enviar la petición."
  - q: "¿Es estable la API?"
    a: "Está en beta. La especificación y la lista de métodos pueden cambiar, así que fije su integración a una fecha y revise la especificación antes de cada versión. Todavía no hay una clave de sandbox pública ni un SDK oficial."
---

La API REST de Hotelier Tools ofrece a su alojamiento de Little Hotelier una interfaz JSON sobre HTTPS. Su descripción OpenAPI pública está en **https://dashboard.hotelier.tools/api/v1/openapi.json**. Lista **205 rutas y 244 operaciones** en **27 grupos**, con 84 tipos de datos con nombre. Esta página explica cómo está organizada la especificación, cómo autenticarse, qué significan los errores y cómo hacer su primera llamada.

Si solo quiere la versión corta, lea primero [¿tiene Little Hotelier una API?](/blog/little-hotelier-api). Para la parte de IA, consulte [qué es un servidor MCP](/blog/what-is-mcp-server-hotels) y [la guía de configuración de MCP](/blog/little-hotelier-mcp-claude-code-cursor-vscode).

::callout{type="note" title="API independiente, no una oficial de SiteMinder"}
Hotelier Tools no está afiliado a SiteMinder ni a Little Hotelier, ni cuenta con su respaldo. La API usa el propio inicio de sesión de Little Hotelier de su alojamiento. Su estado es beta, y la especificación indica que `/api/v1` pertenece a la función API & MCP del plan Pro. Revise los precios antes de construir sobre ella.
::

## Dónde encontrar la especificación

- **OpenAPI JSON:** `https://dashboard.hotelier.tools/api/v1/openapi.json`. Versión 3.0.3, título "Hotelier Tools API", versión 1.0.0, contacto de soporte support@hotelier.tools.
- **Servidores:** la especificación lista `https://dashboard.hotelier.tools/api/v1` como producción y `/api/v1` como servidor relativo para el host actual.
- **Explorador interactivo:** la página de la API REST en Developer, **REST API & Swagger** (`/developer/rest-api`), con plantillas de código.

Importe el JSON en Swagger UI, Postman, Insomnia o el generador de código que prefiera. La especificación es además la lista más precisa de parámetros, porque este artículo no repite todos los campos.

::demo-cta{path="/developer/rest-api"}
::

::screenshot{src="/images/blog/demo/en/rest-api-demo-live.jpg" alt="Página REST API y Swagger de la demo de Hotelier Tools: aviso de instancia de demostración, cuadro de autorización rápida con token Bearer, URL base https://demo.hotelier.tools/api/v1 y plantillas de código para cURL, JavaScript, Python y PowerShell" caption="La página REST API en la demo: pega una clave en Autorización rápida para probar el explorador, o copia una plantilla de código." path="/developer/rest-api" width="1568" height="744"}
::

## Autenticación

Todos los endpoints, salvo `GET /health`, `GET /openapi.json` y `GET /methods`, necesitan un token Bearer. Se aceptan dos tipos:

- **Clave de API**, que empieza por `htk_`, enviada como `Authorization: Bearer htk_xxxxxxxx`. Cree una en **Developer > API & MCP > API Keys**. Puede tener hasta 10 claves.
- **JWT de Supabase** de una sesión de navegador, usado por el propio panel de Hotelier Tools.

Una clave está vinculada a un alojamiento y actúa como la persona que la creó, con el rol **actual** de esa persona. Tres consecuencias importan en la práctica:

1. Una clave de recepción puede hacer lo que recepción puede hacer, y nada más.
2. Si se elimina a alguien del equipo, sus claves dejan de funcionar en la siguiente petición.
3. No se envía ninguna cabecera de alojamiento. Una clave de otro alojamiento devuelve `409 account_mismatch`.

Cada operación indica lo que necesita, tanto en su descripción ("Access") como en una extensión `x-permission`. Algunos ejemplos son `reservations.view`, `reservations.edit`, `invoicing.issue`, `pricing.view` e `invoice_links.manage`. La especificación enlaza a un documento de permisos del proyecto, donde puede ver qué rol tiene cada permiso.

Guarde la clave en una variable de entorno, no en un archivo que vaya a subir al repositorio:

::screenshot{src="/images/blog/demo/en/api-keys-demo-live.jpg" alt="Página de API keys de la demo de Hotelier Tools: guía de cuatro pasos, formulario para generar una clave nueva con campo de nombre y botón, y la lista de claves activas" caption="Pon a cada clave el nombre de la herramienta que la usa. La clave se muestra una sola vez, al crearla, y puedes revocarla en cualquier momento." path="/developer/api-keys" width="1568" height="744"}
::

```bash [Terminal]
export HT_API_KEY="htk_YOUR_KEY"
curl -s https://dashboard.hotelier.tools/api/v1/reservations?startDate=2027-01-01&endDate=2027-01-07&limit=20 \
  -H "Authorization: Bearer $HT_API_KEY"
```

## Errores

Los errores comparten una misma forma:

```json [error body]
{
  "statusCode": 403,
  "statusMessage": "Forbidden",
  "data": { "code": "permission_denied", "permission": "invoicing.issue" }
}
```

Lea `data.code`, no la frase, porque la frase puede cambiar. Los códigos de estado que tienen significado:

| Estado | Significado |
|---|---|
| 400 | Petición incorrecta o falta un parámetro |
| 401 | La credencial falta o no es válida. Solo este estado significa eso. |
| 402 | El plan no lo incluye (`plan_blocked`), o todas las plazas están ocupadas (`seat_limit`). Solo donde el servidor aplica los planes. |
| 403 | Su rol no tiene el permiso (`permission_denied`, con `data.permission`), o la acción es exclusiva del propietario |
| 404 | No encontrado. Un registro de otro alojamiento recibe la misma respuesta. |
| 409 | El estado actual lo rechaza, por ejemplo `already_member` o `link_closed`, o `account_mismatch` para una clave de otro alojamiento |
| 422 | Parámetros de consulta no válidos |
| 423 | El inicio de sesión en Little Hotelier está en pausa para este alojamiento tras inicios de sesión fallidos (`lh_frozen`). No se intentó nada. |
| 429 | Límite de peticiones alcanzado. Respete `Retry-After`. |
| 500 | Error inesperado del lado del servidor |
| 502 | Little Hotelier no respondió (`lh_unavailable`), o falló un correo (`email_failed`, no cambió nada). En `POST /reservations`, `create_uncertain` significa que la reserva puede existir, así que compruébelo antes de reenviar. |
| 503 | El servidor no puede hacerlo ahora, por ejemplo porque el servicio de correo está caído (`invite_email_failed`) |

La especificación define estas como respuestas compartidas: BadRequest, Unauthorized, PaymentRequired, Forbidden, NotFound, Conflict, ValidationError, Locked, RateLimited, InternalError, BadGateway y ServiceUnavailable.

## Límite de peticiones

El límite es de **100 peticiones por minuto por dirección IP**. Cada respuesta incluye:

- `X-RateLimit-Limit`: su tope
- `X-RateLimit-Remaining`: llamadas restantes en la ventana
- `X-RateLimit-Reset`: cuándo se reinicia la ventana

Cuando lo alcanza, recibe `429` con `Retry-After`. Agrupe sus lecturas, por ejemplo un `GET /reservations` por ventana de fechas, y no una llamada por reserva.

## Los grupos de endpoints

La tabla lista cada grupo de la especificación, su número de operaciones y lo que cubre. Los recuentos son de operaciones, no de rutas.

| Grupo | Ops | Qué cubre |
|---|---|---|
| Reservations | 24 | Listar, crear, leer y modificar reservas, facturas y el día de recepción |
| Methods | 26 | Métodos de Little Hotelier descubiertos automáticamente, ejecutados por nombre |
| Received invoices | 19 | Facturas de proveedores: subida, lectura con IA, estado, exportación para el contable |
| Guest invoice links | 23 | Enlaces que permiten a los huéspedes rellenar los datos de la factura, y revisión de lo que envían |
| Team | 12 | Miembros, invitaciones, roles personalizados y el registro de auditoría del equipo |
| Property | 13 | Datos del alojamiento, nombres, perfil del huésped y traducciones con IA, publicados en Little Hotelier |
| INE survey | 13 | Ficha del establecimiento, informes de ocupación guardados, validación y presentación al INE |
| Invoice on leave | 8 | Facturación automática: alta, la tarea diaria y su resumen |
| Payment reminders | 8 | Reglas de recordatorio, vistas previas, envíos y un registro |
| Promo codes | 11 | Códigos promocionales de la web, vistas previas, escrituras con registro, pausa y reanudación |
| Invoice issuers | 11 | Emisores de facturas, logotipos y facturación de una estancia a nombre de otra empresa |
| Guest register | 10 | Llegadas, estado del registro policial y enlaces de check-in |
| Emails you receive | 5 | Correos del equipo, su revisión con IA y suscripciones |
| Guest messaging | 6 | Bandeja de entrada de huéspedes, conversaciones de reservas y respuestas |
| Availability queue | 6 | Espera de fechas agotadas: cola, ejecutar ahora y ajustes |
| Automated checks | 5 | Incidencias detectadas por las comprobaciones, resolver, volver a comprobar y eliminar |
| Do-not-rebook list | 5 | Lista de vigilancia de huéspedes y comprobaciones frente a una reserva |
| Hotel mailbox | 6 | La dirección de facturas que recibe el correo de proveedores |
| Payments | 7 | Enlaces de pago, ajustes de prepago de OTA |
| Expedia payments | 5 | Estancias de Expedia Collect y solicitudes de pago |
| Price recommendations | 4 | Precios recomendados, recalcular, aplicar y el registro de precios |
| Competitor prices | 4 | Precios de la competencia, paridad de canales y solicitudes de scraping |
| Pricing | 3 | Reglas de precios y precios con inventario |
| Extra beds | 4 | Ajustes de camas supletorias y llegadas que necesitan una cama o una cuna |
| Scheduled tasks | 3 | Tareas en segundo plano: comprobar, programar, pausar y ejecutar ahora |
| Guests | 1 | Buscar huéspedes por nombre, teléfono, correo o referencia de reserva |
| Account | 1 | Quién es el titular de la clave y dónde actúa |
| System | 1 | Comprobación de estado (pública) |

### Algunas llamadas para empezar

- `GET /reservations?startDate=&endDate=&status=&limit=`: ventana de check-in, hasta 100 por llamada (50 por defecto). Requiere `reservations.view`.
- `GET /reservations/{id}`: una reserva por ID numérico o UUID.
- `GET /reservations/{id}/invoices` y `POST /reservations/{id}/invoices`: leer el resumen de facturas, o generar una. Generarla requiere `invoicing.issue`, y su cuerpo acepta los indicadores `force` y `send`. `send` envía un correo al huésped, así que úselo con cuidado.
- `GET /reservations/{id}/invoices/{invoiceId}/download`: el PDF de una factura.
- `GET /prices?startDate=&endDate=`: precios e inventario para un rango de fechas (ambas obligatorias).
- `GET /guests?query=`: búsqueda por nombre, teléfono, correo y referencia de reserva, con paginación.
- `GET /room-types?startDate=`: tipos de habitación y su inventario a partir de una fecha de inicio.
- `GET /methods` y `POST /methods/{methodName}`: descubrir y ejecutar los métodos de Little Hotelier. `GET /methods` es público, así que un cliente de IA puede listarlos sin clave.

El esquema `Reservation` se describe como "shape may vary" (la forma puede variar) y contiene `id`, `guestName`, `status` (`confirmed`, `cancelled`, `checked_in`, `checked_out` o `no_show`), `checkIn`, `checkOut`, `roomType` y `totalAmount`. Revise la respuesta real para cada campo que necesite.

## Escrituras y qué cuidar

Las llamadas de lectura no cambian nada. Las llamadas de escritura cambian datos reales en Little Hotelier:

- Crear una factura es repetible: cada `POST /reservations/{id}/invoices` puede crear otra. Lea antes el resumen.
- Los correos a huéspedes y al equipo son reales. Las operaciones `send`, `email` y `submit-ine` entregan mensajes o presentaciones.
- Las escrituras de precios, como `POST /price-recommendations/apply`, cambian lo que pagan los huéspedes.
- Los enlaces de pago y los recordatorios pueden llegar a los huéspedes.

Use los endpoints `preview` donde existan (recordatorios de pago, códigos promocionales, ofertas de enlaces de factura), y reserve el indicador `force` para los casos en que una persona haya leído la advertencia.

## Comprobaciones rápidas en código

```js [Node 22+]
const res = await fetch("https://dashboard.hotelier.tools/api/v1/reservations?startDate=2027-01-01&endDate=2027-01-07&limit=20", {
  headers: { Authorization: `Bearer ${process.env.HT_API_KEY}` }
});
if (res.status === 429) console.log("Wait", res.headers.get("Retry-After"), "seconds");
const body = await res.json();
if (!res.ok) console.error(body.data?.code, body.statusMessage);
```

## Resumen

- La especificación está en `https://dashboard.hotelier.tools/api/v1/openapi.json`: OpenAPI 3.0.3, 205 rutas, 244 operaciones, 27 grupos.
- Autentíquese con `Authorization: Bearer htk_...`. La clave actúa como su creador, con su rol actual.
- Lea `data.code` en los errores. 401 es autenticación, 403 es permiso, 402 es plan.
- El límite es de 100 peticiones por minuto por IP, con `Retry-After` en el 429.
- Las escrituras cambian datos reales, así que use los pasos de vista previa y de confirmación.
- La API está en beta. Fije su código a una fecha y vuelva a revisar la especificación antes de cada versión.
