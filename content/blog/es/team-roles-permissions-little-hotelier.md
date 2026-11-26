---
title: "Roles y permisos del equipo en Little Hotelier: quién puede invitar, cambiar precios y retirar accesos"
seoTitle: "Roles y permisos del equipo en Little Hotelier (Guía 2026)"
description: "Dé a cada usuario de Little Hotelier el acceso justo: invite por email, use roles predefinidos o propios, retire accesos al instante y revise el registro."
date: 2026-11-25
category: operations
tags: [equipo, roles, permisos, little hotelier, acceso del personal, registro de actividad]
keywords: [roles de usuario little hotelier, permisos little hotelier, roles del personal software hotelero, control de acceso usuarios hotel, invitar personal little hotelier, retirar acceso personal hotel, registro de auditoría software hotel, roles personalizados software hotel]
feature: dashboard
demoPath: /team
cover: /images/blog/demo/en/team-hotelier-tools-logins.webp
coverAlt: "Página Team de Hotelier Tools con los accesos del alojamiento, sus roles y su estado"
faq:
  - q: "¿Cuál es la diferencia entre un rol y un permiso?"
    a: "Un permiso es una cosa concreta que una persona puede hacer, como ver reservas o emitir facturas. Un rol es un conjunto de permisos con nombre. Los roles predefinidos vienen con la aplicación, y un rol personalizado es el que usted crea para su propio personal."
  - q: "¿Puede un miembro del personal cambiar su propio rol?"
    a: "No. El rol del propietario no se puede cambiar, y usted no puede cambiar el suyo. Una persona solo puede asignar un rol que ella misma podría tener, y nunca uno que incluya un permiso del que carezca."
  - q: "¿Cuánto dura una invitación?"
    a: "El enlace enviado por email es válido 7 días. Un reenvío genera un enlace nuevo, válido otros 7 días, y el anterior deja de funcionar. Puede reenviar tres veces, con al menos diez minutos de diferencia. La persona debe iniciar sesión con la dirección invitada para aceptar."
  - q: "¿Qué ocurre cuando retiro a alguien?"
    a: "Su acceso al alojamiento se detiene al instante, y sus claves de API y códigos OAuth de ese alojamiento se eliminan en el mismo paso."
  - q: "¿Dónde puedo ver quién cambió qué?"
    a: "En el registro de actividad del equipo, el más reciente primero: invitaciones, altas, cambios de rol, suspensiones, retiradas, ediciones de roles y acciones sobre enlaces de huéspedes. Nunca muestra un token, una contraseña ni un valor fiscal."
---

El software hotelero solo es tan seguro como las personas que lo usan. La recepción necesita registrar huéspedes, la dirección necesita cambiar precios y el contable necesita facturas, pero nadie necesita todo. Little Hotelier le permite compartir la cuenta, y Hotelier Tools añade encima roles, invitaciones y un registro de actividad. Esta guía explica cómo invitar al personal, elegir el rol adecuado, suspender o retirar accesos y leer el registro de auditoría.

## Roles y permisos

Cada persona del equipo tiene un rol. Un rol es un conjunto de permisos, y cada permiso cubre un tipo de acción: ver reservas, emitir una factura, cambiar un precio, gestionar el equipo.

- El **propietario** es el titular de la cuenta. Nadie más puede cambiar el rol del propietario.
- Los **roles predefinidos** vienen con la aplicación. Se guardan para su alojamiento como una copia completa, de modo que un cambio posterior en los valores por defecto no amplía en silencio lo que puede hacer su personal.
- Los **roles personalizados** son para su propia combinación de funciones, como una recepción nocturna que registra entradas pero no puede emitir facturas. Puede tener hasta 20 por alojamiento, y cada nombre es único.

Algunos permisos están bloqueados por su plan. Se muestran en la página de roles, para que sepa qué desbloquearía una mejora de plan.

::callout{type="note" title="Dé solo lo que el puesto necesita"}
Empiece con cada persona con el rol más reducido que le permita hacer su trabajo. Es más fácil añadir un permiso después que explicar por qué un antiguo empleado aún podía emitir facturas.
::

## Invitar a alguien

Invite a la dirección con un rol que usted pueda asignar. La invitación es un email, escrito en el idioma del invitado, y lleva la única copia del enlace. El enlace es válido 7 días. Para aceptar, el invitado necesita ese enlace y debe haber iniciado sesión con la dirección invitada.

Cada invitación ocupa una plaza de su plan, y un alojamiento puede enviar como máximo 20 invitaciones al día. Una invitación que caducó en los últimos 30 días permanece en la lista, para que pueda reenviarla. Un reenvío crea un enlace nuevo y el anterior deja de funcionar.

## Cambiar un rol o suspender a alguien

Cambiar un rol surte efecto al instante. Suspender a una persona conserva su registro pero detiene su acceso; volver a admitirla ocupa de nuevo una plaza, así que compruebe antes el número de plazas.

Algunos cambios se rechazan, y el mensaje indica el motivo. No puede cambiar al propietario ni a usted mismo, y no puede dar a alguien un rol que incluya un permiso del que usted carece. La misma regla se aplica a la edición de un rol: no puede editar el rol que usted tiene.

## Retirar a alguien

Retirar a una persona le quita el acceso al instante. La pertenencia al equipo permanece como un registro retirado, de modo que se conserva el historial, pero nada de lo suyo sigue funcionando. Sus claves de API y códigos OAuth de este alojamiento se eliminan en el mismo paso.

Ese último punto importa para las integraciones. Una clave creada por un antiguo empleado para un asistente o un script deja de funcionar cuando se retira al empleado, así que el script falla en lugar de seguir en silencio con su acceso. Cree una clave nueva bajo un miembro actual del equipo y actualice el script.

## Lea el registro de actividad del equipo

El registro de actividad enumera los eventos que cambian quién puede hacer qué, el más reciente primero:

- invitaciones enviadas y revocadas,
- personas que se incorporan,
- cambios de rol y suspensiones,
- retiradas,
- ediciones de roles,
- acciones sobre enlaces de huéspedes, como un enlace que se revocó o se amplió.

El registro nunca muestra un token, una contraseña ni un valor fiscal, de modo que puede compartirlo con un contable o un responsable sin exponer secretos.

## Buenas prácticas

- Revise el equipo una vez por trimestre y retire el mismo día a quienes se hayan ido.
- Dé permisos de facturación a una o dos personas, no a todos en recepción.
- Revise el registro de auditoría tras un cambio importante de personal para ver qué hizo por última vez la persona que se va.
- Reserve la cuenta del propietario para el negocio, no para un acceso personal.

## Resumen

- Los roles son conjuntos de permisos: los roles predefinidos vienen con la aplicación, y los personalizados se ajustan a sus propias funciones.
- Las invitaciones son emails válidos 7 días, y el invitado debe iniciar sesión con la dirección invitada.
- Los cambios surten efecto al instante, y usted no puede cambiar el rol del propietario ni el suyo.
- Retirar a alguien elimina sus claves y códigos del alojamiento en el mismo paso.
- El registro de actividad muestra cada cambio sobre quién puede hacer qué, sin tokens ni valores fiscales.
