---
title: "Autenticación de la API de Hotelier Tools: crea, guarda y rota una clave de API (con curl, Node y Python)"
seoTitle: "Autenticación y claves de API de Hotelier Tools (2026)"
description: "Crea una clave de API htk_, envíala como token Bearer, guárdala con seguridad, rótala y gestiona los errores 401 y 403. Ejemplos en curl, Node.js y Python."
date: 2026-11-26
category: api
tags: [api, autenticación, clave de api, token bearer, little hotelier, seguridad, desarrolladores]
keywords: [clave api hotelier tools, clave api little hotelier, autenticación api hotel, token bearer api hotel, clave api htk, autenticación api little hotelier, seguridad api hotel, rotar clave api hotel]
feature: api-mcp
demoPath: /developer/api-keys
cover: /images/blog/demo/en/api-keys.webp
coverAlt: "Página de claves de API en Hotelier Tools con el formulario para generar una clave nueva, un campo de nombre, el botón Generar clave y una clave activa con un botón Revocar"
faq:
  - q: "¿Cómo obtengo una clave de API de Hotelier Tools?"
    a: "Inicia sesión, conecta Little Hotelier en Credenciales si aún no lo has hecho y abre Developer, API & MCP, API Keys. Escribe un nombre, pulsa Generar clave y copia la clave al instante. Empieza por htk_ y solo se muestra una vez."
  - q: "¿Cuántas claves de API puedo tener?"
    a: "Hasta 10 por cuenta. Da a cada herramienta su propia clave, como n8n-prod o claude-code-portatil, para poder revocar una sin romper las demás."
  - q: "¿Qué significa una respuesta 401?"
    a: "La clave falta, está mal escrita, revocada o es inválida por otro motivo. Solo el 401 significa eso. Un 403 significa que la clave funciona, pero tu rol no tiene el permiso que necesita la llamada."
  - q: "¿Puede una clave de API acceder a dos alojamientos?"
    a: "No. Una clave está ligada a un alojamiento. Enviar la clave de otro alojamiento devuelve 409 account_mismatch, y no se envía ninguna cabecera de alojamiento."
  - q: "¿Cómo roto una clave sin interrupciones?"
    a: "Crea primero la clave nueva, cambia tus scripts o flujos a ella, haz una llamada correcta y luego revoca la clave antigua en la página de claves de API. Si revocas primero, se detiene toda tarea que todavía la use."
---

Cada llamada a la REST API de Hotelier Tools, y cada conexión MCP que usa una clave, empieza con lo mismo: un token Bearer que empieza por `htk_`. Esta guía explica cómo crear uno, dónde guardarlo, cómo rotarlo y qué significan los errores de autenticación. Los ejemplos usan curl, Node.js y Python para que copies el que encaje con tu tecnología.

Para ver la lista completa de endpoints, lee la [referencia de la REST API](/blog/hotelier-tools-openapi-rest-api-reference). Para la primera llamada de lectura real, consulta [listar reservas con código](/blog/hotel-api-list-reservations-code).

## Qué puede y qué no puede hacer la clave

Una clave está ligada a tres cosas:

1. **Un alojamiento.** Nunca envías un ID de alojamiento. Una clave de otro alojamiento devuelve `409 account_mismatch`.
2. **Una persona.** La clave actúa como el usuario que la creó, con el rol **actual** de ese usuario. Si más tarde le bajas el rol, la clave también pierde esos permisos.
3. **Solo sus permisos.** Una clave de recepción no puede emitir facturas si recepción no puede hacerlo. La especificación marca cada operación con el permiso que necesita, como `reservations.view`, `reservations.edit` o `invoicing.issue`.

Dos consecuencias importan en la práctica. Si un miembro del equipo se va, sus claves dejan de funcionar en la siguiente petición. Y una clave nunca es más poderosa que el acceso que hay detrás.

## Paso 1: crea la clave

1. Abre **Developer, API & MCP, API Keys** (`/developer/api-keys`).
2. Ponle el nombre del lugar donde va a vivir, por ejemplo `n8n-production` o `cursor-laptop`.
3. Pulsa **Generar clave** y copia el valor de inmediato. Se muestra una sola vez.

::screenshot{src="/images/blog/demo/en/api-keys.webp" alt="Página de claves de API en Hotelier Tools: el formulario para generar una clave nueva con un campo de nombre, el botón Generar clave y una clave activa con un botón Revocar" caption="Una clave por herramienta: cuando se retira una herramienta, revocas solo su clave." path="/developer/api-keys"}
::

## Paso 2: mantenla fuera de tu código

Nunca pegues una clave en un archivo que vaya a Git. Guárdala como variable de entorno y léela en tiempo de ejecución.

```bash [macOS / Linux]
echo 'export HT_API_KEY="htk_YOUR_KEY"' >> ~/.zshrc   # or ~/.bashrc, then open a new terminal
```

