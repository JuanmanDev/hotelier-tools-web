---
title: "Conecta n8n a Little Hotelier: la REST API, el servidor MCP y una configuración segura (con ejemplos)"
seoTitle: "Conectar n8n a Little Hotelier: API y MCP (2026)"
description: "Conecta n8n a Little Hotelier con la REST API o el servidor MCP de Hotelier Tools: credenciales, primera llamada de prueba, reintentos, paginación y seguridad."
date: 2026-11-26
category: api
tags: [n8n, mcp, api, automatización, little hotelier, integraciones, desarrolladores, sin código]
keywords: [n8n little hotelier api, conectar n8n pms hotel, n8n servidor mcp hotel, integración n8n little hotelier, little hotelier n8n, conexión api hotel n8n, n8n mcp client tool, configuración hotelier tools n8n]
feature: automations
demoPath: /developer/mcp-setup
cover: /images/blog/demo/en/mcp-setup.webp
coverAlt: "Página de configuración de MCP en Hotelier Tools con la dirección del servidor, el marcador de la clave Bearer y pestañas de configuración de cliente para conectar un cliente de IA"
faq:
  - q: "¿Puede n8n conectarse directamente a Little Hotelier?"
    a: "Little Hotelier no ofrece una API pública para propietarios. n8n se conecta mediante la REST API de Hotelier Tools o su servidor MCP, usando tu clave de API de Hotelier Tools, que actúa sobre tu alojamiento de Little Hotelier con tus permisos."
  - q: "¿Qué diferencia hay entre la conexión REST y la conexión MCP en n8n?"
    a: "La conexión REST usa el nodo HTTP Request y endpoints fijos que eliges tú, así que el flujo es predecible. La conexión MCP deja que un agente de IA dentro de n8n elija las herramientas. Usa REST para tareas programadas y MCP para flujos de tipo agente que revises con cuidado."
  - q: "¿Dónde pongo la clave de API en n8n?"
    a: "En una credencial Header Auth con el nombre Authorization y el valor Bearer htk_... Reutiliza esa credencial en cada nodo HTTP Request, para cambiar la clave en un solo lugar."
  - q: "¿Puede un agente de n8n hacer cambios en Little Hotelier?"
    a: "Sí, si la clave tiene permisos de escritura y el agente llama a una herramienta de escritura. Las herramientas de escritura se ejecutan en cuanto se llaman, sin tarjeta de aprobación, así que mantén a los agentes con herramientas de lectura salvo que una persona revise cada paso."
  - q: "¿Cómo pruebo antes la conexión?"
    a: "Llama a GET /account/context con un nodo HTTP Request. Devuelve como quién actúa la clave y si la cuenta está al corriente, y no necesita ningún otro dato."
---

n8n es la herramienta a la que recurren muchos equipos de hotel cuando quieren automatizar sin un desarrollador de guardia: una programación, unos cuantos nodos y un correo o una hoja de cálculo al final. Esta guía muestra cómo conectar n8n a Little Hotelier a través de Hotelier Tools, ya sea con la REST API para tareas programadas predecibles o con el servidor MCP para flujos de tipo agente. Cubre las credenciales, una primera llamada de prueba, los reintentos y los errores que causan fallos silenciosos.

Lee primero [autenticación de la API](/blog/hotel-api-authentication-api-keys) para crear una clave. Little Hotelier en sí no ofrece una API a los propietarios, así que esta es la vía que debes usar. Consulta [¿tiene Little Hotelier una API?](/blog/little-hotelier-api) para ver el contexto.

## Elige REST o MCP

| | REST con HTTP Request | MCP con un nodo cliente MCP |
|---|---|---|
| Ideal para | Programaciones, informes, sincronización con una hoja o base de datos | Un agente que responde preguntas o elige pasos |
| Quién decide las llamadas | Tú, en el flujo | El agente, a partir de las herramientas que ofrece el servidor |
| Previsibilidad | Alta: mismo endpoint, mismos campos | Menor: el agente puede elegir otras herramientas |
| Riesgo de escritura | Controlas cada escritura | Las escrituras se ejecutan en cuanto el agente las llama |
| Empieza con | [Listar reservas](/blog/hotel-api-list-reservations-code) | [La lista de herramientas](/blog/hotelier-tools-mcp-tools-list) |

Empieza con REST. Añade MCP cuando sepas qué preguntas quieres que responda un agente.

## Opción 1: REST con el nodo HTTP Request

### Crea la credencial

En n8n, crea una credencial **Header Auth** llamada `Hotelier Tools`:

- Nombre de la cabecera: `Authorization`
- Valor de la cabecera: `Bearer htk_YOUR_KEY`

Todos los nodos HTTP Request usan esta credencial. Si la clave cambia, actualizas un solo lugar.

### Prueba con el endpoint de la cuenta

Añade un nodo **HTTP Request** con:

