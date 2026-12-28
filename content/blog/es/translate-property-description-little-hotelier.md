---
title: "Traduce la descripción de tu hotel en Little Hotelier con IA: primero mejora el original, después los idiomas"
seoTitle: "Traducir la descripción del hotel en Little Hotelier con IA"
description: "Traduce con IA los textos de tu hotel en Little Hotelier: mejora el original, pide borradores, revisa cada idioma y pásalos a tu página de reservas."
date: 2026-11-25
updated: 2026-12-28
category: ai
tags: [traducción, descripción del alojamiento, little hotelier, ia, idiomas, página de reservas]
keywords: [traducir descripción little hotelier, traducción little hotelier, traducir descripción de hotel con ia, mejorar descripción hotel ia, descripción de hotel en varios idiomas, traducir descripción habitaciones hotel, idiomas motor de reservas little hotelier]
feature: ai-assistant
demoPath: /settings/property-details
cover: /images/blog/demo/es/ai-replies-inbox-thread-plan.webp
coverAlt: "Bandeja de Hotelier Tools en la demo, con mensajes de huéspedes inventados en español, alemán, inglés, italiano y francés, y una respuesta preparada por la IA para que una persona la revise"
faq:
  - q: "¿Little Hotelier traduce solo la descripción de mi hotel?"
    a: "Traduce lo genérico de la página de reservas: botones, calendario y servicios del alojamiento. La descripción, las habitaciones y las políticas las escribes tú en cada idioma, con el selector Choose language de cada sección de Direct Booking > Setup, según su centro de ayuda."
  - q: "¿Hotelier Tools publica las traducciones en Little Hotelier?"
    a: "Por defecto, no. Lo que guardas se queda en Hotelier Tools y lo pasas a Little Hotelier copiando y pegando. La página lo dice arriba: «Los cambios se quedan en esta aplicación». La publicación directa existe, pero viene apagada y todavía no la hemos probado en real."
  - q: "¿A qué idiomas traduce?"
    a: "A los ocho idiomas de huésped de Hotelier Tools: español, inglés, francés, alemán, italiano, portugués, indonesio y tailandés, menos el idioma en el que ya está tu texto. Para otro idioma, usa tu propia IA y pega el resultado en Little Hotelier."
  - q: "¿La IA puede pisar una traducción que ya tengo?"
    a: "En la página, no: solo rellena los cuadros vacíos y los marca como borrador de IA. No se guarda nada hasta que pulsas Guardar cambios."
  - q: "¿Cambiará también mi ficha de Booking.com?"
    a: "No. En los canales conectados, como Booking.com o Expedia, la información del alojamiento se gestiona en el propio canal. Allí tendrás que revisar tu ficha aparte."
  - q: "¿Hay un botón para mejorar la descripción?"
    a: "No. La IA de Hotelier Tools traduce lo que hay, sin añadir nada. Para mejorar el texto original usa tu propia IA, como Claude, ChatGPT o Gemini, con la frase que tienes en esta guía."
---

Si tu hotel u hostal usa Little Hotelier, puedes traducir con IA la descripción del alojamiento, las habitaciones, las políticas y los extras, y después pasar cada texto a tu página de reservas. El orden importa: primero arreglas el original, luego pides los borradores, los revisas idioma por idioma y al final los pegas en Little Hotelier, que es donde los lee quien reserva.

La IA hace el trabajo pesado. Comprobar que no ha convertido tu «cama de matrimonio» en una *marriage bed* sigue siendo cosa tuya.

## El problema: el huésped lee un texto que escribiste hace años

¿Cuándo leíste por última vez tu propia descripción? Quizá sea la que alguien escribió con prisa el día que se conectó Little Hotelier. Dice «acogedor», dice «ubicación inmejorable» y no dice que hay dos pisos sin ascensor.

Luego llega una pareja alemana con tres maletas y lo descubre en la escalera.

Una descripción floja ya da problemas en un idioma. Si la traduces tal cual, los tendrás en ocho. Por eso esta guía empieza por el texto en tu idioma.

## ¿Qué traduce Little Hotelier por sí solo y qué tienes que escribir tú?

