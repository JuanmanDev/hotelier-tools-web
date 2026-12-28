---
title: "Un día en recepción con tu IA y Little Hotelier: 25 prompts listos para copiar"
seoTitle: "25 prompts de IA para operar Little Hotelier (2027)"
description: "Prompts listos para copiar en Claude, ChatGPT u otra IA conectada a Little Hotelier: llegadas, cobros, facturas, precios, y qué puede cambiar y qué no."
date: 2026-11-26
updated: 2026-12-28
category: ai
tags: [ia, prompts, mcp, claude, chatgpt, little hotelier, recepción, operaciones, ingresos]
keywords: [prompts little hotelier, prompts ia recepción hotel, manejar little hotelier con ia, prompts claude gestión hotelera, prompts chatgpt hotel, ejemplos de prompts ia hotel, preguntas asistente ia little hotelier, prompts operaciones hotel mcp]
feature: ai-assistant
demoPath: /chat
cover: /images/blog/demo/es/ai-chat-start.webp
coverAlt: "Pantalla de inicio del Chat IA de Hotelier Tools con preguntas sugeridas: precios actuales, reservas de hoy, reservas de esta semana, buscar una reserva y conversaciones que necesitan respuesta"
faq:
  - q: "¿Estos prompts cambian algo en Little Hotelier?"
    a: "No. Los 25 piden información, un borrador o una propuesta. Pero si das a tu IA Acceso completo y le pides un cambio, la herramienta se ejecuta en cuanto la IA la llama: fuera del panel de Hotelier Tools no hay una tarjeta de aprobación nuestra. Conéctala en Solo lectura y no podrá cambiar nada."
  - q: "¿Qué app de IA necesito?"
    a: "Cualquiera que admita un servidor MCP propio y que conectes a Hotelier Tools. Tenemos guía paso a paso para Claude y ChatGPT, y otra para Codex, Grok y Antigravity basada en su documentación oficial. Lo que puede hacer cada una depende de tu plan con ese proveedor."
  - q: "¿Por qué la respuesta no coincide con el panel?"
    a: "Casi siempre por las fechas o los filtros. Pide a la IA que te diga qué fechas y qué filtros ha usado, y compara lo mismo en el panel antes de fiarte de la cifra."
  - q: "¿Puede la IA enviar una factura o devolver dinero?"
    a: "No desde una IA externa como Claude o ChatGPT. Emitir y reenviar facturas, devolver dinero, crear enlaces de pago, contestar a un huésped desde la bandeja y enviar el informe del INE están bloqueados por defecto. Eso lo hace una persona, en el panel o en Little Hotelier."
  - q: "¿Puede mi recepcionista usar estos prompts?"
    a: "De serie, solo el propietario, el administrador y el responsable pueden conectar una IA externa. El rol Recepción no tiene acceso a la API. La IA nunca ve ni hace más que la persona que la conectó."
---

Puedes preguntarle a Claude, a ChatGPT o a otra IA quién llega hoy a tu hotel, quién debe dinero y qué factura está atascada, y te contestará con los datos de tu Little Hotelier. Para eso conectas la IA a Hotelier Tools, un panel independiente para hoteles y hostales que usan Little Hotelier, y le escribes frases como las de esta página.

Aquí tienes un día completo de recepción, 25 prompts para copiar y una lista clara de lo que la IA puede cambiar y lo que no. Un «prompt» es la frase que le escribes. No tiene más misterio.

## El problema: la respuesta existe, pero hay que ir a buscarla

Son las ocho, hay dos personas en el mostrador y alguien pregunta por teléfono si su habitación está lista. En Little Hotelier está todo. A mano, abres las llegadas del día, entras en cada reserva y miras la habitación, el saldo y los datos de la factura. Con tres llegadas se hace bien. Con catorce, se hace deprisa.

También puedes copiar la lista de llegadas en ChatGPT cada mañana, pero entonces el becario eres tú. Si la conectas, la IA lee los datos sola y tú solo preguntas.

