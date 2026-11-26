---
title: "Herramientas MCP de Hotelier Tools: qué puede leer y qué puede cambiar un asistente de IA (lectura frente a escritura)"
seoTitle: "Lista de herramientas MCP de Hotelier Tools (2026)"
description: "Herramientas del servidor MCP de Hotelier Tools para Claude, ChatGPT y Cursor: lectura, escritura, acciones solo del panel y cómo ver la lista actual."
date: 2026-11-26
category: ai
tags: [mcp, herramientas, asistente de ia, claude, chatgpt, cursor, little hotelier, permisos]
keywords: [herramientas mcp hotelier tools, lista herramientas servidor mcp hotel, herramientas mcp little hotelier, claude little hotelier herramientas, chatgpt little hotelier mcp, mcp lectura vs escritura hotel, check_availability mcp, herramienta mcp list_arrivals]
feature: api-mcp
demoPath: /developer/mcp-setup
cover: /images/blog/demo/en/mcp-setup.webp
coverAlt: "Página de configuración de MCP en Hotelier Tools con la dirección del servidor, el marcador de la clave y las pestañas de configuración de cliente"
faq:
  - q: "¿Cuántas herramientas tiene el servidor MCP de Hotelier Tools?"
    a: "Más de 100 herramientas de hotel, a finales de noviembre de 2026. La lista actual cambia con las versiones, así que pide a tu cliente que liste las herramientas o consulta la página de configuración de MCP."
  - q: "¿Qué herramientas solo leen datos?"
    a: "Algunos ejemplos son list_arrivals, check_availability, list_room_types, list_hotel_mail_messages, list_hotel_mail_addresses, list_expedia_payment_requests y get_cancellation_policy. Sus nombres dicen lo que hacen, y no cambian nada."
  - q: "¿Qué herramientas cambian datos?"
    a: "Algunos ejemplos son apply_reservation_changes, apply_price_recommendations, set_channel_stop_sell, create_payment_link, request_expedia_payments y rotate_hotel_mail_address. Una escritura se ejecuta cuando se llama a la herramienta."
  - q: "¿Puede un asistente de IA enviar una factura a un huésped?"
    a: "No mediante MCP. Enviar facturas por correo a los huéspedes, los reembolsos, presentar la encuesta del INE, las invitaciones al equipo, enviar por correo enlaces a los huéspedes, responder preguntas de Booking.com y la comprobación de la lista de espera que envía mensajes a los huéspedes son solo del panel."
  - q: "¿Cómo evito que un agente haga cambios?"
    a: "Usa una clave solo con permisos de lectura e indica al agente en sus instrucciones que use herramientas de lectura. Una clave no puede hacer más de lo que puede hacer la persona que hay detrás, así que los permisos son el verdadero control."
---

Cuando conectas Claude, ChatGPT o Cursor a Hotelier Tools, el asistente recibe una lista de herramientas. Cada herramienta tiene un nombre, una descripción sencilla y las entradas que acepta. Este artículo explica los tipos de herramientas del servidor, da ejemplos de las de lectura y de escritura, enumera las acciones reservadas al panel y muestra cómo comprobar tú mismo la lista actual.

Si aún no te has conectado, sigue [la guía de configuración de MCP](/blog/little-hotelier-mcp-claude-code-cursor-vscode). Para ver la diferencia entre el servidor y una simple llamada REST, lee [qué es un servidor MCP](/blog/what-is-mcp-server-hotels).

## ¿Cuántas herramientas hay?

El servidor MCP de Hotelier Tools ofrece más de 100 herramientas de hotel. Esa cifra cambia a medida que se añaden funciones, así que no te fíes de ella para un plan a largo plazo. Pide a tu cliente que liste las herramientas, o abre la página de configuración de MCP en el panel, que muestra lo que puede usar tu clave.

## Herramientas de lectura: se pueden consultar con libertad

Las herramientas de lectura devuelven información y no cambian nada. Úsalas para preguntas, informes y comprobaciones. Ejemplos:

