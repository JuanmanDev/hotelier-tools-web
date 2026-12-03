---
title: "Pide a Expedia que te pague cada día, de forma automática: deja de copiar IDs de reserva en Partner Central"
seoTitle: "Automatizar solicitudes de pago Expedia Collect cada día"
description: "Deja de pegar IDs de reserva de Expedia en Partner Central. Hotelier Tools pide cada mañana a Expedia que pague cada estancia, para no olvidar ningún cobro."
date: 2026-12-03
category: invoicing
tags: [expedia, expedia collect, pagos, partner central, automatización, hostel, tareas programadas]
keywords: [automatizar solicitud pago expedia, pedir pago expedia collect automatico, copiar id reserva expedia partner central, solicitud pago expedia cada dia, cobrar expedia automaticamente, pagos expedia collect hotel hostel, dejar de pedir pagos expedia a mano, automatizar cobros expedia partner central]
feature: automated-checks
demoPath: /credentials/expedia-extranet/automatic-requests
cover: /images/blog/demo/es/expedia-collect-preview-run.webp
coverAlt: "Detalle de la ejecución de la tarea Pedir los pagos de Expedia Collect en Hotelier Tools, Correcta: en vista previa, se pediría 1 estancia a Expedia (54,08 EUR) y 2 estancias que Expedia rechazó antes quedan para una persona"
faq:
  - q: "¿Me paga Expedia todos los días si automatizo las solicitudes?"
    a: "No. Lo que se ejecuta cada día es la solicitud. Después Expedia paga cada solicitud según tus condiciones de pago, normalmente 30 días más tarde, más 2 a 8 días del banco. Pedirlo cada mañana significa que ninguna estancia espera semanas a ser solicitada y ninguna se olvida."
  - q: "¿Sigo teniendo que copiar los IDs de reserva en Partner Central?"
    a: "No para las estancias de Expedia Collect pedidas desde Hotelier Tools. La tarea programada encuentra las estancias que han salido, envía la misma solicitud Create Invoice que hace Partner Central y guarda el ID de cola de Expedia de cada una."
  - q: "¿Puede pedir dos veces a Expedia la misma estancia?"
    a: "No. Cada estancia se reserva antes de enviarse, tanto si la pide una persona como la tarea diaria o la comprobación al salir. Las estancias que Expedia rechazó o no respondió quedan para que las revise una persona."
  - q: "¿Es totalmente autónomo?"
    a: "Casi. Nunca inicia sesión por su cuenta en Partner Central: una persona inicia sesión una vez y la tarea Mantener la sesión de Expedia la mantiene activa. Si Expedia cierra la sesión, alguien vuelve a iniciar sesión. Las estancias rechazadas también necesitan una persona."
  - q: "¿Cobra las tarjetas virtuales de Expedia?"
    a: "No. Las estancias pagadas con tarjeta virtual aparecen como Tarjeta virtual y se omiten. Cóbralas en tu propio TPV a partir de la fecha de llegada."
  - q: "¿Forma Hotelier Tools parte de Expedia o de Little Hotelier?"
    a: "No. Hotelier Tools es independiente: no está afiliado a Expedia Group, a SiteMinder ni a Little Hotelier, ni cuenta con su respaldo. Funciona con tu propio acceso a Little Hotelier y tu propio acceso a Partner Central."
---

Con Expedia Collect, Expedia retiene el dinero del huésped hasta que se lo pides. Para la mayoría de hoteles pequeños y hostels eso supone una tarea pesada: abrir Partner Central, buscar un rango de fechas, copiar IDs de reserva, marcar las estancias, crear la factura y apuntar el ID de cola. Si lo haces tarde, el dinero llega tarde. Si olvidas una estancia, Expedia no la paga nunca. Hotelier Tools (beta) hace esa ronda por ti cada mañana: encuentra las estancias que ya han salido, pide a Expedia que las pague y guarda un registro de cada respuesta. Dejas de perseguir a Expedia y vuelves a ocuparte de tus huéspedes.

Para ver toda la mecánica (tarjeta virtual, solicitud de pago, pagos automáticos y el límite de 365 días), lee [Expedia Collect: cómo cobrar con la tarjeta virtual o con una solicitud de pago](/blog/expedia-collect-payment-requests).

## La tarea pesada de la que te puedes olvidar

Pedir a mano un pago de Expedia Collect se ve así, cada vez:

1. Inicia sesión en Partner Central y abre **Payments > Request a payment from Expedia Group**.
2. Busca **By Date Range** (31 días como máximo) o pega hasta 200 IDs en **By Reservation ID**.
3. Encuentra qué estancias siguen sin pagar y aún no se han pedido, normalmente comparando con tu lista de Little Hotelier.
4. Márkalas, revisa los importes y pulsa **Create Invoice**.
5. Copia el **Transmission Queue ID** en algún sitio, para poder seguir el pago después.

