---
title: "Menos papeleo, más hotel: guía para un hotel pequeño que usa Little Hotelier"
seoTitle: "Reducir el papeleo de un hotel pequeño con Little Hotelier"
description: "Un día y un mes en un hostal con Little Hotelier: llegadas, correo, precios, facturas e INE, y un plan de siete días para quitarte papeleo."
date: 2026-12-28
category: tips
tags: [papeleo, hotel pequeño, hostal, recepción, facturas, ine, little hotelier]
keywords: [reducir papeleo hotel pequeño, menos papeleo hotel, gestión hostal pequeño, automatizar hostal, tareas administrativas hotel, little hotelier guía]
feature: dashboard
demoPath: /daily
cover: /images/blog/demo/es/daily-lists-housekeeping.webp
coverAlt: "Listados del día de Hotelier Tools, pestaña Limpieza: cada habitación, qué hay que hacer en ella y qué huésped sale, llega o sigue. Datos inventados de la demo"
faq:
  - q: "¿Por dónde empiezo a reducir el papeleo de un hotel pequeño?"
    a: "Por marcar todos los check-ins antes de cerrar recepción. No cuesta nada, se hace en Little Hotelier y de ese dato dependen el check-out automático, la factura de salida y, en España, el informe del INE."
  - q: "¿Tengo que dejar Little Hotelier para usar Hotelier Tools?"
    a: "No. Tus reservas, tarifas y facturas siguen en Little Hotelier. Hotelier Tools lee lo que hay. Allí solo escribe cuando se lo pides tú, cuando le toca a una tarea que has encendido o cuando un huésped rellena el formulario que le enviaste."
  - q: "¿Qué funciona solo desde que conecto Little Hotelier?"
    a: "Unas pocas tareas que no cambian nada en Little Hotelier. Las dos que más se notan son la comprobación Antes de la llegada, que informa a tu equipo, y la revisión de la lista de espera, que avisa a quien pidió unas fechas cuando se liberan. El check-out automático, la factura de salida, los recordatorios de pago y el piloto automático de precios vienen apagados."
  - q: "¿Necesito inteligencia artificial?"
    a: "No. Los listados, las comprobaciones, las facturas, la lista de espera y el informe del INE funcionan con reglas fijas. La IA es opcional: sirve para preguntar en lenguaje normal, traducir textos o preparar borradores."
  - q: "¿Sirve si mi hotel no está en España?"
    a: "Sí, salvo dos partes. La encuesta del INE y el parte de viajeros de SES.Hospedajes son obligaciones españolas. El resto vale para cualquier hotel que use Little Hotelier."
---

Para reducir el papeleo de un hotel pequeño que usa Little Hotelier, apunta cada dato una sola vez y a tiempo: el check-in, la habitación, el documento, la empresa, la provincia. Esta guía sigue a un hostal durante un día y un mes, y te dice en cada paso qué se hace en Little Hotelier, qué puede quitarte de encima Hotelier Tools y dónde está la guía completa.

El Hostal Siete Gatos es inventado, igual que sus huéspedes. Tiene doce habitaciones, una dueña, Pilar, y un recepcionista de tarde, Rubén. Gatos, de momento, ninguno.

::callout{type="info" title="Herramienta independiente"}
Hotelier Tools no está afiliado a SiteMinder ni a Little Hotelier, ni cuenta con su respaldo. Se conecta con el acceso a Little Hotelier de tu propio hotel.
::

## ¿Dónde se va el tiempo en un hotel pequeño?

Casi nunca en una tarea grande. Se va en volver a buscar un dato que nadie apuntó. Esto es lo que se para en Hotelier Tools cuando falta uno en Little Hotelier:

| Qué falta en la reserva | Qué se para después |
|---|---|
| **El check-in marcado** | El check-out automático se la salta, la factura de salida no sale y, en España, el informe del INE no está listo |
| **La habitación** | Esa llegada no tiene fila en la hoja de limpieza |
| **El cobro** | El check-out automático la deja para una persona |
| **El documento** | El check-out automático tampoco la cierra, y al facturar el mes acaba en **Errores** |
| **El CIF o la dirección de la empresa** | La factura a empresa no se emite |
| **El país o la provincia** | El informe del INE espera |

