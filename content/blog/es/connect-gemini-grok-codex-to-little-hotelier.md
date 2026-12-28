---
title: "Conecta Gemini, Grok o Codex con Little Hotelier: qué permite cada uno y cómo se hace"
seoTitle: "Conectar Gemini, Grok o Codex con Little Hotelier (MCP)"
description: "Conecta Codex, Grok o Antigravity (Google) con tu hotel en Little Hotelier: qué admite cada app, los pasos, el acceso de solo lectura y los límites."
date: 2026-12-28
category: ai
tags: [gemini, grok, codex, antigravity, mcp, little hotelier]
keywords: [conectar gemini con little hotelier, conectar grok con little hotelier, codex little hotelier, antigravity mcp, grok conector personalizado, codex mcp, gemini mcp hotel, servidor mcp little hotelier]
feature: api-mcp
demoPath: /developer/mcp-setup
cover: /images/blog/demo/es/developer-portal.webp
coverAlt: "Portal para desarrolladores de Hotelier Tools con cuatro tarjetas: API REST y Swagger, Configurar MCP, Claves de API y Métodos de LH, y debajo el apartado Autenticación"
faq:
  - q: "¿Puedo conectar la app de Gemini con Little Hotelier desde España?"
    a: "Todavía no. A 26 de diciembre de 2026, la ayuda de Google dice que las apps personalizadas de Gemini piden estar en Estados Unidos, ser mayor de edad, usar una cuenta personal de Google y tener el historial activado, y que solo funcionan en inglés. La vía de Google que sí incluye España es Antigravity."
  - q: "¿Sigue sirviendo Gemini CLI?"
    a: "Solo para algunos. Desde el 18 de junio de 2026, Google ya no atiende en Gemini CLI a las cuentas gratuitas ni a Google AI Pro y Ultra: las ha pasado a Antigravity CLI. Gemini CLI queda para licencias de empresa de Gemini Code Assist y para claves de pago."
  - q: "¿Habéis probado estas conexiones?"
    a: "Una sí: el 26 de diciembre de 2026 conectamos Grok en la terminal, con una clave, a la demo pública y contestó quién llegaba y quién debía dinero. Codex, Antigravity, grok.com y el inicio de sesión en el navegador no los hemos probado: esos pasos salen de la documentación oficial de cada empresa."
  - q: "¿Pueden Grok o Codex cambiar mis reservas de Little Hotelier?"
    a: "Con Acceso completo, sí: notas, check-in, precios y más, y el cambio se hace en cuanto la IA llama a la herramienta. Con Solo lectura, no. Devolver dinero, emitir facturas, crear enlaces de pago y enviar el informe del INE están bloqueados por defecto para cualquier IA externa."
  - q: "¿Es una integración oficial de Little Hotelier, Google, Grok u OpenAI?"
    a: "No. Hotelier Tools es un producto independiente, sin relación con ninguna de esas empresas. Usa MCP, un estándar abierto que esas apps admiten para conectar servidores de otros."
---

Sí, puedes preguntar por las reservas de tu hotel en Little Hotelier desde Codex, desde Grok y desde Antigravity, la herramienta de Google que usa Gemini. La conexión pasa por Hotelier Tools: le das a tu IA la dirección `https://dashboard.hotelier.tools/api/mcp`, inicias sesión y marcas **Solo lectura**. La excepción es la app de Gemini, la del móvil y gemini.google.com: Google solo deja añadir servidores propios en Estados Unidos y en inglés.

Hace falta ese paso intermedio porque Little Hotelier no ofrece un servidor MCP propio (a fecha de octubre de 2026). Si MCP te suena a matrícula de coche, lee antes [qué es un servidor MCP](/blog/what-is-mcp-server-hotels) y vuelve.

::callout{type="info" title="Lo que hemos comprobado y lo que no"}
El 26 de diciembre de 2026 leímos la documentación oficial de Google, de Grok y de OpenAI, y la comparamos con lo que admite nuestro servidor. Ese mismo día conectamos **Grok en la terminal, con una clave,** a nuestra demo pública: le preguntamos quién llegaba y quién debía dinero, y contestó en unos 25 segundos. **Codex, Antigravity, grok.com y el inicio de sesión en el navegador no los hemos probado.** Los nombres de los menús van en inglés, como en esa documentación, y pueden cambiar.
::

