---
title: "Cómo listar las reservas de Little Hotelier mediante la API: ejemplos en curl, Node.js y Python"
seoTitle: "Listar reservas con la API de Hotelier Tools (código)"
description: "Lista reservas por fecha y estado, obtener una reserva y paginar periodos con mucha actividad con la API de Hotelier Tools en curl, Node.js y Python."
date: 2026-11-26
category: api
tags: [api, reservas, código, curl, node.js, python, little hotelier, rest]
keywords: [api reservas little hotelier, listar reservas api, ejemplo api reservas hotel, little hotelier api curl, little hotelier api node.js, reservas hotel python, endpoint reservas hotelier tools, obtener reserva por id api hotel]
feature: api-mcp
demoPath: /developer/rest-api
cover: /images/blog/demo/en/rest-api-reference.webp
coverAlt: "Página de referencia de la REST API en Hotelier Tools con los grupos de endpoints, el grupo Reservas y plantillas de código para cURL, JavaScript, Python y PowerShell"
faq:
  - q: "¿Cuál es el endpoint para listar reservas?"
    a: "GET https://dashboard.hotelier.tools/api/v1/reservations con los parámetros startDate, endDate y, opcionalmente, status y limit. Necesita el permiso reservations.view."
  - q: "¿Cuál es el máximo de reservas por llamada?"
    a: "100 por llamada. El valor por defecto es 50. Para obtener más, acota la ventana de fechas y vuelve a llamar, en lugar de pedir miles de golpe."
  - q: "¿Cómo obtengo una sola reserva?"
    a: "Llama a GET /reservations/{id} con el ID numérico o el UUID. Una reserva de otro alojamiento devuelve el mismo 404 que una que no existe."
  - q: "¿Por qué mi código muestra una estructura distinta a la de los ejemplos?"
    a: "El esquema Reservation se describe como uno cuya forma puede variar. Imprime la respuesta completa una vez, revisa los campos que necesitas y léelos por nombre, no por posición."
  - q: "¿Puedo filtrar las reservas por estado?"
    a: "Sí. El parámetro status acepta valores como confirmed, cancelled, checked_in, checked_out y no_show, tal como figuran en el esquema Reservation."
---

Listar reservas es la primera llamada que hace la mayoría de las integraciones: un informe diario, una hoja de cálculo, un panel o una automatización que comprueba quién llega mañana. Esta guía muestra la llamada `GET /reservations` con su ventana de fechas y su filtro de estado, la consulta de una sola reserva y una forma sencilla de paginar un periodo con mucha actividad. Los ejemplos están en curl, Node.js 22+ y Python 3.11+.

Antes de empezar, crea una clave como se describe en [autenticación de la API](/blog/hotel-api-authentication-api-keys). La clave necesita el permiso `reservations.view`.

## La petición

| Parámetro | Obligatorio | Notas |
|---|---|---|
| `startDate` | Sí, en la práctica | Inicio de la ventana, `YYYY-MM-DD` |
| `endDate` | Sí, en la práctica | Fin de la ventana, `YYYY-MM-DD` |
| `status` | No | `confirmed`, `cancelled`, `checked_in`, `checked_out` o `no_show` |
| `limit` | No | De 1 a 100, por defecto 50 |

Las fechas son la ventana de check-in que la API usa para la consulta. Elige una ventana que sepas explicar a un compañero, como "llegadas de la próxima semana", y mantenla corta.

La respuesta tiene un indicador `success`, un `count` y las filas en `data`. Lee el array desde `body.data`, no desde el nivel superior.

## curl

```bash [Terminal]
curl -s "https://dashboard.hotelier.tools/api/v1/reservations?startDate=2027-01-01&endDate=2027-01-07&status=confirmed&limit=100" \
  -H "Authorization: Bearer $HT_API_KEY"
```

Pasa la salida por `jq` si lo tienes, para leerla mientras averiguas su estructura:

```bash [Terminal]
curl -s "https://dashboard.hotelier.tools/api/v1/reservations?startDate=2027-01-01&endDate=2027-01-07&limit=5" \
  -H "Authorization: Bearer $HT_API_KEY" | jq .
```

## Node.js

Esta versión imprime un resumen legible y falla con claridad ante los errores, de modo que una clave rota no parezca "ninguna reserva".