No te decimos cuántas horas vas a ahorrar, porque no lo hemos medido. Mídelo tú: durante una semana, haz una raya en un papel cada vez que abras una reserva para buscar algo que ya preguntaste.

## Antes de la llegada: habitaciones y pagos pendientes

Viernes 12 de febrero de 2027, 9:20. Pilar abre el correo con el primer café.

**A mano**, entrarías en **Front Desk > Reservations** de Little Hotelier, filtrarías por fecha de check-in y buscarías huecos en las columnas **Room** y **Outstanding**. Funciona, si alguien se acuerda cada día.

**Con Hotelier Tools**, la comprobación **Antes de la llegada** mira cada mañana las llegadas de los próximos 7 días y te manda un email solo si hay algo nuevo o que ha cambiado. Se crea sola al conectar Little Hotelier, si no tienes ya otra comprobación. Confírmalo en **Comprobaciones automáticas** (`/automated-checks`, beta).

¿No está? Actívala con **Guardar y activar tarea**, pero repasa antes sus interruptores. Si la creas tú, **Ajustar céntimos automáticamente** y **Registrar prepagos de OTA en esta etapa** vienen encendidos, y los dos escriben en Little Hotelier.

El email de hoy trae dos avisos:

- La familia Duarte reservó anoche, llega hoy y no tiene habitación.
- Ana Ferrer, que reservó en la web del hostal, llega el viernes 19 y debe 116,00 €.

El aviso de saldo no incluye las reservas que apuntas a mano en Little Hotelier: esas míralas tú.

Pilar asigna la habitación en Little Hotelier y pulsa **Verificar** en **Incidencias**. Para casos como el de Ana están los **Recordatorios de pago**, que escriben al huésped los días que decidas. Vienen apagados, y **Vista previa de hoy** enseña a quién escribirían sin enviar nada.

Sigue en [los 8 problemas que detectar antes de la llegada](/blog/hotel-front-desk-checklist-automation) y [enlaces y recordatorios de pago](/blog/little-hotelier-payment-links).

### ¿Y los datos de los viajeros?

Pueden llegar antes que las maletas. Con el [check-in online](/blog/online-check-in-links-little-hotelier) (alfa, apagado de serie), el huésped rellena en el móvil los de todo su grupo. Si ya lo haces con Little Hotelier o con Chekin, no enciendas otro: dos formularios son más papeleo, no menos.

## Correo y mensajes: ¿tiene reserva?

12:30. Cuatro correos sin leer y cuatro trabajos distintos:

| Qué dice | ¿Tiene reserva? | Qué hace Pilar |
|---|---|---|
| Javier Olmo pide factura a nombre de su empresa | Sí, llega hoy | Le envía el formulario de datos de factura |
| Una pareja pregunta por mayo | No | Contesta con precio y enlace para reservar |
| Irene Soler pregunta si hay ascensor | Sí, llega hoy | Contesta y se apunta revisar la descripción |
| Alguien reclama un reembolso y manda un enlace | No | No pulsa nada y lo comprueba aparte |

La pregunta que los separa se responde buscando al remitente en Little Hotelier. Con tu buzón conectado, la **Bandeja** (`/messaging`, alfa) lo busca por ti, pone la reserva al lado del mensaje y avisa si ve indicios de estafa. No detecta todas ni decide por ti. El método completo está en [cómo ordenar el correo del hotel](/blog/hotel-inbox-booking-invoice-question-scam) y los engaños más habituales, en [estafas por mensaje a hoteles](/blog/hotel-scam-messages). Si programas, también puedes [leer el correo del hotel por API](/blog/ai-review-hotel-emails-api).

Si te preguntan por el ascensor cada semana, el problema es tu página de reservas, que no lo dice. Arréglalo una vez y en todos los idiomas: [mejorar y traducir la descripción](/blog/translate-property-description-little-hotelier).

## Precios y fechas llenas