Nada de esto es difícil. Simplemente es fácil ir dejándolo, y cada semana que lo pospones es una semana más tarde en la que Expedia empieza a contar su plazo de pago. En un mes con mucho trabajo también es fácil pasar por alto una reserva entre docenas.

## Antes y después

| | A mano en Partner Central | Con Hotelier Tools |
|---|---|---|
| Encontrar las estancias por pedir | Buscar fechas, comparar con tu PMS | Cada estancia de Expedia ya muestra su estado de pago |
| IDs de reserva | Copiados y pegados, de 31 en 31 días | Nunca se copian: la tarea los recoge |
| Cuándo ocurre | Cuando alguien se acuerda | Cada día, por defecto a las 09:30 |
| Pedir dos veces por error | Posible | Bloqueado: cada estancia se reserva una sola vez |
| IDs de cola y respuestas | En una libreta o una hoja de cálculo | Guardados en cada estancia, con quién la pidió |
| Estancias olvidadas | Perdidas a los 365 días | Visibles como **Por pedir** hasta que alguien se ocupa |

El dinero no llega más rápido de lo que permiten las condiciones de Expedia, normalmente 30 días después de cada solicitud. Lo que cambia es que cada solicitud sale al día siguiente de la salida en lugar de cuando alguien saca un hueco.

## Cómo funciona en Hotelier Tools

### 1. Conecta Partner Central una sola vez

En **Credenciales > Expedia Partner Central** (`/credentials/expedia-extranet`) inicias sesión con tu acceso de Partner Central, o mejor aún, con un usuario propio de Partner Central que invites para Hotelier Tools. La primera vez Expedia puede enviar un código por email; lo escribes. A partir de ahí, la tarea **Mantener la sesión de Expedia** mantiene la sesión activa cada 20 minutos.

La misma página lista todas las estancias de Expedia con salida en las fechas que elijas, con el punto en que está su dinero: **Por pedir**, **Pedida**, **Rechazada por Expedia**, **Conciliada por Expedia**, **Pagada por Expedia**, **Tarjeta virtual** y más.

::screenshot{src="/images/blog/demo/es/expedia-collect-payments-states.webp" alt="Tarjeta Pagos de Expedia Collect en Hotelier Tools: chips Todas 7, Por pedir 2 · 224,08 €, Rechazada por Expedia 1, Comprobar en Partner Central 1, Pedida 1, Conciliada por Expedia 1 y Cancelada 1, y siete estancias de demostración con importe, estado, quién la pidió e IDs de cola de Expedia" caption="Cada estancia de Expedia con el punto en que está su dinero. No hay ningún ID de reserva que copiar: las estancias por pedir ya vienen marcadas." path="/credentials/expedia-extranet"}
::

### 2. Activa la solicitud diaria

En **Peticiones de pago automáticas a Expedia** (`/credentials/expedia-extranet/automatic-requests`), pulsa **Cada día a las 09:30**. Eso crea la tarea programada **Pedir los pagos de Expedia Collect**. Empieza en **Vista previa**: cada ejecución anota qué estancias pediría y no envía nada, para que puedas comprobarlo unas cuantas mañanas primero. Cuando la lista te parezca correcta, cambia **Qué hace cada ejecución** a **Solicitar: pedir a Expedia que pague**.

Los valores por defecto encajan en la mayoría de alojamientos: pedir cuando la salida tiene al menos 1 día, mirar 30 días atrás y enviar como máximo 20 estancias por ejecución. También puedes poner un tope por estancia, para que una excepcionalmente alta quede esperando a una persona.

::screenshot{src="/images/blog/demo/es/expedia-collect-preview-run.webp" alt="Detalle de la ejecución de la tarea Pedir los pagos de Expedia Collect, marcada como Correcta: en vista previa no se envía nada: se pediría 1 estancia a Expedia (54,08 EUR). 2 estancias que Expedia rechazó o no respondió antes quedan para una persona" caption="En vista previa, la ejecución de cada mañana lista lo que pediría. Cámbialo a Solicitar cuando confíes en la lista." path="/credentials/expedia-extranet/automatic-requests"}
::

### 3. O pídelo cuando el huésped se va

Si ya ejecutas las comprobaciones **A la salida**, su comprobación **Cobro Expedia Collect** puede enviar la solicitud en el check-out. Pueden estar las dos activas a la vez: cada estancia se reserva una sola vez.

::screenshot{src="/images/blog/demo/es/expedia-collect-checkout-check.webp" alt="Página de comprobaciones A la salida con la comprobación Cobro Expedia Collect, que avisa de un importe aún no pedido y, con su corrección activada, pide a Expedia una vez por estancia" caption="La comprobación de salida puede pedir a Expedia cada estancia cuando el huésped se va." path="/automated-checks/moment/at_checkout"}
::

### 4. Mira solo las excepciones