Según el [centro de ayuda de Little Hotelier](https://helpcentre.littlehotelier.com/en/articles/9427844-add-languages-and-translations) (en inglés, actualizado en noviembre de 2026), en la página de reservas hay dos tipos de traducción:

| Tipo | Qué incluye | Quién la hace |
|---|---|---|
| Genérica | Botones, calendario y servicios del alojamiento | Little Hotelier, cuando activas el idioma |
| Personalizada | Descripción del alojamiento, habitaciones, políticas y condiciones de cancelación | Tú, idioma por idioma |

La página de reservas detecta el idioma del navegador del huésped y lo usa si lo tienes activado. Puede pasar que un francés vea los botones en francés y tu descripción en español. Queda raro, como un menú con los precios en una lengua y los platos en otra.

### Cómo se hace a mano en Little Hotelier

1. Ve a **My apps > Direct Booking > Setup**, abre **Property** y entra en la pestaña **Languages**.
2. Elige el idioma por defecto en **Default Booking Engine Language**, marca los demás en **Available translations** y pulsa **Save**.
3. Abre cada sección con textos tuyos: **Property > General**, **Property > Policies**, **Rooms & Rates** (con **Edit** en cada habitación), **Extras** y **Cancellations**.
4. En cada una, pulsa **Choose language**, elige el idioma, pega tu traducción y pulsa **Save**.

El método funciona. Lo pesado es conseguir los textos. Con cuatro tipos de habitación, las políticas y tres idiomas, son bastantes cuadros vacíos esperándote.

## Primero mejora el texto original

Hotelier Tools **no tiene un botón de «mejorar»**. Su traductor tiene la orden de ser fiel: no añade datos, no quita condiciones y no mete frases de anuncio. Si el original es pobre, la traducción será igual de pobre, pero en alemán.

Para mejorarlo, usa la IA que ya tengas y dale datos. Esta frase sirve para cualquier habitación:

::prompt{label="Tu IA: mejorar una habitación"}
Reescribe esta descripción de una habitación de mi hotel para mi página de reservas. Máximo 70 palabras, frases cortas, sin «acogedor», «encanto» ni «inmejorable». Usa solo los datos que te doy y no inventes nada. Si falta algo que un huésped preguntaría (medidas de la cama, metros, planta, ascensor, ruido, baño), hazme antes las preguntas en una lista. Texto actual: [pega aquí tu texto]
::

La parte importante es la última: que pregunte. Una IA sin datos rellena los huecos con adjetivos, y con los adjetivos nadie sabe si le cabe la cuna.

### Un ejemplo: la Doble Patio del Hostal Las Tinajas

El Hostal Las Tinajas es inventado, pero su texto te sonará:

> Acogedora habitación doble con cama de matrimonio, baño y todas las comodidades. Un remanso de paz en el corazón de la ciudad.

La IA pregunta por la cama, los metros, la planta, el baño y el ruido. Marta, la dueña, contesta y añade de su parte el wifi y el aire acondicionado, que también faltaban. Queda así:

> Habitación doble de 16 m² con una cama de 150 x 190 cm y baño propio con ducha. Da al patio interior y es de las más tranquilas del hostal. Está dos pisos por encima de la calle y no hay ascensor. Wifi gratis y aire acondicionado.

Es menos poético, pero el huésped ya sabe cómo va a dormir y cuánto va a subir. Fíjate en «dos pisos por encima de la calle»: está escrito pensando en la traducción, y más abajo verás por qué.

### Guarda el original en Little Hotelier antes de traducir

Este paso se olvida mucho. Si mejoras el texto solo en Hotelier Tools, quien reserva seguirá leyendo el viejo. Cámbialo primero en Little Hotelier. La ficha del alojamiento está en **Front Desk > Setup > Property & Room Settings > Property Details** ([guía oficial](https://helpcentre.littlehotelier.com/en/articles/13000076-add-property-details)) y las habitaciones, en **Rooms & Rates**. Mira también **Direct Booking > Setup**, porque la página de reservas tiene allí su propia ficha.

## Cómo traducir los textos con Hotelier Tools, paso a paso

Hotelier Tools lee los textos de Little Hotelier, te enseña qué falta en cada idioma y redacta los borradores. Necesita que la IA del panel esté activa y gasta el saldo de IA de tu cuenta. Si no la tienes disponible, más abajo está la versión con tu propia IA.

1. Abre **Ajustes > Alojamiento y habitaciones** (`/settings/property-details`).
2. En la tarjeta **Little Hotelier**, pulsa **Leer de Little Hotelier**. Puede tardar un minuto. Solo lee: en Little Hotelier no cambia nada.
3. En **Traducciones**, elige el **Idioma de los textos de Little Hotelier** y pulsa **Guardar cambios**.
4. Mira la lista de idiomas. Cada uno muestra cuánto está traducido, y al pulsarlo ves solo los textos que le faltan.
5. Empieza por un texto corto. Despliega **Traducciones** debajo de él y pulsa **Redactar con IA las que faltan**.
6. Lee lo que ha escrito. Cada cuadro nuevo lleva la marca **Borrador de IA — revísalo**.
7. Corrige lo que haga falta y pulsa **Guardar cambios**. Hasta ese momento no se guarda nada.
8. Si te convence, pulsa **Traducir el resto con IA**. Verás cuántas traducciones faltan y un botón **Redactar** con ese número.

Entran la descripción, cómo llegar, las políticas de cancelación y de pago, los términos y condiciones, los tipos de habitación, las tarifas y los extras. No entran las notas de la casa ni las FAQ. Esas las lee la IA de la bandeja en tu idioma, como cuenta [la guía de FAQ y notas de la casa](/blog/teach-hotel-ai-your-faq-and-house-notes).

::callout{type="tip" title="¿Un texto aparece como «Escrito aquí»?"}
Significa que alguien lo cambió en Hotelier Tools, y una lectura de Little Hotelier no lo sustituye. Si el bueno es el de Little Hotelier, pulsa **Usar el texto de Little Hotelier** y guarda antes de traducir.
::

### Cuánto gasta la traducción

Al pulsar **Traducir el resto con IA** se abre una ventana antes de gastar nada, con la línea **Lo máximo que puede costar**. Es el peor caso. Después se cobra lo que la IA usa de verdad, que suele ser bastante menos. Sale de la asignación mensual de IA de tu cuenta o de tu crédito.

Si redactas un solo texto con **Redactar con IA las que faltan**, esa ventana no aparece. Otro motivo para empezar por uno corto.

## Qué revisar en cada idioma

No hace falta hablar ocho idiomas para pillar los fallos más habituales. Mira primero los números y después estas palabras:

| Qué mirar | Por qué falla | Qué comprobar |
|---|---|---|
| Camas | En inglés, *double* es una cama grande y *twin*, dos camas. «Habitación doble» puede ser cualquiera de las dos | Que la medida y el número de camas estén escritos |
| Plantas | La «segunda planta» es *second floor* en Reino Unido y *third floor* en Estados Unidos | Mejor «dos pisos por encima de la calle» |
| Horarios | 12:00 y 00:00 se confunden al pasar a *am* y *pm* | Entrada, salida y hora límite de recepción |
| Importes | 1.200 € en español es 1,200 en inglés | Punto y coma en cada precio, y quién paga la tasa turística |
| Fechas | 05/06 es junio para ti y mayo para un estadounidense | El mes, escrito con letras |
| Régimen | «Media pensión» tiene su palabra exacta en cada idioma | *Half board*, *demi-pension*, *Halbpension* |
| Trato | Alemán y francés distinguen entre tú y usted | *Sie* y *vous*, igual en todos los textos |
| Nombres propios | Una calle no se traduce | Que tu calle no se haya convertido en otra |

Con la Doble Patio, la revisión de Marta queda así:

| Idioma | Frase | Decisión |
|---|---|---|
| Inglés | *one double bed (150 x 190 cm)* | Correcta: una cama y su medida |
| Inglés | *two floors up from the street, no lift* | Correcta para un británico y para un estadounidense |
| Francés | *au deuxième étage, sans ascenseur* | Correcta: en Francia se cuenta igual que en España |
| Alemán | *ein Doppelbett (150 x 190 cm)* | Correcta, y la medida evita sorpresas |

### Si nadie en el hotel lee ese idioma

Pide a otra IA que lo devuelva a tu idioma y compara los datos. Una traducción de vuelta no te dirá si suena bien, pero sí si ha desaparecido el «sin ascensor».

::prompt{label="Tu IA: comprobar una traducción"}
Traduce este texto al español, palabra por palabra y sin mejorarlo. Después compáralo con mi original y hazme una lista de diferencias en números, medidas, horarios, precios, condiciones y servicios. Original: [pega]. Traducción: [pega]
::

Para las políticas de cancelación y de pago, busca a una persona que lea el idioma. Es el texto que te enseñará un huésped el día que discuta un cargo.

## Publicar o copiar y pegar: cómo llega la traducción al huésped

Arriba, en **Alojamiento y habitaciones**, mira si sale el aviso **Los cambios se quedan en esta aplicación**. Es lo normal: la publicación directa en Little Hotelier viene apagada y todavía no la hemos probado en real. Con ese aviso, el camino es copiar y pegar:

1. Copia la traducción revisada del cuadro de su idioma.
2. En Little Hotelier, ve a **Direct Booking > Setup** y abre la sección que toque.
3. Pulsa **Choose language**, pega el texto y pulsa **Save**.
4. Abre tu página de reservas en una ventana privada, cambia el idioma y léela como si fueras a reservar.

Debajo de cada traducción puede salir también un enlace **Editar la traducción** que abre el editor de Little Hotelier en ese idioma. Uses la puerta que uses, la prueba buena es el paso 4.

### ¿Dónde se ve cada texto?

| Dónde lee el huésped | Qué texto ve | Dónde lo cambias |
|---|---|---|
| Tu página de reservas | El guardado en Little Hotelier | **Direct Booking > Setup** |
| Email de confirmación | Sale en el idioma elegido, si hay traducción | Little Hotelier |
| Booking.com, Expedia | La ficha del propio canal | La extranet del canal, o su equipo de soporte |
| Respuestas de la bandeja de Hotelier Tools (**alfa**) | La traducción guardada en Hotelier Tools | **Alojamiento y habitaciones** |

La última fila es la ventaja de guardar también en Hotelier Tools. Cuando alguien escribe en francés, la IA prepara la respuesta con tu descripción en francés, ya revisada. Lo tienes en [cómo responder a los mensajes de huéspedes con IA](/blog/ai-replies-guest-messages).

## La otra vía: tu propia IA

Si ya usas Claude o ChatGPT, puedes hacerlo sin gastar el saldo de IA de Hotelier Tools:

- **A mano.** Pega el original y pide la traducción «fiel, sin añadir ni quitar datos». Revisa y pega en Little Hotelier. Sirve para cualquier idioma, también el neerlandés, que no está entre los ocho.
- **Conectada.** Si [conectas tu IA con Hotelier Tools](/blog/connect-claude-to-little-hotelier), puede leer tus textos y decirte cuáles faltan. Con acceso completo también los guarda, pero en Hotelier Tools. A Little Hotelier los sigues pasando tú.

::prompt{label="Claude o ChatGPT, con Hotelier Tools conectado"}
Con Hotelier Tools, ¿qué textos de mi alojamiento y de mis habitaciones no tienen traducción al alemán? Hazme una tabla con el texto original y una propuesta de traducción fiel. No guardes nada.
::

Qué más puede tocar una IA conectada, y qué no, está en [configura Little Hotelier con tu IA](/blog/configure-little-hotelier-with-ai).

::demo-cta{path="/settings/property-details"}
::

En la demo puedes ver la página y probar los botones, pero los borradores son copias de ejemplo con una marca como `[EN]`. No juzgues ahí la calidad de la traducción.

## Límites que conviene saber

- La traducción es un borrador, y puede equivocarse en un dato aunque suene perfecta.
- Un texto demasiado largo se deja fuera, y la ventana te avisa.
- Traducir no cambia precios, disponibilidad ni reservas.
- Si cambias el original, repasa sus traducciones, porque las guardadas no se actualizan solas. Para pedir un borrador nuevo, vacía el cuadro, guarda y vuelve a redactar.

::callout{type="info" title="Herramienta independiente"}
Hotelier Tools no está afiliado a SiteMinder ni a Little Hotelier, ni cuenta con su respaldo. Se conecta con el acceso a Little Hotelier de tu propio hotel.
::

Puedes empezar con Hotelier Tools **gratis, sin tarjeta**: [crea tu cuenta](https://dashboard.hotelier.tools/register) o mira antes la [demo abierta](https://demo.hotelier.tools), que no pide registro.

## Resumen

- Little Hotelier traduce los botones de tu página de reservas. Tus descripciones y políticas las escribes tú en cada idioma.
- Mejora primero el original con tu propia IA y con datos: camas, metros, planta, ascensor y ruido. Guárdalo en Little Hotelier.
- En **Alojamiento y habitaciones**, lee los textos, pide los borradores, revísalos y pulsa **Guardar cambios**.
- Comprueba números, camas, plantas, horarios e importes en cada idioma. Para las políticas, busca a alguien que lo lea.
- Copia y pega cada traducción en Little Hotelier y ábrela en tu página de reservas. Booking.com y Expedia van aparte.
- ¿Tienes más textos repartidos por ahí? Mira [cómo poner los demás textos del hotel en el idioma de tus huéspedes](/blog/translate-hotel-setup-ai-every-guest-language).
