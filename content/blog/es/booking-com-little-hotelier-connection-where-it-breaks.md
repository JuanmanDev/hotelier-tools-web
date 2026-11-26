---
title: "Booking.com y Little Hotelier: dónde se rompe la conexión y cómo Hotelier Tools la revisa por ti"
seoTitle: "Problemas de conexión Booking.com y Little Hotelier (2026)"
description: "Reservas, restricciones, mensajes y pagos pasan entre Booking.com y Little Hotelier. Dónde falla y cómo Hotelier Tools revisa cada enlace de la cadena."
date: 2026-11-26
category: operations
tags: [booking.com, little hotelier, channel manager, sincronización, overbooking, automated checks, operaciones]
keywords: [conexión booking.com little hotelier, sincronización little hotelier booking.com, booking.com no sincroniza con little hotelier, problemas channel manager booking.com, problemas little hotelier booking.com, overbooking booking.com little hotelier, sincronización disponibilidad booking.com hotel, revisión channel manager hotel]
feature: automated-checks
demoPath: /automated-checks/issues
cover: /images/blog/demo/en/ota-missing-calendar-double-booked.webp
coverAlt: "Calendario de Hotelier Tools que muestra una habitación con doble reserva porque una reserva de Booking.com no llegó a tiempo al calendario de Little Hotelier"
faq:
  - q: "¿Qué conecta Booking.com con Little Hotelier?"
    a: "Little Hotelier actúa como tu channel manager. Las reservas llegan desde Booking.com, y la disponibilidad, las tarifas y las restricciones salen hacia él. Los mensajes de los huéspedes y los pagos siguen sus propios caminos, por eso un enlace puede funcionar mientras otro falla."
  - q: "¿Cuál es el fallo de conexión más común?"
    a: "Una reserva que llega tarde o que no llega. Entonces la habitación sigue a la venta en otro canal, y la primera señal es una reserva doble o un huésped en la puerta. Comprueba la reserva con Booking.com el mismo día en que se hizo."
  - q: "¿Puede Hotelier Tools avisarme cuando falta una reserva de Booking.com?"
    a: "Sí. Las automated checks y la alerta de reservas ausentes comparan lo que muestran los canales con lo que hay en Little Hotelier, de modo que el hueco se señala en lugar de descubrirse en el check-in. La alerta solo es tan buena como la ventana de revisión que configures, así que revísala cada semana."
  - q: "¿Hotelier Tools cambia mi disponibilidad en Booking.com?"
    a: "Las restricciones como stop sell, CTA y CTD se configuran en Little Hotelier y llegan a Booking.com a través de esa conexión. Hotelier Tools puede mostrarte la política de restricciones y lo que tiene cada canal, para que veas cuándo no coinciden. Comprueba cualquier cambio automático antes de fiarte de él."
  - q: "¿Es Hotelier Tools un producto oficial de Booking.com o de Little Hotelier?"
    a: "No. Hotelier Tools es una herramienta independiente que usa tu propio acceso a Little Hotelier. No está afiliada ni respaldada por Booking.com ni por SiteMinder, y no sustituye la conexión del canal."
---

Para la mayoría de los hoteles, Booking.com es una sola cosa: una página donde aparecen reservas. En la práctica es una cadena. Little Hotelier está en el medio como channel manager, y por esa cadena circulan cuatro flujos distintos: las reservas que entran, la disponibilidad y las tarifas que salen, los mensajes de los huéspedes que van en ambos sentidos y el dinero, que se mueve con su propio calendario. Cada enlace puede fallar sin avisar, y el fallo suele aparecer en recepción. Este artículo sigue esa cadena, muestra dónde se rompe y explica qué revisa Hotelier Tools para que encuentres el hueco antes que un huésped.

Para el caso detallado de una reserva que nunca llegó, lee [Reserva de Booking.com o Expedia que no aparece en Little Hotelier](/blog/ota-bookings-missing-little-hotelier). Para las reglas de restricciones, lee [CTA, CTD, estancia mínima y stop sell](/blog/little-hotelier-cta-ctd-stop-sell).

## Los cuatro flujos

| Flujo | Dirección | Qué falla | Qué te cuesta |
|---|---|---|---|
| Reservas | Booking.com a Little Hotelier | Reserva tardía, ausente o duplicada | Overbooking, un huésped sin habitación o una habitación vendida dos veces |
| Disponibilidad, tarifas, restricciones | Little Hotelier a Booking.com | Un stop sell o una fecha cerrada que no se actualiza, o una tarifa distinta | Una venta que no querías, o una venta perdida |
| Mensajes de huéspedes | En ambos sentidos, a menudo por la extranet | Un mensaje visto tarde o respondido en el lugar equivocado | Huéspedes descontentos, preguntas de check-in sin atender |
| Dinero | Booking.com al hotel, con su propio calendario | Una tarjeta rechazada o un cargo por no presentación sin cobrar | Noches sin cobrar, tiempo perdido reclamando |

Cada fila tiene sus propias señales de alerta. La tabla es lo primero que hay que mirar cuando algo no cuadra.

## Dónde se rompe la cadena en la práctica

**Una reserva llega tarde.** La habitación sigue a la venta unos minutos después de que el huésped haya pagado. Si otro canal la reserva en ese intervalo, tienes una reserva doble. La solución es comprobar las reservas nuevas con el calendario el mismo día, no al final de la semana.