## Empieza con Solo lectura

Antes del primer prompt hay que conectar tu IA. Sigue la guía de la tuya:

- [Conectar Claude con Little Hotelier](/blog/connect-claude-to-little-hotelier)
- [Conectar ChatGPT con Little Hotelier](/blog/connect-chatgpt-to-little-hotelier)
- [Conectar Gemini, Grok o Codex con Little Hotelier](/blog/connect-gemini-grok-codex-to-little-hotelier)
- [Claude Code, Cursor y VS Code](/blog/little-hotelier-mcp-claude-code-cursor-vscode), si te manejas con la terminal

Al iniciar sesión, en todas llegas a la misma página de Hotelier Tools, **Autorizar acceso MCP**. Ahí decides (con una clave de API, eliges lo mismo al generarla):

1. En **Qué puede hacer**, marca **Solo lectura**. Viene marcado **Acceso completo**.
2. En **Caduca a los**, elige 30, 90, 180 o 365 días.
3. Pulsa **Permitir acceso**.

Con Solo lectura, la IA ve lo que ve tu rol y no cambia nada. Los 25 prompts de abajo están pensados para usarse así. Cuando lleves un tiempo comprobando sus respuestas, decide si necesitas más. Esta elección no se modifica después: para pasar a Acceso completo creas otra conexión, y la antigua la cortas en **API y MCP → Claves API** (`/developer/api-keys`) con **Revocar**.

La conexión con una IA externa está en beta.

## Un día en recepción con tu IA

Los nombres y los importes de los ejemplos son inventados.

### Por la mañana: las llegadas

::prompt{label="8:00"}
Con Hotelier Tools, repasa las llegadas de hoy. Dime primero quién no tiene habitación asignada, quién debe dinero y a quién le falta algún dato para la factura. Al final, cuántas llegadas están en orden.
::

Una respuesta útil se parece a esta, de un hostal imaginario con ocho llegadas:

| Qué falta | Quién | Qué haces tú |
|---|---|---|
| Habitación | Chloé Martin, 2 noches | Asignarla en Little Hotelier |
| Cobro de 94 € | Andrés Molina, 1 noche | Cobrar a la llegada |
| NIF de la empresa | Lucía Ferrer, 3 noches | Pedírselo en el check-in |
| Nada | Las otras 5 llegadas | Desayunar |

Tres cosas que resolver en vez de ocho reservas que abrir. Las primeras veces, compáralo con **Listados del día** (`/daily`).

### A mediodía: salidas y facturas

::prompt{label="12:00"}
¿Qué salidas de hoy tienen saldo pendiente? ¿Y cuáles no se pueden facturar todavía? De cada una, dime el dato exacto que falta.
::

La IA te dice qué falta. Emitir la factura no puede: eso se hace en Little Hotelier o en **Descarga de facturas** (`/invoices`).

Si Lucía te deja los datos de su empresa, pide que los compare con los que ya hay:

::prompt{label="Datos de empresa"}
Para la reserva BDC-1234567890, compara los datos de factura que hay ahora con estos: Reformas Arce, S. L., NIF B00000000, calle del Ejemplo 5, 28000 Madrid. Escríbeme aquí el valor actual y el nuevo de cada uno. No cambies nada.
::

Con Solo lectura, la IA te lo escribe en el chat y los datos los pones tú en la reserva. Con Acceso completo, puede ponerlos ella cuando se lo pidas.

### Por la tarde: mensajes y precios

::prompt{label="17:00"}
¿Qué conversaciones con huéspedes están sin leer? Pon primero las de quien llega hoy o mañana. Resume cada una en una línea y redacta una respuesta corta en su idioma. No envíes nada.
::

Para esto necesitas tu buzón conectado a la **Bandeja** (`/messaging`), que está en alfa. La respuesta la revisas y la envías tú desde allí.

::prompt{label="Al teléfono"}
¿Cuánto cuesta en nuestra web una habitación doble para 2 personas del 12 al 14 de febrero de 2027?
::

