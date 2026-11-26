---
title: "API de hotel: lee precios, tipos de habitación y disponibilidad por fecha (con código) y qué no escribir"
seoTitle: "API de hotel: precios, habitaciones y disponibilidad (2026)"
description: "Lee precios, inventario y tipos de habitación de un rango de fechas con la API de Hotelier Tools (curl, JavaScript) y qué escrituras cambian los precios."
date: 2026-11-26
category: api
tags: [api, precios, disponibilidad, tipos de habitación, inventario, código, little hotelier]
keywords: [api disponibilidad hotel, api tipos de habitación hotel, api precios little hotelier, api inventario hotel, comprobar disponibilidad hotel código, ejemplo api tarifas hotel, endpoint precios hotelier tools, api precios hotel solo lectura]
feature: api-mcp
demoPath: /developer/rest-api
cover: /images/blog/demo/en/rest-api-reference.webp
coverAlt: "Referencia de la REST API en Hotelier Tools con los grupos de endpoints Precios, Pricing y Precios de la competencia, y plantillas de código debajo"
faq:
  - q: "¿Qué endpoint me da precios e inventario?"
    a: "GET /prices con startDate y endDate. Ambos parámetros son obligatorios, y la llamada devuelve precios e inventario de ese rango."
  - q: "¿Cómo listo los tipos de habitación?"
    a: "GET /room-types con un parámetro startDate. Devuelve los tipos de habitación y su inventario desde esa fecha."
  - q: "¿Puede la API decirle a un huésped si hay habitaciones libres?"
    a: "Sí, a través de los mismos datos que muestra tu calendario. Úsala para comprobaciones internas, un panel o un agente que responda preguntas del personal. Para las reservas de huéspedes usa el motor de reservas de Little Hotelier."
  - q: "¿Qué llamadas de precios cambian lo que pagan los huéspedes?"
    a: "POST /price-recommendations/apply y otras rutas de aplicar o escribir bajo pricing cambian los precios en vivo. Lee la recomendación y el registro antes de aplicar nada, y nunca lo ejecutes desde un bucle."
  - q: "¿Necesito permisos especiales para leer precios?"
    a: "GET /prices necesita pricing.view. GET /room-types necesita reservations.view. Una clave sin el permiso recibe un 403 con data.code permission_denied, así que revisa la entrada x-permission de cada operación."
---

Los precios, el inventario y los tipos de habitación responden a las preguntas que más se hacen los equipos de hotel: qué hay libre el próximo fin de semana, qué cobramos en marzo y qué tipos de habitación están cerca de agotarse. Esta guía muestra las llamadas de lectura para esas preguntas, cómo hacerlas con seguridad y qué llamadas de precios pueden cambiar lo que pagan los huéspedes. Los endpoints de lectura no cambian nada. Los de escritura, sí.

Para la autenticación, lee primero [la guía de autenticación de la API](/blog/hotel-api-authentication-api-keys). Los ejemplos usan `$HT_API_KEY`.

## Leer precios e inventario de un rango

`GET /prices` necesita tanto `startDate` como `endDate`. Mantén la ventana corta, como mucho unas semanas, para que las respuestas sean fáciles de leer.

```bash [curl]
curl -s "https://dashboard.hotelier.tools/api/v1/prices?startDate=2027-02-01&endDate=2027-02-14" \
  -H "Authorization: Bearer $HT_API_KEY"
```

```js [Node.js 22+]
const params = new URLSearchParams({ startDate: "2027-02-01", endDate: "2027-02-14" });
const res = await fetch(`https://dashboard.hotelier.tools/api/v1/prices?${params}`, {
  headers: { Authorization: `Bearer ${process.env.HT_API_KEY}` }
});
const body = await res.json();
if (!res.ok) throw new Error(`${res.status} ${body.data?.code ?? ""}`);
console.log(JSON.stringify(body, null, 2).slice(0, 2000));
```

Imprime una respuesta antes de escribir código de análisis. Los nombres de campo de precios e inventario están definidos en los tipos de datos de la especificación, así que compruébalos en el OpenAPI JSON en lugar de adivinarlos.

## Listar tipos de habitación

Los tipos de habitación te dan los nombres y la estructura de inventario a la que se refieren los precios. Llámalos una vez por ejecución y guarda el resultado en caché, ya que cambian pocas veces.

```python [room_types.py]
import os, json, urllib.parse, urllib.request

