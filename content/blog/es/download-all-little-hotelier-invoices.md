---
title: "Cómo descargar todas las facturas de Little Hotelier de una vez y emitir las de un mes entero"
seoTitle: "Descargar todas las facturas de Little Hotelier de una vez"
description: "Emite de una vez las facturas de un mes en Little Hotelier, sin enviar emails a huéspedes, repasa los errores y manda a tu gestor el ZIP del trimestre."
date: 2026-10-03
updated: 2026-12-28
category: invoicing
tags: [invoices, accounting, little hotelier, quarterly tax, zip]
keywords: [descargar todas las facturas de little hotelier, facturas de un mes little hotelier, facturas trimestrales hotel, modelo 303 hotel facturas, factura hotelera, little hotelier facturación, exportar facturas little hotelier]
feature: invoicing
demoPath: /invoices
cover: /images/blog/demo/es/invoices-by-quarter.webp
coverAlt: "Página de facturas de Hotelier Tools con 66 facturas en total, el 4T y el 3T de 2026 con los botones Vista previa CSV y ZIP, y septiembre de 2026 abierto como una tabla de números de factura, huéspedes, NIF, fechas de salida y totales"
featured: true
faq:
  - q: "¿Puede Little Hotelier descargar todas mis facturas en PDF de una vez?"
    a: "Sí, las que ya existen. Ve a Front Desk > Reports > Invoices, filtra las fechas, pulsa Download invoice PDFs y luego Download zip. Little Hotelier te pide antes que lo confirmes con la autenticación multifactor."
  - q: "Si genero las facturas de todo un mes, ¿reciben un email los huéspedes?"
    a: "No. La generación por fechas de Hotelier Tools crea las facturas y las archiva, pero no envía nada a nadie. El botón Emitir factura de la página Errores es distinto: ese sí manda la factura al huésped por email."
  - q: "¿Puedo descargar el ZIP de un solo mes?"
    a: "En Hotelier Tools el ZIP es por trimestre, según la fecha de salida. Para un mes suelto puedes bajar las facturas una a una desde el mes, o usar el informe Invoices de Little Hotelier con las fechas exactas, que incluye las facturas que ya existen."
  - q: "¿Cambiará Hotelier Tools mi numeración o mi plantilla de facturas?"
    a: "No. Hotelier Tools le pide a Little Hotelier que genere cada factura, así que es un documento de la propia Little Hotelier, con tu numeración, tu logo y tu diseño de Customise invoices."
  - q: "¿Qué pasa con las facturas anuladas en mi exportación?"
    a: "En Little Hotelier, una factura definitiva anulada pasa a Older invoices con el estado Cancelled, y sus datos siguen apareciendo en las exportaciones. Avisa a tu gestor para que los ingresos no se cuenten dos veces."
  - q: "¿Puedo probar Hotelier Tools sin pagar?"
    a: "Sí. Empiezas gratis y no hace falta tarjeta. Si antes solo quieres mirar, la demo abierta funciona sin registro y con datos inventados."
---

Si tu hotel u hostal usa Little Hotelier, puedes descargar de una vez, en un solo ZIP, todas las facturas que **ya existen**: abre **Front Desk > Reports > Invoices**, filtra las fechas y pulsa **Download invoice PDFs**. Las que nadie llegó a crear no están en ese ZIP, y para eso está la segunda mitad de esta guía: emitir de una vez las facturas de un mes entero, sin mandar ni un email a los huéspedes, y enviar el trimestre a tu gestor.

El problema suele verse el día 4 del mes siguiente. Recepción ha hecho los check-outs, pero la factura solo se creó cuando el huésped la pidió. Tu gestor quiere todas. Y crear cuarenta facturas entrando en cuarenta reservas no es el plan de nadie para un lunes.

## Descargar las facturas que ya existen en Little Hotelier

A fecha de diciembre de 2026, el centro de ayuda de Little Hotelier describe tres formas de sacar las facturas. Cuál necesitas depende de lo que te pida tu gestor.

