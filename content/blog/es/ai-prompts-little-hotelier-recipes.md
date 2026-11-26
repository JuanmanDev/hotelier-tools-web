---
title: "Prompts que funcionan con los asistentes de IA de Little Hotelier: 25 recetas para recepción, pisos, ingresos y contabilidad"
seoTitle: "25 prompts de IA para operar Little Hotelier (2026)"
description: "25 prompts listos para copiar en Claude o ChatGPT con Hotelier Tools: llegadas, pagos, disponibilidad, precios, facturas y correo, y qué comprobar."
date: 2026-11-26
category: ai
tags: [ia, prompts, mcp, claude, chatgpt, little hotelier, recepción, operaciones, ingresos]
keywords: [prompts little hotelier, prompts ia recepción hotel, prompts claude gestión hotelera, prompts chatgpt hotel, ejemplos de prompts ia hotel, preguntas asistente ia little hotelier, prompts operaciones hotel mcp, prompts ingresos hotel ia]
feature: ai-assistant
demoPath: /chat
cover: /images/blog/demo/en/ai-chat-start.webp
coverAlt: "Pantalla de inicio del chat del asistente de IA de Hotelier Tools con preguntas sugeridas sobre llegadas, pagos y disponibilidad"
faq:
  - q: "¿Estos prompts cambian algo en Little Hotelier?"
    a: "La mayoría no. Piden información. Los prompts marcados como propuestas piden al asistente que muestre primero un cambio. Cualquier prompt que aplique un cambio necesita que lo confirmes, y algunas herramientas se ejecutan sin tarjeta fuera del panel."
  - q: "¿Qué app de IA funciona mejor con estos prompts?"
    a: "Cualquier cliente MCP que liste las herramientas de Hotelier Tools: Claude, ChatGPT, Cursor o VS Code. Los resultados dependen de qué herramientas permita tu clave, así que revisa antes los permisos."
  - q: "¿Por qué mis respuestas difieren del panel?"
    a: "El asistente lee a través de herramientas con ventanas de fechas y filtros. Pídele que indique las fechas y los filtros que usó, y compara la misma ventana en el panel antes de fiarte de la cifra."
  - q: "¿Puedo guardar estos prompts?"
    a: "Sí. Guarda en tu app de IA los que uses a menudo y conserva la redacción que te dio una respuesta clara. Añade la ventana de fechas al prompt, ya que 'esta semana' puede significar cosas distintas para herramientas distintas."
  - q: "¿Debería un huésped ver alguna vez estos prompts?"
    a: "No. Son para el personal. Un asistente de cara al huésped necesita su propio diseño, con menos herramientas y límites claros. Consulta las guías de WebMCP y REST para eso."
---

Un buen prompt para un asistente de hotel hace tres cosas: indica la ventana de fechas, indica el resultado que quieres e indica qué hacer si la respuesta no está clara. Las recetas de abajo siguen ese patrón. Cada una dice qué tipo de herramienta usa y qué comprobar antes de actuar según la respuesta.

Conecta primero tu asistente con [la guía de configuración de MCP](/blog/little-hotelier-mcp-claude-code-cursor-vscode). Lee [la lista de herramientas](/blog/hotelier-tools-mcp-tools-list) para ver qué puede hacer cada tipo de herramienta.

## Recepción

1. **Llegadas con incidencias.** "Lista las llegadas de mañana. Para cada una, indica si tiene habitación asignada y si queda algún pago pendiente. Pon primero los problemas."
   *Herramientas: lectura. Comprueba: la ventana de fechas de tu respuesta coincide con el panel.*

2. **Preparación del check-in.** "¿Qué llegadas de los próximos 3 días no tienen habitación asignada o les falta el documento de identidad? Indica el nombre del huésped y la fecha."
   *Herramientas: lectura. Comprueba: que falte el documento de identidad depende de lo que contenga el registro de huéspedes.*

3. **Llegadas tardías.** "¿Quién hace el check-in hoy después de las 20:00, según los datos de la reserva? Resume sus tipos de habitación en una línea cada uno."
   *Herramientas: lectura. Comprueba: las horas de llegada solo valen lo que contenga la reserva.*

4. **Huéspedes que aún deben dinero.** "¿Qué reservas con salida en los próximos 7 días tienen un saldo pendiente? Suma el importe."
   *Herramientas: lectura. Comprueba: el total usa los importes que ve el asistente, no tu banco.*

5. **Redacta un recordatorio, no lo envíes.** "Para las tres reservas con saldo pendiente, redacta un recordatorio amable en español. No envíes nada."
   *Herramientas: solo lectura. Comprueba: lo envías tú mismo.*

## Disponibilidad y ventas

6. **Fechas libres.** "Comprueba la disponibilidad de cada tipo de habitación del 3 al 7 de marzo. Muestra una tabla con los tipos de habitación en las filas y las noches en las columnas."
   *Herramientas: lectura (`check_availability`). Comprueba: la tabla coincide con el calendario.*

7. **Noches sueltas.** "¿Qué noches sueltas de los próximos 30 días están libres en todos los tipos de habitación? Son los huecos que rellenar con una promoción."
   *Herramientas: lectura. Comprueba: las ofertas para rellenar huecos requieren que una persona fije los precios.*

8. **Revisión de canales.** "¿Qué canales están detenidos ahora mismo para algún tipo de habitación? Indica el canal y las fechas."
   *Herramientas: lectura. Comprueba: los cambios de cierre de venta solo se hacen en el panel o mediante una escritura aprobada.*

