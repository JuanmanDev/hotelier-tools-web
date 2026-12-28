---
title: "Encuesta de ocupación hotelera del INE: cómo rellenarla desde Little Hotelier"
seoTitle: "Encuesta de ocupación hotelera INE con Little Hotelier"
description: "Encuesta de ocupación del INE con Little Hotelier: qué datos pide, de dónde sale la provincia, por qué se rechaza una semana suelta y cuándo enviarla."
date: 2026-10-03
updated: 2026-12-28
category: compliance
tags: [ine, spain, compliance, reports, little hotelier]
keywords: [encuesta ocupacion hotelera ine, encuesta ine hoteles, iria ine encuesta, encuesta ine obligatoria multa, ine encuesta ocupacion apartamentos turisticos, rellenar encuesta ine online, iria rechaza xml pernoctaciones, provincia huesped little hotelier]
feature: ine-reports
demoPath: /reports/guest-origins
cover: /images/blog/demo/es/ine-guest-origins-report.webp
coverAlt: "Estadísticas de origen de huéspedes (encuesta INE) en Hotelier Tools del 27 de septiembre al 3 de octubre de 2026: 8 entradas, 24 pernoctaciones, 3,4 huéspedes al día y 3 con datos que faltan, sobre las pestañas Resumen diario, Por origen, Habitaciones, ADR por cliente y Calidad de datos"
faq:
  - q: "¿Es obligatoria la encuesta de ocupación del INE para un hostal o un B&B pequeño?"
    a: "Sí, si el INE ha seleccionado tu establecimiento. La encuesta abarca todos los establecimientos hoteleros de España, incluidos hostales y pensiones, y el cuestionario del INE dice que es una estadística de cumplimentación obligatoria. Si has recibido una carta o un correo del INE con un número de orden y una contraseña, tienes que responder."
  - q: "¿Cuánto es la multa por no contestar la encuesta del INE?"
    a: "La Ley de la Función Estadística Pública fija de 60,11 a 300,51 € para las infracciones leves, de 300,52 a 3.005,06 € para las graves y de 3.005,07 a 30.050,61 € para las muy graves. Responder tarde o no responder es leve si no causa un perjuicio grave a la estadística. Enviar datos falsos o negarse una y otra vez es muy grave."
  - q: "¿La encuesta del INE usa la nacionalidad del huésped o dónde vive?"
    a: "Dónde vive. Hace falta el país de residencia de todos los huéspedes y, para quien vive en España, también la provincia. Un ciudadano alemán que vive en Valencia cuenta como residente en Valencia."
  - q: "¿Puedo enviar al INE solo la semana que pide?"
    a: "En el formulario web de IRIA, sí: escribes solo esos días. En un fichero XML, no: el INE explica que el XML recoge los días del mes, y una semana suelta se rechaza. Hotelier Tools lo prepara desde el día 1 hasta el último día que pide el correo. De un XML así aún no tenemos justificante del INE; del formulario web, sí."
  - q: "¿Qué hago con una reserva de alguien que no vino?"
    a: "No le marques el check-in. Cancélala en Little Hotelier si corresponde o, en el informe de Hotelier Tools, pulsa «No llegó» junto a la reserva. No suma viajeros ni noches, y deja de bloquear el informe."
  - q: "¿Sirve para apartamentos turísticos o casas rurales?"
    a: "Los apartamentos, campings, casas rurales y albergues responden a sus propios cuestionarios del INE. Hotelier Tools genera la encuesta de ocupación hotelera (EOH) para establecimientos hoteleros: hoteles, hostales y pensiones."
---

Si tu hotel u hostal usa Little Hotelier y el INE (Instituto Nacional de Estadística) te ha elegido para su encuesta de ocupación, tienes que responder, y casi todas las cifras ya están en tus reservas. Puedes escribirlas a mano en **IRIA**, el portal del INE, o enviar un fichero XML, que Hotelier Tools prepara y comprueba con esas reservas.

Esta guía explica qué pide el INE y se detiene en los tres sitios donde es fácil atascarse: la provincia que nadie apuntó, el fichero que solo lleva la semana pedida y la reserva de alguien que nunca vino.

