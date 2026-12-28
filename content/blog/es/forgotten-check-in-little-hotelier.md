---
title: "El huésped ya está durmiendo y en Little Hotelier no ha llegado: qué pasa si olvidas marcar el check-in"
seoTitle: "Olvidé marcar el check-in en Little Hotelier: qué hacer"
description: "Qué se estropea cuando nadie marca el check-in en Little Hotelier, cómo encontrar esas reservas hoy y ayer, y una rutina para el cierre de recepción."
date: 2026-12-28
category: operations
tags: [check-in, recepción, llegadas, no-show, listados del día, little hotelier]
keywords: [olvidar check-in little hotelier, marcar check-in little hotelier, huésped sin check-in, cambiar estado reserva little hotelier, reserva confirmada huésped ya llegó, no-show little hotelier, listado de llegadas sin check-in]
feature: dashboard
demoPath: /daily
cover: /images/blog/demo/es/daily-lists-arrivals.webp
coverAlt: "Listados del día de Hotelier Tools en la pestaña Llegadas del sábado 7 de noviembre de 2026: Berg, Emma en la habitación 201 y Marino, Onur en la habitación 104, y ninguno de los dos lleva «Check-in hecho» en la columna Notas"
faq:
  - q: "¿Cómo marco el check-in en Little Hotelier?"
    a: "En la versión clásica, abre la reserva desde Front Desk, en Reservations o en Calendar, ve a la pestaña Details y cambia el estado de Confirmed a Checked-in en el desplegable de abajo a la derecha. Se hace reserva por reserva."
  - q: "¿Puedo marcar el check-in al día siguiente?"
    a: "Sí, si el huésped llegó de verdad. El informe del INE de Hotelier Tools cuenta la entrada por la fecha de llegada de la reserva, no por la hora a la que pulsaste el botón, así que marcarlo tarde no cambia el día de la entrada."
  - q: "¿Hotelier Tools me avisa la misma noche si falta un check-in?"
    a: "No. No hay un aviso para las llegadas de hoy. Tienes que abrir Listados del día, pestaña Llegadas, y mirar quién no lleva «Check-in hecho». Al día siguiente, el bloque «Necesita a alguien» muestra a quien sigue alojado sin check-in."
  - q: "¿Tiene Little Hotelier un estado de no-show?"
    a: "No lo hemos encontrado en su centro de ayuda. El filtro de reservas de la plataforma nueva ofrece Confirmed, Checked in, Checked out y Cancelled. Si el huésped no vino, la reserva se queda en Confirmed hasta que alguien la cancele o la cambie."
  - q: "¿Qué hago si el huésped ya se fue y nunca le marqué el check-in?"
    a: "Confirma que durmió allí, marca el check-in y después el check-out, en ese orden. Luego revisa a mano si le falta la factura."
  - q: "¿Hotelier Tools es de Little Hotelier?"
    a: "No. Hotelier Tools es independiente: no está afiliado a SiteMinder ni a Little Hotelier, ni cuenta con su respaldo. Lee y cambia tus reservas con el acceso a Little Hotelier de tu propio alojamiento."
---

Si en tu hotel u hostal usas Little Hotelier y se te olvida marcar el check-in, la reserva se queda en **Confirmed** aunque el huésped lleve seis horas durmiendo. Se arregla cambiando el estado a **Checked-in**, también al día siguiente. Lo difícil no es arreglarlo, es darse cuenta.

Le puede pasar a cualquiera. Llegan tres parejas a la vez, suena el teléfono, das las llaves, explicas el desayuno y te guardas el clic para luego. A las once de la noche el huésped de la 12 ronca y, según el ordenador, todavía no ha llegado.

Esta guía explica qué se estropea, cómo encontrar esas reservas a mano y con Hotelier Tools, y qué hacer con quien de verdad no vino. Los pasos de Little Hotelier se han comprobado en su centro de ayuda en diciembre de 2026. Los nombres de sus menús van en inglés, como en esa ayuda; en tu pantalla pueden salir traducidos.

## ¿Qué pasa si no marcas el check-in en Little Hotelier?

Esa noche, casi nada. El huésped duerme igual. El problema llega después, porque muchas tareas miran el estado de la reserva para saber qué hacer.