Es el precio que pagaría un huésped en tu página de reservas directas de Little Hotelier, así que necesitas tenerla activa. Si la IA no puede leerlo, tiene que decirlo: no aceptes un «aproximadamente».

### Por la noche: el relevo

::prompt{label="22:00"}
Dame el relevo en menos de 150 palabras: quién tenía llegada hoy y sigue sin check-in, qué habitaciones salen mañana y quién llega mañana con algo pendiente. Dime las fechas que has consultado.
::

La primera parte es la más valiosa. Un huésped que ya duerme en la 12, pero que en Little Hotelier no ha llegado, da problemas al día siguiente. Lo contamos en [qué pasa si olvidas marcar el check-in](/blog/forgotten-check-in-little-hotelier).

::screenshot{src="/images/blog/demo/es/ai-chat-arrivals-this-week.webp" alt="Chat IA del panel de Hotelier Tools con la pregunta ¿Qué reservas llegan esta semana? y una lista de reservas con el nombre del huésped, las fechas, el estado y si está pagada o pendiente" caption="Este es el Chat IA del panel, con una respuesta preparada y datos inventados de la demo. Tu IA externa te lo enseñará con su propio aspecto." path="/chat"}
::

## Qué puede cambiar y qué no

Esto vale para una IA externa: Claude, ChatGPT, Codex, Grok o la que uses.

| | Con Solo lectura | Con Acceso completo |
|---|---|---|
| Leer reservas, saldos, facturas, precios e incidencias | Sí | Sí |
| Escribirte en el chat qué cambiaría en una reserva, con el valor actual y el nuevo | Sí, como texto | Sí |
| Añadir notas internas a una reserva | No | Sí |
| Confirmar, hacer el check-in o el check-out | No | Sí |
| Poner empresa, NIF o dirección en una reserva | No | Sí |
| Crear una reserva | No | Sí |
| Escribir precios en Little Hotelier | No | Sí |
| Cerrar la venta en un canal, con el channel manager conectado | No | Sí |

**Bloqueado por defecto para cualquier IA externa:** devolver dinero, emitir o reenviar una factura, crear un enlace de pago, contestar a un huésped desde la bandeja, enviar el informe del INE en España e invitar a alguien al equipo.

**Esto hazlo siempre en Little Hotelier, porque no hay una herramienta preparada para ello:** cancelar, marcar un no-show, cambiar las fechas, asignar habitación a una reserva que ya existe y cambiar el correo o el teléfono del huésped. No lo tomes por un candado: con Acceso completo, tu IA también ve herramientas técnicas que no comprueban lo que les mandas. El candado es Solo lectura.

::callout{type="warning" title="Con Acceso completo no hay segunda pregunta nuestra"}
En el **Chat IA** del panel (beta), cada cambio sale en una tarjeta, **Confirmación necesaria**, y espera a que pulses **Confirmar y ejecutar**. Fuera del panel esa tarjeta no existe: si tu IA llama a una herramienta que escribe, se ejecuta. Deja activada la aprobación de tu propia app. Y recuerda que algunos cambios acaban en un correo al huésped más tarde, como apuntarlo a la lista de espera o a la [factura al salir](/blog/send-invoice-to-guest-at-checkout).
::

¿Quieres que cambie ajustes, precios o textos? Eso merece su propia guía: [configurar Little Hotelier con tu IA](/blog/configure-little-hotelier-with-ai).

## Los 25 prompts, por tema

Un buen prompt dice tres cosas: las fechas, qué quieres ver y qué no debe hacer. Debajo de cada uno tienes lo que conviene comprobar. Algunos solo contestan si usas esa parte de Hotelier Tools: precios de la competencia, facturas recibidas, comprobaciones automáticas, informes de gestión, enlaces de pago o cierres por canal.

### Recepción

