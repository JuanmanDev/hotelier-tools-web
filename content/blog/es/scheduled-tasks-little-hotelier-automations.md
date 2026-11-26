---
title: "Tareas programadas de Little Hotelier: cuándo se ejecuta cada automatización, cómo cambiarla y por qué a veces no hace nada"
seoTitle: "Tareas programadas y automatizaciones de Little Hotelier (2026)"
description: "Vea cuándo se ejecuta cada automatización de Little Hotelier, defina su cron, ejecútela ya, páusela y lea el registro. Resuelva por qué no hace nada."
date: 2026-11-25
category: operations
tags: [tareas programadas, automatizaciones, cron, little hotelier, registro, operaciones]
keywords: [automatización little hotelier, tareas programadas hotel, cron software hotelero, automatización hotel no se ejecuta, informes programados little hotelier, tareas en segundo plano software hotel, facturas automáticas horario hotel, registro de automatizaciones hotel]
feature: automations
demoPath: /automations
cover: /images/blog/demo/en/automated-checks-lifecycle.webp
coverAlt: "Ciclo de vida de las comprobaciones automáticas en Hotelier Tools: los momentos programados de una estancia, de la reserva al check-out, cada uno con su propia tarea"
faq:
  - q: "¿Por qué una automatización no hace nada?"
    a: "El motivo más habitual es que no existe ninguna tarea programada para ella. La función puede estar bien configurada y aun así no ejecutarse nunca, porque nada la llama según un horario. Compruebe primero la tarea y después la función."
  - q: "¿Cómo defino el horario?"
    a: "Use una expresión cron de cinco campos. Por ejemplo, 0 1 * * * significa cada noche a las 01:00. Cada función tiene un intervalo mínimo, y un horario más corto se rechaza en lugar de cambiarse en silencio."
  - q: "¿Puedo ejecutar una automatización ahora?"
    a: "Sí. Run now usa la tarea tal como está configurada, con todos sus efectos. Puede emitir facturas, enviar emails a los huéspedes o escribir tarifas, así que revise antes su configuración y asegúrese de tener permiso para ejecutarla."
  - q: "¿Puedo pausar una tarea sin eliminarla?"
    a: "Sí. Puede pausar y reanudar una tarea. El horario se conserva, así que puede reanudarla a la misma hora."
  - q: "¿Dónde puedo ver lo que se ejecutó?"
    a: "En el registro de ejecuciones. Cada ejecución queda registrada, y un fallo llega a su email."
---

Las automatizaciones son los trabajos que se ejecutan sin usted: las comprobaciones automáticas, las facturas en el check-out, la actualización de precios de la competencia y la consulta de la bandeja de entrada. Cada una es una tarea programada. Esta guía explica dónde verlas, cómo definir o cambiar un horario, cómo ejecutar una a mano y por qué una automatización a veces parece no hacer nada.

## Por qué una automatización parece no hacer nada

La mayoría de los avisos de «la función no hace nada» tienen una sola causa: la función está bien configurada, pero ninguna tarea programada la ejecuta. Hotelier Tools comprueba esto primero. Para cada función que puede ejecutarse según un horario, la página de tareas muestra si existe una tarea y cuándo se ejecuta. Mire ahí antes de cambiar cualquier ajuste de la función.

Ejemplos de funciones programadas son la vigilancia de disponibilidad, las facturas en el check-out, la consulta de mensajería y la extracción de precios de la competencia.

## Ver las tareas

Cada función crea su propia tarea cuando usted la guarda. Por ejemplo:

- **Comprobaciones automáticas**: guardar y activar un momento define el horario recomendado, como cada noche a las 23:30 para las reservas nuevas.
- **Factura en el check-out**: la tarea diaria se crea para las 16:00, después del check-out.
- **Check-out automático**: la tarea diaria se crea para las 15:05.

La página **Automations** (`/automations`) enumera las tareas, sus horarios, si están pausadas y las últimas ejecuciones.

## Definir o cambiar un horario

Un horario es una expresión cron de cinco campos, que se lee como minuto, hora, día del mes, mes y día de la semana. Por ejemplo:

- `0 1 * * *` se ejecuta cada noche a las 01:00.
- `30 23 * * *` se ejecuta cada noche a las 23:30.

Cada función tiene su propio mínimo. Una tarea que inicia sesión en Little Hotelier no puede ejecutarse cada minuto, así que un horario más corto que el mínimo se rechaza. No se cambia en silencio, de modo que siempre sabe qué se va a ejecutar.

## Pausar y reanudar

Puede pausar una tarea y reanudarla más tarde. El horario no cambia, así que reanudar no implica volver a elegir la hora.

Pause una tarea cuando esté cambiando un ajuste del que depende, como las tarifas o los datos de la factura. Reanúdela cuando el cambio esté guardado y comprobado.

## Run now

**Run now** inicia una tarea tal como está configurada, con todo su alcance. Asegúrese de lo que hace antes de pulsarlo. Una tarea puede emitir facturas, enviar emails a los huéspedes o escribir tarifas en Little Hotelier. Ejecutarla requiere el permiso de esa función, y el plan debe incluir su funcionalidad.

Para una prueba, mire primero qué hará la tarea en la propia página de la función y después ejecútela sobre una reserva, o sobre un intervalo corto de fechas, si la función lo ofrece.

## Lea el registro

Cada ejecución queda registrada con su inicio, su resultado y cualquier error. Cuando una ejecución falla, usted recibe un email, de modo que una automatización averiada no permanece en silencio durante una semana.

Revise el registro después de cambiar un horario y después de la primera ejecución de una función nueva. Si falta una ejecución en el registro, la tarea no se ejecutó en absoluto, lo que lleva de nuevo al horario.

## Buenas prácticas

- Compruebe que existe una tarea antes de cambiar cualquier otra cosa.
- Use el horario que recomienda la función y cámbielo solo cuando sepa por qué.
- Pause, no elimine, mientras prueba un cambio.
- Lea el registro después de cada cambio, no solo cuando algo falla.

## Resumen

- La mayoría de los avisos de «no hace nada» se deben a una tarea programada que falta. Compruebe primero la tarea.
- Los horarios son expresiones cron de cinco campos, y cada función tiene un intervalo mínimo.
- Pausar y reanudar conservan el horario. Run now usa la tarea tal como está configurada, con todos sus efectos.
- El registro anota cada ejecución, y un fallo le envía un email.
