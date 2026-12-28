---
title: "n8n y Little Hotelier: recibe cada día un email con las llegadas de mañana (con el código)"
seoTitle: "n8n + Little Hotelier: email diario con las llegadas"
description: "Crea un flujo de n8n que lee las llegadas de mañana de tu Little Hotelier y manda un email en español a recepción. Paso a paso, con el código para copiar."
date: 2026-11-26
updated: 2026-12-28
category: api
tags: [n8n, automatización, flujo de trabajo, little hotelier, api, llegadas, recepción, sin código]
keywords: [n8n little hotelier, automatización hotel n8n, automatización little hotelier n8n, flujo n8n api hotel, correo diario de llegadas hotel, n8n http request api hotel, automatización recepción hotel n8n, hotelier tools n8n]
feature: automations
demoPath: /daily/arrivals
cover: /images/blog/demo/es/daily-lists-arrivals.webp
coverAlt: "Listados del día en Hotelier Tools, pestaña Llegadas del 7 de noviembre de 2026: dos huéspedes de demostración con su habitación, la hora de llegada, el importe pendiente y la etiqueta Pendiente de cobro"
faq:
  - q: "¿Necesito escribir código para usar n8n con Little Hotelier?"
    a: "Escribirlo, no: copiarlo. El nodo HTTP Request hace la llamada sin código, y el nodo Code de este flujo es un solo bloque que pegas tal cual. Si quieres otro texto en el email, cambias las frases que van entre comillas."
  - q: "¿A qué endpoint de la API llama el flujo?"
    a: "A GET /api/v1/daily/day, con la fecha de mañana en el parámetro date. Devuelve las llegadas, las salidas y los alojados de ese día. La clave necesita el permiso reservations.view, y basta con que sea de solo lectura."
  - q: "¿Dónde guardo la clave de API en n8n?"
    a: "En una credencial de n8n de tipo Header Auth, con el nombre Authorization y el valor Bearer seguido de tu clave htk_. No la escribas en el propio nodo, porque ahí la ve cualquiera que pueda abrir el flujo."
  - q: "¿El flujo enviará mensajes a los huéspedes?"
    a: "No. Solo lee las llegadas y manda un email a tu equipo. Con una clave de solo lectura tampoco puede cambiar ninguna reserva."
  - q: "¿Y si la llamada a la API falla a las 7 de la mañana?"
    a: "Activa Retry On Fail en el nodo HTTP Request y crea un flujo con Error Trigger que te avise. Si no llega ningún email, ni siquiera uno con cero llegadas, es que el flujo no ha funcionado."
---