- Method: `GET`
- URL: `https://dashboard.hotelier.tools/api/v1/account/context`
- Authentication: Generic Credential Type, Header Auth, `Hotelier Tools`

Ejecútalo. Una respuesta correcta dice como quién actúa la clave. Si recibes un 401, el valor de la cabecera es incorrecto. Si recibes un 403, a la clave le falta un permiso para el siguiente paso.

### Llama al endpoint de reservas

Usa `GET /reservations` con `startDate` y `endDate` en los parámetros de consulta, como se muestra en [el flujo de llegadas de n8n](/blog/n8n-daily-arrivals-email-little-hotelier). Mantén la ventana corta. El endpoint devuelve hasta 100 filas por llamada, y las filas están en `data`.

### Haz que el nodo tolere los fallos puntuales

En el nodo HTTP Request, abre **Settings** y configura:

- **Retry On Fail:** activado, tres intentos, con 60 segundos entre ellos
- **Continue On Fail:** solo si un nodo posterior comprueba los errores; si no, déjalo desactivado

Reintenta las lecturas con libertad. No añadas reintentos a un nodo que crea una reserva o envía un mensaje, porque un reintento puede duplicar la acción. [La guía de límites y reintentos](/blog/hotel-api-rate-limits-retries-errors) explica el caso `create_uncertain`.

### Divide los periodos largos con un nodo Loop

Para obtener un mes, usa un nodo **Split In Batches** o **Loop Over Items** con una lista de ventanas semanales y un nodo **Wait** corto entre llamadas. La API permite 100 peticiones por minuto por IP, así que una llamada por ventana queda holgadamente dentro.

Aquí tienes un nodo Code que construye las ventanas, que puedes pegar delante del bucle:

```js [Code node: weekly windows]
// Produces one item per 7-day window starting from a date, for a month or more.
const start = new Date($json.startDate + 'T00:00:00Z');
const weeks = Number($json.weeks ?? 4);
const items = [];
for (let i = 0; i < weeks; i++) {
  const s = new Date(start); s.setUTCDate(s.getUTCDate() + i * 7);
  const e = new Date(s);     e.setUTCDate(e.getUTCDate() + 7);
  items.push({ json: {
    startDate: s.toISOString().slice(0, 10),
    endDate: e.toISOString().slice(0, 10),
  }});
}
return items;
```

Asigna `startDate` y `endDate` de cada elemento a los parámetros de consulta del nodo HTTP Request.

## Opción 2: MCP en n8n

Las versiones recientes de n8n incluyen un nodo cliente MCP. Los nombres exactos cambian entre versiones, así que consulta la documentación de tu versión para el nodo MCP Client Tool. Los ajustes que necesitas son los mismos en todas partes:

- **Endpoint:** `https://dashboard.hotelier.tools/api/mcp`
- **Transport:** HTTP streamable (la página de configuración de MCP muestra el valor actual)
- **Authentication:** una cabecera llamada `Authorization` con `Bearer htk_YOUR_KEY`

Conéctalo a un nodo AI Agent y dale al agente una instrucción clara, por ejemplo: "Responde preguntas sobre llegadas y habitaciones. Usa solo herramientas de lectura. Nunca cambies una reserva."

::callout{type="warning" title="Las herramientas de escritura se ejecutan sin tarjeta de aprobación"}
Dentro del panel de Hotelier Tools, un cambio espera a que lo apruebe una persona. Mediante MCP, una herramienta de escritura se ejecuta en cuanto el agente la llama. Da al agente una clave solo con permisos de lectura, salvo que una persona revise cada paso antes de que el agente actúe.
::

## Lista de comprobación de seguridad

- Guarda la clave en una credencial, nunca en los parámetros de un nodo ni en notas.
- Crea una clave para n8n y llámala `n8n-production`, para poder revocarla por separado.
- Da a esa clave solo los permisos que necesitan los flujos.
- Usa una clave distinta para las pruebas, con un alojamiento de prueba si lo tienes.
- Exporta los flujos sin credenciales y revisa cualquier exportación antes de compartirla.

## Solución de problemas

- **El nodo funciona en el editor pero no en la programación.** Comprueba la zona horaria del flujo y que el flujo esté activo.
- **Resultados vacíos.** Imprime la respuesta completa una vez y revisa la ventana de fechas y el filtro `status`.
- **Errores que no sabes explicar.** Lee `data.code` en el cuerpo de la respuesta. Es más fiable que el mensaje.

## Resumen

- Usa credenciales Header Auth con `Authorization: Bearer htk_...`.
- Prueba con `GET /account/context` antes que nada.
- Usa REST para el trabajo programado y reintenta solo las lecturas.
- Usa MCP para agentes, con permisos de lectura salvo que una persona apruebe cada escritura.

Siguiente: [el flujo de llegadas diarias](/blog/n8n-daily-arrivals-email-little-hotelier), o [la lista completa de herramientas MCP](/blog/hotelier-tools-mcp-tools-list).
