---
title: "WebMCP explicado: cómo los sitios web dan a los agentes de IA sus propias herramientas (y qué significa para los hoteles)"
seoTitle: "WebMCP explicado: herramientas web para agentes de IA (2026)"
description: "WebMCP permite que una web ofrezca sus herramientas a agentes de IA. Qué dice el borrador, cómo funciona registerTool, soporte en navegadores y hoteles."
date: 2026-11-25
category: ai
tags: [webmcp, mcp, agentes de ia, navegador, web de hotel, seo]
keywords: [webmcp, qué es webmcp, webmcp explicado, navigator.modelContext, document.modelContext, registerTool webmcp, webmcp vs mcp, herramientas web para agentes de ia, webmcp web de hotel, webmcp chrome]
feature: api-mcp
demoPath: /developer/mcp-setup
cover: /images/blog/demo/en/mcp-setup.webp
coverAlt: "Página de configuración de MCP en Hotelier Tools con una explicación de qué es MCP y pestañas de configuración del cliente, usada aquí como ilustración de cómo los clientes de IA se conectan a las herramientas"
faq:
  - q: "¿Qué es WebMCP en una frase?"
    a: "WebMCP es una API de navegador en estado de borrador que permite a una página web registrar herramientas JavaScript, con nombres, descripciones y esquemas de entrada, para que un agente de IA que se ejecuta en el mismo navegador pueda llamarlas mientras el visitante está en esa página."
  - q: "¿WebMCP es lo mismo que MCP?"
    a: "No. MCP conecta un cliente de IA con un servidor a través de una red. WebMCP conecta un agente dentro de la página con las herramientas que la propia página declara en el navegador. Ambos usan la idea de una herramienta con nombre, una descripción y un esquema de entrada, por lo que un sitio puede ofrecer los dos."
  - q: "¿WebMCP es un estándar del W3C?"
    a: "Todavía no. El documento actual es un Draft Community Group Report del Web Machine Learning Community Group, con fecha del 24 de noviembre de 2026. Indica que no es un W3C Standard y que no está en la Standards Track."
  - q: "¿Qué navegadores admiten WebMCP?"
    a: "Chrome ha lanzado una vista previa temprana y un origin trial, y Edge lo tiene tras una opción experimental (flag). Las fuentes que consultamos no mostraron compromisos firmes de Firefox ni de Safari. Revise las notas de versión del propio navegador antes de construir algo de lo que dependa un visitante."
  - q: "¿Debería un hotel añadir WebMCP a su web de reservas ahora?"
    a: "Solo como experimento. Úselo para probar si la disponibilidad y las tarifas pueden leerse mediante herramientas, mantenga el formulario de reserva habitual como vía que funciona y no permita nunca que una herramienta cobre un pago ni cancele una reserva sin que el huésped lo confirme."
---

WebMCP es una API de navegador propuesta que permite a una página web describir sus propias acciones a un agente de IA. En lugar de que un agente adivine qué botón pulsar en un formulario de reserva, la página registra una herramienta como `check_availability`, con una descripción en lenguaje natural y un esquema para sus entradas. El agente lee esa lista, llama a la herramienta y recibe datos estructurados. Todavía es un borrador, así que todo lo que sigue debe tomarse como una instantánea de finales de noviembre de 2026.

Este artículo explica qué dice el borrador, cómo se ve el código, en qué punto está el soporte de los navegadores y qué podría significar para el sitio web de un hotel. Para conocer el estándar del lado del servidor que conecta Claude y ChatGPT con software como un sistema de gestión hotelera (PMS), lea primero [qué es un servidor MCP](/blog/what-is-mcp-server-hotels).

## WebMCP en un párrafo

Una pestaña del navegador ya puede ejecutar JavaScript que se comunica con la página. WebMCP añade un lugar estándar para publicar ese JavaScript como **herramientas**. Una herramienta tiene un `name`, una `description`, un `inputSchema` (JSON Schema de sus argumentos) y una función `execute`. Cualquier agente al que el navegador permita ver la página puede listar esas herramientas y llamarlas, normalmente en nombre del visitante que está allí.