Si tu hotel u hostal usa Little Hotelier, este flujo de [n8n](https://n8n.io) te manda cada día un email en español con las llegadas de mañana: nombre, habitación, hora de llegada y lo que queda por cobrar. Lee los datos con la API de Hotelier Tools, usa cuatro nodos y no cambia nada en tus reservas.

En recepción esa lista suele hacerse a mano. Alguien abre Little Hotelier, filtra las llegadas, apunta quién viene tarde y mira si falta algún pago. Lo hace bien casi todos los días. El día que falla suele ser el de la familia que llega a las once de la noche y la habitación que nadie ha asignado.

Antes de montar nada, una alternativa: si solo quieres ver o imprimir la lista, **Listados del día** (`/daily`) ya la tiene, sin n8n. Está explicado en [los listados diarios de Little Hotelier](/blog/little-hotelier-daily-lists). Este flujo es para cuando quieres que la lista vaya a buscarte a ti.

## Qué necesitas

- Little Hotelier conectado a Hotelier Tools, en **Credenciales**.
- Una cuenta de n8n, en su nube o en tu servidor.
- Un nodo de correo que ya funcione: Send Email, Gmail u Outlook.
- Una clave de Hotelier Tools. En **API y MCP > Claves API** (`/developer/api-keys`), elige **Solo lectura** en **Qué puede hacer** y **365 días** en **Caduca a los**. Pulsa **Generar clave** y cópiala, porque no se vuelve a mostrar.

## Qué hace el flujo

1. **Schedule Trigger** arranca a las 07:00.
2. **HTTP Request** pide el día de mañana a Hotelier Tools.
3. **Code** escribe el email con las llegadas.
4. **Send Email** lo envía a recepción.

## Paso 1: guarda la clave como credencial

1. En n8n, crea una credencial nueva de tipo **Header Auth**.
2. Llámala `Hotelier Tools`.
3. Nombre de la cabecera: `Authorization`.
4. Valor de la cabecera: `Bearer htk_TU_CLAVE`, con un espacio después de `Bearer`.

Así la clave no queda escrita dentro del nodo, donde la vería cualquiera que abra el flujo.

## Paso 2: pon la hora y la zona horaria

Añade un **Schedule Trigger** que se ejecute todos los días a las 07:00.

Después abre los ajustes del flujo y elige la zona de tu hotel en **Timezone**, por ejemplo `Europe/Madrid`. Es fácil olvidarlo. Sin ese ajuste, las 07:00 pueden ser las de Nueva York, y «mañana» también.

## Paso 3: pide las llegadas de mañana

Añade un nodo **HTTP Request** después del disparador:

| Ajuste | Valor |
|---|---|
| Method | GET |
| URL | `https://dashboard.hotelier.tools/api/v1/daily/day` |
| Authentication | Generic Credential Type > Header Auth > `Hotelier Tools` |
| Send Query Parameters | Activado |
| Nombre del parámetro | `date` |
| Valor del parámetro, como expresión | `{{ $now.plus({ days: 1 }).toFormat('yyyy-MM-dd') }}` |

En **Settings**, activa **Retry On Fail** con 3 intentos. La espera máxima entre intentos en n8n es de 5 segundos: basta para un tropiezo de la conexión, no para una caída larga.

Ejecuta el nodo. En la respuesta, las llegadas están en `data.arrivals`, y cada una trae estos campos:

| Campo | Qué es | Ojo con esto |
|---|---|---|
| `guestName` | Apellido y nombre | |
| `rooms` | Habitaciones asignadas | Vacío si no hay ninguna |
| `roomTypes` | Tipos de habitación | |
| `nights` | Noches de la estancia | |
| `adults`, `children`, `infants` | Personas | `null` si no se pudo leer |
| `eta` | Hora de llegada, tal como la da Little Hotelier | `null` si el huésped no la dijo |
| `balanceDue` | Importe pendiente | `null` significa «sin leer», no cero |
| `flags` | Avisos, como `no_room` o `unpaid` | |

Las reservas canceladas no vienen en la lista.

::screenshot{src="/images/blog/demo/es/daily-lists-arrivals.webp" alt="Listados del día en Hotelier Tools, pestaña Llegadas del 7 de noviembre de 2026, con las columnas Huésped, Habitación, Huéspedes, Estancia, Canal, Hora de llegada, Pendiente, Check-in online y Notas" caption="Las mismas llegadas en Hotelier Tools. Abre la fecha de mañana y compara con lo que recibe n8n." path="/daily/arrivals"}
::

## Paso 4: escribe el email en español

Añade un nodo **Code** en modo **Run Once for All Items** y pega esto:

```js [Code: llegadas de mañana]
const dia = $input.first().json.data;
const [anio, mes, numero] = dia.date.split('-');
const fecha = `${numero}/${mes}/${anio}`;

const contar = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;

const dinero = n => (n === null
  ? 'sin leer, míralo en Little Hotelier'
  : `${n.toFixed(2).replace('.', ',')} ${dia.currency ?? ''}`.trim());

const personas = r => {
  if (r.adults === null) return 'personas sin leer';
  const partes = [contar(r.adults, 'adulto', 'adultos')];
  if (r.children) partes.push(contar(r.children, 'niño', 'niños'));
  if (r.infants) partes.push(contar(r.infants, 'bebé', 'bebés'));
  return partes.join(', ');
};

const habitacion = r => {
  const partes = [...r.rooms];
  if (r.flags.includes('no_room')) partes.push('FALTA ASIGNAR');
  return partes.join(' + ') || 'sin leer';
};

const fichas = dia.arrivals.map(r => [
  r.guestName || 'Huésped sin nombre',
  `  Habitación: ${habitacion(r)} (${r.roomTypes.join(', ') || 'tipo sin leer'})`,
  `  Estancia: ${r.nights === null ? 'noches sin leer' : contar(r.nights, 'noche', 'noches')}, ${personas(r)}`,
  `  Hora de llegada: ${r.eta ?? 'no la ha dicho'}`,
  `  Pendiente de cobro: ${dinero(r.balanceDue)}`,
  `  Reserva: ${r.bookingReference}`,
].join('\n'));

const total = dia.arrivals.length;

return [{ json: {
  asunto: `Llegadas de mañana (${fecha}): ${total}`,
  texto: total
    ? `Buenos días:\n\nMañana, ${fecha}, tenemos ${contar(total, 'llegada', 'llegadas')}.\n\n${fichas.join('\n\n')}`
    : `Buenos días:\n\nMañana, ${fecha}, no hay llegadas.`,
} }];
```

Este código no adivina nada. Si falta un dato, lo dice. Y si no llega nadie, también escribe, así sabes que el flujo se ha ejecutado.

## Paso 5: envía el email a recepción

Añade un nodo **Send Email** (o Gmail, u Outlook) y rellena:

- **To Email:** la dirección de recepción
- **Subject:** `{{ $json.asunto }}`
- **Email Format:** texto, no HTML, para que se respeten los saltos de línea
- **Text:** `{{ $json.texto }}`

### El email que recibirás

Los huéspedes son inventados:

**Asunto:** Llegadas de mañana (15/01/2027): 3

```text [Email de ejemplo]
Buenos días:

Mañana, 15/01/2027, tenemos 3 llegadas.

Berg, Emma
  Habitación: 201 (Doble estándar)
  Estancia: 5 noches, 1 adulto
  Hora de llegada: 17:00
  Pendiente de cobro: 342,78 EUR
  Reserva: EJEMPLO-1031

Marino, Onur
  Habitación: 104 (Individual)
  Estancia: 2 noches, 1 adulto
  Hora de llegada: no la ha dicho
  Pendiente de cobro: 0,00 EUR
  Reserva: EJEMPLO-1036

Vidal, Clara
  Habitación: FALTA ASIGNAR (Familiar)
  Estancia: 3 noches, 2 adultos, 1 niño
  Hora de llegada: 23:00
  Pendiente de cobro: 96,00 EUR
  Reserva: EJEMPLO-1042
```

Con esa lista, a las siete y cinco ya sabes tres cosas: hay que asignar la habitación de Clara, llamar a Onur para saber a qué hora viene y dejar a alguien pendiente a las once de la noche.

## Prueba el flujo antes de publicarlo

1. Pon tu propia dirección en **To Email**.
2. Pulsa **Execute workflow**.
3. Abre **Listados del día > Llegadas** con la fecha de mañana y compara: mismo número de llegadas, mismas habitaciones, mismos importes.
4. Prueba un día sin llegadas: escribe una fecha fija en el parámetro `date`.
5. Vuelve a poner la expresión, cambia la dirección por la de recepción y publica el flujo. En versiones anteriores de n8n es un interruptor llamado **Active**.

Hemos escrito el flujo a partir de la documentación de la API y de n8n, pero no lo hemos ejecutado en una instalación real de n8n. No te saltes esta prueba.

## Errores y qué vigilar

- **401.** La clave está mal copiada, ha caducado o se ha revocado. Crea otra y actualiza la credencial.
- **403 con `permission_denied`.** A la clave le falta `reservations.view`. Revisa el rol de la persona que la creó.
- **409 con `lh_not_connected`.** Falta conectar Little Hotelier en **Credenciales**.
- **423 con `lh_frozen`.** El acceso a Little Hotelier está en pausa tras inicios de sesión fallidos. Arréglalo en Hotelier Tools antes de volver a ejecutar el flujo.
- **502 con `lh_unavailable`.** Little Hotelier no ha respondido. Suele ser pasajero: vuelve a ejecutar el flujo dentro de un rato.
- **Cero llegadas en un día lleno.** Mira qué fecha se ha enviado en `date` y qué zona horaria tiene el flujo.

Crea un segundo flujo que empiece con **Error Trigger** y te escriba, y elígelo como flujo de error en los ajustes del primero.

## Mejoras sencillas y sin riesgo

- **Una segunda pasada por la tarde.** Una reserva que entra a mediodía para mañana no estaba en el email de las siete. Añade otra hora al Schedule Trigger, por ejemplo las 20:00.
- **Las salidas.** Están en la misma respuesta, en `data.departures`. En [las tres recetas de n8n para recepción](/blog/n8n-little-hotelier-api-mcp-connect) tienes el código para saldos pendientes y salidas sin factura.
- **Otro canal.** Cambia Send Email por el nodo de mensajería que lea tu equipo. El texto es el mismo.

Mantén el flujo en solo lectura. Escribir a un huésped o cambiar una reserva son decisiones de una persona. Y como el email lleva nombres e importes, envíalo solo a direcciones del hotel.

::callout{type="info" title="Herramienta independiente"}
Hotelier Tools no está afiliado a SiteMinder, a Little Hotelier ni a n8n, ni cuenta con su respaldo. No hay un nodo oficial para n8n: este flujo usa el nodo HTTP Request normal. El portal para desarrolladores está en alfa y puede cambiar.
::

Puedes empezar con Hotelier Tools **gratis, sin tarjeta**: [crea tu cuenta](https://dashboard.hotelier.tools/register) o mira antes la [demo abierta](https://demo.hotelier.tools), que no pide registro.

## Resumen

- Cuatro nodos: Schedule Trigger, HTTP Request, Code y Send Email.
- La llamada es `GET /api/v1/daily/day` con la fecha de mañana, y las llegadas están en `data.arrivals`.
- Usa una clave de solo lectura, guardada en una credencial Header Auth.
- Pon la zona horaria del flujo. Sin ella, «mañana» puede ser otro día.
- Manda el email aunque haya cero llegadas, y crea un flujo de error que te avise.
- Compara el primer email con **Listados del día** antes de publicarlo.