**Una restricción no llega al canal.** Cierras una fecha en Little Hotelier, pero Booking.com sigue vendiéndola. O al revés: reabriste una noche y el canal nunca lo recibió. En ambos casos el calendario y el canal no coinciden, y solo un huésped lo nota.

**Dos sistemas editan la misma habitación.** Una tarifa cambiada en la extranet de Booking.com y luego cambiada otra vez en Little Hotelier. Gana la última que se escribe, y puede que no sea la que querías. Elige un único lugar para editar precios y restricciones, y trata el otro como una vista.

**Los mensajes se quedan en la extranet.** Un huésped escribe en Booking.com sobre un check-in tardío. Nadie en recepción lo ve, porque el mensaje está en una pantalla que recepción no abre. Un mensaje que espera un día es una queja.

**La tarjeta falla, o el huésped no se presenta.** Una reserva de Booking.com con tarjeta no válida o con no presentación requiere una respuesta distinta a una estancia normal: un cargo, una nota o una cancelación, según la política. [Tarjeta no válida o no presentación en Booking.com: qué hacer](/blog/booking-com-invalid-card-no-show) explica los pasos.

## Por qué sigue pasando

La cadena tiene cuatro responsables: Booking.com, SiteMinder (que gestiona la conexión de canales detrás de Little Hotelier), Little Hotelier y tú. Ninguno ve el panorama completo, así que nadie vigila el hueco. Además, la conexión funciona mejor con un ritmo regular. Si cambia una contraseña, se vuelve a autorizar una conexión o se pausa un plan, los flujos se detienen en silencio.

::screenshot{src="/images/blog/demo/en/ota-missing-checks-issues.webp" alt="Lista de incidencias de Automated checks en Hotelier Tools que señala una reserva presente en un canal pero ausente de Little Hotelier" caption="Un hueco entre el canal y Little Hotelier aparece como una incidencia, con la reserva y el canal indicados, así que no se descubre en el check-in." path="/automated-checks/issues"}
::

## Qué revisa Hotelier Tools por ti

Hotelier Tools no sustituye la conexión. Vigila los resultados de la conexión, desde un segundo lugar:

- **Reservas ausentes.** La revisión de OTA compara lo que muestra Booking.com con lo que hay en Little Hotelier, y lanza una alerta si hay un hueco. Consulta [la guía de automated checks](/blog/automated-checks-little-hotelier-reservations).
- **Reservas dobles.** La revisión del calendario muestra dónde se solapan dos estancias en una habitación, para que veas el choque el mismo día.
- **Restricciones.** Las políticas de restricciones te permiten ver cómo están configurados stop sell, CTA y CTD, para compararlos con lo que tiene cada canal. Lee [la guía de restricciones](/blog/little-hotelier-cta-ctd-stop-sell) para saber cómo funciona cada una.
- **Mensajes.** Los mensajes de Booking.com se leen en la misma bandeja que WhatsApp y el correo, así que recepción los ve sin abrir la extranet. Consulta [cómo gestionar los mensajes de huéspedes de Booking.com](/blog/booking-com-guest-messages).
- **Dinero.** La vista de comisiones muestra lo que se queda Booking.com, para que el neto que esperabas coincida con el neto que recibiste. Consulta [cuánta comisión cobra Booking.com](/blog/booking-com-commission).

::screenshot{src="/images/blog/demo/en/ota-missing-calendar-double-booked.webp" alt="Calendario de reservas de Hotelier Tools con una habitación mostrada dos veces la misma noche, señalada como reserva doble" caption="Una reserva doble se ve en el calendario el mismo día en que ocurre, no en el check-in." path="/reservations/calendar"}
::

## Una rutina diaria de cinco minutos

1. **Abre la lista de incidencias.** Resuelve cualquier incidencia de OTA o de calendario de las últimas 24 horas.
2. **Comprueba las reservas nuevas.** Confirma que cada una de Booking.com existe en Little Hotelier con las mismas fechas y habitación.
3. **Echa un vistazo al calendario.** Busca cualquier habitación con dos reservas la misma noche.
4. **Lee los mensajes de Booking.com.** Responde o haz que recepción se encargue antes del próximo check-in.
5. **Anota cualquier error de conexión.** Un inicio de sesión fallido o una conexión en pausa se pasa, el mismo día, a quien sea responsable de la cuenta.

## Qué no hacer

- No edites el mismo precio o restricción en dos lugares.
- No des por hecho que el canal tiene razón porque parece seguro; comprueba el calendario.
- No canceles una reserva de Booking.com para arreglar un problema de sincronización antes de confirmar que es un duplicado.
- No compartas un acceso para facilitar el arreglo de la conexión. Usa los accesos de equipo y los roles descritos en [roles y permisos del equipo](/blog/team-roles-permissions-little-hotelier).

## Resumen

- El enlace de Booking.com son cuatro flujos, no uno: reservas, restricciones, mensajes y dinero.
- Cada flujo puede fallar en silencio, y la primera señal suele aparecer en recepción.
- Little Hotelier sigue siendo el channel manager; Hotelier Tools revisa los resultados desde un segundo lugar.
- Una rutina diaria de cinco minutos detecta la mayoría de los huecos antes de que llegue un huésped.

Guías relacionadas: [reservas de OTA ausentes](/blog/ota-bookings-missing-little-hotelier), [restricciones y stop sell](/blog/little-hotelier-cta-ctd-stop-sell) y [automated checks](/blog/automated-checks-little-hotelier-reservations).
