---
title: "MCP Apps explicado: pantallas interactivas de herramientas dentro de Claude y otros chats de IA"
seoTitle: "MCP Apps explicado: interfaz interactiva en chats de IA (2026)"
description: "MCP Apps permite que una herramienta muestre una pantalla interactiva dentro del chat de IA. Cómo funcionan el recurso ui://, _meta.ui y el sandbox."
date: 2026-11-25
category: ai
tags: [mcp apps, mcp, interfaz, claude, chatgpt, agentes de ia, software hotelero]
keywords: [mcp apps, mcp apps explicado, recurso ui://, text/html;profile=mcp-app, mcp ui resource, herramienta mcp interactiva, mcp apps claude, mcp apps chatgpt, extensión mcp apps, io.modelcontextprotocol/ui]
feature: api-mcp
demoPath: /developer/mcp-setup
cover: /images/blog/demo/en/mcp-oauth-consent-card.webp
coverAlt: "Tarjeta de consentimiento mostrada durante el inicio de sesión MCP en Hotelier Tools, con los permisos solicitados y la opción de Permitir o Denegar, usada aquí como ejemplo de una pequeña tarjeta interactiva dentro de un flujo de IA"
faq:
  - q: "¿Qué son las MCP Apps?"
    a: "MCP Apps es una extensión oficial y opcional del Model Context Protocol. Permite que una herramienta devuelva una pantalla HTML interactiva, como una tabla, un formulario o un gráfico, que el host de IA muestra dentro del chat en un iframe aislado (sandbox)."
  - q: "¿Cómo enlaza una herramienta con su interfaz?"
    a: "Los metadatos de la herramienta incluyen _meta.ui.resourceUri con una dirección ui://. El servidor sirve esa dirección mediante resources/read como text/html;profile=mcp-app. El host carga el HTML en un iframe aislado e intercambia mensajes JSON-RPC con él mediante postMessage."
  - q: "¿Todos los clientes de IA muestran MCP Apps?"
    a: "No. Los hosts deben negociar la extensión. La especificación indica que una herramienta sin soporte del host actúa como una herramienta solo de texto, por lo que los servidores siempre deben devolver también una respuesta de texto útil. Consulte la documentación de cada cliente para conocer el soporte actual."
  - q: "¿Son seguras las MCP Apps?"
    a: "La especificación exige iframes aislados, una Content Security Policy construida a partir de los dominios declarados por el recurso y el bloqueo de las conexiones a dominios no declarados. Las apps no deben dar por hecho que se concederán los permisos de cámara, micrófono o ubicación."
  - q: "¿Puede una MCP App cambiar mis datos?"
    a: "Puede llamar a herramientas, y una herramienta exclusiva de la app puede ocultarse al modelo. Cualquier cambio sigue pasando por las propias herramientas del servidor, así que mantenga las comprobaciones de escritura, las aprobaciones y las confirmaciones que usaría en una llamada normal a una herramienta."
---

Una MCP App es una herramienta que responde con una pequeña pantalla interactiva, y no solo con texto. Si le pide a un asistente de IA las llegadas de esta semana, en lugar de un párrafo obtiene una tabla ordenable que puede filtrar, con botones que vuelven a llamar al mismo servidor. La pantalla se ejecuta dentro del chat, en un sandbox, y la define el servidor MCP.

Este artículo explica cómo funciona MCP Apps en la especificación, qué tiene que construir un desarrollador, cuáles son las reglas de seguridad y qué podría hacer un hotel con ella. La especificación es joven, así que revise la versión vigente antes de construir nada.

## De dónde viene MCP Apps

MCP Apps empezó como una propuesta (SEP-1865) que fusionó dos iniciativas anteriores: el proyecto comunitario MCP-UI y el Apps SDK de OpenAI. El resultado es una extensión opcional con el identificador `io.modelcontextprotocol/ui`. La versión que leímos tiene fecha **2026-01-26**, y el borrador del repositorio sigue evolucionando.

Como es una extensión, un cliente y un servidor tienen que acordar usarla. El cliente anuncia que la admite durante la configuración inicial. Si no lo hace, el servidor debería recurrir a una respuesta de texto simple.

## Las tres partes de una MCP App

1. **Una herramienta** que hace el trabajo, como `list_arrivals`. Como cualquier herramienta MCP, tiene un nombre, una descripción y un esquema de entrada.
2. **Un recurso de interfaz** con una dirección `ui://`, como `ui://hotel-desk/arrivals`. El servidor devuelve su HTML cuando el host lo solicita con `resources/read`.
3. **Un enlace** entre ambos. El `_meta` de la herramienta apunta al recurso.

Las reglas de enlace de la especificación, en resumen:

- El tipo MIME del recurso es `text/html;profile=mcp-app`. El contenido debe ser un documento HTML5 válido, enviado como texto o en base64.
- La herramienta se enlaza a él con `_meta.ui.resourceUri`. La clave anterior `_meta["ui/resourceUri"]` está obsoleta y "will be removed before GA" (se eliminará antes de la disponibilidad general).
- `_meta.ui.visibility` indica quién puede ver la herramienta: `"model"` (la IA puede elegirla) y/o `"app"` (la propia pantalla puede llamarla). Por defecto son ambos.
- Los hosts no deben ofrecer una herramienta al modelo si no incluye `"model"`, y deben rechazar las llamadas de una app a una herramienta que no incluya `"app"`.

Una definición de herramienta simplificada tiene este aspecto:

```json [tool definition]
{
  "name": "list_arrivals",
  "description": "List reservations arriving between two dates, with payment status.",
  "inputSchema": {
    "type": "object",
    "properties": {
      "startDate": { "type": "string", "format": "date" },
      "endDate":   { "type": "string", "format": "date" }
    },
    "required": ["startDate", "endDate"]
  },
  "_meta": {
    "ui": {
      "resourceUri": "ui://hotel-desk/arrivals",
      "visibility": ["model", "app"]
    }
  }
}
```

## Cómo se comunica la pantalla con el host

El HTML se ejecuta en un iframe. El iframe y el host intercambian mensajes **JSON-RPC 2.0** mediante `postMessage`. La especificación nombra los mensajes que verá con más frecuencia:

- **Inicio:** la vista envía `ui/initialize` y después `ui/notifications/initialized`. El host no debe enviar nada a la vista antes de recibir esa notificación.
- **Datos de entrada:** el host envía `ui/notifications/tool-input` y después `ui/notifications/tool-result`. Un `tool-input-partial` opcional puede transmitir los argumentos mientras todavía están llegando.
- **Llamadas de salida:** la vista puede usar los estándar `tools/call` y `resources/read`, además de `ui/open-link`, `ui/message`, `ui/request-display-mode` (`inline`, `fullscreen` o `pip`) y `ui/update-model-context`.
- **Tamaño y cierre:** `ui/notifications/size-changed` y `ui/resource-teardown`.

Pocas veces tendrá que escribir esto a mano. El SDK oficial `@modelcontextprotocol/ext-apps` lo envuelve, y su documentación es el lugar por donde empezar.

## Reglas de seguridad con las que puede contar

La especificación es estricta con el sandbox:

- **Iframes aislados.** Todo el contenido de la vista "MUST be rendered in sandboxed iframes with restricted permissions" (debe renderizarse en iframes aislados con permisos restringidos). En los hosts web, la vista está detrás de un proxy en un origen distinto.
- **CSP por defecto.** Si el recurso no declara una, el host usa una política restrictiva: `default-src 'none'`, sin conexiones de red (`connect-src 'none'`), e imágenes, scripts y estilos solo del mismo origen o de `data:` cuando se indica.
- **Solo dominios declarados.** `_meta.ui.csp` puede listar `connectDomains`, `resourceDomains`, `frameDomains` y `baseUriDomains`. Todo lo que no esté declarado se bloquea, y los hosts no deben relajar la política.
- **Permisos.** `_meta.ui.permissions` puede solicitar `camera`, `microphone`, `geolocation` o `clipboardWrite`. Los hosts pueden concederlos, y las apps no deben dar por hecho que lo harán.

Lea el resto de la sección de seguridad de la especificación antes de publicar una app pública. También pide a los hosts que limiten el uso de CPU y de memoria de las vistas.

## Qué podría construir un hotel con ella

Una MCP App tiene sentido cuando una tabla, un formulario o un calendario resultan más claros que un párrafo. Buenos candidatos para un hotel:

- **Panel de llegadas.** `list_arrivals` devuelve una tabla con insignias de estado. Los botones pueden llamar a `send_invoice` solo si el servidor lo permite para las apps.
- **Calendario de disponibilidad.** Una cuadrícula mensual de ocupación, con una herramienta de solo lectura detrás.
- **Revisión de facturas.** Una tarjeta para una reserva que muestra si existe una factura y por qué todavía no se puede emitir una.

Mantenga las escrituras tras una confirmación. Un botón de una app que cambie una reserva debería pasar por el mismo paso de propuesta y aplicación que usa el servidor MCP de Hotelier Tools para los cambios, de modo que nunca se envíe un correo a un huésped por accidente.

## ¿Qué clientes la admiten?

No pudimos confirmar el soporte actual de todos los clientes. Los propios ejemplos de la especificación nombran Claude Desktop como host. El Apps SDK de OpenAI fue una de las fuentes de la extensión, pero no encontramos una declaración firme sobre el soporte actual de ChatGPT para MCP Apps en el material que consultamos. Antes de depender de una app, pruébela en el cliente que realmente usa el personal de su alojamiento y asegúrese de que la respuesta de texto por sí sola siga siendo útil.

## Cómo se relaciona con el servidor MCP de Hotelier Tools

El servidor MCP de Hotelier Tools ofrece hoy a Claude, ChatGPT, Cursor y VS Code más de 100 herramientas hoteleras con resultados en texto y estructurados. Hotelier Tools no ha anunciado pantallas interactivas de MCP Apps. Si quiere la configuración que funciona ahora, siga [la guía de configuración de MCP](/blog/little-hotelier-mcp-claude-code-cursor-vscode), y consulte [qué es un servidor MCP](/blog/what-is-mcp-server-hotels) si los términos le resultan nuevos.

::prompt{label="Claude"}
Muéstrame las llegadas de esta semana en una tabla que pueda ordenar, con el estado del pago.
::

::screenshot{src="/images/blog/demo/en/mcp-setup-demo-live.jpg" alt="Página de configuración MCP de la demo de Hotelier Tools: explicación de qué es MCP y pestañas de configuración para Claude Desktop, VS Code, Cursor y Custom / SDK" caption="Elige la pestaña de tu cliente y copia su configuración. La demo muestra una dirección de ejemplo; usa la tuya." path="/developer/mcp-setup" width="1568" height="744"}
::

::callout{type="tip" title="Conserve siempre la respuesta de texto"}
No todos los hosts muestran apps. Devuelva un breve resumen en texto en cada resultado de herramienta, para que la respuesta siga funcionando en un cliente que solo muestra texto.
::

## Resumen

- MCP Apps es una extensión oficial y opcional de MCP (`io.modelcontextprotocol/ui`, versión de la especificación 2026-01-26) para pantallas interactivas de herramientas.
- Una herramienta apunta a un recurso `ui://` mediante `_meta.ui.resourceUri`. El recurso se sirve como `text/html;profile=mcp-app`.
- La pantalla se ejecuta en un iframe aislado y se comunica con el host con JSON-RPC mediante `postMessage`.
- Los dominios CSP declarados son el único acceso a la red permitido. Los permisos son solicitudes, no garantías.
- Devuelva siempre también una respuesta de texto, y mantenga las escrituras tras las mismas comprobaciones que cualquier otra herramienta.
