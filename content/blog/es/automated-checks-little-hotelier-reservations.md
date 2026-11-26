---
title: "Comprobaciones automáticas para reservas de Little Hotelier: detecte habitaciones, documentos y saldos que faltan en cada etapa de la estancia"
seoTitle: "Comprobaciones automáticas de reservas en Little Hotelier (2026)"
description: "Las comprobaciones automáticas leen Little Hotelier en cinco momentos de la estancia y señalan habitaciones, documentos, direcciones, saldos y no readmitidos."
date: 2026-11-25
category: operations
tags: [comprobaciones automáticas, reservas, little hotelier, recepción, cumplimiento]
keywords: [comprobaciones automáticas little hotelier, comprobación de reservas hotel, comprobación de habitación sin asignar hotel, comprobación de documento de identidad huésped hotel, automatización lista de check-in hotel, alerta de saldo pendiente hotel, comprobación de huéspedes no admitidos hotel, incidencias de reservas little hotelier]
feature: automated-checks
demoPath: /automated-checks/issues
cover: /images/blog/demo/en/automated-checks-issues.webp
coverAlt: "Página de incidencias de Automated Checks en Hotelier Tools con problemas de reservas como una habitación sin asignar, un documento de identidad que falta o un saldo pendiente, agrupados por reserva con un botón Verify"
faq:
  - q: "¿Qué buscan las comprobaciones automáticas en Little Hotelier?"
    a: "Una habitación sin asignar, un documento de identidad o una dirección que faltan, un saldo pendiente y un huésped de su lista de no readmitir. Qué comprobaciones se ejecutan depende del momento de la estancia."
  - q: "¿Las comprobaciones modifican mis reservas?"
    a: "No. Solo avisan. Ninguna comprobación edita, cancela ni cobra una reserva. La única excepción es el check-out automático opcional, que escribe en Little Hotelier y está desactivado por defecto."
  - q: "¿Cómo cierro una incidencia?"
    a: "Corrija la reserva en Little Hotelier y pulse Verify en la incidencia. Las comprobaciones se ejecutan de nuevo sobre esa reserva, y la incidencia se cierra cuando el problema ha desaparecido."
  - q: "¿Con qué frecuencia se ejecutan las comprobaciones?"
    a: "Como máximo una vez por hora para cada trabajo, porque cada ejecución inicia sesión en Little Hotelier."
  - q: "¿Qué comprobaciones debo seguir haciendo a mano?"
    a: "Las tarjetas no válidas de Booking.com, el número de huéspedes y las horas de llegada. Eso requiere que una persona lea la reserva y decida."
---

La mayoría de los problemas de recepción se ven en Little Hotelier días antes de que llegue el huésped: una estancia sin habitación, un documento de identidad que falta, una dirección en blanco, un saldo que nadie ha reclamado. Las comprobaciones automáticas leen sus reservas según un calendario y reúnen esos problemas en una sola lista, agrupados por reserva, para que se corrijan antes de que el huésped esté en el mostrador. Esta guía explica los cinco momentos de una estancia, cómo activarlos y cómo se cierra una incidencia.

## Cinco momentos de una estancia

Cada momento es un trabajo programado propio y comprueba un conjunto distinto de cosas:

| Momento | Qué reservas | Qué comprueba |
|---|---|---|
| Después de hacer una reserva | Reservadas ayer y hoy | Habitación, documento de identidad, dirección y la lista de no readmitir |
| Antes de que lleguen | Check-in desde hoy hasta 7 días adelante (de 1 a 60 días, ajustable) | Habitación, pago y la lista de no readmitir |
| Cuando llegan | Check-in hoy | Documento de identidad, dirección y habitación |
| Mientras están alojados | Check-in en los últimos 7 días (ajustable) | Documento de identidad y dirección |
| Cuando se van | Check-out hoy | Documento de identidad, dirección y saldo |

El momento «antes de que lleguen» es el mejor punto de partida. Detecta una estancia sin habitación cuando todavía hay tiempo de asignar una.

