---
title: "Configura Hotelier Tools en una tarde: guía paso a paso con capturas para hoteles con Little Hotelier"
seoTitle: "Guía de configuración de Hotelier Tools: primer día (2026)"
description: "Configura Hotelier Tools para Little Hotelier en una tarde: conecta tu cuenta, completa los datos, añade a tu equipo y activa controles y recordatorios."
date: 2026-11-26
category: tips
tags: [configuración, onboarding, little hotelier, guía, lista de comprobación, equipo, automatización, ia]
keywords: [configuración hotelier tools, cómo configurar hotelier tools, guía hotelier tools little hotelier, onboarding hotelier tools, configurar complemento little hotelier, guía configuración software hotelero, primer día hotelier tools, lista automatización hotel]
feature: dashboard
demoPath: /
cover: /images/blog/demo/en/dashboard-overview.webp
coverAlt: "Resumen del panel de Hotelier Tools, la primera pantalla tras iniciar sesión, con las llegadas de hoy, los asuntos abiertos y enlaces a los módulos principales"
faq:
  - q: "¿Cuánto tarda la configuración?"
    a: "Aproximadamente una tarde en un hotel pequeño: conectar Little Hotelier, añadir al equipo, activar los controles y recordatorios que quieras y configurar las fuentes de la IA. Puedes añadir las claves de API y las herramientas de IA más adelante."
  - q: "¿Tengo que cambiar algo en Little Hotelier?"
    a: "No. Hotelier Tools inicia sesión con tu propio acceso a Little Hotelier y lee y escribe a través de las mismas pantallas de Little Hotelier que ya usa tu personal. Deja tu acceso a Little Hotelier tal como está."
  - q: "¿Los recordatorios de pago automáticos vienen activados por defecto?"
    a: "No. Una regla de recordatorio permanece desactivada hasta que la activas en la lista de reglas. Usa Preview primero para ver qué haría hoy."
  - q: "¿Puede mi equipo usar sus propios accesos?"
    a: "Sí. Invita a cada persona con su propio acceso y dale un rol, de modo que recepción, limpieza y el propietario vean solo lo que necesitan."
  - q: "¿Necesito una clave de API el primer día?"
    a: "No. Crea una solo cuando una herramienta la necesite, como un asistente de IA o un flujo de n8n. Ponle el nombre de esa herramienta para poder revocarla por separado."
---

Hotelier Tools añade controles, recordatorios, facturación, respuestas con IA e informes sobre Little Hotelier. No tienes que migrar nada y puedes activar cada parte cuando estés listo. Esta guía recorre la primera tarde, en el orden que causa menos sorpresas. Cada paso indica qué pulsar, qué deberías ver y qué dejar desactivado por ahora.

Ten a mano: tu acceso a Little Hotelier, una lista de tu equipo, la dirección de tu página de FAQ (si tienes una) y las normas de la casa.

## Paso 1: inicia sesión y revisa el resumen

Inicia sesión en Hotelier Tools con tu propia cuenta. La primera pantalla es el resumen del panel, con las llegadas de hoy, los asuntos abiertos y accesos directos a cada módulo.

::screenshot{src="/images/blog/demo/en/dashboard-overview.webp" alt="Panel del alojamiento en Hotelier Tools con el nombre del hotel, avisos de configuración por falta de sitio web y de dirección de respuesta, dos canales de mensajería que requieren atención y paneles de Little Hotelier, Booking.com, conocimiento de IA y precios" caption="El resumen muestra lo que aún falta. Revisa sus avisos antes de activar nada." path="/"}
::

**Comprueba:** el nombre del alojamiento y los paneles de estado coinciden con lo que ves en Little Hotelier. Lee los avisos de la parte superior: enumeran lo que todavía le falta al alojamiento.

## Paso 2: conecta Little Hotelier

Abre **Credentials** (`/credentials`) y conecta tu cuenta de Little Hotelier. Hotelier Tools guarda el acceso cifrado y lo usa solo para lo que permite la aplicación web de Little Hotelier.

**Comprueba:** una reserva que conozcas bien aparece con el mismo nombre de huésped, fechas y habitación. Si la conexión falla con un error de acceso, revisa primero la contraseña en Little Hotelier. Los inicios de sesión fallidos repetidos pueden bloquear el acceso durante un tiempo, así que no sigas reintentando.

## Paso 3: completa los datos de tu alojamiento

El resumen avisa de los huecos que impiden que los huéspedes reciban respuestas. Abre **Settings, Your property** y completa:

- la dirección del sitio web (o tu página de reserva directa)
- un número de teléfono y una dirección de email de respuesta, para que los mensajes de los huéspedes tengan por dónde recibir respuesta

El resumen te avisa cuando falta un dato, así que puedes marcarlo como hecho ahí.

## Paso 4: añade a tu equipo con sus propios accesos

Abre **Settings, Team** e invita a cada persona. Dale a cada una un rol acorde con su trabajo, como recepción, limpieza o propietario.

::screenshot{src="/images/blog/demo/en/team-hotelier-tools-logins.webp" alt="Página Team dentro de Settings en Hotelier Tools con un aviso de que estos accesos son solo para Hotelier Tools, un recuento de puestos y la lista del equipo con el rol y el estado de cada persona" caption="Un acceso por persona. El aviso explica que Little Hotelier sigue viendo los cambios como hechos por el usuario conectado, y que quitar a alguien aquí termina su acceso al instante." path="/settings/team"}
::

**Comprueba:** cada persona inicia sesión con su propia cuenta. Los accesos compartidos inutilizan el registro de auditoría, así que evítalos.