| Método | Qué obtienes | La pega |
|---|---|---|
| Informe de facturas (Invoice report) | Un ZIP de facturas en PDF o una lista en CSV | Solo las facturas que ya existen |
| Informe contable (Accounting) | Un CSV pensado para importarlo en un programa de contabilidad | Solo las facturas marcadas como definitivas |
| Reserva por reserva | Un PDF (Print o Save as PDF) | Lento para un mes entero |

### El informe de facturas (PDF en un ZIP)

1. Ve a **My Apps > Front Desk > Reports** y haz clic en **Invoices**.
2. Elige el rango de fechas. Mira bien a qué fecha se refiere el filtro: la ayuda habla de **Reservation date** para el informe y de **Stay date** para bajar los PDF, y no dan la misma lista.
3. Si quieres, filtra por **Invoice status** y **Payment status**, y haz clic en **Apply**.
4. Haz clic en **Download invoice PDFs** y luego en **Download zip**.
5. Confirma el aviso de autenticación multifactor. El ZIP se descarga.

**Export**, en el mismo informe, te da un CSV en su lugar. Fuente: [How to run an Invoice report](https://helpcentre.littlehotelier.com/en/articles/14390555-how-to-run-an-invoice-report) (en inglés).

Si todas tus facturas ya están creadas, no necesitas nada más. De verdad: este es el camino corto.

### El informe contable y la reserva suelta

En **My Apps > Front Desk > Reports > Accounting** eliges las fechas, que aquí son las de creación de la factura, y pulsas **Export**. Obtienes un CSV con contacto, número de factura, fechas, importes y códigos de impuesto. Solo salen las facturas **marcadas como definitivas**, y el archivo lo importas tú a mano ([centro de ayuda](https://helpcentre.littlehotelier.com/en/articles/8672956-accounting-export-invoices-marked-as-final)).

Para una factura suelta, abre la reserva, haz clic en **Print**, elige **Invoice** y selecciona **Save as PDF** ([centro de ayuda](https://helpcentre.littlehotelier.com/en/articles/8673812-generate-print-and-email-a-guest-invoice)). Si lo haces a menudo, el script gratuito [Botón Extra de Imprimir Factura](/tools/ui/extra-invoice-print-button) pone un enlace de impresión directo en la reserva.

### Lo que no hace la exportación

- **No crea las que faltan.** El centro de ayuda describe crearlas de una en una (pestaña **Invoices** > **Generate invoice**). Una estancia en la que nadie hizo clic no está en el ZIP, y el ZIP no te avisa.
- **No evita los duplicados.** Cada solicitud de generar crea un documento nuevo en Little Hotelier. Si dos personas facturan la misma estancia, tu gestor recibe dos facturas donde espera una.
- **No frena las facturas anticipadas.** Una factura emitida antes de la salida queda desfasada en cuanto se añade un extra. Arreglarla supone otro documento: en España, una factura rectificativa.

## Emitir las facturas de un mes entero

Hotelier Tools es un panel que se conecta a Little Hotelier con tu propio acceso. Su página **Descarga de facturas** (`/invoices`) lee las reservas de unas fechas y le pide a Little Hotelier la factura de cada estancia que cumple las condiciones. Las que ya estaban facturadas no se vuelven a emitir: solo se archiva su PDF.

Si todavía no tienes cuenta, primero te registras y conectas Little Hotelier en **Credenciales**. Después, los pasos son estos.

### 1. Elige las fechas

1. Abre **Descarga de facturas** en el menú y pulsa **Generar facturas**.
2. En **Fechas**, pulsa **Mes pasado**. Sin tocar nada, el formulario propone el mes en curso hasta hoy.
3. En **Tipo de fecha**, deja **Fecha de salida**. Una estancia del 30 de diciembre al 2 de enero sale entonces en enero.
4. En **Idioma de la factura**, revisa cómo saldrán. Más abajo te cuento las opciones.

### 2. Revisa las condiciones

Aquí conviene ir despacio, porque algunas casillas escriben en Little Hotelier. No es un informe que solo mira.

| Casilla | Cómo viene | Qué significa para ti |
|---|---|---|
| **Hacer check-out automático de las reservas pendientes** | Marcada | Si el huésped sigue como «checked-in» y su fecha de salida ya llegó, la app hace el check-out en Little Hotelier |
| **Marcar como pagadas las reservas prepagadas de Expedia/OTA** | Marcada | Registra el pago de las reservas que el portal ya cobró |
| **Corregir descuadres de céntimos** | Según tus ajustes | Cierra un saldo de unos céntimos que dejó el redondeo |
| **Exigir documento de identidad (NIF/pasaporte)** | Marcada | Una estancia sin documento no se factura y va a **Errores** |
| **Volver a crear las facturas existentes** | Sin marcar | Déjala así: si la marcas, crea facturas nuevas con números nuevos |
| **SOLO EXPORTAR: descargar un CSV de reservas** | Sin marcar | Déjala así: con ella no se crea ninguna factura |

Si prefieres hacer tú los check-outs o apuntar los pagos de los portales, desmarca esas dos casillas antes de empezar. Las que no están en esta tabla puedes dejarlas como vienen.

La casilla del documento es la que más puede sorprenderte. La factura de un huésped particular se puede emitir a su nombre sin documento, pero el formulario viene en modo estricto. Si tienes muchos particulares sin DNI y tu gestor está de acuerdo, desmárcala. Una factura a empresa sin CIF o sin domicilio fiscal no se emite en ningún caso.

### 3. Pulsa Empezar la generación

Puedes cerrar la ventana: el trabajo sigue y la página muestra el progreso. Solo puede haber una generación en marcha a la vez por cuenta, así que un segundo clic impaciente no arregla nada.

Al terminar verás la tarjeta **Última generación**, con las facturas generadas y el enlace **Ver todos los errores**.

### Lo que esta generación no hace

- **No envía emails a los huéspedes.** Ni uno. Crea la factura y la archiva. Si quieres que cada huésped la reciba, mira [cómo enviar la factura al check-out](/blog/send-invoice-to-guest-at-checkout). Para una suelta, abre la reserva y usa **Enviar de nuevo**: manda la misma factura, sin número nuevo.
- **No factura estancias que nadie registró.** Si el huésped durmió en el hotel pero la reserva sigue en «confirmed», sale como «Sin check-out». Para que no se repita, lee [qué hacer cuando se olvida un check-in](/blog/forgotten-check-in-little-hotelier).
- **No factura salidas futuras, canceladas ni no-shows.**
- **No comprueba los NIF con Hacienda.** Solo mira que tengan la forma correcta.
- **No cambia tu plantilla.** La numeración, el logo y el diseño de **Customise invoices** son los de Little Hotelier.

::callout{type="info" title="Herramienta independiente"}
Hotelier Tools no está afiliado a SiteMinder ni a Little Hotelier, ni cuenta con su respaldo. Se conecta con el acceso a Little Hotelier de tu propio hotel.
::

## La lista de errores: qué falló y qué hacer

Lo que no se pudo facturar va a **Errores** (`/invoices/errors`), una fila por reserva y con el motivo escrito. La página se abre con el trimestre en curso. Durante las primeras semanas de un trimestre nuevo muestra el anterior, que es el que estás cerrando.

::screenshot{src="/images/blog/demo/es/invoice-failures.webp" alt="Página Errores e incidencias del 1 de julio al 30 de septiembre de 2026 con Copiar CSV, filtros por tipo de incidencia como Falta DNI, Pago pendiente, Sin check-out y Error al descargar, y una tabla de reservas con su ID de factura, fechas de estancia, total, etiqueta de incidencia, motivo y acciones" caption="Cada reserva con una incidencia, con el motivo y sus acciones." path="/invoices/errors"}
::

### Un ejemplo: diciembre en el Hostal Los Tilos

El hostal es inventado y los huéspedes también. El 4 de enero, Clara genera **Mes pasado**. Estas son cinco de las estancias:

| Estancia | Qué ve Clara | Qué hace |
|---|---|---|
| Marta Ruiz, salida el 3, 142,00 € | Factura creada | Nada |
| Noah Nilsson, salida el 9, 96,00 € | **Falta DNI** | Pide el documento al huésped y lo añade a la reserva |
| Talleres Ficticios, S. L., salida el 15, 310,00 € | **Falta DNI** | Pide el CIF y el domicilio fiscal a la empresa |
| Camila Berg, salida el 20, 188,00 € | **Sin check-out** | Nadie marcó su llegada: corrige la reserva en Little Hotelier |
| Onur Marino, salida el 28, 254,00 € | **Pago pendiente** de 68,00 € | Comprueba si se cobró en efectivo y no se apuntó |

El último caso tiene truco. Una estancia con el check-out hecho y algo por cobrar puede salir en **Errores** y tener factura igualmente. Por eso no intentes que «facturas creadas más errores» sume el total de estancias. No siempre cuadra, y no es que hayas contado mal.

### El orden que funciona

1. **Corrige el dato en Little Hotelier**: el documento, el pago o el check-out.
2. **Vuelve a pulsar Generar facturas con las mismas fechas.** Las estancias ya facturadas no se duplican.
3. **Repasa Errores otra vez** y deja solo lo que de verdad no lleva factura, como una cancelación.

Los botones de la página ayudan, pero cada uno hace lo suyo:

- **Comprobar si está resuelto** vuelve a leer la reserva y cierra la fila si el dato ya está. No conviertas ese clic en el paso final: corregir el dato no crea la factura. En una fila «Sin check-out» cuya fecha ya pasó, además puede hacer el check-out en Little Hotelier.
- **Marcar como resuelto** es solo una marca tuya. Tampoco crea nada.
- **Corregir céntimos** cierra un saldo de redondeo.
- **Copiar CSV** te da la lista para repartirla con un compañero.

::callout{type="warning" title="Emitir factura sí escribe al huésped"}
El botón del rayo, **Emitir factura**, crea la factura de esa reserva y se la envía al huésped por email. Úsalo cuando quieras justo eso. Para completar el mes en silencio, vuelve a **Generar facturas**.
::

## Descargar el ZIP del trimestre y su resumen en CSV

Tus facturas aparecen agrupadas por trimestre y mes. El botón **ZIP** está en el trimestre, no en el mes.

1. Pulsa **Vista previa CSV** y revisa el resumen: número de factura, fecha de salida, total, NIF, reserva y nombre.
2. Busca huecos y repeticiones en los números.
3. Pulsa **ZIP**. Dentro van los PDF y el mismo resumen en CSV. Si al abrirlo en Excel sale todo en una columna, impórtalo y elige la tabulación como separador.
4. Cuenta: el número de PDF debería coincidir con las filas del CSV. Si un PDF no se pudo leer, no va en el ZIP y no hay aviso. Esa factura la bajas desde su mes con **Descargar factura**.

::screenshot{src="/images/blog/demo/es/invoices-quarter-zip-downloaded.webp" alt="Página de facturas agrupadas por trimestre, con los botones Vista previa CSV y ZIP en el 4T y el 3T de 2026, la tabla de facturas de septiembre de 2026 abierta y un aviso Paquete descargado que confirma que se descargó el paquete de facturas del 3T de 2026" caption="Cada trimestre tiene su propio ZIP de PDF y un resumen en CSV. Un clic en ZIP descarga el trimestre entero." path="/invoices"}
::

Dos detalles que evitan llamadas:

- **El trimestre lo decide la fecha de salida**, no la de emisión. Si en enero emites las facturas de diciembre, están en el 4T de 2026. Pregunta a tu gestor si para él cuenta la fecha de la factura.
- **Solo entran las facturas archivadas en Hotelier Tools.** Si una estancia se facturó a mano en Little Hotelier y no pasó por la generación, no está. Al generar el mes entero se archivan también esas, salvo las que se queden en **Errores** por falta de documento.

¿Y un mes suelto? Ábrelo dentro del trimestre y baja cada PDF con **Descargar factura**. Si son muchos, usa el informe **Invoices** de Little Hotelier: una vez creadas las facturas, ese ZIP ya las trae.

::demo-cta{path="/invoices"}
::

## Qué enviar a tu gestor cada trimestre

No hay un botón que mande las facturas al gestor. Descargas el ZIP y lo envías tú, que así le echas un vistazo antes. Esta rutina ahorra preguntas:

1. **Genera cada mes a principios del siguiente**, cuando los check-outs ya están cerrados. Tres repasos cortos se llevan mejor que uno largo.
2. **Vacía Errores** hasta que solo quede lo que no lleva factura.
3. **Descarga el ZIP** y compara los PDF con el CSV.
4. **Menciona las anuladas.** En Little Hotelier, una factura definitiva anulada pasa a **Older invoices** con el estado Cancelled, y sus datos siguen en las exportaciones ([centro de ayuda](https://helpcentre.littlehotelier.com/en/articles/8672961-mark-reservation-invoices-as-final)).
5. **Escribe tres líneas** con lo que no se ve en los archivos.

Clara, la del hostal inventado, escribe esto:

> Hola, Andrés: te adjunto las facturas emitidas del 4T, agrupadas por fecha de salida, con el resumen en CSV. Hay una factura anulada y sustituida, la de la salida del 12 de noviembre. Queda pendiente la de Talleres Ficticios, porque aún no nos han dado el CIF.

En España, esto alimenta tu declaración trimestral de IVA ([modelo 303](https://sede.agenciatributaria.gob.es/Sede/procedimientoini/G414.shtml)). El CSV lleva los totales, sin desglose de IVA, así que es un índice y no un libro registro. Si usas VeriFactu, Little Hotelier marca las facturas como definitivas enviándolas a la AEAT ([centro de ayuda](https://helpcentre.littlehotelier.com/en/articles/15220249-mark-an-invoice-as-final-spain-with-verifactu)). Hotelier Tools no tiene función propia de VeriFactu, así que ese paso se queda en Little Hotelier. En otros países con factura electrónica obligatoria, trata el ZIP como copias para tu archivo y consulta las normas con tu gestor.

También te pedirá la otra mitad: la lavandería, la luz, la comisión de los portales. Para eso está [la página de facturas recibidas](/blog/supplier-invoices-by-email). Y si quiere los datos de las reservas, mira [cómo exportarlas a Excel](/blog/export-little-hotelier-reservations-excel).

## ¿En qué idioma saldrán las facturas?

Tu preferencia se guarda en **Ajustes > Facturas** (`/settings/invoices`):

- **Según el país del huésped**: cada factura usa el idioma del país de su dirección. Si falta el país o no se reconoce, se usa tu idioma por defecto.
- **Siempre el mismo idioma**: todas iguales, sea quien sea el huésped.

Elige el **Idioma por defecto** y pulsa **Guardar cambios**. En la misma página está el límite de la corrección de céntimos.

Puedes empezar con Hotelier Tools **gratis, sin tarjeta**: [crea tu cuenta](https://dashboard.hotelier.tools/register) o mira antes la [demo abierta](https://demo.hotelier.tools), que no pide registro.

## Resumen

- El **Invoice report** de Little Hotelier descarga en un ZIP las facturas que ya existen. Si las tienes todas, es el camino corto.
- Para crear las que faltan de un mes, abre **Descarga de facturas**, pulsa **Generar facturas**, elige **Mes pasado** y revisa las condiciones.
- La generación no envía emails a los huéspedes. **Emitir factura**, en la página de errores, sí.
- Corrige el dato, vuelve a generar las mismas fechas y repasa **Errores**. Las ya facturadas no se duplican.
- El ZIP es por trimestre y por fecha de salida. Compara los PDF con el CSV antes de enviarlo.
- Para que no se te acumulen, [envía cada factura al check-out](/blog/send-invoice-to-guest-at-checkout) o mira [cómo reducir el papeleo de un hotel pequeño](/blog/less-paperwork-small-hotel-guide). Todo lo que hace la función está en la [página de facturación](/tools/bot/invoicing).