La idea es la misma que en MCP: nombrar las acciones, describirlas y dejar que el modelo elija. La diferencia está en dónde viven las herramientas. Las herramientas de MCP están en un servidor. Las herramientas de WebMCP están dentro de la página, por lo que pueden usar la sesión del visitante, las cookies y lo que ya se ve en pantalla.

## Qué dice hoy el borrador de la especificación

Según el Draft Community Group Report, estas son las partes que más probablemente le importen a un desarrollador:

- **El punto de entrada es `document.modelContext`.** Las primeras versiones de Chrome incluían `navigator.modelContext`, y las guías más antiguas todavía lo usan. El borrador actual define la API en `Document`, así que el código debe comprobar ambos mientras el nombre se asienta.
- **`registerTool(tool, options)`** añade una herramienta y devuelve una Promise. No existe un `unregisterTool` aparte. Para quitar una herramienta se aborta el `AbortSignal` que se pasa en `options.signal`.
- **`getTools()`** lista las herramientas que un llamador puede ver. **`executeTool()`** llama a una.
- **Los nombres de las herramientas** tienen de 1 a 128 caracteres: letras, dígitos, `_`, `-` y `.`.
- **Las anotaciones** indican a los agentes cuánto cuidado deben tener. `readOnlyHint` marca una herramienta que no cambia nada. `consequentialHint` marca una con un efecto real en el mundo, como un pago, para que un agente pueda preguntar antes al usuario. La especificación dice que son orientativas y que los agentes no deben fiarse solo de lo que un sitio afirme sobre sus propias herramientas.
- **`exposedTo`** permite a un sitio limitar qué orígenes pueden ver una herramienta, algo que importa si su página está incrustada en otros sitios.
- **Los eventos**, como `ontoolchange`, avisan a la página cuando cambia la lista de herramientas.
- **Permisos.** El permiso `tools` puede delegarse a los iframes con `allow="tools"`, o desactivarse con una cabecera `Permissions-Policy`.

El borrador no define una pantalla de consentimiento. Eso se deja al navegador y al agente. Tampoco tiene atributos HTML declarativos para formularios en la versión que leímos, así que las herramientas se registran desde JavaScript.

## Cómo se ve el código

Este es un esbozo de la forma del borrador para una página de reservas de un hotel. Revise el borrador del editor antes de publicarlo, porque los nombres y los tipos de retorno todavía pueden cambiar.

```js [booking-page.js]
const controller = new AbortController();

await document.modelContext.registerTool({
  name: "check_availability",
  description: "Check whether rooms are free between two dates and return the lowest price per night.",
  inputSchema: {
    type: "object",
    properties: {
      checkIn:  { type: "string", format: "date", description: "Arrival date, YYYY-MM-DD" },
      checkOut: { type: "string", format: "date", description: "Departure date, YYYY-MM-DD" },
      guests:   { type: "integer", minimum: 1, default: 2 }
    },
    required: ["checkIn", "checkOut"]
  },
  annotations: { readOnlyHint: true },
  execute: async ({ checkIn, checkOut, guests = 2 }) => {
    const res = await fetch(`/api/availability?checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}`);
    return JSON.stringify(await res.json());
  }
}, { signal: controller.signal });

// Later, when the widget goes away:
controller.abort();
```

Fíjese en lo que la herramienta no hace. No reserva nada. Una herramienta de reserva sería otra herramienta distinta con `consequentialHint: true`, y el formulario habitual seguiría pidiendo al huésped que confirme.

## En qué punto está el soporte de los navegadores

- **Chrome** ha lanzado WebMCP en una vista previa temprana y en un origin trial. Es el lugar para experimentar.
- **Edge** lo tiene tras un flag.
- **Firefox y Safari** no se habían comprometido con él en las fuentes que consultamos.
- **Agentes de IA.** Una auditoría de mayo de 2026 informó de que ninguno de los principales agentes alojados llamaba directamente a estas herramientas dentro de la página. La mayoría de los agentes siguen llegando a los sitios web mediante capturas de pantalla, clics y servidores MCP, así que una herramienta WebMCP todavía no es una forma de que lo descubra un asistente de uso masivo.