params = urllib.parse.urlencode({"startDate": "2027-02-01"})
req = urllib.request.Request(
    f"https://dashboard.hotelier.tools/api/v1/room-types?{params}",
    headers={"Authorization": f"Bearer {os.environ['HT_API_KEY']}"},
)
with urllib.request.urlopen(req, timeout=20) as r:
    print(json.dumps(json.load(r), indent=2)[:2000])
```

## Una comprobación de disponibilidad sencilla

"¿Tenemos hueco en estas fechas?" suele ser en realidad dos preguntas: qué tipos de habitación existen y cuál es su inventario cada noche. Únelos en tu código:

```js [availability-check.mjs]
const KEY = process.env.HT_API_KEY;
const H = { Authorization: `Bearer ${KEY}` };
const BASE = "https://dashboard.hotelier.tools/api/v1";

async function get(path, query) {
  const res = await fetch(`${BASE}${path}?${new URLSearchParams(query)}`, { headers: H });
  const body = await res.json();
  if (!res.ok) throw new Error(`${path} ${res.status} ${body.data?.code ?? ""}`);
  return body;
}

const [rooms, prices] = await Promise.all([
  get("/room-types", { startDate: "2027-02-01" }),
  get("/prices", { startDate: "2027-02-01", endDate: "2027-02-03" }),
]);

// Inspect both bodies once, then map room type IDs to the inventory rows you need.
console.log("room types:", JSON.stringify(rooms).slice(0, 500));
console.log("prices:", JSON.stringify(prices).slice(0, 500));
```

Dos llamadas en paralelo no son problema. No llames al endpoint de precios una vez por noche, porque multiplicas tus peticiones frente al límite.

## Las llamadas de escritura: cambian precios reales

Leer es seguro. Estas llamadas cambian lo que ven o pagan los huéspedes, así que trata cada una como un cambio en producción:

- `POST /price-recommendations/apply` aplica en Little Hotelier los precios sugeridos. Necesita `pricing.apply` y acepta una lista de `updates` o una `window`, nunca ambas.
- Otras llamadas bajo `pricing` y `price-recommendations` escriben reglas o precios.
- Los cierres de venta y los cambios de canal, y los enlaces de pago, también llegan a los huéspedes o a las OTA.

Antes de cualquier escritura:

1. Lee la recomendación o el valor actual y guárdalo.
2. Consulta el endpoint del registro de precios para ver el antes y el después.
3. Aplica un solo elemento, no una lista, y comprueba el resultado.
4. Deja las opciones `force` y "aplicar todo" para que las use una persona tras leer la advertencia.

::callout{type="warning" title="Automatización y precios"}
Un script que vuelve a aplicar precios recomendados cada hora puede deshacer una decisión manual durante la noche. Ejecuta las escrituras de precios solo a petición de una persona, o desde un flujo con un paso de aprobación claro, y guarda un registro de cada cambio.
::

## Datos de la competencia y de los canales

La misma clave puede leer precios de la competencia y recomendaciones de precios, lo que resulta útil para una comparación semanal. Los datos detrás de esos endpoints provienen de las funciones de scraping y pricing del panel, así que revisa la fecha de actualización de cada respuesta antes de usarla para fijar un precio. Lee la [guía de precios dinámicos](/blog/dynamic-pricing-little-hotelier) para saber cómo se generan las recomendaciones.

## Resumen

- `GET /prices` necesita `startDate` y `endDate`; `GET /room-types` necesita `startDate`.
- Combina unas pocas llamadas en paralelo en lugar de una llamada por noche.
- Imprime una respuesta y después asigna los campos por nombre según la especificación.
- Las escrituras de precios cambian lo que pagan los huéspedes. Lee, guarda, aplica uno, comprueba.

Relacionado: [listar reservas con código](/blog/hotel-api-list-reservations-code) y [límites de peticiones y reintentos](/blog/hotel-api-rate-limits-retries-errors).