### ¿Voy barato el sábado que viene?

17:00. Pilar mira el sábado 20 de febrero, para dos personas. Su doble está a 54 € en Little Hotelier y sale a 63 € en Booking.com. Allí mismo, sus tres vecinos piden 74, 78 y 81 €.

La comparación buena es portal con portal: 63 frente a 74, 11 € menos que el más barato. Sube la doble a 60 € en **Front Desk > Inventory** y, con el mismo recargo en el portal, saldrá a unos 70 €.

Puedes mirarlo en el informe **Competitor rates** de Little Hotelier, si aparece en tu cuenta, o en **Precios de la competencia** (`/competitor-prices`, beta), que junta varios portales. No son precios en directo, y la página no cambia ninguna tarifa. Más en [precios de la competencia](/blog/competitor-prices-hotel-market).

### ¿Qué hago con quien pregunta cuando estoy lleno?

17:40. Llama Carla Nieto: quiere una doble del jueves 25 al domingo 28 de marzo, Semana Santa. No queda nada. Rubén podría apuntarla en la libreta, donde ya hay tres Carlas y ningún apellido. La apunta en la **Lista de espera** (`/availability-watch`, beta).

De serie, la disponibilidad se revisa cada 3 horas. Si quedan libres las tres noches, a Carla le llega un aviso con el enlace para reservar. La lista no le guarda la habitación, y avisa a la vez a todos los que encajan.

- Qué contestar y qué preparar: [agosto, Semana Santa y puentes](/blog/hotel-waitlist-august-easter-long-weekends).
- Los pasos: [lista de espera para fechas agotadas](/blog/hotel-waitlist-sold-out-dates).
- Agencias y grupos: [la cola de solicitudes](/blog/hotel-availability-requests-queue).

## El día de la llegada: listado impreso y check-in marcado

Por la mañana, Pilar había impreso **Listados del día** (`/daily`): llegadas, salidas, alojados y limpieza, con **Imprimir todos los listados**. Little Hotelier tiene también [sus propios informes para la mañana](/blog/little-hotelier-daily-lists). Estas son las llegadas:

| Huésped | Habitación | Noches | Pendiente | Qué hay que hacer |
|---|---|---|---|---|
| Familia Duarte, 4 personas | 11, recién asignada | 3 | 0,00 € | Avisar a limpieza |
| Javier Olmo | 5 | 1 | 0,00 € | Factura a su empresa |
| Irene Soler, 2 personas | 3 | 2 | 0,00 € | Nada |
| Lukas Brandt | 9 | 1 | 58,00 € | Cobrar a la llegada |

Lukas llega a las 21:40, con el teléfono sonando. Rubén le cobra, apunta el pago, le da la llave y le explica el desayuno. No marca el check-in.

Se habría visto en la pestaña **Llegadas**, donde Lukas es el único sin «Check-in hecho». Pero hay que abrirla: **no llega ningún aviso esa misma noche**. Rubén cierra y se va a casa. Acuérdate de Lukas.

La rutina para que no te pase está en [qué ocurre si olvidas marcar el check-in](/blog/forgotten-check-in-little-hotelier).

## La salida y la factura

Sábado 13. Javier se va temprano y su factura sale sola. Esto es lo que ha pasado por detrás:

1. **Los datos los escribió él.** El viernes, en **Enlaces para huéspedes** (`/invoice-on-leave/links`, apagado hasta que lo activas), Pilar pulsó **Nuevo enlace** y eligió **Crear y enviar al huésped**. Javier puso su empresa, su CIF y su dirección. Como esos campos estaban vacíos, pasaron directos a la reserva.
2. **Pilar los revisó y marcó la estancia.** En **Factura al salir > Añadir reservas** (`/invoice-on-leave/add`) activó **Facturar al salir**.
3. **A las 15:05**, la tarea de check-out cerró su estancia. Tenía el check-in hecho, el documento puesto y nada pendiente.
4. **A las 16:00**, la tarea de facturas le pidió a Little Hotelier que generara la factura y la enviara por email.