```js [list-reservations.mjs]
const BASE = "https://dashboard.hotelier.tools/api/v1";

async function listReservations({ startDate, endDate, status, limit = 100 }) {
  const params = new URLSearchParams({ startDate, endDate, limit: String(limit) });
  if (status) params.set("status", status);

  const res = await fetch(`${BASE}/reservations?${params}`, {
    headers: { Authorization: `Bearer ${process.env.HT_API_KEY}` }
  });

  if (res.status === 429) {
    throw new Error(`Rate limited. Retry after ${res.headers.get("Retry-After")} s`);
  }
  const body = await res.json();
  if (!res.ok) {
    throw new Error(`${res.status} ${body.data?.code ?? ""} ${body.statusMessage ?? ""}`.trim());
  }
  return body;
}

const body = await listReservations({ startDate: "2027-01-01", endDate: "2027-01-07", status: "confirmed" });
// The first run: print the whole shape once, then pick the fields you need.
console.log(JSON.stringify(body, null, 2).slice(0, 2000));
```

## Python

```python [list_reservations.py]
import os, json, urllib.parse, urllib.request, urllib.error

BASE = "https://dashboard.hotelier.tools/api/v1"

def list_reservations(start_date, end_date, status=None, limit=100):
    params = {"startDate": start_date, "endDate": end_date, "limit": limit}
    if status:
        params["status"] = status
    url = f"{BASE}/reservations?{urllib.parse.urlencode(params)}"
    req = urllib.request.Request(url, headers={"Authorization": f"Bearer {os.environ['HT_API_KEY']}"})
    try:
        with urllib.request.urlopen(req, timeout=20) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        detail = json.loads(e.read() or b"{}")
        code = detail.get("data", {}).get("code", "")
        raise SystemExit(f"{e.code} {code} {detail.get('statusMessage', '')}")

if __name__ == "__main__":
    data = list_reservations("2027-01-01", "2027-01-07", status="confirmed")
    print(json.dumps(data, indent=2)[:2000])
```

## Obtener una reserva

Cuando tengas un ID de una lista, pide el registro completo. El ID puede ser el ID numérico o el UUID.

```bash [Terminal]
curl -s "https://dashboard.hotelier.tools/api/v1/reservations/{id}" \
  -H "Authorization: Bearer $HT_API_KEY"
```

## Paginar un periodo con mucha actividad

En esta guía no hay cursor que seguir, así que el patrón seguro es dividir el periodo en ventanas y mantener cada llamada por debajo del límite de 100 filas. Por ejemplo, una llamada por semana del año en lugar de una llamada para doce meses:

```js [weekly-windows.mjs]
function weeklyWindows(startIso, weeks) {
  const out = [];
  let d = new Date(startIso + "T00:00:00Z");
  for (let i = 0; i < weeks; i++) {
    const end = new Date(d);
    end.setUTCDate(end.getUTCDate() + 7);
    out.push({
      startDate: d.toISOString().slice(0, 10),
      endDate: end.toISOString().slice(0, 10),
    });
    d = end;
  }
  return out;
}

// Use with listReservations() from above; wait between calls to stay under 100 per minute.
for (const w of weeklyWindows("2027-01-01", 4)) {
  const body = await listReservations({ ...w, limit: 100 });
  console.log(w.startDate, "done");
}
```

Si una ventana devuelve exactamente 100 filas, divídela por la mitad y vuelve a llamar. Así te mantienes muy por debajo del límite descrito en [límites de peticiones y reintentos](/blog/hotel-api-rate-limits-retries-errors).

## Comprobar los datos obtenidos

- Imprime una respuesta completa antes de escribir cualquier código de análisis. Las filas están en `body.data`. El esquema Reservation está documentado como uno cuya forma puede variar.
- Compara los totales con el calendario de Little Hotelier de un día que conozcas bien. Las diferencias suelen venir de la ventana de fechas, no de la API.
- Trata `cancelled` y `no_show` como estados propios en los informes. No los cuentes como reservas.

## Siguientes pasos

- Lee precios y tipos de habitación para la misma ventana: [precios, tipos de habitación y disponibilidad](/blog/hotel-api-prices-room-types-availability).
- Automatiza una lista diaria de llegadas sin escribir código: [el flujo de n8n de llegadas diarias](/blog/n8n-daily-arrivals-email-little-hotelier).

## Resumen

- `GET /reservations` con `startDate`, `endDate`, y opcionalmente `status` y `limit` hasta 100.
- Imprime la estructura completa una vez y después lee los campos por nombre.
- Divide los periodos largos en ventanas; nunca encadenes llamadas sin una pausa.
- Los errores traen `data.code`. Lee eso, no la frase.