## Qué cambia en recepción

Sin conexión, el trabajo lo haces tú. Abres Little Hotelier, miras las llegadas, entras en cada reserva para ver el saldo y la habitación y, si quieres ayuda de la IA, copias la lista y la pegas en el chat. Diez minutos después alguien reserva y tu lista ya es historia.

Con la conexión, la IA pide ella misma esos datos cuando preguntas. No exportas nada ni pegas nada, y la respuesta sale de Little Hotelier, con unos minutos de retraso como mucho en los listados del día.

## ¿Qué IA te conviene?

| App | Qué plan pide, según su documentación | ¿Pregunta antes de cambiar algo? |
|---|---|---|
| **Codex** (app de escritorio de ChatGPT, terminal o editor) | Terminal y editor, desde Plus. En la app de escritorio también Free y Go, a medida que se activa | Depende de cómo lo configures |
| **Grok** en grok.com | Todos los usuarios. En Business y Enterprise, lo añade antes un administrador | La página de conectores no lo explica |
| **Grok** en la terminal | La página de MCP no lo indica | Por defecto, un filtro automático decide qué deja pasar |
| **Antigravity** (Google) | Tiene plan gratuito y de pago. España está en su lista de países | Sí, por defecto |
| **Gemini CLI** | Licencias de empresa o claves de pago | Sí, por defecto |
| **App de Gemini** | Estados Unidos, inglés y cuenta personal | Sí, según Google |