::callout{type="info" title="Última verificación"}
Comprobamos los datos legales, el cuestionario y lo del fichero XML en diciembre de 2026 con el BOE, la [metodología de la encuesta hotelera 2025](https://www.ine.es/daco/daco42/ocuphotel/meto_eoh.pdf) del INE y su [cuestionario hotelero](https://www.ine.es/daco/daco42/ocuphotel/eohxml_20.pdf). La carta o el correo que te envíe el INE tiene siempre la última palabra sobre fechas y plazos.
::

## ¿Qué es la encuesta de ocupación hotelera del INE?

Su nombre oficial es **Encuesta de Ocupación en Alojamientos Turísticos**. La parte hotelera es la **Encuesta de Ocupación Hotelera (EOH)**. Con ella, el INE publica cada mes cifras de viajeros, pernoctaciones, ocupación y empleo hotelero en España.

Abarca todos los *establecimientos hoteleros*: hotel, aparthotel, motel, **hostal**, **pensión**, fonda y casa de huéspedes. Los apartamentos turísticos, los campings, el turismo rural y los albergues tienen sus propios cuestionarios ([INE: estadísticas de hostelería y turismo](https://www.ine.es/dyngs/INEbase/es/categoria.htm?c=Estadistica_P&cid=1254735576863)).

### ¿Quién tiene que contestarla?

No todos los hoteles. El INE extrae una muestra aleatoria por provincia, categoría y tamaño. Los hoteles de cinco estrellas y los mayores de cada grupo entran siempre. Un hotel seleccionado suele permanecer cuatro años en la muestra ([metodología, apartado 6](https://www.ine.es/daco/daco42/ocuphotel/meto_eoh.pdf)).

Si te seleccionan, el INE te escribe con un **número de orden** (el «NOrden») y una contraseña para su portal. Ese mensaje es la señal de que la encuesta ya te afecta.

## ¿Es obligatoria la encuesta del INE? ¿Cuánto es la multa?

Sí, desde el momento en que te seleccionan. La Ley de la Función Estadística Pública (Ley 12/1989, LFEP) dice que los informantes deben responder «de forma veraz, exacta, completa y dentro del plazo» (artículo 10.4; el cuestionario del INE todavía cita el 10.2, su número antiguo). Estas son las multas del artículo 51:

| Infracción | Ejemplo en la ley | Multa |
|---|---|---|
| Leve | Datos fuera de plazo, ausentes o incompletos, sin perjuicio grave | De 60,11 a 300,51 € |
| Grave | Lo mismo, con perjuicio grave para la estadística | De 300,52 a 3.005,06 € |
| Muy grave | Datos falsos o negativa reiterada | De 3.005,07 a 30.050,61 € |

Los ejemplos salen del artículo 50. Puedes leerlos en la [Ley 12/1989 (BOE)](https://www.boe.es/buscar/act.php?id=BOE-A-1989-10767). Tus respuestas están protegidas por el secreto estadístico (artículo 13).

## ¿Qué datos pide la encuesta del INE?

| Qué pide el INE | Qué informas | Dónde lo encuentras |
|---|---|---|
| *Viajeros entrados* | Huéspedes que llegan, por lugar de residencia | Reservas y direcciones de los huéspedes |
| *Pernoctaciones* | Noches de estancia, por lugar de residencia | Fechas de estancia y número de huéspedes |
| *Habitaciones ocupadas* | Habitaciones ocupadas (uso doble o individual) | Asignación de habitaciones |
| *Camas supletorias* | Camas supletorias y cunas usadas | Tus propios registros |
| *Personal ocupado* | Personal no remunerado, remunerado fijo y remunerado eventual | Nóminas, no Little Hotelier |
| *ADR por tipo de cliente* | Tarifa media diaria y porcentaje de habitaciones por tipo de cliente | Tarifas y canal de reserva |

Dos detalles en los que es fácil equivocarse:

- **El ADR tiene reglas estrictas.** El INE quiere la tarifa de una habitación doble, solo alojamiento, con las comisiones incluidas y sin IVA.
- **Las cunas son camas supletorias.** Decláralas; si no, las pernoctaciones pueden superar el número de camas.

La encuesta no pide nombres ni números de documento. Los partes de viajeros para la policía son otra obligación: lee [SES.Hospedajes con Little Hotelier](/blog/ses-hospedajes-little-hotelier).

## ¿Qué fechas cubre y cómo se envía?

El cuestionario básico cubre **siete días consecutivos de cada mes, elegidos al azar**. A los hoteles de tres, cuatro y cinco estrellas también se les piden totales del mes completo ([metodología, apartados 7 y 8](https://www.ine.es/daco/daco42/ocuphotel/meto_eoh.pdf)). El plazo es el que diga tu petición. Para el personal y el ADR, el [formulario del INE](https://www.ine.es/daco/daco42/ocuphotel/eohxml_20.pdf) da los cinco días naturales siguientes al fin del mes.

Hay dos formas de responder, y las fechas no se usan igual:

1. **Formulario web de IRIA.** Entras en [iria.ine.es](https://iria.ine.es/iriaPortal/contents/index.jsf) con el número de orden y la contraseña del mensaje, y escribes las cifras **solo de los días pedidos**. Al enviarlo, IRIA emite un justificante con un número único ([ayuda de IRIA](https://iria.ine.es/iriaPortal/contents/static/varios/ayuda.jsf)).
2. **Fichero XML.** Lo genera un programa de gestión y nadie reescribe cifras. El fichero lleva **los días del mes desde el 1**, aunque el correo pida una semana.

A mano, toca repasar cada reserva y contar huéspedes y noches por país y provincia.

## País y provincia: de dónde sale el origen de cada huésped

El INE agrupa a los viajeros por el lugar donde viven, no por su nacionalidad. Necesitas dos datos:

- **El país, para todos los huéspedes.**
- **La provincia, solo para quien vive en España.**

Una huésped de Lyon necesita solo el país, Francia. Un huésped de Gijón necesita España y Asturias. Un francés que vive en Málaga cuenta como Málaga.

### En Little Hotelier

Abre la reserva, ve a la pestaña **Huéspedes** y rellena **País** y **Provincia/Región**. La lista de países sale en inglés («Spain», «France»). Las reservas de Booking.com y de otros canales suelen llegar sin dirección, así que esos campos vienen vacíos. El mejor momento es el check-in, con el huésped delante. Dos semanas después toca llamarle para preguntarle dónde vive, y suena raro.

Escribe la provincia, no el pueblo. Un pueblo o una provincia mal escrita acaba en **Sin datos/Desconocido**. Los nombres en dos lenguas sí se entienden: Vizcaya o Bizkaia, Gerona o Girona.

El script gratuito [Guardado Fácil de Provincia y País](/tools/ui/easy-save-province-country) añade la lista de provincias a ese campo. Al elegir una, pone España como país. Se instala en el navegador del ordenador, y después tienes que pulsar **Guardar** tú.

::screenshot{src="/images/scripts/easy-save-province-country/to.webp" alt="Pestaña Huéspedes de una reserva en Little Hotelier con la lista de provincias españolas del userscript Guardado Fácil de Provincia y País abierta bajo el campo Provincia/Región" caption="El script gratuito convierte el campo de provincia en un desplegable y pone el país."}
::

### En Chekin, si ya lo usas

Si tus huéspedes hacen el registro de Chekin, quizá ya escribieron allí dónde viven. Conecta tu propia cuenta en `/credentials/chekin`. Después, en la pestaña **Calidad de datos** del informe:

1. Pulsa **Buscar en Chekin**.
2. Revisa cada propuesta. «Revísalo: es de otro huésped de la reserva» pide que mires antes de aceptar.
3. Pulsa **Guardar en Little Hotelier**, o **Guardar** en una sola fila.

Solo se rellenan campos vacíos. Si Chekin dice una cosa y Little Hotelier otra, te lo enseña y no cambia nada.

### Qué rellena Hotelier Tools y qué te toca a ti

| Dato | Quién lo pone |
|---|---|
| Entradas y noches por procedencia | Hotelier Tools, con tus reservas |
| Habitaciones ocupadas | Hotelier Tools, con las habitaciones asignadas |
| Camas supletorias | Hotelier Tools cuenta a las personas que superan las incluidas en la tarifa. Revísalo |
| ADR por tipo de cliente | Hotelier Tools, con las tarifas y el canal |
| País y provincia | Tú, en Little Hotelier. De serie no se rellenan solos |
| Personal del periodo | Tú, en el informe |
| Acceso a IRIA y datos del establecimiento | Tú |

Un límite: todos los viajeros de una reserva cuentan con el origen del huésped principal. Si viajan juntos alguien de Burdeos y alguien de Bilbao, el informe los pone en el mismo sitio.

Las [comprobaciones automáticas](/tools/bot/automated-checks) (beta) también buscan huéspedes sin país o provincia. Hay que activarlas en **A la llegada**, **Durante la estancia** o **A la salida**, y solo miran reservas con la entrada o la salida ya marcada.

## Cómo hacer la encuesta del INE con Hotelier Tools, paso a paso

A fecha de diciembre de 2026 no hemos encontrado ninguna exportación para esta encuesta en el centro de ayuda de Little Hotelier. Hotelier Tools lee tus reservas con tu propio acceso y prepara el informe. La función está marcada como estable.

### 1. Configura tu establecimiento

Abre **Configuración INE** (`/ine-setup`). Introduce el **NOrden** y la contraseña, pulsa **Probar conexión IRIA** y rellena la dirección, la capacidad, el tipo y la categoría. Los datos del establecimiento se ponen una vez. La contraseña cambia: usa la del último mensaje del INE. Se guarda cifrada.

::screenshot{src="/images/blog/demo/es/ine-establishment-setup.webp" alt="Configuración INE, página Establecimiento en Hotelier Tools: aviso de solo lectura en la demostración, la tarjeta de acceso IRIA con el campo NOrden, la contraseña IRIA oculta y guardada cifrada, el botón Probar conexión IRIA y debajo los datos del establecimiento con razón social y dirección" caption="El acceso a IRIA y los datos del establecimiento." path="/ine-setup"}
::

### 2. Genera el informe desde el día 1 del mes

Abre **Origen de huéspedes** (`/reports/guest-origins`). Elige desde el **día 1 del mes hasta el último día que pide el INE** y pulsa **Generar informe**. Si el correo pide del 18 al 24 de enero, el informe va del 1 al 24. En **Semana de referencia (según el email del INE)** van las fechas del correo, del 18 al 24.

Si el buzón que recibe los correos del INE está conectado a la Bandeja (alfa), verás la petición con un botón **Generar el informe** que ya pone las fechas buenas.

::screenshot{src="/images/blog/demo/es/ine-guest-origins-by-origin.webp" alt="Pestaña Por origen del informe de origen de huéspedes: entradas y pernoctaciones de cada noche del 27/9 al 3/10, agrupadas en Resto de países (Irlanda, Países Bajos, Reino Unido) y Sin datos/Desconocido para los huéspedes sin provincia española, sobre el inicio de la tarjeta Envío al INE" caption="Entradas y noches por origen en la demo, con los huéspedes sin provincia aparte. Es una semana de muestra: para responder al INE, el informe empieza el día 1." path="/reports/guest-origins"}
::

### 3. Corrige los huéspedes sin origen

La pestaña **Calidad de datos** lista las reservas sin país o sin provincia. Corrígelas en Little Hotelier y pulsa **Actualizar** en esa fila. No hace falta rehacer todo el informe.

### 4. Valida, previsualiza y envía

En **Personal empleado durante el período**, rellena **No remunerado (propietarios)**, **Remunerado fijo (equiv. jornada completa)** y **Remunerado eventual**. Pulsa **Validar para INE** y después **Previsualizar XML** para ver qué se enviará. **Enviar al INE** lo manda a IRIA. No tiene vuelta atrás: el informe enviado queda bloqueado.

### 5. Guarda el justificante

El justificante del INE se guarda con el informe. **Informes guardados** (`/reports/list`) muestra cada informe con su periodo y su estado.

::demo-cta{path="/reports/guest-origins"}
::

La demo es un hotel ficticio y desde allí no se envía nada al INE. No escribas en ella tu contraseña de IRIA.

## ¿Por qué el INE rechaza un XML con una semana suelta?

Porque espera el mes desde el principio. El INE dice que el cuestionario recoge siete días, y añade: «El fichero XML recoge información sobre todos los días del mes». También dice que el XML se valida al enviarlo y que, si no pasa, no se carga ([INE, informe metodológico, apartado 18](https://www.ine.es/dynt3/metadatos/es/RespuestaPrint.htm?oper=238)).

Una de esas comprobaciones es una cuenta de recepción: las noches de hoy son las de ayer, más los que entran, menos los que salen. Con el Hostal Mirador, inventado:

| Día | Entran | Salen | Duermen |
|---|---|---|---|
| 17 de enero | 2 | 1 | 10 |
| 18 de enero | 4 | 3 | 11 |
| 19 de enero | 1 | 5 | 7 |

El día 18 cuadra: 10 + 4 − 3 = 11. Si el fichero empieza el 18, el día 17 no está y cuenta como cero: 0 + 4 − 3 = 1, y tú declaras 11. Rechazado, aunque tus cifras sean correctas.

Por eso Hotelier Tools prepara el fichero desde el día 1 hasta el último día pedido. Lo que pasa después de ese día no se incluye. Si tu informe es más corto, te ofrece **Generar el informe desde el día 1 del mes hasta el final de estas fechas**.

Y una cosa que debes saber: el INE ya ha aceptado un cuestionario semanal enviado con Hotelier Tools a través del formulario web de IRIA. De un XML que termina en el último día pedido todavía no tenemos justificante. Ese fichero cumple la cuenta de arriba, pero si IRIA te lo rechaza, escribe las cifras de los días pedidos en el formulario web.

Otras causas de rechazo, recogidas por los desarrolladores de un programa hotelero de código abierto ([commitsun/pms, pull request 233](https://github.com/commitsun/pms/pull/233)): usar el cuestionario de hoteles para unos apartamentos, unas fechas que cruzan dos meses, camas supletorias o cunas sin declarar y un huésped de un país sin código estándar.

## ¿Cuándo está listo el informe para enviar?

Cuando el periodo ha terminado y todas las reservas están aclaradas. Arriba del informe verás **Listo para enviar al INE** o **Aún no está listo para enviar**, con los motivos. Tiene que cumplirse todo esto:

- El último día pedido ya pasó. Con una petición del 18 al 24 de enero, desde el día 25.
- Los datos se leyeron después de ese día. Si no, pulsa **Actualizar informe**.
- Ninguna llegada pasada sigue sin check-in, y ninguna salida pasada sin check-out.
- No queda ninguna reserva provisional, sin confirmar.
- Todas las estancias tienen habitación, país y, si toca, provincia.

Mientras falte algo, **Enviar al INE** está bloqueado. Solo aparece **Enviar de todos modos** cuando el plazo está a punto de acabar o no se conoce. Úsalo solo si estás seguro de las cifras, porque lo enviado no se corrige.

### ¿Y el huésped que nunca vino?

Su reserva sigue «Confirmada» en Little Hotelier, igual que la de alguien que vino y a quien nadie marcó la entrada. El informe no puede distinguirlos, así que te pregunta.

- **No vino:** pulsa **No llegó** junto a la reserva y confirma con **El huésped no llegó**. Las cifras no cambian, porque no estaba contado. Queda registrado con tu nombre y se puede deshacer. También puedes cancelar la reserva en Little Hotelier, si corresponde.
- **Sí vino:** marca el check-in y el check-out en Little Hotelier y actualiza el informe. Cuenta en su día de llegada, aunque lo marques tarde.

Para que no se acumulen, revisa las llegadas cada noche: [qué pasa si olvidas marcar el check-in](/blog/forgotten-check-in-little-hotelier).

Puedes empezar con Hotelier Tools **gratis, sin tarjeta**: [crea tu cuenta](https://dashboard.hotelier.tools/register) o mira antes la [demo abierta](https://demo.hotelier.tools), que no pide registro.

## Resumen

- La encuesta del INE es obligatoria desde que el INE selecciona tu establecimiento, y las multas llegan a 30.050,61 € por datos falsos.
- País para todos los huéspedes; provincia para quien vive en España. Se apuntan en Little Hotelier, mejor en el check-in, con el [script de provincias](/tools/ui/easy-save-province-country) gratuito.
- En el formulario de IRIA escribes los días pedidos. El XML va desde el día 1 del mes.
- Envía cuando el periodo haya terminado y cada reserva esté aclarada, también la de quien no vino.
- Los [informes INE de Hotelier Tools](/tools/bot/ine-reports) generan y validan el informe, lo envían por IRIA cuando tú lo pides y guardan los justificantes. Hotelier Tools es independiente: no está afiliado a SiteMinder, a Little Hotelier ni al INE, ni cuenta con su respaldo.

Para los partes de viajeros a la policía y las normas de otros países, lee [registro de viajeros por países](/blog/guest-registration-rules-by-country).