## Active un momento

Abra el momento en **Automated Checks** (`/automated-checks`), active o desactive sus comprobaciones y pulse **Save and activate task**. Hotelier Tools crea el trabajo con un calendario. Antes de confiar en él, revise el calendario en la página de tareas programadas, para saber cuándo se ejecuta.

Necesita tener Little Hotelier conectado en **Credentials** y los destinatarios del informe definidos en **Settings > Notifications**. Cada ejecución envía un correo con el informe a esos destinatarios.

::callout{type="note" title="Beta, y solo avisa"}
Las comprobaciones automáticas están en beta. Leen Little Hotelier y generan incidencias, pero no modifican, cancelan ni cobran una reserva. Revise la lista de incidencias antes de actuar y mantenga su propio procedimiento para contactar con los huéspedes.
::

## Trabaje las incidencias

Las incidencias aparecen en **Issues** (`/automated-checks/issues`), agrupadas por reserva, de modo que una reserva con dos problemas aparece como una sola entrada. Para cada una:

1. Abra la reserva y corríjala en Little Hotelier: asigne la habitación, añada el documento de identidad, complete la dirección o registre el pago.
2. De vuelta en la incidencia, pulse **Verify**. Las comprobaciones se ejecutan de nuevo sobre esa reserva, y la incidencia se cierra si el problema ha desaparecido.

Si un problema no depende de usted, como un huésped que no ha enviado su documento de identidad, deje la incidencia abierta y anote el siguiente paso en la reserva. El informe seguirá mostrándola hasta que se resuelva.

## La lista de no readmitir

La **Do-not-rebook list** (`/automated-checks/watchlist`) contiene a los huéspedes que usted ha marcado. Cada noche, las comprobaciones comparan las reservas nuevas y las próximas llegadas con esa lista. Una coincidencia se convierte en una incidencia y en una línea del informe.

Una coincidencia nunca rechaza a un huésped. Avisa a su equipo de que una reserva necesita una decisión. Cómo mantener una lista así dentro de la ley y qué incluir en ella se explica en [la guía de la lista de huéspedes no admitidos](/blog/hotel-do-not-rent-list).

## Lo que las comprobaciones no hacen

Algunos problemas requieren a una persona, y las comprobaciones no pretenden lo contrario:

- Las **tarjetas no válidas de Booking.com** requieren una decisión sobre qué hacer con el huésped.
- El **número de huéspedes y las horas de llegada** no se comprueban automáticamente; siguen siendo una comprobación manual.
- Los **pagos** se señalan como un saldo pendiente, pero el recordatorio y la conversación siguen a su cargo. Para los recordatorios, consulte los [recordatorios de pago automáticos](/blog/payment-reminders-little-hotelier).

Para la rutina que hay detrás de las comprobaciones, lea [la lista de tareas de recepción](/blog/hotel-front-desk-checklist-automation).

## Límites que conviene conocer

- **Frecuencia.** Como máximo una vez por hora para cada trabajo, porque cada ejecución inicia sesión en Little Hotelier.
- **Inicio de sesión.** Si caduca su contraseña de Little Hotelier, los trabajos se ponen en pausa en lugar de reintentar hasta que guarde la nueva.
- **Solo avisa.** No se edita nada en Little Hotelier a menos que active el check-out automático opcional, que está desactivado por defecto.

## Resumen

- Las comprobaciones se ejecutan en cinco momentos de una estancia, cada uno con su propio trabajo y su propia lista de comprobaciones.
- Las incidencias se agrupan por reserva, de modo que una reserva con varios problemas es un solo elemento.
- Corrija la reserva en Little Hotelier y luego pulse Verify para cerrar la incidencia.
- La lista de no readmitir se compara cada noche, y una coincidencia es una decisión para su equipo, no un rechazo automático.
- Las comprobaciones solo avisan, y tres casos siguen siendo manuales: las tarjetas no válidas de Booking.com, el número de huéspedes y las horas de llegada.