**Pagos de Expedia** (`/automated-checks/expedia-payments`) guarda cada solicitud: quién la pidió (una persona, la tarea diaria, la comprobación de salida, el asistente o la API), el ID de cola y qué respondió Expedia. Casi todos los días no hay nada que hacer. Cuando Expedia rechaza una estancia, por ejemplo porque el importe no coincide, aparece aquí con el motivo y un botón **Volver a pedir**.

::screenshot{src="/images/blog/demo/es/expedia-collect-payments-history.webp" alt="Página Historial de pagos de Expedia con filtros, chips Pedido 12, Rechazado por Expedia 1 y Comprobar en Partner Central 1, un botón Volver a pedir y la lista de solicitudes con quién la pidió y la respuesta de Expedia" caption="El registro de cada solicitud. Solo lo abres para las pocas estancias que Expedia rechazó o no respondió." path="/automated-checks/expedia-payments"}
::

## Lo que recuperas

- **Tiempo.** Sin sesión semanal en Partner Central, sin copiar IDs, sin hoja de cálculo de IDs de cola.
- **Dinero que se te habría escapado.** Una estancia que nadie pidió sigue visible como **Por pedir**, en lugar de caducar en silencio a los 365 días.
- **Flujo de caja más estable.** Las solicitudes salen todos los días, así que los pagos de Expedia llegan repartidos durante el mes en lugar de en un lote tardío.
- **Tranquilidad.** Cada solicitud tiene un responsable, un ID de cola y una respuesta que puedes enseñar a tu gestoría.
- **Atención para los huéspedes.** Recepción dedica su tiempo a llegadas y mensajes, no a una extranet.

## Lo que no hace

Ser honestos con los límites importa más que la promesa:

- **Beta.** Las solicitudes de pago a Expedia se lanzaron en noviembre de 2026.
- **Nunca inicia sesión por su cuenta.** Si Expedia cierra la sesión, una persona vuelve a iniciar sesión antes de que pueda salir la siguiente solicitud.
- **Nunca cobra tarjetas virtuales.** Esas estancias aparecen marcadas como **Tarjeta virtual**; cóbralas en tu TPV.
- **Nunca vuelve a pedir por su cuenta** una estancia que Expedia rechazó o no respondió. Una persona comprueba primero Partner Central, porque pedir dos veces podría significar cobrar dos veces.
- **Usa tu propio usuario de Partner Central.** Las condiciones para partners de Expedia restringen el acceso automatizado a Partner Central, así que Hotelier Tools actúa solo como el usuario con el que inicias sesión y no se comparte nada entre alojamientos.

## Expedia es solo una parte

Las solicitudes de pago son una de las muchas tareas que Hotelier Tools quita de encima a un hotel pequeño o hostel que usa Little Hotelier. El mismo panel también:

- **Vigila las reservas de Expedia y Booking.com** y avisa cuando falta alguna en Little Hotelier. Consulta [reservas de OTA que no llegan a Little Hotelier](/blog/ota-bookings-missing-little-hotelier).
- **Reúne los mensajes de huéspedes de Expedia** en una sola bandeja con WhatsApp, Booking.com y email. Consulta [mensajes de huéspedes de Expedia](/blog/expedia-guest-messages).
- **Comprueba cada reserva** en cinco momentos de la estancia: habitación, pago, documento de identidad y dirección. Consulta [comprobaciones automáticas](/blog/automated-checks-little-hotelier-reservations).
- **Emite facturas al check-out** y las deja listas para tu gestoría. Consulta la [página de Facturación](/tools/bot/invoicing).
- **Redacta respuestas a huéspedes con IA** que tú apruebas antes de que salgan. Consulta la [página de la bandeja de huéspedes](/tools/bot/guest-inbox).

La lista completa está en [qué puede hacer Hotelier Tools](/what-hotelier-tools-can-do). El panel es gratis para todos los hoteles hasta que empiece el cobro el 10 de enero de 2027.

::demo-cta{path="/credentials/expedia-extranet/automatic-requests"}
::

::callout{type="info" title="Herramienta independiente"}
Hotelier Tools no está afiliado a Expedia Group, a SiteMinder ni a Little Hotelier, ni cuenta con su respaldo. Se conecta con el acceso a Little Hotelier de tu propio hotel y con tu propio acceso a Expedia Partner Central.
::

## Resumen

- El dinero de Expedia Collect solo se paga cuando lo pides, estancia a estancia.
- Hotelier Tools pide cada mañana a Expedia las estancias que han salido, sin IDs de reserva que copiar.
- Empieza en vista previa, nunca pide dos veces, nunca cobra tarjetas virtuales y nunca inicia sesión por su cuenta.
- Expedia sigue pagando según sus condiciones, normalmente 30 días después de cada solicitud; la diferencia es que ninguna solicitud llega tarde ni se olvida.
- Solo miras las pocas estancias que Expedia rechaza y dedicas el resto del tiempo a tus huéspedes.
