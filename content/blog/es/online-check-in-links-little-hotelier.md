---
title: "Check-in online con Little Hotelier: envía el enlace, mira quién lo ha hecho y prepara el parte de viajeros"
seoTitle: "Check-in online con Little Hotelier: enlaces y estados"
description: "Envía el enlace de check-in online a tus reservas de Little Hotelier, mira qué llegadas faltan y prepara, en España, el parte para SES.Hospedajes."
date: 2026-11-25
updated: 2026-12-28
category: guests
tags: [check-in online, registro de viajeros, ses hospedajes, chekin, huéspedes, little hotelier]
keywords: [little hotelier check-in online, enlace check-in online hotel, registro de viajeros online, ses hospedajes check-in online, chekin little hotelier, parte de viajeros online, check-in online hostal, formulario check-in huéspedes]
feature: guest-inbox
demoPath: /guest-register
cover: /images/blog/demo/es/daily-lists-arrivals.webp
coverAlt: "Listado de llegadas del 7 de noviembre de 2026 en Hotelier Tools, con la columna Check-in online: Emma Berg y Onur Marino aparecen como Invitado, es decir, ya tienen su enlace pero aún no lo han rellenado"
faq:
  - q: "¿Tiene Little Hotelier check-in online propio?"
    a: "Sí, dentro de Guest Engagement: formularios de check-in y una conexión con SES.Hospedajes, según su centro de ayuda a fecha de noviembre de 2026. Pregunta si tu plan lo incluye. Si ya lo usas, no necesitas un segundo check-in; elige una sola vía para no enviar el parte dos veces."
  - q: "¿Qué necesita el huésped para hacer el check-in online?"
    a: "Su enlace, su móvil y el documento de cada viajero. No instala nada ni crea una cuenta. Antes de abrir el formulario confirma el apellido o la referencia de la reserva."
  - q: "¿Se envía el parte a la policía en cuanto el huésped termina?"
    a: "No, de serie. El check-in queda en el Registro de viajeros hasta que una persona lo revisa y pulsa «Comunicar a la policía». Hay un modo automático, apagado, que solo actúa cuando Little Hotelier marca la estancia como llegada."
  - q: "¿Qué hago si el huésped ha perdido el enlace?"
    a: "Pulsa «Enviar un enlace nuevo». Va al correo de la reserva y el anterior deja de funcionar. Si la reserva no tiene correo, crea un enlace para copiar y mándalo tú."
  - q: "¿Se sube la foto del documento?"
    a: "No. El móvil del huésped lee la foto y rellena los datos; la foto no sale del teléfono. La excepción es una casilla opcional, sin marcar y aparte, para ayudar a mejorar el escáner. Solo aparece si el alojamiento la ofrece, y el alojamiento nunca recibe esas fotos."
  - q: "¿Sirve para Cataluña o el País Vasco?"
    a: "Para enviar el parte, no: tienen sus propios sistemas de registro y esta conexión es con SES.Hospedajes, del Ministerio del Interior. El enlace de check-in y los datos que rellena el huésped te sirven igual, pero la comunicación tendrás que hacerla por tu vía habitual."
---

El check-in online permite que los huéspedes de tus reservas de Little Hotelier escriban sus datos en el móvil antes de llegar, y no en el mostrador con la maleta en la mano. Con Hotelier Tools envías un enlace por reserva, ves qué llegadas faltan y, si tu hotel u hostal está en España, preparas con esos datos el parte de viajeros.

La función está en **alfa** y viene apagada. Aquí tienes cómo encenderla, qué ve el huésped, qué significa cada estado y qué cosas todavía no hace.

::callout{type="info" title="Herramienta independiente"}
Hotelier Tools no está afiliado a SiteMinder ni a Little Hotelier, ni cuenta con su respaldo. Se conecta con el acceso a Little Hotelier de tu propio hotel.
::

## El problema: cuatro viajeros, cuatro documentos y una cola