Las dos tareas vienen apagadas, porque una cambia reservas y la otra escribe a tus huéspedes. Se crean en **Factura al salir** (`/invoice-on-leave`, beta). Sin la de facturas, el formulario guarda los datos y ahí se queda todo.

**A mano**, en Little Hotelier, es **Invoices > Generate invoice** y después **Email > Invoice** en cada reserva. Con dos salidas, perfecto.

¿Y Lukas? También se ha ido. Su reserva sigue en **Confirmed**, así que nadie la cierra. El email de la tarea de check-out lo nombra como posible no-show ese día y los siguientes, pero nadie se para a leerlo.

::screenshot{src="/images/blog/demo/es/daily-lists-departures.webp" alt="Pestaña Salidas de los Listados del día en la demo: dos huéspedes que se van, con 0,00 € pendientes y la etiqueta Sin factura" caption="Las salidas del día, con lo que deben y si ya tienen factura." path="/daily/departures"}
::

Sigue en [enviar la factura al check-out](/blog/send-invoice-to-guest-at-checkout), [factura a nombre de empresa](/blog/invoice-in-company-name) y [las páginas para que lo haga el huésped](/blog/hotel-guest-self-service-pages).

## Fin de mes: encuesta del INE y facturas

### La encuesta del INE, en España

Lunes 22 de febrero. El INE ha elegido al Siete Gatos para su encuesta de ocupación y pide la semana del 15 al 21. A mano, Pilar contaría huéspedes y noches por país y provincia y los escribiría en la web del INE. En **Origen de huéspedes** (`/reports/guest-origins`) genera el informe del 1 al 21, porque el fichero empieza el día 1 del mes.

La pantalla dice **Aún no está listo para enviar**, con dos motivos: a tres reservas les falta la provincia, y un tal Lukas Brandt, llegada del día 12, sigue sin check-in.

Rubén se acuerda de él: vino, durmió y dejó buena propina. Pilar marca su check-in y su check-out en Little Hotelier, completa las provincias y actualiza el informe, que gana una entrada y una noche. Si Lukas no hubiera venido, habría pulsado **No llegó**.

El clic que faltó un viernes ha aparecido diez días después. Más en [la encuesta del INE desde Little Hotelier](/blog/ine-hotel-occupancy-survey).

### Las facturas del mes

Lunes 1 de marzo. Pilar abre **Descarga de facturas** (`/invoices`), pulsa **Generar facturas** y elige **Mes pasado**. Antes de empezar repasa las casillas, porque algunas vienen marcadas y escriben en Little Hotelier: hacer los check-outs pendientes, marcar como pagadas las reservas que ya cobró el portal y, según tus ajustes, corregir descuadres de céntimos.

El hostal tuvo 43 salidas en febrero. Al terminar, 41 tienen factura y 2 están en **Errores** con «Falta DNI», porque el formulario exige el documento si no desmarcas esa casilla. La de Javier ya existía y no se repite. A los huéspedes no se les envía nada.

El ZIP con todos los PDF es por trimestre, no por mes, así que el del gestor saldrá en abril. Los pasos y las casillas están en [descargar y emitir las facturas de Little Hotelier](/blog/download-all-little-hotelier-invoices). La otra mitad, la lavandería y la luz, va en [facturas de proveedores](/blog/supplier-invoices-by-email).

## Con tu propia IA

También puedes preguntar en vez de abrir pantallas. Conecta [Claude](/blog/connect-claude-to-little-hotelier), [ChatGPT](/blog/connect-chatgpt-to-little-hotelier) o [Grok, Codex y las opciones de Google](/blog/connect-gemini-grok-codex-to-little-hotelier), marca **Solo lectura** y prueba a la hora de cerrar:

::prompt{label="Antes de cerrar recepción"}
Con Hotelier Tools: ¿quién tenía llegada hoy y sigue sin check-in? ¿Quién llega mañana sin habitación asignada? ¿Quién sale mañana con algo por pagar? Dime qué fechas has consultado y no cambies nada.
::

