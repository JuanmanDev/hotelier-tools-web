---
title: "Que lo haga el huésped: factura, check-in y lista de espera desde su propio móvil"
seoTitle: "Portal del huésped para hoteles pequeños: cuatro páginas"
description: "Little Hotelier te da la web de reservas. Estas cuatro páginas añaden lista de espera, datos de factura, check-in online y portal del huésped."
date: 2026-12-28
category: guests
tags: [autoservicio, portal del huésped, check-in online, factura, lista de espera, little hotelier]
keywords: [portal del huésped hotel pequeño, autoservicio huéspedes hotel, página para huéspedes hotel, formulario datos factura hotel, check-in online hostal, lista de espera hotel online, little hotelier portal huésped]
feature: waitlist
demoPath: /waitlist/hotel-demo-sol
cover: /images/blog/demo/es/guest-invoice-links-invite.webp
coverAlt: "Ajustes de enlaces para huéspedes en Hotelier Tools: la invitación a todos los huéspedes, el día de salida a las 11:00 y por correo, y a la derecha Lo que ve el huésped, con el formulario de datos de factura del Hotel Demo Sol"
faq:
  - q: "¿Qué es un portal del huésped?"
    a: "Una página de tu alojamiento donde el huésped pide por sí mismo lo que necesita. En Hotelier Tools ofrece hasta cuatro cosas: el enlace para su factura, el enlace de check-in, la lista de espera y tu web de reservas. No enseña la reserva ni permite pagar o cancelar."
  - q: "¿No lo hace ya Little Hotelier?"
    a: "Little Hotelier te da la web de reservas y, en Guest Engagement, formularios de check-in propios; pregunta si tu plan los incluye. Si ya usas ese check-in, deja apagado el de Hotelier Tools y enciende solo las páginas que te falten."
  - q: "¿Tiene que instalar algo el huésped o crear una cuenta?"
    a: "No. Son páginas web que se abren en el móvil o en el ordenador. En algunas confirma que es él con el apellido o la referencia de la reserva."
  - q: "¿Vienen encendidas estas páginas?"
    a: "No, ninguna. La lista de espera y el formulario de factura están en beta; el check-in online y el portal, en alfa. Cada una se activa por separado, y puedes quedarte solo con una."
  - q: "¿En qué idiomas están?"
    a: "En español, inglés, francés, alemán, italiano, portugués, indonesio y tailandés. Los textos que escribas tú no se traducen solos."
  - q: "¿Puedo meter estas páginas dentro de mi web?"
    a: "Solo la lista de espera se puede insertar en otra web, copiando un código. Las demás se abren con un enlace: puedes ponerlo en un botón, en un correo o en una tarjeta."
---

Si usas Little Hotelier, ya tienes la página donde el huésped reserva. Con Hotelier Tools puedes darle cuatro páginas más, para que haga desde su móvil lo que suele acabar en recepción: los datos de la factura, el check-in, la lista de espera y un portal que lo reúne todo.

Funcionan sobre tu cuenta de Little Hotelier y **vienen todas apagadas**. Puedes encender una y dejar las demás para otro día.

::callout{type="info" title="Herramienta independiente"}
Hotelier Tools no está afiliado a SiteMinder ni a Little Hotelier, ni cuenta con su respaldo. Se conecta con el acceso a Little Hotelier de tu propio hotel.
::

## El problema: preguntas que solo puede contestar el huésped

Hay datos que tú no tienes y nunca tendrás hasta que alguien te los diga: el CIF de su empresa, el número de su pasaporte, qué fechas le vendrían bien. Pedirlos en el mostrador cuesta una cola. Pedirlos por correo cuesta tres mensajes de ida y vuelta.

Hoy se resuelve con un poco de todo:

- Una hoja en recepción para los datos de factura, con letra de médico.
- Un correo tipo que alguien copia, pega y a veces olvida enviar.
- Una libreta con los que preguntaron por agosto.
- El formulario de check-in de Little Hotelier (Guest Engagement), si tu plan lo incluye y lo tienes activado.

Todo eso funciona. El problema es que cada paso pasa por tus manos.

## Las cuatro páginas

| Página | Para qué sirve | Cómo llega el huésped | Estado |
|---|---|---|---|
| **Formulario de factura** | Escribe empresa, CIF o DNI y dirección | Un enlace personal, por correo o copiado | Beta |
| **Check-in online** | Rellena los datos de cada viajero antes de llegar | Un enlace personal, por correo o copiado | Alfa |
| **Lista de espera** | Pide que le avises si se libera una habitación | Una dirección pública, o dentro de tu web | Beta |
| **Portal del huésped** | Reúne las otras tres y tu web de reservas | Una dirección pública y fija | Alfa |

En el menú de Hotelier Tools están juntas, en el grupo **Autogestión**. Ninguna necesita inteligencia artificial. Y todas comparten aspecto, datos de contacto e idiomas: los configuras una vez.

## Formulario de factura: el CIF lo escribe quien lo sabe

**Dónde:** **Factura al salir > Ajustes de enlaces** (`/invoice-on-leave/links/settings`).