En resumen, vale la pena entender WebMCP y hacer prototipos ahora, pero todavía no es un canal con el que se pueda contar para las reservas.

## Qué podría significar para el sitio web de un hotel

El sitio de un hotel ya tiene los datos que necesitaría un agente: habitaciones, tarifas, fechas y políticas. Tres experimentos tienen sentido:

1. **Disponibilidad de solo lectura.** Exponga `check_availability` con `readOnlyHint: true`, respaldada por el mismo motor que usa el formulario de reserva, de modo que la respuesta coincida con lo que vería un huésped.
2. **Preguntas sobre políticas.** Una herramienta `get_cancellation_policy` que devuelva el texto de su plan tarifario, con la fecha de su última actualización.
3. **Traspaso a una persona.** Una herramienta `request_callback` que abra su formulario de contacto con las fechas ya rellenadas.

Mantenga los pasos de pago y de cancelación en sus páginas de compra habituales, donde el huésped ve el precio y hace clic para confirmar.

## WebMCP y el resto de su configuración de IA

WebMCP no sustituye al servidor MCP que permite a Claude o ChatGPT leer los datos de su alojamiento. Los dos resuelven problemas distintos:

| | Servidor MCP | Herramientas WebMCP |
|---|---|---|
| Dónde viven las herramientas | En un servidor que usted gestiona o al que se conecta | En la pestaña del navegador del visitante |
| Quién las llama | Un cliente de IA como Claude, ChatGPT, Cursor | Un agente que se ejecuta en esa página |
| Necesita que el visitante esté en su página | No | Sí |
| Uso típico en un hotel | "¿Qué reservas llegan esta semana?" | "¿Hay habitaciones libres el próximo viernes?" en la web de reservas |
| Estado (finales de 2026) | En producción en muchos clientes | Borrador, vista previa temprana en navegadores |

Para conectar los datos de Little Hotelier a un asistente de IA hoy, utilice el servidor MCP descrito en [las guías de configuración de MCP](/blog/little-hotelier-mcp-claude-code-cursor-vscode). Para la parte REST, consulte la [referencia de la API de Hotelier Tools](/blog/hotelier-tools-openapi-rest-api-reference).

::callout{type="note" title="Revise el borrador antes de construir"}
La API de WebMCP sigue cambiando. El documento que leímos tenía fecha del 24 de noviembre de 2026 y cambia nombres entre borradores. Detecte la disponibilidad de `document.modelContext` y de `navigator.modelContext`, mantenga operativa la vía alternativa sin ninguna herramienta y vuelva a leer la especificación antes de cada versión.
::

## Lista de comprobación de seguridad y privacidad

- Marque con `readOnlyHint: true` todo lo que solo lea datos, y con `consequentialHint: true` todo lo que gaste dinero o cambie una reserva.
- Valide cada entrada en el servidor, no solo en el esquema. Un agente puede enviar cualquier valor.
- Devuelva solo lo que un huésped puede ver. No devuelva nombres, teléfonos ni datos de pago de otros huéspedes.
- Use `exposedTo` si su página no debe poder ser llamada desde otros sitios.
- Registre las llamadas a las herramientas para poder ver qué pidió un agente.

## Resumen

- WebMCP es una API de navegador en borrador para herramientas de IA a nivel de página, y todavía no es un W3C Standard.
- El borrador actual usa `document.modelContext.registerTool()`; las versiones anteriores usaban `navigator.modelContext`.
- Chrome tiene una vista previa temprana, y el resto del mercado de navegadores no se ha comprometido.
- Para los hoteles, empiece con herramientas de disponibilidad y de políticas de solo lectura en una página de prueba, y mantenga las reservas y los pagos en su flujo habitual confirmado por una persona.
- Para el acceso de la IA a los datos de su alojamiento hoy, use un servidor MCP, y para software a medida, la API REST.