1. **Llegadas con problemas.** «Lista las llegadas de mañana. De cada una, dime si tiene habitación asignada y si queda algo por pagar. Pon primero los problemas.»
   *Comprueba: que la fecha de la respuesta sea la de mañana.*

2. **Preparar el check-in.** «¿Qué llegadas de los próximos 3 días no tienen habitación o les falta el documento de identidad? Nombre y fecha.»
   *Comprueba: solo sabe lo que está apuntado en la reserva.*

3. **Llegadas tarde.** «¿Quién llega hoy después de las 20:00, según la hora que dieron? Una línea por reserva.»
   *Comprueba: si el huésped no dio hora, no saldrá.*

4. **Quién debe dinero.** «¿Qué reservas con salida en los próximos 7 días tienen saldo pendiente? Suma el total.»
   *Comprueba: es el saldo de Little Hotelier, no el de tu banco.*

5. **Recordatorio sin enviar.** «Para las tres reservas con más saldo pendiente, redacta un recordatorio amable en el idioma de cada huésped. No envíes nada.»
   *Comprueba: importe y nombre antes de copiarlo.*

### Disponibilidad y ventas

6. **Fechas libres.** «Enséñame cuántas habitaciones quedan de cada tipo del 3 al 7 de marzo de 2027. Tipos en filas, noches en columnas.»
   *Comprueba: compárala con el calendario de Little Hotelier.*

7. **Noches sueltas.** «¿Qué noches sueltas quedan libres entre dos noches llenas en los próximos 30 días? Por tipo de habitación.»
   *Comprueba: mira la estancia mínima antes de abrirlas.*

8. **Canales cerrados.** «¿Qué canales tienen la venta cerrada en los próximos 14 días? Tipo de habitación, canal y noches.»
   *Comprueba: necesita el acceso al channel manager conectado.*

### Precios e ingresos

9. **Comparar con la competencia.** «Compara nuestros precios de las próximas 14 noches con los de la competencia que tengas guardados. Dime también de cuándo es cada lectura.»
   *Comprueba: no son precios en directo, sino la última lectura.*

10. **Recomendaciones por revisar.** «Enséñame los precios recomendados de las próximas 14 noches con el motivo de cada cambio. No apliques nada.»
    *Comprueba: tienen que estar calculados antes en el panel.*

11. **Resumen de la semana.** «Resume las estancias de la semana pasada por tipo de habitación: noches, ingresos de alojamiento y media por noche.»
    *Comprueba: antes hay que pulsar **Empezar a construir** en **Informes de gestión** (`/reporting`). Las cifras aún no están contrastadas con los informes de Little Hotelier, así que compara un tipo de habitación con tu contabilidad.*

### Reservas

12. **Preparar un cambio.** «Lee las notas de la reserva BDC-1234567890 y escríbeme cómo quedarían si añado: llega con un perro pequeño. Enséñame el antes y el después, y no cambies nada.»
    *Comprueba: que sea la reserva correcta.*

13. **Encontrar a alguien.** «Busca la reserva de Ana Pérez que llega en febrero. Si hay varias, enséñame todas con sus fechas.»
    *Comprueba: identifica por fechas, no solo por el nombre.*

14. **Condiciones de cancelación.** «Según los datos guardados de nuestro alojamiento, ¿qué condiciones de cancelación tenemos? Cítalas tal cual y dime si el campo está vacío.»
    *Comprueba: son las generales; una tarifa concreta puede tener otras.*

### Facturas y contabilidad

15. **Estancias sin factura.** «¿Qué estancias terminaron la semana pasada y no tienen factura? ¿Qué falta en cada una para poder emitirla?»
    *Comprueba: las reservas de portales salen en la lista aunque ya tengan factura, y también las facturadas a mano en Little Hotelier. Mira cada una antes de emitir nada.*

16. **Resumen para la gestoría.** «Dame el número y el total de facturas del último trimestre, mes a mes.»
    *Comprueba: cuenta las generadas con Hotelier Tools, por fecha de salida. Para el ZIP, mira [cómo descargar las facturas del trimestre](/blog/download-all-little-hotelier-invoices).*