1. Activa **Enlaces para huéspedes**.
2. Para una reserva suelta, ve a **Enlaces para huéspedes** (`/invoice-on-leave/links`), pulsa **Nuevo enlace** y elige **Crear y enviar al huésped** o **Crear y copiar enlace**.
3. Para no hacerlo a mano, activa **Enviar la invitación automáticamente**, en **Invitar a todos los huéspedes**. De serie sale el día de salida a las 11:00, por correo y una sola vez por estancia.

El huésped ve un formulario corto: empresa, documento, dirección e idioma de la factura. No puede cambiar su correo ni su teléfono.

¿Qué pasa con lo que escribe? De serie, si solo **rellena huecos**, los datos van directos a Little Hotelier. Si **cambia algo que ya estaba**, espera a que lo apruebes. También puedes elegir **Revisarlo todo**.

::callout{type="note" title="Datos guardados no es factura emitida"}
El formulario recoge los datos. Para que la factura salga sola el día de la salida hace falta también la tarea de **Factura al salir**. Y nadie comprueba el CIF con Hacienda: si el huésped escribe mal un número, saldrá mal.
::

La guía completa está en [la factura a nombre de empresa](/blog/invoice-in-company-name).

## Check-in online: los datos llegan antes que la maleta

**Dónde:** **Registro de viajeros > Ajustes del registro** (`/guest-register/settings`), interruptor **Check-in online**.

El huésped recibe su enlace, confirma quién es, escanea el documento con la cámara o escribe los datos, añade a sus acompañantes y envía. La foto se lee en su propio móvil y no se sube, salvo que ofrezcas una casilla opcional para mejorar el escáner y el huésped la marque. Tú ves en una lista quién lo ha hecho y quién falta.

En España, esos datos sirven para preparar el parte de viajeros de SES.Hospedajes. De serie, ningún parte sale hasta que una persona pulsa el botón. Es la parte más nueva: empieza en el entorno de pruebas, porque todavía no se ha enviado con ella ningún parte real.

Si ya haces el check-in con Little Hotelier o con Chekin, no necesitas otro. Dos formularios para el mismo huésped son uno de más. Lo contamos en [check-in online con Little Hotelier](/blog/online-check-in-links-little-hotelier).

## Lista de espera: para las fechas que hoy están llenas

**Dónde:** **Lista de espera > Página pública** (`/availability-watch/public`).

1. Activa **Página abierta**.
2. Elige **Cualquier estancia futura** o **Solo estancias dentro de estas fechas**. Lo segundo va muy bien para agosto o Semana Santa.
3. Guarda y pulsa **Copiar enlace**.

Hace falta que Hotelier Tools conozca tu web de reservas de Little Hotelier: de ahí salen la dirección de la página y el precio que verá el huésped. Si la página te dice que aún no tiene dirección, revisa el acceso de Little Hotelier en **Credenciales**.

El huésped elige fechas y deja su correo. Si esas noches **ya se pueden reservar**, la página no lo apunta: le enseña el precio de tu web y el botón **Reservar ahora**. Si están llenas, confirma su correo y entra en la lista.

De serie, la app mira la disponibilidad cada 3 horas. Cuando quedan libres todas las noches que pidió, le escribe una vez con un enlace para reservar. **No guarda la habitación ni respeta turnos**: avisa a todos los que encajan, y se la queda el primero que reserva.

Es la única de las cuatro que se puede poner dentro de tu web: **Compartir e insertar** (`/availability-watch/embed`) te da el enlace y el código.

::screenshot{src="/images/blog/demo/es/availability-queue-embed.webp" alt="Página Compartir e insertar de la lista de espera: campos opcionales para rellenar el enlace (noches, habitaciones, adultos, niños, tipo de habitación, idioma y código promocional) y debajo el enlace público de la demo con el botón Copiar enlace" caption="El enlace puede llevar ya puestas las fechas del puente que quieras llenar." path="/availability-watch/embed"}
::

::demo-cta{path="/waitlist/hotel-demo-sol"}
::

Más detalle en [la lista de espera para agosto, Semana Santa y puentes](/blog/hotel-waitlist-august-easter-long-weekends).

## Portal del huésped: una sola dirección para todo

**Dónde:** **Portal del huésped** (`/settings/guest-portal`).

Los enlaces de factura y de check-in son personales: uno por reserva. No puedes imprimirlos en una tarjeta. Para eso está el portal, con una dirección fija del tipo `…/p/hotel-ejemplo`.

1. Escribe la **Dirección de la página**: de 3 a 40 letras, números y guiones.
2. En **Qué ofrece la página**, marca lo que quieras: **Quiero mi factura**, **Check-in online**, **Apuntarme a la lista de espera** y **Reservar directamente**.
3. Activa **Página activa**, guarda y pulsa **Copiar dirección**.

Un botón solo sale si esa función ya está en uso. Si no has encendido el check-in, no aparece.

Para la factura y el check-in, el huésped escribe la **referencia de la reserva** y su **apellido**. Nunca su correo. Si los datos encajan, el enlace va a la dirección que ya consta en la reserva. La página contesta siempre lo mismo, exista o no: «Revisa tu correo. Si encontramos esa reserva, enviamos el enlace a la dirección que figura en ella». Así nadie puede usarla para averiguar quién duerme en tu hotel.