| Herramienta | Qué puede obtener el asistente |
|---|---|
| `list_arrivals` | Huéspedes que hacen el check-in en un rango de fechas, con estado y situación de pago |
| `check_availability` | Si los tipos de habitación están libres en un rango de fechas |
| `list_room_types` | Los tipos de habitación y sus nombres |
| `list_hotel_mail_messages` | Mensajes que llegaron a la dirección de facturas del alojamiento |
| `list_hotel_mail_addresses` | Las direcciones que reciben el correo del hotel |
| `list_expedia_payment_requests` | Solicitudes de pago de Expedia Collect y su estado |
| `get_cancellation_policy` | La política de cancelación que se aplica a una reserva |

Las herramientas de lectura son la opción por defecto adecuada para un asistente. Pregúntale cosas como "¿qué llegadas de esta semana siguen sin habitación asignada?" y compara la respuesta con el panel las primeras veces.

## Herramientas de escritura: se ejecutan al llamarlas

Las herramientas de escritura cambian datos en Little Hotelier o envían algo a un huésped. Ejemplos:

| Herramienta | Qué cambia |
|---|---|
| `propose_reservation_changes` | Muestra un antes y un después de una reserva. Por sí sola no cambia nada. |
| `apply_reservation_changes` | Aplica el cambio propuesto. Necesita `confirmed: true`. |
| `apply_price_recommendations` | Escribe en Little Hotelier los precios recomendados |
| `set_channel_stop_sell` | Detiene o reabre las ventas de un canal |
| `create_payment_link` | Crea un enlace de pago que puede usar un huésped |
| `request_expedia_payments` | Pide a Expedia que cobre el pago |
| `rotate_hotel_mail_address` | Sustituye la dirección de facturas del alojamiento |

El flujo de reservas tiene dos pasos por diseño. Pide una propuesta, lee el antes y el después, y después aplica con confirmación. Haz de esto un hábito con cualquier herramienta que escriba.

::callout{type="warning" title="Sin tarjeta de aprobación fuera del panel"}
En el panel, un cambio espera a que lo apruebe una persona. Cuando Claude, ChatGPT o Cursor llaman a una herramienta de escritura, esta se ejecuta de inmediato. La confirmación dentro de tu app de IA es la única comprobación, así que mantenla activada y no uses modos de ejecución automática con este servidor.
::

## Acciones solo del panel

Algunas acciones se dejan fuera del servidor MCP a propósito, porque llegan a huéspedes o a autoridades y necesitan que una persona pulse el botón. En el momento de escribir esto son:

- enviar facturas por correo a los huéspedes
- reembolsos
- presentar la encuesta del INE
- invitaciones al equipo
- enviar por correo enlaces a los huéspedes
- responder preguntas de Booking.com
- la comprobación de la lista de espera que envía mensajes a los huéspedes

Si necesitas alguna de estas desde código, la REST API tiene sus propias reglas. Lee [la guía de la API de facturas](/blog/hotel-api-invoices-pdf-download) antes de automatizar cualquier cosa que se envíe a un huésped.

## Los permisos deciden lo que puede hacer una herramienta

Una herramienta no es un permiso. Una clave lleva los permisos de la persona que la creó, en un alojamiento. Una clave de recepción puede listar llegadas, pero no puede aplicar precios si su rol no lo permite. Así que la configuración más segura es:

1. Crea una clave para el asistente, con el nombre de la app, como `claude-desk`.
2. Da a la persona que hay detrás solo el rol que necesita el trabajo del asistente.
3. Comprueba que el asistente recibe un error de permiso claro cuando intenta algo fuera de ese rol.

## Cómo ver la lista actual

- En tu cliente de IA, pídele que liste las herramientas disponibles del servidor de Hotelier Tools. Todos los clientes MCP las muestran.
- Abre la página de configuración de MCP en el panel para ver la dirección actual y los marcadores de clave.
- Lee la descripción de cada herramienta antes de usarla por primera vez.

## Resumen

- Más de 100 herramientas; lee la lista actual en lugar de fiarte de una cifra.
- Las herramientas de lectura son seguras para preguntas. Las de escritura se ejecutan en cuanto se llaman.
- Los cambios de reserva tienen dos pasos: proponer y después aplicar con `confirmed: true`.
- Algunas acciones se quedan en el panel a propósito.
- Los permisos de la clave son el verdadero límite, así que acótalos.

Siguiente: [ejemplos de prompts para asistentes de IA](/blog/ai-prompts-little-hotelier-recipes) y [la comparación entre MCP y REST](/blog/webmcp-vs-mcp-vs-rest-api-which-to-use).
