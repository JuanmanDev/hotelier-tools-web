---
title: "Configura Little Hotelier con tu IA: qué puede cambiar y qué tienes que hacer tú"
seoTitle: "Configurar Little Hotelier con IA: qué puede cambiar y qué no"
description: "Qué ajustes de Little Hotelier puede cambiar una IA como Claude o ChatGPT, cuáles no llegan nunca y cómo pedirlo sin sustos, paso a paso."
date: 2026-12-28
category: ai
tags: [ia, little hotelier, configuración, mcp, precios, canales]
keywords: [configurar little hotelier con ia, configurar little hotelier chatgpt, little hotelier claude, cambiar precios little hotelier con ia, cerrar llegadas booking little hotelier, configuración little hotelier, automatizar little hotelier]
feature: api-mcp
demoPath: /price-recommendations
cover: /images/blog/demo/es/price-recommendations-apply-dialog.webp
coverAlt: "Ventana «Aplicar en Little Hotelier» en la demo de Hotelier Tools: tres noches de la Doble Estándar con el precio actual y el nuevo, y un aviso de que no hay deshacer automático"
faq:
  - q: "¿Puede ChatGPT configurar Little Hotelier?"
    a: "En parte. Conectado a través de Hotelier Tools puede leer tus precios, restricciones y textos, y cambiar algunos si le das acceso completo. Según tu plan de OpenAI, puede que solo te deje leer. Crear habitaciones, tarifas o impuestos se sigue haciendo en Little Hotelier."
  - q: "¿La IA puede cambiar algo sin preguntarme?"
    a: "Depende de dónde la uses. En el Chat IA de Hotelier Tools, cada cambio espera a que pulses «Confirmar y ejecutar». Con tu propia IA no hay esa tarjeta: si llama a una herramienta que escribe, el cambio se hace. Por eso conviene conectarla en Solo lectura."
  - q: "¿Puede crear tipos de habitación o tarifas nuevas?"
    a: "No. Tampoco toca impuestos, camas, fotos, usuarios ni la conexión de los canales. Todo eso lo haces tú en Little Hotelier."
  - q: "¿Se puede deshacer un cambio de precio?"
    a: "No hay deshacer automático. Apunta el precio que había, o pide a la IA que te lo enseñe antes, y vuelve a escribirlo si hace falta. En Historial y resultados queda cada precio aplicado."
  - q: "¿Las descripciones que cambia la IA se ven en mi página de reservas?"
    a: "Por defecto, no. Se guardan en Hotelier Tools. Para que las lea quien reserva, las copias y las pegas en Little Hotelier."
  - q: "¿Es una función oficial de Little Hotelier?"
    a: "No. Hotelier Tools es un producto independiente que se conecta con el acceso de tu propio hotel. No está afiliado a SiteMinder ni a Little Hotelier."
---

Si tu hotel u hostal usa Little Hotelier, puedes cambiar parte de su configuración desde una IA como Claude o ChatGPT, conectándola a través de Hotelier Tools. Los precios y los cierres de llegada o salida llegan a Little Hotelier al momento, los cierres de un solo canal van a su gestor de canales, y los textos se quedan en Hotelier Tools hasta que tú los pegas.

El resto lo haces tú: crear habitaciones, tarifas e impuestos, o conectar canales. Esta guía separa las dos cosas para que no des por hecho un cambio que no ha salido de tu pantalla.

## Respuesta corta

- **Llega al momento:** precio de noches concretas, y abrir o cerrar llegadas y salidas.
- **Llega al gestor de canales (SiteMinder):** cerrar la venta, las llegadas o las salidas en un canal, por ejemplo Booking.com.
- **Se queda en Hotelier Tools:** reglas de precio, descripciones, traducciones y datos de las habitaciones.
- **No lo hace la IA:** habitaciones, tarifas, impuestos, fotos, usuarios y conexión de canales.

## El problema: tres decisiones y varios menús

Llegan las fiestas del pueblo. Quieres subir la doble el viernes y el sábado, que nadie entre el sábado para una sola noche y cerrar las llegadas del domingo solo en Booking.com. Son tres decisiones que tomas en un minuto, con el café en la mano.

