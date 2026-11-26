---
title: "Límites de peticiones y reintentos en la API de hotel: gestiona 429, 502 y create_uncertain sin duplicar reservas"
seoTitle: "Límites y reintentos de la API de hotel: 429 y 502 (2026)"
description: "La API de Hotelier Tools permite 100 peticiones por minuto por IP. Lee las cabeceras, espera ante un 429 y reintenta con seguridad tras create_uncertain."
date: 2026-11-26
category: api
tags: [api, límite de peticiones, reintentos, errores, fiabilidad, little hotelier, código]
keywords: [límite peticiones api hotel, límite api little hotelier, api 429 retry after, lógica de reintentos api hotel, create_uncertain api reservas, gestión de errores api hotel, api reservas idempotente, límite hotelier tools]
feature: api-mcp
demoPath: /developer/rest-api
cover: /images/blog/demo/en/rest-api-reference.webp
coverAlt: "Página de referencia de la REST API en Hotelier Tools con la tabla de grupos de endpoints y ejemplos de código para la gestión de errores"
faq:
  - q: "¿Cuál es el límite de peticiones de la API de Hotelier Tools?"
    a: "100 peticiones por minuto por dirección IP. Cada respuesta incluye las cabeceras X-RateLimit-Limit, X-RateLimit-Remaining y X-RateLimit-Reset. Un 429 incluye además Retry-After."
  - q: "¿Qué debo hacer cuando recibo un 429?"
    a: "Espera el número de segundos indicado en Retry-After y reintenta. No reintentes de inmediato en un bucle. Reduce el número de llamadas agrupándolas por ventana de fechas."
  - q: "¿Qué significa create_uncertain en POST /reservations?"
    a: "Un 502 con create_uncertain significa que Little Hotelier puede haber creado la reserva aunque la llamada fallara. Busca la reserva antes de enviar de nuevo la misma petición, o podrías crear un duplicado."
  - q: "¿Es seguro reintentar un POST fallido?"
    a: "No de forma automática. Las peticiones GET se pueden repetir sin problema. Un POST que crea o envía algo necesita una comprobación previa, como leer el resumen, la lista o la reserva."
  - q: "¿Qué significa una respuesta 423?"
    a: "El inicio de sesión de Little Hotelier está en pausa para el alojamiento tras varios accesos fallidos (lh_frozen). No se intentó nada, así que reintentar no servirá hasta que se corrija el acceso."
---

La mayoría de los errores de integración no tienen que ver con el camino feliz. Aparecen cuando la API dice "más despacio" o "no pude comunicarme con el otro sistema" en mitad de una tarea. Esta guía explica el límite de peticiones de Hotelier Tools, cómo esperar ante un 429 y cómo reintentar tras un 502 sin crear una segunda reserva.

Los ejemplos usan Node.js 22+. Para la tabla completa de errores, consulta la [referencia de la REST API](/blog/hotelier-tools-openapi-rest-api-reference).

## El límite

El límite es de **100 peticiones por minuto por dirección IP**. Las cabeceras te dicen dónde estás:

- `X-RateLimit-Limit`: tu techo para la ventana
- `X-RateLimit-Remaining`: llamadas que quedan
- `X-RateLimit-Reset`: cuándo se reinicia la ventana

Si lo superas, recibes `429`, con `Retry-After` en segundos. El límite es por IP, así que un servidor que ejecuta diez scripts desde una misma dirección comparte un único presupuesto.

## Lee las cabeceras en cada llamada