Little Hotelier explica en su ayuda que **Confirmed** significa que el huésped todavía no ha hecho el check-in, y que los estados sirven para que los informes sean correctos y para saber cuándo una habitación está lista para limpiar ([Change the status of a reservation](https://helpcentre.littlehotelier.com/en/articles/8674163-change-the-status-of-a-reservation), en inglés).

| Qué falla | Por qué |
|---|---|
| **Los totales de huéspedes** | Little Hotelier avisa de que un huésped que se alojó y sigue en Confirmed no se cuenta ([ayuda sobre la exportación de reservas](https://helpcentre.littlehotelier.com/en/articles/8673668-run-and-export-reservations-information)) |
| **El parte de entrada a las autoridades**, si usas Guest Engagement de Little Hotelier | Su ayuda dice que el informe se envía [después del check-in](https://helpcentre.littlehotelier.com/en/articles/10066500-automated-compliance-reporting) |
| **El check-out automático** de Hotelier Tools, si lo tienes activado | Solo cierra estancias que tienen el check-in hecho. Las demás las deja como están |
| **La Factura al salir** de Hotelier Tools (`/invoice-on-leave`, beta) | Solo sale para estancias con el check-out hecho. Si la reserva sigue en Confirmed, no hay factura |
| **El informe del INE** de Hotelier Tools, en España | Una reserva sin check-in no suma ni entradas ni noches, y el informe no está listo mientras quede una llegada pasada sin aclarar |
| **La revisión de datos que faltan** de Hotelier Tools (beta) | La comprobación de país y provincia mira reservas con entrada o salida marcada. A un huésped «que no ha llegado» nadie le pide nada |

Seis cosas que dependen de un solo clic.

## ¿Cómo encontrar hoy a los huéspedes sin check-in?

Conviene hacerlo por la noche, cuando ya no esperas a casi nadie. La lista sale corta y todavía te acuerdas de las caras.

### En Little Hotelier

En la versión clásica:

1. Ve a **My Apps > Front Desk > Reservations**.
2. Elige **Check-in** como tipo de fecha y pon hoy.
3. Elige el estado **Confirmed** y pulsa **Search**.

En la plataforma nueva es la pestaña **Reservations**: tipo de fecha **Check-in**, estado **Confirmed**, hoy como primer y último día, y **Search** ([ayuda de la plataforma](https://help-platform.littlehotelier.com/en/articles/10748772-managing-reservations-in-little-hotelier)).

Lo que sale son las llegadas de hoy que nadie ha marcado. El calendario también ayuda: una reserva confirmada va en naranja o amarillo, y una con check-in, en verde. Tienes más sobre los colores en [la guía del calendario de reservas](/blog/little-hotelier-reservation-calendar).

Para corregir una reserva en la versión clásica, ábrela, ve a la pestaña **Details** y cambia el estado en el desplegable de abajo a la derecha. Es una reserva cada vez.

### En Hotelier Tools: Listados del día, pestaña Llegadas

1. Abre **Listados del día** y entra en la pestaña **Llegadas** (`/daily/arrivals`).
2. Pulsa **Actualizar**. La página guarda lo leído unos minutos, y por la noche quieres lo último.
3. Mira la columna **Notas**. Quien ya tiene la entrada marcada lleva «Check-in hecho». Los demás son los que tienes que revisar.
4. Pulsa el nombre del huésped. La reserva se abre en un panel lateral, sin salir de la lista.
5. Si el huésped está en la casa, pulsa **Hacer check-in** y confirma. El cambio se escribe en Little Hotelier.

::screenshot{src="/images/blog/demo/es/daily-lists-arrivals.webp" alt="Pestaña Llegadas de los Listados del día del sábado 7 de noviembre de 2026 en la demo de Hotelier Tools: Berg, Emma en la habitación 201 con 342,78 € pendientes y la nota Pendiente de cobro, y Marino, Onur en la habitación 104; ninguno de los dos tiene la nota Check-in hecho" caption="Dos llegadas y ninguna lleva «Check-in hecho» en Notas. Si ya están en su habitación, falta un clic en cada una." path="/daily/arrivals"}
::

No confundas dos columnas. **Check-in online** dice si el huésped ha rellenado el formulario por internet antes de venir. «Check-in hecho», en **Notas**, dice que su entrada está marcada. Alguien puede tener el formulario perfecto y seguir en Confirmed.

Si te equivocas de huésped, en el mismo panel tienes **Deshacer check-in**. Hace falta un usuario con permiso para cambiar reservas.

### Una vista guardada para no poner los filtros cada noche

La tabla **Reservas** (`/reservations`) hace lo mismo con filtros. Elige las fechas de **Hoy**, pon «Fechas de» en **Llegada** y el **Estado** en **Confirmada**. Lo que queda son las llegadas de hoy sin check-in.

Guárdala con **Guardar como vista nueva…** y ponle un nombre claro, por ejemplo «Sin check-in hoy». Con **Compartir con el equipo** la ve todo el turno. Mañana mostrará el día de mañana.

::callout{type="warning" title="No hay aviso el mismo día"}
Ninguna de estas listas te llama a las once de la noche. Hotelier Tools no envía un aviso para las llegadas de hoy sin check-in: hay que abrir la lista. Por eso funciona mejor como costumbre del cierre que como buena intención.
::

## ¿Y los de ayer? El bloque «Necesita a alguien»

A la mañana siguiente, abre **Listados del día** (`/daily`) en la pestaña **Resumen**. El bloque **Necesita a alguien** muestra una línea como «Nuria Campos sigue sin check-in» por cada huésped que llegó un día anterior, sigue alojado y no tiene la entrada marcada. En la pestaña **Alojados**, la misma reserva lleva la nota «Sin check-in».

Tiene un hueco que conviene conocer: **las estancias de una noche no salen ahí**. Quien llegó ayer y se va hoy ya no cuenta como alojado. Para verlas, pulsa la flecha **Día anterior** y abre **Llegadas**. Todo el que no lleve «Check-in hecho» en la lista de ayer está sin marcar, se quede una noche o diez.

| Cuándo miras | Dónde | Qué encuentras | Qué no sale |
|---|---|---|---|
| Esta noche | **Llegadas** de hoy | Todas las llegadas de hoy sin marcar | Nada, pero tienes que abrirla tú |
| Mañana | **Resumen**, «Necesita a alguien» | Quien sigue alojado sin check-in | Estancias de una noche |
| Mañana | **Día anterior** y **Llegadas** | Todas las llegadas de ayer sin marcar | Las de días anteriores |
| Con la tarea de check-out activada | Su email de informe | Reservas confirmadas cuya llegada ya pasó, de los últimos 30 días | Las llegadas de hoy |

Sobre la última fila: la tarea **Hacer el check-out de los huéspedes**, en **Comprobaciones automáticas** (`/automated-checks`), lista esas reservas como posibles no-shows y no las toca. Pero su trabajo principal es otro: hace el check-out en Little Hotelier de las estancias que se pueden cerrar. Viene apagada. Actívala si quieres las dos cosas, no solo por la lista. Está en beta, y la explicamos en [la lista de comprobación de recepción](/blog/hotel-front-desk-checklist-automation).

## Ejemplo: tres reservas sin marcar y tres respuestas distintas

El Hostal Mirador es inventado y tiene doce habitaciones. El jueves 14 de enero de 2027 esperaba cinco llegadas. A las once de la noche, en **Llegadas**, dos llevan «Check-in hecho» y tres no:

| Huésped | Habitación | Estancia | Importe | Qué pasó de verdad |
|---|---|---|---|---|
| Nuria Campos, 2 personas | 12 | Del 14 al 16 | 138,00 € | Llegó a las seis de la tarde |
| Paul Weber, 1 persona | 7 | Del 14 al 15 | 62,00 € | Llegó a las nueve y pidió factura |
| Tomás Rivas, 2 personas | 3 | Del 14 al 17 | 207,00 € | No vino |

Si alguien abre la lista esa noche, son dos clics y una llamada a Tomás.

Si nadie la abre, el viernes ocurre esto:

- **«Necesita a alguien» muestra a Nuria y a Tomás.** Los dos figuran como alojados, porque sus noches siguen corriendo. El programa no sabe que una está desayunando y el otro no apareció. Eso solo lo sabes tú.
- **Paul no sale.** Se va el mismo viernes. Hay que buscarlo en las **Llegadas** del jueves.
- **La factura de Paul no se genera.** La tarea de facturas busca estancias con el check-out hecho, y la suya sigue en Confirmed.
- **Si nadie lo corrige y el hostal responde a la encuesta del INE, a su informe le faltarán 3 entradas y 5 noches.** Nuria son 2 personas por 2 noches, 4. Paul es 1 persona por 1 noche, 1.

El arreglo del viernes: check-in a Nuria; check-in y después check-out a Paul, y mirar su factura; y a Tomás, ningún check-in.

## ¿Y si no vino? Qué hacer con un no-show en Little Hotelier

Antes de marcar nada, pregúntate si esa persona durmió allí. **Nunca marques el check-in de quien no llegó** solo para limpiar la lista. Crearías una estancia falsa: contaría en el informe del INE y podría acabar en un check-out y en una factura.

En la ayuda de Little Hotelier no hemos encontrado un estado de no-show. Un huésped que no vino y uno al que nadie marcó se ven iguales, y por eso conviene decidirlo pronto, cuando alguien del turno todavía se acuerda.

Según el caso:

1. **Reserva de Booking.com:** marca el no-show en Booking.com dentro de su plazo. Los pasos y las fechas están en [tarjeta no válida o no-show en Booking.com](/blog/booking-com-invalid-card-no-show).
2. **Reserva directa o por teléfono:** llama primero. Después aplica tus condiciones y, si corresponde, cancela la reserva en Little Hotelier. En el panel de Hotelier Tools no hay botón para cancelar una reserva.
3. **Si respondes a la encuesta del INE, en España:** en el informe de Hotelier Tools puedes pulsar **No llegó** junto a la reserva para que deje de bloquearlo. Lo contamos paso a paso en [la guía de la encuesta de ocupación del INE](/blog/ine-hotel-occupancy-survey).

## Una rutina corta antes de cerrar recepción

Pega esto junto al ordenador:

1. Abre **Llegadas** de hoy y pulsa **Actualizar**.
2. Para cada nombre sin «Check-in hecho», pregunta: ¿está en la casa?
3. **Si está:** completa primero sus datos y después marca el check-in.
4. **Si no está y aún puede llegar:** mira la hora prevista y deja una nota al turno siguiente.
5. **Si no está y ya no lo esperas:** llama, y trátalo como no-show.
6. Por la mañana, pulsa **Día anterior** y repasa las **Llegadas** de ayer. Así ves también a quien llegó de madrugada.

El orden del punto 3 importa si usas Guest Engagement. Little Hotelier pide completar el formulario de check-in **antes** de pasar la reserva a Checked-in, porque si no el informe puede salir con datos incompletos.

En España, además, los datos de los viajeros se comunican en las 24 horas siguientes al inicio de la estancia, esté marcado el check-in o no. Tienes los detalles en [SES.Hospedajes con Little Hotelier](/blog/ses-hospedajes-little-hotelier).

::demo-cta{path="/daily"}
::

## También puedes preguntárselo a tu IA

Si has conectado tu propio asistente a Hotelier Tools, puede leer el listado del día. La conexión está en beta, y tienes una guía para [Claude](/blog/connect-claude-to-little-hotelier), otra para [ChatGPT](/blog/connect-chatgpt-to-little-hotelier) y otra para [Gemini, Grok y Codex](/blog/connect-gemini-grok-codex-to-little-hotelier). Copia esto:

::prompt{label="Claude"}
¿Quién llega hoy y todavía no tiene el check-in hecho? Dame nombre, habitación, referencia de la reserva y hora prevista de llegada. Mira también las llegadas de ayer. No cambies nada, solo dime la lista.
::

Responde cuando preguntas. No se queda vigilando la puerta. Y conserva el «no cambies nada»: el asistente también puede marcar un check-in si se lo pides, y quien sabe si el huésped está en la habitación eres tú.

## Límites, para que no haya sorpresas

- **No hay aviso el mismo día**, ni por email ni en el móvil.
- **Hotelier Tools no sabe quién ha entrado por la puerta.** Te enseña qué reservas están sin marcar. Decidir si el huésped vino es cosa tuya.
- **Los estados van en orden.** En Hotelier Tools, una reserva confirmada pasa a check-in y después a check-out, sin saltos.
- **Marcarlo tarde arregla el estado, no todo lo demás.** Si ya se fue, comprueba a mano su factura y sus datos. Tienes ayuda en [cómo enviar la factura al huésped a la salida](/blog/send-invoice-to-guest-at-checkout).
- **El panel de Hotelier Tools está marcado como beta.** Su registro de viajeros está en alfa, y el envío automático solo toma reservas con el check-in hecho.

Hotelier Tools es una herramienta independiente. No está afiliada a SiteMinder ni a Little Hotelier, ni cuenta con su respaldo. Usa el acceso a Little Hotelier de tu propio alojamiento.

Puedes empezar con Hotelier Tools **gratis, sin tarjeta**: [crea tu cuenta](https://dashboard.hotelier.tools/register) o mira antes la [demo abierta](https://demo.hotelier.tools), que no pide registro.

## Resumen

- Sin check-in, la reserva sigue en Confirmed, y de ahí cuelgan los totales, el check-out, la factura y, en España, el informe del INE.
- Esta noche: **Listados del día > Llegadas** (`/daily/arrivals`) y mira quién no lleva «Check-in hecho». En Little Hotelier, Reservations por fecha de check-in y estado Confirmed.
- Mañana: «Necesita a alguien» para quien sigue alojado, y **Día anterior** con **Llegadas** para las estancias de una noche.
- Primero confirma que vino. Marcar a quien no llegó crea una estancia falsa.
- Si ya se fue, check-in, después check-out, y revisa la factura.

Para sacar todos los listados de la mañana en papel, sigue con [listados imprimibles de llegadas, salidas y limpieza](/blog/little-hotelier-daily-lists).