Después toca encontrarlas en los menús. Los precios y las llegadas de todos los canales están en un sitio; lo de Booking.com, en otro.

Para una noche suelta, a mano vas bien. La IA empieza a compensar cuando el cambio toca varias noches, varias habitaciones y un canal distinto.

## Dónde se cambia cada ajuste a mano en Little Hotelier

Este es el mapa, con otros ajustes que también se le pueden pedir a una IA:

| Qué quieres cambiar | Dónde está en Little Hotelier |
|---|---|
| Precios, estancia mínima, llegadas y salidas | **Front Desk > Inventory**, noche a noche o con **Bulk Update** ([guía](https://helpcentre.littlehotelier.com/en/articles/8673827-front-desk-manage-rates-availability-and-restrictions-in-the-inventory-grid)) |
| Cerrar la venta en un solo canal | **Channel Manager > Inventory**, botón **Channels** de la tarifa y **Stop Sell** ([guía](https://helpcentre.littlehotelier.com/en/articles/8673615-add-or-remove-stop-sells-for-specific-channels)) |
| Cerrar las llegadas en un solo canal | **Channel Manager > Inventory**, si tu cuenta te deja editarlas. La guía de la fila anterior solo explica la venta |
| Habitaciones y sus datos | **Front Desk > Setup > Property & Room Settings > Rooms & Rates** ([guía](https://helpcentre.littlehotelier.com/en/articles/8851270-create-edit-or-delete-room-types-in-front-desk)) |
| Textos e idiomas de la página de reservas | **Direct Booking > Setup > Property** ([guía](https://helpcentre.littlehotelier.com/en/articles/9427844-add-languages-and-translations)) |
| Códigos promocionales | **Direct Booking > Setup > Promotion Codes** ([guía](https://helpcentre.littlehotelier.com/en/articles/8673900-set-up-and-manage-promotion-codes)) |

**Channel Manager** y **Direct Booking** se abren desde **My Apps**. Las guías son las oficiales, en inglés, y los menús pueden cambiar un poco según tu cuenta.

## Qué puede cambiar tu IA y hasta dónde llega

Esta es la tabla que conviene tener a mano:

| Qué le pides | ¿Llega a Little Hotelier? | Lo que debes saber |
|---|---|---|
| Escribir el precio de unas noches | **Sí, al momento** | Hasta 200 noches sueltas por petición. No cambia el precio de una tarifa derivada, como una no reembolsable que se calcula a partir de otra |
| Abrir o cerrar llegadas y salidas | **Sí, al momento** | Las tarifas derivadas se abren o cierran igual que la habitación. Si no ha podido leer esa noche antes, se niega a cambiarla |
| Cambiar la estancia mínima | **Sí, si la gestionas aquí** | Tienes que activar **Gestionar la estancia mínima** en **Llegadas, salidas y estancias** |
| Cerrar o abrir la venta en un canal | **Va a SiteMinder** | Hasta 180 días por petición. Necesita acceso al gestor de canales |
| Cerrar llegadas o salidas en un canal | **Va a SiteMinder** | Hostelworld no lo admite. Después se vuelve a leer cada noche para ver si ha cambiado |
| Guardar un precio fijo para una noche | **Todavía no** | Es una regla. Llega cuando recalculas y aplicas los precios |
| Cambiar reglas de precio o competidores | **No** | Cambia los próximos cálculos, no los precios de hoy |
| Descripciones, traducciones, datos de las habitaciones | **No** | Se guardan en Hotelier Tools. Los pasas copiando y pegando |
| Crear o pausar códigos promocionales | **No cuentes con ello** | No lo hemos probado en real. Hazlo a mano, en **Promotion Codes** |

SiteMinder es la empresa que está detrás de Little Hotelier, y su gestor de canales es el **Channel Manager** que abres desde tu cuenta. Si confundes las siglas CTA, CTD y Stop Sell, están explicadas en [cómo cerrar llegadas, salidas y ventas](/blog/little-hotelier-cta-ctd-stop-sell).

### Calcular un precio no es aplicarlo

Aquí es fácil liarse, porque hay tres pasos distintos:

1. **La regla** dice qué quieres. Por ejemplo, «la Doble a 95 € el 4 de junio».
2. **El cálculo** convierte tus reglas en un precio recomendado para cada noche.
3. **Aplicar** escribe ese precio en Little Hotelier.

La IA puede hacer los tres, pero uno no arrastra al siguiente. Si te dice «guardado», pregunta dónde.

::screenshot{src="/images/blog/demo/es/pricing-settings-arrivals-departures-stays.webp" alt="Página Llegadas, salidas y estancias de Hotelier Tools en la demo, con la regla Sin llegadas, los días de la semana, un campo para fechas concretas y el texto que avisa de que nada de aquí escribe en Little Hotelier" caption="Una página de reglas. Lo que guardas aquí cambia las próximas propuestas, y en Little Hotelier no se escribe nada hasta aplicar." path="/pricing/settings/restrictions"}
::

### Los textos no llegan solos a tu página de reservas

Tu IA puede corregir una descripción o traducirla y guardarla en Hotelier Tools. Desde ese momento la usa la IA que prepara respuestas a huéspedes, pero tu página de reservas sigue igual. La publicación directa en Little Hotelier viene apagada y no la hemos probado en real. El camino completo está en [cómo traducir la descripción de tu hotel](/blog/translate-property-description-little-hotelier).

## Qué no puede cambiar

**Se hace en Little Hotelier:**

- crear tipos de habitación, tarifas o extras
- impuestos, camas, fotos, usuarios y conexión de canales
- cancelar una reserva, cambiar sus fechas o marcar que alguien no se presentó

No hay herramientas preparadas para nada de esto. Pero, con **Acceso completo**, tu IA también ve algunas herramientas técnicas que no comprueban lo que les mandas. Si quieres la seguridad de que no toca una reserva, usa **Solo lectura**.

**No se puede escribir canal por canal:** el precio y la estancia mínima. El precio de cada canal sale de tu tarifa de Little Hotelier con la regla que tenga ese canal. Si quieres mover Booking.com, mueves la tarifa o la regla.

**Lo decide una persona en Hotelier Tools:** encender el **Piloto automático** de precios o abrir el **Portal del huésped**.

**Bloqueado por defecto para una IA externa:** devolver dinero, emitir o reenviar una factura, crear un enlace de pago, enviar la encuesta del INE (en España), invitar a alguien al equipo y contestar a un huésped desde la bandeja.

## ¿Tu propia IA o el Chat IA de Hotelier Tools?

Hay dos puertas, y se comportan distinto justo donde más importa:

| | Tu propia IA (Claude, ChatGPT…) | **Chat IA** (`/chat`), en beta |
|---|---|---|
| Antes de un cambio | Depende de tu aplicación. Si llama a una herramienta que escribe, se ejecuta | Sale la tarjeta **Confirmación necesaria** y no pasa nada hasta **Confirmar y ejecutar** |
| Devolver dinero o emitir facturas | Bloqueado por defecto | Con tarjeta |
| Quién pone la IA | Tu cuenta de Claude o ChatGPT | Hotelier Tools, si la IA está activa en el panel. Gasta tu saldo de IA |

Si te pone nervioso que una máquina toque los precios, usa el Chat IA para cambiar y tu propia IA para preguntar.

## Permisos: Solo lectura o Acceso completo

Al conectar tu IA se abre **Autorizar acceso MCP**. Hay dos decisiones que tomar ahí:

- **Qué puede hacer.** Viene marcado **Acceso completo**. Cámbialo a **Solo lectura** para empezar: ve lo que ve tu rol y no cambia nada.
- **Caduca a los.** 30, 90, 180 o 365 días. No se renueva sola.

El permiso no se puede cambiar después. Para pasar de uno a otro, conectas de nuevo.

::callout{type="warning" title="Qué significa Acceso completo"}
Con él, tu IA puede crear reservas, cambiar precios, cerrar ventas, parar tareas programadas o cambiar la contraseña de Little Hotelier guardada, siempre dentro de lo que permite tu rol. Una propuesta escrita en el chat es una costumbre sana, no un candado. El candado es **Solo lectura**.
::

De serie pueden conectar una IA el propietario, el administrador y el responsable. Recepción no, salvo que le des ese permiso. Tienes los roles en [quién puede hacer qué en tu equipo](/blog/team-roles-permissions-little-hotelier).

Y un matiz: **Solo lectura** limita la conexión con Hotelier Tools. Tu usuario de Little Hotelier sigue pudiendo cambiarlo todo dentro de Little Hotelier.

## Cómo hacerlo paso a paso

### 1. Conecta tu IA en Solo lectura

Necesitas Little Hotelier conectado en **Credenciales** (`/credentials`). La dirección del servidor está en **API y MCP > Configurar MCP** (`/developer/mcp-setup`):

`https://dashboard.hotelier.tools/api/mcp`

Los pasos de cada aplicación están en su guía: [Claude](/blog/connect-claude-to-little-hotelier), [ChatGPT](/blog/connect-chatgpt-to-little-hotelier) o [Gemini, Grok y Codex](/blog/connect-gemini-grok-codex-to-little-hotelier).

### 2. Pide primero una propuesta

Di habitación, fechas con año, canal y qué no quieres que toque. «Sube el finde» puede significar muchas cosas; «la Doble, noches del 4 y 5 de junio de 2027, a 95 €» solo significa una.

### 3. Elige quién aplica el cambio

- **Tú**, en **Configuración de precios** (`/price-recommendations`), con la propuesta delante.
- **El Chat IA**, con su tarjeta de confirmación.
- **Tu IA**, con una conexión nueva en **Acceso completo** que caduque a los 30 días. En Claude, abre el conector, ve a **Permissions** y pon las herramientas que escriben en **Always ask**. Es una opción que está llegando poco a poco a los planes de pago, así que puede que aún no te salga ([ayuda de Claude](https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork)).

### 4. Prueba con una noche lejana

Una habitación, una noche, dentro de varios meses. Si algo sale mal, tienes tiempo de arreglarlo antes de que lo reserve alguien.

### 5. Comprueba y cierra

Mira el resultado en Little Hotelier. Si creaste una conexión en **Acceso completo**, córtala al terminar en **API y MCP > Claves API** (`/developer/api-keys`), con **Revocar**. La de **Solo lectura** puede quedarse.

## Ejemplo: las fiestas en el Hostal Las Tinajas

El Hostal Las Tinajas es inventado, con sus doce habitaciones y su dueña, Marta. Las fiestas caen del viernes 4 al domingo 6 de junio de 2027. Con su IA en **Solo lectura**, escribe:

::prompt{label="Tu IA, en Solo lectura"}
Con Hotelier Tools, mira la Doble las noches del 4, 5 y 6 de junio de 2027. Quiero 95 € el viernes y el sábado, sin llegadas el sábado, y sin llegadas el domingo solo en Booking.com. Hazme una tabla con lo que hay ahora, lo que cambiaría y dónde se escribe cada cosa. No cambies nada.
::

La tabla que recibe:

| Noche | Ahora | Propuesta | Dónde se escribe |
|---|---|---|---|
| Viernes 4 | 78 €, llegadas abiertas | 95 € | Little Hotelier |
| Sábado 5 | 82 €, llegadas abiertas | 95 €, sin llegadas | Little Hotelier |
| Domingo 6 | 70 €, llegadas abiertas | 70 €, sin llegadas en Booking.com | SiteMinder |

Marta ve dos cosas. La primera, que cerrar las llegadas del sábado en Little Hotelier no es solo para Booking.com: vale también para su web y para los demás canales que admiten ese cierre. Le parece bien: quien llegue el viernes puede quedarse las dos noches. La segunda, que su tarifa no reembolsable no sale en la tabla. Es derivada: su precio se calcula a partir de la Doble y el cierre del sábado también le afecta.

Guarda la tabla con los precios de antes, por si quiere volver atrás. Después aplica los precios y las llegadas en el Chat IA, revisa la tarjeta y confirma. El cierre de Booking.com lo pide aparte, para comprobar cada cosa en su sitio.

::callout{type="tip" title="¿Tienes el piloto automático encendido?"}
Un precio escrito a mano puede moverse en el siguiente cálculo. Si quieres que se quede, pide que lo guarde también como precio fijo de esas noches, y que mantenga los cierres como los has puesto. El precio fijo lo verás en **Ajustes de precios > Reglas por fecha** (`/pricing/settings/dates`).
::

## Cinco frases para copiar

Cambia lo que va entre corchetes. Las cuatro primeras solo leen. La quinta cambia algo de verdad: necesita **Acceso completo** o el Chat IA.

::prompt{label="1. Noches que no se venden"}
Con Hotelier Tools, dime qué noches de los próximos 30 días no se pueden reservar en cada habitación y por qué: sin precio, sin llegadas, sin salidas o sin leer.
::

::prompt{label="2. Reglas en lenguaje normal"}
Explícame mis reglas de precio como si acabara de empezar en el hotel, y dime por qué [habitación] tiene ese precio recomendado la noche del [fecha con año].
::

::prompt{label="3. Textos que se contradicen"}
Lee la descripción de mi alojamiento, las de las habitaciones y mis políticas. ¿Hay datos que se contradigan en horarios, parking, desayuno, camas o mascotas? Hazme una lista y no cambies nada.
::

::prompt{label="4. Qué se ha cambiado"}
Enséñame los precios que se han escrito en Little Hotelier en los últimos 7 días, con el valor anterior, el nuevo y el motivo.
::

::prompt{label="5. Un solo canal"}
Quiero cerrar las llegadas en Booking.com la noche del [fecha con año] en [habitación]. Enséñame primero cómo está ahora y espera a que te diga que sí. No toques otros canales ni otras fechas. Al terminar, dime qué ha cambiado de verdad y qué no.
::

Tienes más ideas para el día a día en [las frases para usar Little Hotelier con IA](/blog/ai-prompts-little-hotelier-recipes).

## Cómo comprobar que el cambio ha llegado

Que la IA diga «hecho» no basta. Mira aquí:

| Qué cambiaste | Dónde mirarlo |
|---|---|
| Precio, llegadas, salidas, estancia mínima | **Front Desk > Inventory** en Little Hotelier |
| Venta o llegadas de un canal | **Channel Manager > Inventory** en Little Hotelier |
| Todos los precios aplicados, con fecha y motivo | **Historial y resultados** (`/pricing-log`) en Hotelier Tools |
| Textos | Tu página de reservas, después de pegarlos |

Cuando los precios los aplica la IA, sale también un correo con los cambios a tus destinatarios de informes, salvo que le pidas que no lo envíe. Si los aplicas tú desde la página, marca antes **Enviarme un email con estos cambios**.

## Límites

- La conexión con tu IA y el Chat IA están en **beta**. La parte de precios está en **alfa**.
- Una IA puede entender mal una fecha o una habitación. Lee la tabla antes de decir que sí.
- No hay deshacer automático.
- Lo que tu IA lee pasa a la empresa que la ofrece. Para configurar no necesita nombres de huéspedes, así que no se los pidas.

::callout{type="info" title="Herramienta independiente"}
Hotelier Tools no está afiliado a SiteMinder, a Little Hotelier, a Anthropic ni a OpenAI, ni cuenta con su respaldo. Se conecta con el acceso a Little Hotelier de tu propio hotel.
::

::demo-cta{path="/price-recommendations"}
::

Puedes empezar con Hotelier Tools **gratis, sin tarjeta**: [crea tu cuenta](https://dashboard.hotelier.tools/register) o mira antes la [demo abierta](https://demo.hotelier.tools), que no pide registro.

## Resumen

- Una IA puede cambiar en Little Hotelier precios de noches concretas, llegadas y salidas. Los cierres por canal van a SiteMinder.
- Las reglas de precio y los textos se quedan en Hotelier Tools hasta que aplicas o pegas.
- Habitaciones, tarifas, impuestos, fotos y conexiones los sigues cambiando tú.
- Empieza en **Solo lectura**, pide una tabla con el antes y el después, y prueba con una noche lejana.
- Comprueba siempre en **Inventory**. Si no está ahí, no ha llegado.