```js [rate-aware-fetch.mjs]
export async function apiFetch(path, options = {}) {
  const res = await fetch(`https://dashboard.hotelier.tools/api/v1${path}`, {
    ...options,
    headers: { Authorization: `Bearer ${process.env.HT_API_KEY}`, ...options.headers },
  });
  const remaining = Number(res.headers.get("X-RateLimit-Remaining"));
  if (Number.isFinite(remaining) && remaining < 10) {
    console.warn(`Only ${remaining} calls left this minute`);
  }
  return res;
}
```

## Espera ante un 429

Usa `Retry-After` cuando esté presente y recurre a un retroceso exponencial cuando no lo esté. Limita el número de intentos para que una tarea rota se detenga en lugar de girar sin fin.

```js [backoff.mjs]
export async function withBackoff(fn, { maxAttempts = 5 } = {}) {
  for (let attempt = 1; ; attempt++) {
    const res = await fn();
    if (res.status !== 429 && res.status !== 502 && res.status !== 503) return res;
    if (attempt >= maxAttempts) throw new Error(`Gave up after ${attempt} attempts: ${res.status}`);

    const retryAfter = Number(res.headers.get("Retry-After"));
    const waitSeconds = Number.isFinite(retryAfter) && retryAfter > 0
      ? retryAfter
      : Math.min(60, 2 ** attempt);
    console.warn(`${res.status}, waiting ${waitSeconds}s (attempt ${attempt})`);
    await new Promise((r) => setTimeout(r, waitSeconds * 1000));
  }
}
```

Usa este envoltorio solo para lecturas. Reintentar una lectura es seguro. Reintentar una escritura requiere las comprobaciones de abajo.

## Reintentar con seguridad: GET frente a POST

| Tipo de llamada | ¿Se puede repetir? | Qué hacer antes de reintentar |
|---|---|---|
| `GET` (listas, lecturas, descargas) | Sí | Reintenta con espera creciente |
| `POST` que crea algo (`/reservations`, facturas, enlaces de pago) | No a ciegas | Busca primero el objeto |
| `POST` que envía (correos, mensajes a huéspedes, presentaciones) | No | Revisa el registro o la bandeja de salida antes de reenviar |
| `POST /price-recommendations/apply` y otras escrituras de precios | No | Lee el valor actual y el registro de precios |

## El peligroso: create_uncertain

Cuando `POST /reservations` devuelve `502` con `create_uncertain`, el servidor no pudo confirmar si Little Hotelier creó la reserva. Puede que exista. Enviar de nuevo el mismo cuerpo puede crear un duplicado.

La secuencia segura:

1. Detente. No reenvíes la petición.
2. Busca la reserva con `GET /guests?query=` usando el nombre, el correo o el teléfono del huésped, o lista las reservas de la ventana de check-in.
3. Si la encuentras, anota el ID y continúa.
4. Si no la encuentras tras una breve espera, créala una vez más y registra ambos intentos.

```js [create-reservation-safely.mjs]
async function createReservationOnce(body, searchFn) {
  const res = await fetch("https://dashboard.hotelier.tools/api/v1/reservations", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.HT_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (res.ok) return data;

  if (res.status === 502 && data.data?.code === "create_uncertain") {
    const existing = await searchFn(body); // your lookup, using GET /guests or GET /reservations
    if (existing) return { recovered: true, existing };
    throw new Error("create_uncertain and no match found. Check Little Hotelier before retrying.");
  }
  throw new Error(`${res.status} ${data.data?.code ?? ""} ${data.statusMessage ?? ""}`);
}
```

## Otros códigos de estado que requieren otra respuesta

- **423 `lh_frozen`.** El inicio de sesión de Little Hotelier está en pausa para el alojamiento tras accesos fallidos. No se intentó nada. Reintentar en bucle puede alargar el bloqueo. Corrige el acceso en la página de Credenciales.
- **502 `lh_unavailable`.** Little Hotelier no respondió. La escritura no se realizó. Espera y reintenta, como con las lecturas.
- **503.** El servicio no puede hacerlo ahora, por ejemplo porque un proveedor de correo está caído. Reintenta más tarde.
- **402 o 403.** Plan o permiso. Reintentar no cambiará la respuesta.

## Diseñar tareas que se comporten bien

- **Reparte el trabajo.** Una tarea que hace 300 lecturas en un minuto chocará con el 429. Ejecútala por ventanas, como se describe en [listar reservas con código](/blog/hotel-api-list-reservations-code).
- **Registra cada escritura.** Guarda la petición, el estado de la respuesta y el código de datos. Lo necesitarás cuando aparezca `create_uncertain`.
- **Una tarea por propósito.** Un informe nocturno y un panel en vivo no necesitan compartir un mismo bucle.
- **Detente ante 401 y 403.** Son problemas de configuración. La espera creciente no los arreglará y solo los ocultará.

## Resumen

- 100 peticiones por minuto por IP. Lee `X-RateLimit-Remaining` y respeta `Retry-After`.
- Espera y reintenta las lecturas con libertad; comprueba antes de reintentar cualquier cosa que cree o envíe.
- `create_uncertain` significa buscar primero y decidir después. Nunca reenvíes a ciegas.
- 401, 402, 403 y 423 no se resuelven reintentando. Corrige la causa.

Relacionado: [autenticación y errores de clave](/blog/hotel-api-authentication-api-keys) y [facturas con la API](/blog/hotel-api-invoices-pdf-download).