## Precios e ingresos

9. **Comparación de precios.** "Compara nuestros precios de las próximas 14 noches con los precios de la competencia que tengas. Dime dónde somos más baratos y dónde somos más caros, noche por noche."
   *Herramientas: lectura. Comprueba: los datos de la competencia llevan su propia fecha de actualización.*

10. **Recomendaciones para revisar.** "Muestra las recomendaciones de precios de las próximas 14 noches, con el motivo y el cambio esperado. No apliques nada."
    *Herramientas: lectura. Comprueba: aplica en el panel después de leer los motivos.*

11. **Resumen semanal de ingresos.** "Resume las reservas de la semana pasada por tipo de habitación: número de noches, importe total y media por noche. Señala cualquier cosa inusual."
    *Herramientas: lectura. Comprueba: confirma el total con tu contabilidad para un tipo de habitación.*

## Reservas

12. **Cambio propuesto.** "Para la reserva 1234, propón mover el check-out al día 9. Muestra el antes y el después, y no lo apliques todavía."
    *Herramientas: lectura y propuesta (`propose_reservation_changes`). Comprueba: lee la propuesta línea por línea.*

13. **Encontrar una reserva.** "Encuentra la reserva de una huésped llamada Ana Pérez que llega en febrero. Si hay varias, lístalas con las fechas."
    *Herramientas: lectura. Comprueba: busca la coincidencia por fechas, no solo por nombres.*

14. **Reglas de cancelación.** "¿Cuál es la política de cancelación de la reserva 1234 y cuándo termina el plazo de cancelación gratuita?"
    *Herramientas: lectura (`get_cancellation_policy`). Comprueba: cita la política al huésped solo después de leerla.*

## Facturas y contabilidad

15. **Facturas pendientes.** "¿Qué estancias terminaron la semana pasada y siguen sin factura? ¿Por qué no se puede facturar todavía cada una?"
    *Herramientas: lectura. Comprueba: el motivo que se muestra es lo primero que hay que resolver.*

16. **Resumen trimestral para la gestoría.** "Lista las facturas emitidas el último trimestre por mes, con el número y el total. No incluyas borradores."
    *Herramientas: lectura. Comprueba: compara el total con tu registro de facturas.*

17. **Facturas de proveedores por revisar.** "¿Qué facturas de proveedores recibidas este mes están pendientes de revisión? Muestra el proveedor, el importe y la fecha."
    *Herramientas: lectura (facturas recibidas). Comprueba: cualquier aviso de IBAN va primero.*

## Correo y administración

18. **Clasificación del correo.** "Lista los mensajes recibidos en la dirección de facturas en los últimos 3 días, agrupados por remitente. Marca como urgente cualquier cosa que mencione un cambio bancario o un pago."
    *Herramientas: lectura (correo del hotel). Comprueba: el remitente es una afirmación, no una prueba; verifica por teléfono.*

19. **Solicitudes de pago de Expedia.** "¿Qué solicitudes de pago de Expedia Collect siguen abiertas? Muestra la reserva y el importe."
    *Herramientas: lectura. Comprueba: confirma en la pantalla de Expedia antes de reclamar a un huésped.*

20. **Enlaces de pago.** "¿Qué reservas con saldo pendiente aún no tienen enlace de pago? No crees ninguno."
    *Herramientas: lectura. Comprueba: crear enlaces es un paso aparte que aprueba una persona.*

## Equipos y planificación

21. **Relevo de turno.** "Dame un relevo para esta noche: llegadas, salidas, incidencias abiertas y cualquier cosa con un problema de pago. Máximo 150 palabras."
    *Herramientas: lectura. Comprueba: un vistazo rápido al panel antes de que empiece el turno.*

22. **Lista de pisos.** "Lista las habitaciones con salida hoy y las habitaciones con entrada mañana, en dos columnas, para que pisos pueda planificar el cambio."
    *Herramientas: lectura. Comprueba: las asignaciones de habitación cambian durante el día.*

23. **Camas supletorias.** "¿Qué llegadas de los próximos 7 días necesitan una cama supletoria o una cuna? Muestra el tipo de habitación y el número de huéspedes."
    *Herramientas: lectura. Comprueba: confirma con el huésped antes de preparar la habitación.*

## Trabajar con las respuestas

24. **Pide el método.** "Dime qué herramientas usaste, la ventana de fechas y los filtros. Después da la respuesta."
    *Úsalo siempre que la respuesta importe, como un pago o una factura.*

25. **Pide la incertidumbre.** "¿Qué hay de incierto o de ausente en esta respuesta? ¿Qué campo no encontraste?"
    *Úsalo cuando una cifra parezca demasiado limpia.*

## Reglas para todos los prompts

- Indica las fechas completas, como del 3 al 7 de marzo de 2027.
- Pide las herramientas y los filtros usados cuando una cifra vaya a guiar una decisión.
- Pide una propuesta antes de cualquier cambio y léela.
- Mantén al asistente en herramientas de lectura salvo que una persona vigile cada paso.

Siguiente: [las seis formas de controlar Little Hotelier](/blog/ways-to-control-little-hotelier-with-ai-and-code), o [la guía de decisión entre WebMCP, MCP y REST](/blog/webmcp-vs-mcp-vs-rest-api-which-to-use).