Son las ocho de la tarde. Llega una familia de cuatro, detrás hay una pareja y suena el teléfono. En España hay que registrar a **todos** los viajeros, niños incluidos, y comunicar el parte en las 24 horas siguientes a la llegada ([guía del registro de viajeros](/blog/ses-hospedajes-little-hotelier)). Cuatro personas son cuatro nombres, cuatro fechas de nacimiento y una dirección que alguien deletrea por encima del ruido.

Si esos datos llegan escritos desde casa, en el mostrador solo queda comprobar los documentos y dar la llave.

## Cómo se hace hoy

Hay tres caminos habituales, y ninguno es malo:

- **A mano.** Pides el documento, lo tecleas y subes el parte a la web del Ministerio. Funciona. El límite es la cola.
- **Con Little Hotelier.** Su módulo Guest Engagement tiene formularios de check-in y puede enviar los datos a SES.Hospedajes. A fecha de noviembre de 2026 se configura en **Guest Engagement > Check-in > Settings** ([centro de ayuda, en inglés](https://helpcentre.littlehotelier.com/en/articles/10303885-how-to-connect-automated-compliance-reporting-to-ses-hospedajes-platform)). Pregunta si tu plan lo incluye.
- **Con un servicio aparte**, como Chekin, que [se conecta a Little Hotelier](https://helpcentre.littlehotelier.com/en/articles/8674162-connecting-to-chekin) (en inglés).

::callout{type="warning" title="Una sola vía para el parte"}
Si ya envías los partes con Guest Engagement o con Chekin, no actives otra herramienta que también los envíe. Decide cuál comunica y deja las demás solo para mirar.
::

## Cómo se enciende en Hotelier Tools

1. En el menú, abre **Registro de viajeros > Ajustes del registro** (`/guest-register/settings`).
2. Activa **Check-in online**.
3. Si estás en España y vas a comunicar desde aquí, rellena **Conexión con SES.Hospedajes**: código de arrendador, código de establecimiento, usuario y contraseña del servicio web. Deja **Entorno** en **Pruebas** y pulsa **Probar la conexión**.
4. Guarda los cambios.

El paso 3 se puede dejar para luego. Sin esas claves, los huéspedes ya pueden hacer el check-in y tú ves sus datos; lo único que no puedes hacer es comunicar el parte desde la app.

## Enviar el enlace

### Uno a uno, o todas las llegadas a la vez

Abre **Registro de viajeros** (`/guest-register`). Arriba eliges los días: **Hoy**, **Mañana**, **Próximos 7 días** o **Últimos 7 días**. Cada llegada sin enlace tiene un botón **Invitar**, que lo manda al correo de la reserva. Para varias a la vez, marca las casillas y pulsa, por ejemplo, **Invitar (6)**.

¿La reserva no tiene correo, o prefieres enviarlo tú por otro canal? Usa **Crear enlace para copiar**. Se muestra una sola vez, así que cópialo en ese momento.

### Que salga solo

En los ajustes, en **Correos a los huéspedes**, puedes activar:

- **Enviar el enlace de check-in automáticamente.** De serie, 3 días antes de la llegada y a partir de las 9:00. Puedes elegir entre 1 y 14 días. Cada reserva recibe una sola invitación.
- **Un recordatorio el día antes de la llegada.** Solo a quien no haya hecho el check-in. Lleva un enlace nuevo que sustituye al anterior.
- **Mensaje para el huésped.** Hasta 600 caracteres. Por ejemplo: «La recepción cierra a las 22:00. Si llegas más tarde, escríbenos».

El correo sale en el idioma **según el país del huésped**, o en el que tú fijes. Tu mensaje no se traduce solo: lo escribes en cada idioma que quieras.

Dos detalles que ahorran dudas. Las invitaciones automáticas van siempre al correo de la reserva. Si no hay correo, no se envía nada y la llegada lo avisa en amarillo.

## Qué ve el huésped en su móvil

1. Abre el enlace y **confirma que es él** con el apellido o la referencia de la reserva. Esta pregunta viene activada y conviene dejarla. Con cinco respuestas equivocadas el enlace se bloquea, y lo desbloqueas tú.
2. Pulsa **Escanear el documento** o escribe los datos a mano. El móvil lee la foto y rellena los campos. La foto no se sube.
3. Completa lo que falte: documento, nombre y apellidos, fecha de nacimiento, sexo, nacionalidad, dirección y un teléfono o correo. En los menores, el parentesco.
4. Con **Añadir otro viajero** repite para cada acompañante.
5. Pulsa **Enviar check-in** y ve «¡Check-in recibido, gracias!».

¿Se ha equivocado en una letra? Puede volver a entrar y corregirlo hasta que se envíe el parte. Si prefieres que cada enlace valga una sola vez, que es lo que recomienda la propia app, cámbialo en **Seguridad del enlace**.

La página está en ocho idiomas. El enlace funciona hasta el final del día siguiente a la salida, y nunca menos de 48 horas.

::demo-cta{path="/guest-register"}
::

## Los estados, y qué hacer con cada uno

En **Llegadas** cada reserva tiene un estado:

| Estado | Qué significa | Qué haces tú |
|---|---|---|
| **Sin enlace** | Nadie le ha enviado nada | Pulsa **Invitar** |
| **Invitado** | Hay un enlace y nadie lo ha abierto | Espera, o envía uno nuevo. Si pone que la reserva no tiene correo, mándalo por otra vía |
| **Enlace abierto** | Lo ha abierto, pero no ha enviado nada | Un mensaje corto suele bastar |
| **Check-in recibido** | Los datos ya están aquí | Compáralos con el documento a la llegada |
| **Comunicándose** | El parte está en camino | Nada |
| **Comunicado a la policía** | El Ministerio ha respondido que lo acepta | Nada |
| **Rechazado** | El Ministerio no lo admitió, o no se pudo enviar | Lee el motivo, corrige y vuelve a comunicar |
| **Requiere atención** | El parte quedó sin confirmar, o falló y hay que rehacer el check-in | Empieza por estas |

La pestaña **Enlaces de check-in** cuenta otra historia: la de cada enlace, no la de cada reserva. Ahí los estados son **Sin enviar**, **Enviado**, **Abierto**, **Check-in recibido**, **Comunicado a la policía**, **Caducado**, **Bloqueado** y **Anulado**. Es el sitio donde mirar cuando un huésped jura que no le ha llegado: ves cuándo salió y por qué vía.

Si trabajas con el listado de la mañana, en **Listados del día > Llegadas** (`/daily/arrivals`) hay una columna **Check-in online** con lo mismo, resumido: **Sin enviar**, **Invitado**, **Recibido** o **Comunicado**.

### Ejemplo: un viernes con seis llegadas

El Hostal Ejemplo, con 12 habitaciones, tiene seis llegadas el viernes. El martes salieron solas las invitaciones. El viernes a las 10:00, Marta, la recepcionista, abre **Hoy** y ve esto:

- **Tres en «Check-in recibido».** Ya tiene los datos de siete viajeros. Comprobará los documentos en el mostrador.
- **Una en «Enlace abierto».** Paul Martin abrió el enlace y no ha enviado nada. Marta le escribe: «Paul, vemos que abriste el check-in pero no nos ha llegado. ¿Te ayudo con algo?».
- **Una en «Invitado».** Le salió el recordatorio el jueves y no ha hecho caso. Marta tomará sus datos al llegar, con **Registrar en recepción**.
- **Otra en «Invitado», con un aviso amarillo:** «La reserva no tiene correo del huésped: envía el enlace por otra vía». Entró por teléfono: dos noches, 156,00 €. Marta pulsa **Nuevo enlace para copiar** y se lo manda.

De seis llegadas, Marta solo tiene que perseguir a dos. Los nombres son inventados. La cola del viernes, no tanto.

## En España: preparar el parte para SES.Hospedajes

Con el check-in recibido, pulsa **Revisar y comunicar**. La app comprueba que los datos estén completos y te enseña a los viajeros. De serie, hasta que no pulsas **Comunicar a la policía** no sale nada.

En **Partes enviados** (`/guest-register/communications`) ves qué pasó con cada uno: **En trámite**, **Aceptado**, **Rechazado**, **Fallido**, **Incierto**, **Anulándose** o **Anulado**. El que merece más atención es **Incierto**: significa que la conexión se cortó y no se sabe si el parte llegó. La app no lo reenvía sola. Míralo en la web del Ministerio antes de repetirlo.

Para corregir un parte ya aceptado hay que **anularlo** primero y enviar otro.

::callout{type="warning" title="Empieza en Pruebas"}
La conexión con SES.Hospedajes es nueva y **todavía no se ha enviado con ella ningún parte real**. Usa el entorno de pruebas y, cuando pases a producción, comprueba los primeros partes en la web del Ministerio. Mientras tanto, mantén tu método de siempre.
::

Existe un modo **Comunicar automáticamente cuando el huésped haga el check-in**. Viene apagado y solo envía cuando Little Hotelier marca la estancia como llegada. Nuestro consejo: no lo enciendas hasta llevar unas semanas revisando a mano.

## Si ya usas Chekin

Puedes conectar tu cuenta en **Credenciales** (`/credentials`), en la tarjeta de Chekin. Hotelier Tools solo lee: no cambia nada allí. A cambio, cada reserva muestra si los huéspedes hicieron el check-in en Chekin y si Chekin envió el parte, sin abrir otra pestaña. Si algo no se ha podido leer, lo dice, en lugar de dar por hecho que falta.

## Quién puede ver los documentos

Las listas enseñan el estado, nunca el número de un documento. Las fotos no llegan a tu hotel: se leen en el móvil del huésped. Solo salen de ahí si tú ofreces la casilla opcional para mejorar el escáner (viene apagada) y el huésped la marca. Entonces las recibe Hotelier Tools, no tú. Los datos de los viajeros solo los abre quien tenga permiso para gestionar el registro. Reparte ese permiso con cuidado; así funcionan los [roles y permisos del equipo](/blog/team-roles-permissions-little-hotelier).

Los datos se conservan 3 años después de la salida, que es lo que pide la norma española para el registro, y después se borran. El plazo se cambia en **Privacidad y avisos**.

## Lo que todavía no hace

- **No comunica la reserva.** En España hay dos comunicaciones: la de los viajeros y la de la propia reserva, en las 24 horas siguientes a hacerla. Aquí solo está la primera.
- **No recoge la firma** del huésped en el formulario.
- **No envía a otros registros.** Cataluña y el País Vasco tienen sus propios sistemas.
- **No sustituye mirar el documento.** El huésped escribe los datos y tú compruebas que son suyos.
- **No promete que cumplas la norma.** Prepara y envía datos. El responsable del registro sigues siendo tú.

Si tu alojamiento está fuera de España, mira antes [qué pide cada país](/blog/guest-registration-rules-by-country).

## Resumen

- Se enciende en **Registro de viajeros > Ajustes del registro**. Está en alfa y viene apagado.
- Un enlace por reserva, al correo de la reserva o para copiar. Uno nuevo deja sin efecto el anterior.
- El huésped lo rellena en el móvil, para todos los viajeros. La foto del documento no se sube.
- En **Llegadas** ves quién falta. Empieza por «Requiere atención» y por los avisos amarillos.
- En España, de serie, nada se comunica hasta que pulsas **Comunicar a la policía**. Empieza en el entorno de pruebas.
- Si ya envías los partes con Little Hotelier o Chekin, quédate con una sola vía.

Puedes empezar con Hotelier Tools **gratis, sin tarjeta**: [crea tu cuenta](https://dashboard.hotelier.tools/register) o mira antes la [demo abierta](https://demo.hotelier.tools), que no pide registro.

Guías relacionadas: [las páginas de autoservicio para huéspedes](/blog/hotel-guest-self-service-pages), [los listados del día en Little Hotelier](/blog/little-hotelier-daily-lists) y [el registro de viajeros en SES.Hospedajes](/blog/ses-hospedajes-little-hotelier).
