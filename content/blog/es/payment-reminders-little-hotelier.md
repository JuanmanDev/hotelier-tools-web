---
title: "Recordatorios de pago automáticos para Little Hotelier: reclame los saldos pendientes antes de la llegada"
seoTitle: "Recordatorios de pago automáticos en Little Hotelier (2026)"
description: "Recordatorios de pago automáticos en Little Hotelier: avisos al huésped antes del check-in, resumen al equipo, vista previa y registro de cada envío."
date: 2026-11-25
category: operations
tags: [pagos, recordatorios, little hotelier, saldo pendiente, automatización]
keywords: [recordatorios de pago little hotelier, recordatorio de saldo pendiente hotel, email de recordatorio de pago hotel, reservas sin pagar little hotelier, recordatorio de pago automático hotel, recordatorio antes del check-in sin pagar, saldo pendiente little hotelier, recordatorio de depósito hotel]
feature: automations
demoPath: /payments/reminders
cover: /images/blog/demo/en/payment-reminders-rule-editor.webp
coverAlt: "Editor de reglas de recordatorio de pago en Hotelier Tools con el nombre de la regla, los pasos de recordatorio para huéspedes y para el equipo, y el interruptor para activar la regla"
faq:
  - q: "¿Puede Little Hotelier enviar recordatorios de pago por sí solo?"
    a: "No como una regla de recordatorio que usted controle. Hotelier Tools lee las reservas sin pagar en Little Hotelier y envía los recordatorios que usted configure, en los días que elija. Cada regla está desactivada hasta que usted la active."
  - q: "¿Con qué recordatorios empieza una regla nueva?"
    a: "Con dos recordatorios al huésped, 7 y 2 días antes del check-in, más un resumen para el equipo. Puede cambiar los días, añadir o quitar pasos y renombrar la regla."
  - q: "¿Puedo ver lo que enviaría una regla antes de ponerla en marcha?"
    a: "Sí. La vista previa lee Little Hotelier y muestra lo que la regla haría hoy, incluidas las reservas a las que escribiría. No envía nada ni crea nada."
  - q: "¿Se envían recordatorios a reservas pagadas o canceladas?"
    a: "No. Un recordatorio se rechaza para una reserva cancelada o pagada, y un recordatorio que ya se envió a una reserva no se envía dos veces."
  - q: "¿Un recordatorio cobra al huésped?"
    a: "No. Un recordatorio pide al huésped que pague. No cobra dinero, y el enlace de pago que lo acompaña es el mismo que usted crea en Hotelier Tools."
---

Los saldos pendientes son el motivo más frecuente por el que un hotel llama a un huésped el día antes de la llegada. Los recordatorios de pago automáticos envían ese mensaje por usted, con un calendario que usted controla, y registran cada envío para que vea a quién se reclamó y quién pagó. Esta guía explica cómo funcionan las reglas en Hotelier Tools para Little Hotelier, cómo probar una con seguridad y qué muestra el registro.

## Por qué automatizar el recordatorio

La mayoría de los saldos pendientes no son rechazos. El huésped reservó, tenía intención de pagar y se le olvidó. Un recordatorio una semana antes de la llegada, y otro más corto dos días antes, suele resolverlo. Hacerlo a mano significa revisar cada reserva, redactar cada mensaje y acordarse de parar cuando el huésped paga. Una regla hace las tres cosas, y las hace a la vez para todas las estancias que cumplen las condiciones.

## Qué hace una regla

Una **regla** elige qué reservas sin pagar reclama y luego envía sus recordatorios:

- **Recordatorios al huésped.** Cada paso tiene su propio momento, por ejemplo 7 días y 2 días antes del check-in. Cada recordatorio puede incluir un enlace de pago, de modo que el huésped paga con un solo clic.
- **Resumen para el equipo.** Un mensaje a su propio equipo con lo que todavía se debe, para que recepción pueda hacer el seguimiento con una llamada.
- **Un interruptor.** Una regla se guarda **desactivada**. Actívela cuando esté conforme con ella y empezará a escribir a los huéspedes según su calendario.

