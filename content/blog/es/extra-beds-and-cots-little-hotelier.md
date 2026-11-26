---
title: "Camas supletorias y cunas para Little Hotelier: sepa quién las necesita antes de que lleguen"
seoTitle: "Camas supletorias y cunas en Little Hotelier (2026)"
description: "Encuentre las llegadas que necesitan cama supletoria o cuna en Little Hotelier, vea qué habitaciones se quedan cortas y avise a recepción y al huésped a tiempo."
date: 2026-11-25
category: operations
tags: [camas supletorias, cunas, little hotelier, recepción, habitaciones, llegadas]
keywords: [cama supletoria little hotelier, cuna little hotelier, gestión de camas supletorias hotel, solicitud de cuna hotel, capacidad de habitación cama supletoria hotel, niños en cama hotel recuento, recordatorio cama supletoria hotel, capacidad de habitación little hotelier]
feature: automations
demoPath: /extra-beds/upcoming
cover: /images/blog/demo/en/extra-beds-upcoming.webp
coverAlt: "Próximas llegadas en Hotelier Tools que necesitan una cama supletoria o una cuna, listadas por fecha con el tipo de habitación y el número de camas supletorias"
faq:
  - q: "¿Cómo decide el sistema que una estancia necesita una cama supletoria?"
    a: "Compara los huéspedes de la reserva con las camas que incluye cada tipo de habitación. Los niños que comparten cama y los bebés que necesitan cuna se cuentan como usted lo haya definido en la configuración de camas supletorias."
  - q: "¿Qué pasa si no se conoce el número de camas de la habitación?"
    a: "La llegada aparece en una lista aparte, como una llegada cuyas camas de habitación no se conocen. Nunca se adivina. Escriba el número de camas de ese tipo de habitación o deje que Hotelier Tools vuelva a leer los tipos de habitación desde Little Hotelier."
  - q: "¿A quién se avisa de las camas supletorias?"
    a: "A las personas que usted elija en la configuración, por los canales que elija, según el calendario de la tarea notifyExtraBeds. Los destinatarios deben ser direcciones suyas, y un número de WhatsApp debe estar en formato internacional."
  - q: "¿Esto cambia algo en Little Hotelier?"
    a: "No. Leer los tipos de habitación y las próximas llegadas no cambia nada en Little Hotelier, y los avisos solo van a su equipo o a sus propias direcciones."
  - q: "¿Qué pasa cuando el inicio de sesión de Little Hotelier está en pausa?"
    a: "La lectura de habitaciones se rechaza con un mensaje claro y no se intenta nada. Corrija el inicio de sesión en Little Hotelier y luego vuelva a leer los tipos de habitación."
---

Las camas supletorias y las cunas son una de las sorpresas más habituales en recepción. Una familia reserva una doble estándar, la reserva tiene tres huéspedes y nadie ha preparado una cama. Esta guía muestra cómo Hotelier Tools encuentra las llegadas que necesitan una cama supletoria o una cuna, avisa a las personas que preparan la habitación y qué hacer cuando el tipo de habitación no indica cuántas camas tiene.

## Qué cuenta como cama supletoria o cuna

Little Hotelier guarda los huéspedes de una reserva, pero no siempre la cama que realmente tiene un tipo de habitación. Hotelier Tools lo calcula con dos reglas que usted define:

- **Niños en una cama.** Un niño que comparte cama se cuenta como un huésped que necesita un lugar, de modo que una habitación con dos huéspedes incluidos y un niño pasa a ser una estancia con cama supletoria.
- **Bebés en una cuna.** Un bebé que necesita cuna se lista aparte, para que recepción pueda preparar una aunque la habitación tenga camas suficientes.

Cada tipo de habitación tiene su propio número de camas: los huéspedes que Little Hotelier incluye, y el número que su alojamiento escribió cuando es distinto. La página de configuración muestra ambos, para que vea de dónde viene el número de un tipo de habitación.

## Vea las llegadas que necesitan una

**Upcoming** (`/extra-beds/upcoming`) lista las llegadas que necesitan una cama supletoria o una cuna, desde hoy hasta la fecha que elija. Por defecto son los próximos 14 días y el máximo es 31. Cada fila muestra la fecha de llegada, la habitación, los huéspedes y lo que se necesita. Una lista aparte muestra las llegadas cuyas camas de habitación no se conocen, para que no se adivine nada.

::callout{type="tip" title="Revise primero las desconocidas"}
Una llegada cuyas camas de habitación se desconocen no es un error. Significa que el tipo de habitación todavía no tiene un número de camas. Complete ese tipo de habitación una vez y cada llegada futura de esa habitación se decidirá automáticamente.
::

## Avise al equipo a tiempo

La tarea **notifyExtraBeds** envía el aviso a las personas que usted elija, según el calendario que defina. También registra cuándo se ejecutó por última vez, para que vea que el equipo fue avisado. Usted elige:

- quién recibe el aviso, solo entre sus propias direcciones,
- los canales, como el correo electrónico o WhatsApp; un número de WhatsApp debe estar en formato internacional.

Compare el aviso con la página de próximas llegadas durante las primeras ejecuciones, para saber que ambos coinciden en su alojamiento.

## Mantenga bien los tipos de habitación

La página de tipos de habitación de Little Hotelier incluye un número de huéspedes y un máximo para cada habitación. Hotelier Tools lee esa página cuando usted se lo pide, y la tarea notifyExtraBeds hace lo mismo en cada ejecución. Si cambia una habitación en Little Hotelier, vuelva a leer los tipos de habitación para que la decisión use los números nuevos. Si necesita un número distinto por las normas de su casa, escríbalo en el tipo de habitación. También puede enviar un `null` explícito para volver al número de Little Hotelier.

Algunos ajustes se rechazan en lugar de corregirse en silencio: un número fuera de rango, una dirección que no es suya o un número de WhatsApp sin el prefijo internacional. El mensaje indica qué cambiar, así que nunca se queda con un valor erróneo sin saberlo.

## Cuando el inicio de sesión de Little Hotelier está en pausa

Si Little Hotelier pone en pausa el inicio de sesión tras varios accesos fallidos, Hotelier Tools lo indica y no intenta la lectura en absoluto. Corrija primero el inicio de sesión en Little Hotelier y luego vuelva a leer los tipos de habitación.

## Lista de comprobación práctica

- Defina el número de camas de cada tipo de habitación una vez, y revíselo después de reformar una habitación.
- Decida quién recibe el aviso y con cuánta antelación mira.
- Mantenga abierta la lista de próximas llegadas en el turno de mañana durante la primera semana.
- Para una familia con un bebé, confirme la cuna con el huésped; el aviso es un recordatorio, no una reserva.

## Resumen

- La lista de próximas llegadas muestra todas las llegadas que necesitan una cama supletoria o una cuna, con una lista aparte para las camas de habitación desconocidas.
- Los niños que comparten cama y los bebés que necesitan cuna se cuentan según las reglas que usted defina.
- La tarea notifyExtraBeds avisa a su equipo según el calendario, por los canales que elija.
- No cambia nada en Little Hotelier; los avisos van a sus propias direcciones.
- Un inicio de sesión en pausa detiene la lectura de habitaciones con un mensaje claro. Corrija el inicio de sesión y luego vuelva a leer los tipos de habitación.