17. **Facturas de proveedores.** «¿Qué facturas de proveedores de este mes están pendientes de revisar? Proveedor, importe y fecha.»
    *Comprueba: primero, las que lleven un aviso de cambio de IBAN.*

### Correo y administración

18. **Correo del hotel.** «Enséñame los mensajes que han llegado en los últimos 3 días a la dirección de facturas de Hotelier Tools, por remitente. Avísame si el asunto de alguno habla de cambiar una cuenta bancaria.»
    *Comprueba: llama al proveedor a su teléfono de siempre.*

19. **Incidencias abiertas.** «¿Qué incidencias de las comprobaciones automáticas siguen abiertas? Empieza por las más recientes y dime qué falta en cada una.»
    *Comprueba: solo salen las de las comprobaciones que tengas activadas.*

20. **Enlaces de pago.** «De las llegadas de mañana con saldo pendiente, ¿cuáles tienen ya un enlace de pago y cuáles no?»
    *Comprueba: lo mira reserva a reserva, así que pídelo para pocos días. Crear el enlace lo haces tú; una IA externa no puede.*

### Equipo y planificación

21. **Relevo de turno.** «Hazme un relevo para esta noche: llegadas, salidas, incidencias abiertas y cobros pendientes. Máximo 150 palabras.»
    *Comprueba: un vistazo al panel antes de irte.*

22. **Lista de pisos.** «Dos columnas: habitaciones que salen hoy y habitaciones que entran mañana.»
    *Comprueba: las habitaciones cambian durante el día.*

23. **Camas supletorias.** «¿Qué llegadas de los próximos 7 días necesitan una cama supletoria o una cuna?»
    *Comprueba: confírmalo con el huésped antes de montarla.*

### Para fiarte de la respuesta

24. **Pide el método.** «Dime qué herramientas has usado, qué fechas y qué filtros. Después, dame la respuesta.»
    *Úsalo siempre que haya dinero de por medio.*

25. **Pide las dudas.** «¿Qué parte de esta respuesta no es segura? ¿Qué dato no has encontrado?»
    *Úsalo cuando una cifra salga demasiado redonda.*

## Límites que conviene conocer

- **La IA se puede equivocar.** Comprueba lo que vayas a cobrar, facturar o contestar.
- **Lee lo que hay.** Si en Little Hotelier falta un dato, la IA no lo sabe.
- **Los datos salen hacia tu IA.** Nombres, fechas e importes pasan a la empresa de la IA que uses, y tu hotel sigue siendo responsable de ellos. Pide solo lo necesario.
- **Tu plan de IA cuenta.** En ChatGPT, por ejemplo, lo que puedes hacer depende del plan que tengas.

::callout{type="info" title="Herramienta independiente"}
Hotelier Tools no está afiliado a Little Hotelier, a SiteMinder ni a ninguna de las empresas de IA que nombramos, ni cuenta con su respaldo. Se conecta con el acceso a Little Hotelier de tu propio alojamiento.
::

Puedes empezar con Hotelier Tools **gratis, sin tarjeta**: [crea tu cuenta](https://dashboard.hotelier.tools/register) o mira antes la [demo abierta](https://demo.hotelier.tools), que no pide registro.

## Resumen

- Conecta tu IA a Hotelier Tools y marca **Solo lectura**. Los 25 prompts están pensados para eso.
- Empieza por cuatro preguntas al día: llegadas, salidas, mensajes y relevo.
- Escribe siempre las fechas y pide que te diga cuáles ha usado.
- Con **Acceso completo**, un cambio se hace en cuanto la IA lo pide. El dinero, las facturas y los mensajes a huéspedes siguen siendo cosa tuya.
- ¿No sabes si te conviene MCP, la API o el panel? Mira [las formas de controlar Little Hotelier](/blog/ways-to-control-little-hotelier-with-ai-and-code).