Los accesos de Hotelier Tools son independientes de los usuarios de Little Hotelier. La única conexión con Little Hotelier es la que usa el alojamiento; los miembros del equipo nunca ven su contraseña. Los roles y permisos se explican en [la guía de roles del equipo](/blog/team-roles-permissions-little-hotelier).

## Paso 5: activa los controles que necesites

Abre **Automated checks** y activa los controles que correspondan a tus problemas: habitaciones sin asignar, documentos de identidad que faltan, saldos sin pagar y reservas que requieren una revisión más atenta en cada etapa de la estancia. Empieza con dos o tres, para que la primera lista sea lo bastante corta como para trabajarla.

**Comprueba:** abre la lista de incidencias y resuelve los primeros elementos. Si un control marca algo que sabes que está bien, ajústalo antes de añadir más.

Hay más detalle en [la guía de controles automáticos](/blog/automated-checks-little-hotelier-reservations).

## Paso 6: configura los recordatorios de pago, pero déjalos desactivados por ahora

Abre **Payment reminders**. Una regla nueva está **desactivada**: no se envía nada hasta que la actives en la lista de reglas.

::screenshot{src="/images/blog/demo/en/payment-reminders-rule-editor.webp" alt="Editor de reglas de recordatorios de pago con la regla desactivada, el importe pendiente mínimo, la selección de canales y los ajustes del momento de los recordatorios" caption="Define la regla y usa Preview para ver qué enviaría hoy. Actívala solo después de leer la vista previa." path="/payment-reminders"}
::

1. Define el importe pendiente mínimo, para que se ignoren los pequeños saldos por redondeo.
2. Elige los canales a los que se aplica la regla.
3. Define los días de los recordatorios.
4. Pulsa **Preview** y lee la lista de huéspedes a los que contactaría.
5. Solo entonces activa la regla.

**Comprueba:** la lista de la vista previa contiene solo huéspedes a los que realmente quieres contactar. Las reservas canceladas y los no-shows nunca se incluyen.

## Paso 7: enseña a la IA tus FAQ y notas de la casa

Abre **Inbox** y luego la pestaña **FAQ & knowledge**. Añade tu página pública de FAQ por su dirección, pega tus normas de la casa como texto plano y escribe las notas de la casa. La IA responde a partir de estas fuentes y nada más.

::screenshot{src="/images/blog/demo/en/guest-messaging-faq-knowledge.webp" alt="Pantalla de FAQ y conocimiento con una fuente de FAQ guardada y el cuadro de texto de las notas de la casa" caption="Las fuentes son lo que la IA puede citar. Mantenlas breves, objetivas y actualizadas." path="/messaging/faq"}
::

**Comprueba:** hazte tres preguntas que los huéspedes hacen a menudo y lee las respuestas. Luego haz una pregunta que sepas que no está en tus fuentes. Una buena respuesta dice que no lo sabe. El método completo está en [la guía de FAQ y notas de la casa](/blog/teach-hotel-ai-your-faq-and-house-notes).

## Paso 8: conecta tus herramientas de IA, solo si las necesitas

Si quieres que un asistente de IA lea tus datos, crea una clave de API y conecta la herramienta. Abre **Developer, API and MCP, API Keys**, ponle a la clave el nombre de la herramienta (por ejemplo `claude-desk`), cópiala una sola vez y guárdala en los ajustes de tu herramienta, nunca en un archivo compartido.

::screenshot{src="/images/blog/demo/en/api-keys.webp" alt="Página API keys con el formulario Generate a new key y una clave activa con un botón Revoke" caption="Una clave por herramienta. Revoca la clave de cualquier herramienta que dejes de usar." path="/developer/api-keys"}
::

Da a la primera clave solo permisos de lectura. Añade permisos de escritura solo cuando tengas un paso de aprobación. La configuración de cada herramienta está en [la guía de configuración de MCP](/blog/little-hotelier-mcp-claude-code-cursor-vscode) y en [la guía de autenticación de la API](/blog/hotel-api-authentication-api-keys).

## Paso 9: anota lo que has configurado

Guarda una nota breve: qué controles están activados, qué reglas de recordatorio están activadas y sus días, quién tiene qué rol, qué claves existen y para qué herramienta es cada una. Revisa esa nota una vez al mes. Es la forma más rápida de explicar tu configuración a un nuevo miembro del equipo o a un contable.

## Qué dejar para más adelante

- La automatización de facturas, hasta que hayas comprobado una factura a mano.
- Los precios dinámicos, hasta que sepas qué precios quieres proteger.
- Los enlaces de check-in de huéspedes y el registro de policía, hasta que el personal acuerde quién los envía.
- Las herramientas de IA con permiso de escritura, hasta que hayas usado las de solo lectura durante unas semanas.

## Resumen

1. Inicia sesión y revisa el resumen.
2. Conecta Little Hotelier y confirma una reserva conocida.
3. Completa los datos del alojamiento que pide el resumen.
4. Invita al equipo con sus propios accesos y roles.
5. Activa dos o tres controles y resuelve la primera lista.
6. Usa Preview en los recordatorios de pago y luego actívalos.
7. Añade tus FAQ y notas de la casa y pruébalas.
8. Crea claves de API solo para las herramientas que uses.
9. Anota la configuración y revísala cada mes.

Siguiente: [enseña a tu asistente de IA tus FAQ](/blog/teach-hotel-ai-your-faq-and-house-notes), o [qué puede hacer Hotelier Tools por ti](/what-hotelier-tools-can-do).