Cuando crea una regla, esta empieza con los dos recordatorios al huésped y el resumen para el equipo ya configurados. Puede renombrarla, cambiar los días, reemplazar su configuración completa o eliminarla. Al eliminar una regla se borran la regla y su calendario, pero los mensajes que ya envió permanecen en el registro.

## Pruebe antes de ponerla en marcha

Use la **vista previa** de cualquier regla antes de activarla. La vista previa lee Little Hotelier y muestra lo que la regla haría hoy: a qué reservas escribiría, en qué paso de recordatorio entra cada una y cuánto se debe. No envía nada ni crea nada. También puede previsualizar una configuración sin guardar, para probar un cambio antes de comprometerse con él.

::prompt{label="Claude"}
¿Cuáles de las llegadas de esta semana todavía deben dinero y qué les enviaría hoy una regla de recordatorios?
::

Si la vista previa muestra una reserva que no esperaba, corríjala en Little Hotelier antes de activar la regla. Una vez activada, la regla escribe a los huéspedes por sí sola.

## Qué detiene un recordatorio

Los recordatorios son cuidadosos con lo que envían:

- Una reserva **cancelada** nunca recibe recordatorio.
- Una reserva **pagada** no recibe recordatorio.
- Un recordatorio que **ya se envió** para una reserva no se vuelve a enviar.
- También se puede enviar un **recordatorio individual** ahora mismo, fuera de su calendario, para una reserva. Se rechaza si la reserva está cancelada, pagada o ya recibió el recordatorio.

Estas comprobaciones se hacen sobre la reserva real, no sobre una copia, así que un huésped que paga después de la vista previa no recibe un recordatorio por error.

## Lea el registro

El registro lista cada recordatorio, del más reciente al más antiguo. De cada uno ve:

- la reserva, y si el mensaje fue al huésped o al equipo,
- si se envió, falló u omitió, y el motivo cuando no se envió,
- el importe que todavía se debía cuando se redactó,
- si el enlace de pago que lo acompañaba se pagó.

Revise el registro pasados los primeros días. Una serie de fallos suele indicar una dirección de huésped que rebota, y puede corregirla en Little Hotelier antes del siguiente paso.

## Los recordatorios y el resto de su configuración

Los recordatorios de pago funcionan junto con las otras herramientas que ya leen sus reservas:

- Las **comprobaciones automáticas** señalan un saldo pendiente a la llegada, de modo que recepción lo ve aunque el recordatorio no haya llegado al huésped. Consulte las [comprobaciones automáticas de reservas](/blog/hotel-front-desk-checklist-automation).
- Los **enlaces de pago** son el enlace que puede llevar un recordatorio. Cree uno para una sola reserva en [enlaces de pago para Little Hotelier](/blog/little-hotelier-payment-links).
- Las ejecuciones programadas usan el mismo sistema de tareas que las demás automatizaciones, con un registro y un correo electrónico si hay un fallo.

## Buenas prácticas

- Empiece con una regla para un tipo de habitación o un canal, y revise el registro durante una semana antes de añadir más.
- Mantenga el primer recordatorio lo bastante temprano para que el huésped aún pueda pagar antes de la llegada.
- No use un recordatorio para reclamar una disputa. Pásela a una persona.
- Revise el resumen del equipo cada mañana; es la forma más fácil de detectar lo que el huésped no respondió.

## Resumen

- Una regla de recordatorios lee las reservas sin pagar de Little Hotelier y envía los recordatorios que usted configure, en los días que elija.
- Las reglas nuevas empiezan con dos recordatorios al huésped (7 y 2 días antes del check-in) y un resumen para el equipo, y empiezan desactivadas.
- La vista previa muestra lo que haría una regla sin enviar ni crear nada.
- Las reservas canceladas, pagadas y ya recordadas se omiten.
- El registro muestra cada envío, fallo y omisión, con el importe pendiente.