La primera pregunta habría cazado a Lukas. Eso sí, la IA contesta cuando preguntas, no vigila. Y lo que lee, nombres e importes incluidos, pasa a la empresa que la ofrece.

- Más frases: [25 prompts para recepción](/blog/ai-prompts-little-hotelier-recipes).
- Sin conectar otra IA: [el Chat IA del panel](/blog/ai-assistant-hotel-front-desk) (beta).
- Para cambiar precios o cierres: [configurar Little Hotelier con tu IA](/blog/configure-little-hotelier-with-ai).
- Para recibirlo por email sin preguntar: [tres recetas de n8n](/blog/n8n-little-hotelier-api-mcp-connect) y [las llegadas de mañana](/blog/n8n-daily-arrivals-email-little-hotelier).

## Qué sigue siendo trabajo tuyo

- **Saber quién ha entrado por la puerta.** Ningún programa vio a Lukas.
- **Mirar los datos.** Nadie comprueba el CIF con Hacienda, y el documento lo miras tú.
- **Decidir.** El precio, el reembolso, el correo raro y el envío al INE son de una persona.
- **Vigilar lo que es nuevo.** El panel está en beta, y la Bandeja, el check-in online y el portal del huésped, en alfa. Mantén tu método de siempre hasta que te fíes.

## Tu primera semana, día a día

Una cosa al día, en este orden:

| Día | Qué haces | Cómo sabes que va bien |
|---|---|---|
| **1** | Conecta Little Hotelier en **Credenciales** (`/credentials`), mejor con la cuenta **Avanzada**. Elige quién recibe los avisos en **Ajustes > Destinatarios de informes** | En **Reservas**, una que conoces sale con sus fechas y su habitación |
| **2** | Imprime **Listados del día** y úsalo junto a tu lista de siempre. Por la noche, repasa **Llegadas** | Las dos listas dicen lo mismo, y quien duerme en casa lleva «Check-in hecho» |
| **3** | Abre **Incidencias** y arregla lo que encontró **Antes de la llegada** | Al pulsar **Verificar**, el aviso se cierra |
| **4** | Crea la tarea de **Factura al salir** y activa **Facturar al salir** en una sola reserva que tenga email. El check-out lo haces tú, antes de las 16:00 | El huésped recibe una factura, una vez y con sus datos |
| **5** | Apunta en la **Lista de espera** a alguien que pidió una fecha llena | La tarjeta **Revisiones de la cola** pone **Activa** |
| **6** | En **Competencia y mercado**, escribe tu ciudad, el nombre de tu hotel y los de tres a cinco vecinos, tal como salen en el portal. Guarda y, en **Precios de la competencia**, pulsa **Leer datos…** y **Poner en cola** | Ves tu precio y los suyos en la misma noche |
| **7** | Conecta tu IA en **Solo lectura** y pregúntale por las llegadas de mañana | Contesta lo mismo que **Listados del día** |

**Deja apagado esta semana:** el check-out automático (en **Factura al salir** verás un aviso rojo que lo propone; puede esperar), los recordatorios de pago, el piloto automático de precios y el **Acceso completo** de la IA. **Para la segunda semana:** el buzón, el formulario de factura y, si te hace falta, el check-in online.

La configuración pantalla a pantalla está en [la guía del primer día](/blog/hotelier-tools-first-day-setup-guide).

::demo-cta{path="/daily"}
::

Puedes empezar con Hotelier Tools **gratis, sin tarjeta**: [crea tu cuenta](https://dashboard.hotelier.tools/register) o mira antes la [demo abierta](https://demo.hotelier.tools), que no pide registro.

## Resumen

- El papeleo de un hotel pequeño es, sobre todo, volver a buscar datos que faltan. Apúntalos una vez, con el huésped delante.
- El primero es el check-in: sin él se paran el check-out automático, la factura de salida y, en España, el informe del INE.
- Por la mañana, **Antes de la llegada** y **Listados del día**. Por la noche, **Llegadas**. A principios de mes, **Generar facturas** y vaciar **Errores**.
- Enciende una cosa al día y comprueba cada una antes de pasar a la siguiente.