```powershell [Windows PowerShell]
setx HT_API_KEY "htk_YOUR_KEY"   # then open a new terminal
```

Para un archivo `.env` usado por un proyecto de Node o Python, añade el archivo a `.gitignore` antes de crearlo:

```bash [.env]
HT_API_KEY=htk_YOUR_KEY
```

## Paso 3: envíala como token Bearer

La cabecera es la misma en todos los lenguajes: `Authorization: Bearer htk_...`. Aquí tienes primero una llamada de solo lectura al chequeo de estado público, que no necesita clave, y después una llamada autenticada a `GET /account/context`, que te dice como quién actúa la clave.

```bash [curl]
# Public: no key needed
curl -s https://dashboard.hotelier.tools/api/v1/health

# Authenticated: who does this key act as?
curl -s https://dashboard.hotelier.tools/api/v1/account/context \
  -H "Authorization: Bearer $HT_API_KEY"
```

```js [Node.js 22+]
const res = await fetch("https://dashboard.hotelier.tools/api/v1/account/context", {
  headers: { Authorization: `Bearer ${process.env.HT_API_KEY}` }
});
const body = await res.json();
if (!res.ok) {
  console.error(res.status, body.data?.code ?? "", body.statusMessage);
  process.exit(1);
}
console.log(JSON.stringify(body, null, 2));
```

```python [Python 3.11+]
import os, json, urllib.request, urllib.error

req = urllib.request.Request(
    "https://dashboard.hotelier.tools/api/v1/account/context",
    headers={"Authorization": f"Bearer {os.environ['HT_API_KEY']}"},
)
try:
    with urllib.request.urlopen(req, timeout=15) as r:
        print(json.dumps(json.load(r), indent=2))
except urllib.error.HTTPError as e:
    print(e.code, e.read().decode())
```

Solo `GET /health`, `GET /openapi.json` y `GET /methods` son públicos. Todo lo demás necesita la cabecera.

## Cómo leer los errores de autenticación

| Estado | Qué significa | Qué hacer |
|---|---|---|
| 401 | Clave ausente, mal escrita, revocada o inválida | Comprueba que la variable está definida en el entorno que ejecuta el código y compara los primeros caracteres. Crea una clave nueva si hace falta. |
| 403 | La clave funciona, pero tu rol no tiene el permiso (`permission_denied`, con `data.permission`) | Pide al propietario que cambie tu rol, o usa una clave de alguien con ese permiso. |
| 409 | `account_mismatch`: la clave pertenece a otro alojamiento | Usa la clave creada en el alojamiento al que llamas. |
| 423 | El inicio de sesión de Little Hotelier está en pausa tras accesos fallidos (`lh_frozen`) | No se intentó nada. Corrige el acceso de Little Hotelier en Credenciales antes de reintentar. |

Lee siempre `data.code` en lugar de la frase, porque la frase puede cambiar entre versiones.

## Rotar una clave con seguridad

Rota las claves cuando alguien se va, cuando una clave pueda haberse filtrado o una vez al año como rutina. El orden seguro es:

1. Genera una clave nueva con un nombre claro, como `n8n-production-2027`.
2. Actualiza tu variable de entorno, la credencial del flujo o el archivo `.mcp.json` para usarla.
3. Haz una llamada inofensiva, como la petición a `/account/context` de arriba, y comprueba que devuelve 200.
4. Revoca la clave antigua en la página de claves de API.

Si revocas primero, se rompen todos los scripts que aún usan el valor antiguo, y te enterarás por una ejecución fallida.

## Si una clave se filtra

1. Revócala en `/developer/api-keys` de inmediato. La revocación surte efecto en la siguiente petición.
2. Revisa el registro de auditoría del equipo por si hay llamadas que no esperabas.
3. Crea una sustituta y actualiza todos los lugares que usaban la anterior.

No esperes a confirmar la filtración para revocar. Revocar una clave te cuesta unos minutos de configuración. Una clave activa en un repositorio público puede usarla cualquiera.

::callout{type="warning" title="No des una clave a una app de IA pública o compartida"}
Una clave permite a quien la tenga actuar sobre tu alojamiento con tus permisos. Usa una clave por cada herramienta de confianza y desactiva los permisos de escritura en cualquier herramienta que solo necesite leer.
::

## Resumen

- Una clave `htk_` por herramienta, ligada a un alojamiento y a la persona que la creó.
- Guárdala en una variable de entorno o en un almacén de secretos, nunca en Git.
- Envíala como `Authorization: Bearer`; un 401 significa que la clave en sí es incorrecta, un 403 que lo es el rol.
- Rota así: crea primero, cambia después, revoca al final.

Siguiente: [lista tus reservas con código](/blog/hotel-api-list-reservations-code), o lee [la guía de límites de peticiones y reintentos](/blog/hotel-api-rate-limits-retries-errors).