### Lo que el portal no hace

- **No enseña la reserva**, ni deja cambiarla, cancelarla o pagarla.
- **No repite enlaces.** Si esa estancia ya tuvo uno, no manda otro, y el huésped ve el mismo mensaje de siempre. En tu lista de **Peticiones** sale como **Ya enviado**, y el enlace nuevo lo envías tú. Pasa, por ejemplo, con quien ya recibió la invitación automática el día de salida.
- **Sin correo en la reserva no llega nada.** También lo ves en **Peticiones**.
- **No genera un código QR.** Te da la dirección, y el código lo puedes crear con cualquier generador. Si luego cambias la dirección, el código impreso deja de funcionar.

## Tus colores y tus datos en las cuatro

Una página que no se parece a tu hotel da desconfianza, y con razón. En **Ajustes de la web pública** (`/settings/guest-profile`) decides una vez:

- **El aspecto.** Siete temas: Clásico, Nórdico, Costero, Histórico, Plaza, Medianoche y **Como mi página de reservas**, que copia los colores de tu web de reservas una vez importada.
- **El contacto.** Nombre, dirección, teléfono y correo, tal como los verá el huésped.
- **Los horarios y el mapa.**

En **Vista previa de lo que ve el huésped** (`/settings/guest-profile/preview`) abres el formulario de factura, el check-in y la lista de espera con tu tema, en tamaño móvil y ordenador. Míralo antes de enviar el primer enlace.

Las páginas están en ocho idiomas. Lo que escribas tú, como un mensaje de bienvenida, no se traduce solo.

## Qué datos pides y cómo se protege el enlace

Un enlace personal es una llave. Estas son las protecciones y lo que depende de ti:

| | Formulario de factura | Check-in online |
|---|---|---|
| ¿Pregunta quién eres? | Sí en los enlaces de más de un uso; en los de un solo uso, si lo activas | Sí, de serie |
| Respuestas equivocadas | A la quinta, se bloquea | A la quinta, se bloquea |
| ¿Valen dos enlaces a la vez para la misma reserva? | No: el nuevo anula el anterior | No: el nuevo anula el anterior |

Pide solo lo que vayas a usar. Para una factura no necesitas el pasaporte de los niños. Y revisa el aviso de privacidad que sale en cada página: el responsable de esos datos es tu alojamiento. Solo hay una excepción: de las fotos de la casilla opcional del escáner responde Hotelier Tools.

## Ejemplo: un viernes con las cuatro encendidas

El Hotel Ejemplo tiene 14 habitaciones y una persona en recepción.

- **11:00.** Nuria Prat se acaba de ir: tres noches, 267,00 €. Le llega la invitación y escribe el nombre de su empresa y el CIF desde el taxi. Como esos campos estaban vacíos, pasan a la reserva.
- **12:30.** Tom Becker llega el lunes y ya ha hecho el check-in de sus cuatro viajeros. En el **Registro de viajeros** pone **Check-in recibido**.
- **16:00.** Una pareja quiere venir en Semana Santa y está lleno. Se apunta en la lista de espera desde la web del hotel. El sábado se libera una habitación para todas esas noches, y en la siguiente revisión les llega el aviso con el enlace para reservar.
- **19:00.** Iván Soto, que se queda hasta el domingo, ve en su habitación la tarjeta con la dirección del portal. Quiere dejar resuelta la factura. Pone su referencia y su apellido, y recibe el enlace en el correo de la reserva.

A recepción le quedan cosas que hacer: comprobar los documentos de Tom y mirar que el CIF de Nuria tenga buena pinta. Lo que ya no hace es copiarlos.

## Por cuál empezar

Una cada vez. Este orden suele tener sentido:

1. **Si facturas a empresas**, el formulario de factura. Es útil desde la primera salida.
2. **Si te llenas en temporada**, la lista de espera. Antes, carga en Little Hotelier las tarifas y la disponibilidad de esas fechas.
3. **Si se te forma cola a la llegada**, el check-in online. Es alfa: pruébalo primero con unas pocas reservas.
4. **El portal, al final.** Sin las otras encendidas no tiene casi nada que ofrecer.

Prueba cada página contigo de huésped. Si tú no la entiendes en el móvil a la primera, el huésped tampoco.

## Resumen

- Little Hotelier te da la página para reservar. Hotelier Tools añade factura, check-in, lista de espera y un portal que las reúne.
- Todas vienen apagadas. Lista de espera y factura, en beta; check-in y portal, en alfa.
- El portal nunca pide el correo ni dice si una reserva existe. El enlace va a la dirección de la reserva.
- La lista de espera avisa, no reserva. El formulario guarda datos, no emite la factura.
- Si ya usas el check-in de Little Hotelier o Chekin, no enciendas otro.

Puedes empezar con Hotelier Tools **gratis, sin tarjeta**: [crea tu cuenta](https://dashboard.hotelier.tools/register) o mira antes la [demo abierta](https://demo.hotelier.tools), que no pide registro.