Fuentes, consultadas el 26 de diciembre de 2026: [planes de Codex](https://learn.chatgpt.com/docs/pricing), [conectores de Grok](https://docs.grok.com/grok/connectors), [permisos de Grok en la terminal](https://docs.grok.com/build/features/permissions), [MCP en Antigravity](https://antigravity.google/docs/mcp), [Gemini CLI](https://github.com/google-gemini/gemini-cli) y [apps personalizadas de Gemini](https://support.google.com/gemini/answer/17209137?hl=en).

En corto:

- **Ya usas Grok en el navegador:** su camino es el más breve, un formulario y una dirección.
- **Ya usas la app de escritorio de ChatGPT:** prueba Codex desde sus ajustes, sin terminal.
- **Usas Gemini o prefieres quedarte en Google:** Antigravity, en el ordenador.
- **No tienes preferencia:** empieza por Claude o ChatGPT. Codex y Antigravity nacieron para programadores, y a veces se nota.

## Antes de empezar

### La dirección del servidor

Necesitas tres cosas:

1. **Little Hotelier conectado** en Hotelier Tools, en **Credenciales** (`/credentials`).
2. **Un usuario con acceso a la API.** De serie lo tienen el propietario, el administrador y el responsable. Recepción no.
3. **La dirección del servidor**, igual para todas las apps: `https://dashboard.hotelier.tools/api/mcp`

También la tienes en el menú, en **API y MCP → Configurar MCP** (`/developer/mcp-setup`). La conexión MCP está en beta.

### Solo lectura y caducidad

La primera vez que tu IA se conecta, se abre en el navegador una página de Hotelier Tools: **Autorizar acceso MCP**. Es la pantalla más importante de todo el proceso.

1. Inicia sesión con tu usuario de Hotelier Tools.
2. Si tienes varios alojamientos, elige uno en **Propiedad**. Cada conexión sirve para uno solo.
3. En **Qué puede hacer**, marca **Solo lectura**. Ojo: viene marcado **Acceso completo**.
4. En **Caduca a los**, elige 30, 90, 180 o 365 días.
5. Pulsa **Permitir acceso**.

¿Por qué tanta insistencia con Solo lectura? Dentro del panel de Hotelier Tools, cada cambio que propone la IA espera tu clic. Fuera del panel no existe esa tarjeta: si Grok o Codex llaman a una herramienta que escribe, se ejecuta. El único freno es la pregunta que te haga tu propia app, y en la tabla ya has visto que no todas preguntan igual.

Dos detalles. Solo lectura limita esta conexión, no tu usuario de Little Hotelier. Y no se cambia después: si más adelante quieres Acceso completo, creas otra conexión.

### Iniciar sesión o usar una clave

Lo más cómodo es iniciar sesión en el navegador. La otra vía es una clave de API: sirve cuando la app no consigue abrir o cerrar bien esa ventana, y es la que hemos probado con Grok.

1. Abre **API y MCP → Claves API** (`/developer/api-keys`).
2. En **Generar una clave nueva**, pon un nombre que reconozcas, como `codex-recepcion`.
3. Marca **Solo lectura**, elige **Caduca a los** y pulsa **Generar clave**.
4. Cópiala en ese momento: no se vuelve a mostrar. Empieza por `htk_`.

Trátala como la llave maestra del hotel. No la pegues en un chat ni la mandes por WhatsApp.

## Cómo conectar Gemini con Little Hotelier

### ¿Se puede con la app de Gemini?

Desde España, no. Google permite añadir una «custom app» con la dirección de un servidor MCP, pero [su ayuda](https://support.google.com/gemini/answer/17209137?hl=en) pide estar en Estados Unidos, ser mayor de 18 años, entrar con una cuenta personal (las de empresa no valen) y tener el historial activado. Además, solo funciona en inglés.

Si tu hotel está en Estados Unidos, el camino es gemini.google.com, **Settings → Connected Apps → Add a custom app**, y pegar la dirección.

### Antigravity, paso a paso en el ordenador

[Antigravity](https://antigravity.google/docs/mcp) es la plataforma de agentes de Google. Funciona en Windows, macOS y Linux. Su app móvil no está disponible en el Espacio Económico Europeo, así que hazlo en el ordenador.

1. En la barra lateral, abre **Plugins → Installed** y busca **MCP Servers**.
2. Si no ves ese apartado, ve a **Settings → General → Interface Layout** y elige **Software Engineering**. La vista **Knowledge Work** lo esconde.
3. Pulsa **Add MCP Server** (**+**) y luego **+ Custom**.
4. En **Server URL** pega `https://dashboard.hotelier.tools/api/mcp` y pulsa **Continue**.
5. Ponle de nombre `hotelier-tools`, deja **OAuth client** en **Automatic** y pulsa **Add**.
6. Pulsa **Authenticate**. En el navegador, marca **Solo lectura** y pulsa **Permitir acceso**.
7. Copia el código que aparece y pégalo en **Enter authorization code**. Hazlo enseguida: nuestro código dura un minuto. Pulsa **Submit**.

Por defecto, Antigravity te pide permiso antes de usar cada herramienta de un servidor MCP. Déjalo así.

### Antigravity en la terminal

Si prefieres la ventana negra, el comando es `agy`. Con una clave:

```bash [Terminal]
agy mcp add --type http -H "Authorization: Bearer htk_YOUR_API_KEY" hotelier-tools https://dashboard.hotelier.tools/api/mcp
```

Para iniciar sesión sin clave, quita la parte `-H "…"`, abre `agy`, escribe `/mcp`, elige el servidor y pulsa **Authenticate**. Si guardas la clave, queda escrita en un archivo de tu ordenador (`~/.gemini/config/mcp_config.json`). Otro motivo para que sea de solo lectura.

### Gemini CLI: solo para empresas

Muchas guías todavía mandan a Gemini CLI. Google [anunció el cambio](https://developers.googleblog.com/an-important-update-transitioning-gemini-cli-to-antigravity-cli/) en mayo de 2026: desde el 18 de junio de 2026 no atiende a las cuentas gratuitas ni a Google AI Pro y Ultra. Sigue para licencias Standard y Enterprise de Gemini Code Assist y para claves de pago.

Si es tu caso, la configuración está en [Claude Code, Cursor, VS Code y Gemini CLI](/blog/little-hotelier-mcp-claude-code-cursor-vscode). No copies ese archivo tal cual en Antigravity: Gemini CLI usa `httpUrl` y Antigravity usa `serverUrl`.

## Cómo conectar Codex con Little Hotelier

Codex es el agente de OpenAI. Según [su documentación](https://learn.chatgpt.com/docs/extend/mcp), la app de escritorio de ChatGPT, la terminal y la extensión para editores comparten la misma lista de servidores: lo configuras en una y sirve en las tres.

### En la app de escritorio

1. Abre **Settings → MCP servers** y pulsa **Add server**.
2. Escribe `hotelier-tools`, elige **Streamable HTTP** y pega `https://dashboard.hotelier.tools/api/mcp`.
3. Guarda y pulsa **Restart**.
4. En la lista, pulsa **Authenticate**. En la página de Hotelier Tools, marca **Solo lectura** y pulsa **Permitir acceso**.
5. En el cuadro de texto escribe `/mcp` para comprobar que está conectado.

### En la terminal

```bash [Terminal]
codex mcp add hotelier-tools --url https://dashboard.hotelier.tools/api/mcp
codex mcp login hotelier-tools
```

El segundo comando abre el navegador: marca **Solo lectura** y pulsa **Permitir acceso**. Si el inicio de sesión no termina, usa una clave. Guárdala en una variable llamada `HT_API_KEY` (en Windows, `setx HT_API_KEY "htk_YOUR_API_KEY"`; en macOS, `export HT_API_KEY="htk_YOUR_API_KEY"` dentro de `~/.zshrc`), abre una terminal nueva y edita el archivo de configuración:

```toml [~/.codex/config.toml]
[mcp_servers.hotelier-tools]
url = "https://dashboard.hotelier.tools/api/mcp"
bearer_token_env_var = "HT_API_KEY"
default_tools_approval_mode = "writes"
```

La última línea hace que Codex pregunte antes de usar cualquier herramienta que no esté marcada como de lectura. En Hotelier Tools, las que solo leen llevan esa marca.

## Cómo conectar Grok con Little Hotelier

### En grok.com

La [documentación de Grok](https://docs.grok.com/grok/connectors) dice que los conectores están disponibles para todos los usuarios y que puedes traer tu propio servidor MCP:

1. Entra en [grok.com/connectors](https://grok.com/connectors).
2. Pulsa **New Connector** y elige **Custom**.
3. Pega `https://dashboard.hotelier.tools/api/mcp` y completa el inicio de sesión que te pida.
4. En la página de Hotelier Tools, marca **Solo lectura** y pulsa **Permitir acceso**.

En Grok Business y Enterprise, [un administrador lo añade antes](https://docs.grok.com/grok/connector-management) con **+ Add Connector → Other**. Después, cada persona conecta su propia cuenta.

Esa página no explica si Grok te pregunta antes de cambiar algo en un servidor propio. Hasta que lo compruebes tú, conéctalo solo en **Solo lectura**.

### En la terminal

Grok también tiene versión de terminal, [Grok Build](https://docs.grok.com/build/features/mcp-servers):

```bash [Terminal]
grok mcp add --transport http hotelier-tools https://dashboard.hotelier.tools/api/mcp
```

La primera vez que lo uses se abre el navegador para iniciar sesión. Marca **Solo lectura**, igual que antes.

Con una clave, que es como lo hemos probado, el comando es este (que la clave sea de solo lectura):

```bash [Terminal]
grok mcp add --transport http -H "Authorization: Bearer htk_YOUR_API_KEY" hotelier-tools https://dashboard.hotelier.tools/api/mcp
```

`grok mcp doctor hotelier-tools` te dice qué falla, si falla algo. La clave se guarda en `~/.grok/config.toml`, así que no compartas ese archivo.

Aquí el modo por defecto es automático: un filtro aprueba solo lo que considera seguro. Para que pregunte, pon `permission_mode = "ask"` en el apartado `[ui]` de `~/.grok/config.toml`.

## Claude y ChatGPT

Para estas dos tenemos guía propia, con cada pantalla explicada: [conectar Claude con Little Hotelier](/blog/connect-claude-to-little-hotelier) y [conectar ChatGPT con Little Hotelier](/blog/connect-chatgpt-to-little-hotelier). En ChatGPT, lo que puedes hacer depende de tu plan.

## Tu primera pregunta

Empieza por algo cuya respuesta ya sepas. Así compruebas la conexión y, de paso, si la IA cuenta bien.

::prompt{label="Codex, Grok o Antigravity"}
Con Hotelier Tools, ¿quién llega mañana? Dame una tabla con huésped, noches, habitación asignada e importe pendiente. Pon primero a quien le falte algo y dime qué fecha has consultado.
::

Un ejemplo inventado, en el Hostal Tres Limones, que tampoco existe:

| Huésped | Noches | Habitación | Pendiente |
|---|---|---|---|
| Kenji Tanaka | 3 | Sin asignar | 186 € |
| Sophie Laurent | 1 | 7 | 62 € |
| Marta Ibáñez | 2 | 4 | 0 € |

Marta está lista. Sophie debe 62 €. A Kenji le faltan la habitación y el pago, y es mejor saberlo hoy que mañana con su maleta delante del mostrador. En total hay 248 € por cobrar.

La IA te lo cuenta, pero no asigna la habitación: no tiene herramienta para eso. Lo haces tú en Little Hotelier. Compara la tabla con **Listados del día** (`/daily`) las primeras veces.

Cuando funcione, tienes más preguntas en [25 prompts para un día en recepción](/blog/ai-prompts-little-hotelier-recipes).

## Qué puede y qué no puede hacer una IA externa

Con **Solo lectura** ve lo mismo que tú: reservas, saldos, facturas, precios, incidencias. No cambia nada.

Con **Acceso completo** puede, entre otras cosas, añadir notas internas, hacer el check-in o el check-out y escribir precios en Little Hotelier. Para eso, lee antes [cómo configurar Little Hotelier con tu IA](/blog/configure-little-hotelier-with-ai).

En ninguno de los dos casos puede devolver dinero, emitir o reenviar una factura, crear un enlace de pago, invitar a alguien al equipo ni enviar el informe del INE, la encuesta oficial de ocupación en España. Están bloqueadas por defecto para cualquier IA externa.

### ¿Adónde van los datos de tus huéspedes?

A la empresa de la IA que uses. Nombres, fechas e importes entran en la conversación y los procesa Google, Grok u OpenAI según las condiciones de tu plan. Mira si tu plan usa las conversaciones para entrenar modelos y desactívalo si puedes. El responsable de esos datos sigue siendo tu hotel, así que pide solo lo que necesites.

## Si no conecta

| Qué ves | Causa probable | Qué hacer |
|---|---|---|
| Error 401 | El acceso ha caducado, se ha revocado o la clave está mal copiada | Vuelve a conectar o genera otra clave |
| «No Little Hotelier credentials configured» | Falta conectar Little Hotelier | Hazlo en **Credenciales** (`/credentials`) |
| Error 403 `api_access_not_allowed` | Tu rol no tiene acceso a la API | Pídeselo al propietario |
| Error 403 `permission_denied` | A tu rol le falta el permiso para eso en concreto | Pídeselo al propietario |
| Error 423 `lh_frozen` | El acceso a Little Hotelier está en pausa tras inicios de sesión fallidos | Revisa el usuario y la contraseña en **Credenciales** antes de repetir |
| `key_read_only` | La IA ha intentado cambiar algo con Solo lectura | Nada: ha funcionado |
| Antigravity rechaza el código | Ha pasado más de un minuto | Pulsa **Authenticate** y pégalo antes |
| Antigravity no admite `httpUrl` | Has copiado la configuración de Gemini CLI | Cámbialo por `serverUrl` |
| El inicio de sesión no termina | La app y el navegador no se entienden | Usa una clave de solo lectura |

Para cortar el acceso, abre **API y MCP → Claves API** y pulsa **Revocar** en **Claves activas**. Lo que la IA ya leyó se queda en esa conversación.

::callout{type="info" title="Herramienta independiente"}
Hotelier Tools no está afiliado a Little Hotelier, SiteMinder, Google, Grok ni OpenAI, ni cuenta con su respaldo. Se conecta con el acceso a Little Hotelier de tu propio alojamiento.
::

Puedes empezar con Hotelier Tools **gratis, sin tarjeta**: [crea tu cuenta](https://dashboard.hotelier.tools/register) o mira antes la [demo abierta](https://demo.hotelier.tools), que no pide registro.

## Resumen

- **Codex** y **Grok** admiten un servidor MCP propio, con inicio de sesión o con clave. La dirección es `https://dashboard.hotelier.tools/api/mcp`.
- En **Google**, el camino desde España es **Antigravity**. La app de Gemini solo lo permite en Estados Unidos, y Gemini CLI ha quedado para empresas y claves de pago.
- Grok en la terminal, con una clave, lo hemos probado contra la demo. Los demás pasos salen de la documentación oficial, consultada el 26 de diciembre de 2026.
- Marca **Solo lectura** al autorizar: fuera del panel, Hotelier Tools no te pide confirmar los cambios. Si tu app tampoco pregunta, se hacen.
- Primera pregunta: quién llega mañana, quién debe dinero y quién no tiene habitación.
