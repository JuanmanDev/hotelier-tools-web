---
title: "La IA lee las facturas de tus proveedores: cómo la API de facturas recibidas las sube, extrae y exporta"
seoTitle: "IA para leer facturas de proveedores de hotel (API, 2026)"
description: "Cómo usa Hotelier Tools la IA para leer facturas de proveedores, qué hace la API de facturas recibidas, cómo subir un PDF por código y qué revisar tú."
date: 2026-11-26
category: ai
tags: [ia, facturas, facturas de proveedores, contabilidad, api, automatización, operaciones del hotel]
keywords: [ia facturas proveedores hotel, facturas de proveedores hotel ia, api facturas recibidas, leer factura con ia hotel, automatización contable hotel ia, exportar facturas proveedores gestoría hotel, facturas recibidas hotelier tools]
feature: invoicing
demoPath: /developer/rest-api
cover: /images/blog/demo/en/supplier-invoices-review-iban-warning.webp
coverAlt: "Revisión de una factura de proveedor en Hotelier Tools con una tarjeta de aviso de IBAN que señala una cuenta bancaria distinta a la de facturas anteriores del mismo proveedor"
faq:
  - q: "¿Qué lee realmente la IA de una factura de proveedor?"
    a: "El nombre del proveedor, el número de factura, las fechas, los importes y las líneas de impuestos, y los datos bancarios, que se comparan con facturas anteriores del mismo proveedor. Los campos extraídos se muestran para su revisión. Nada es definitivo hasta que una persona lo confirma."
  - q: "¿Cómo envío una factura al sistema mediante la API?"
    a: "Usa POST /received-invoices/upload como datos multipart con un campo file. Necesita received_invoices.manage. Después lee el resultado por archivo y los campos extraídos. La subida es una escritura, así que comprueba antes si hay duplicados."
  - q: "¿Puedo exportar las facturas de proveedores para mi gestoría?"
    a: "Sí. POST /received-invoices/export genera la exportación de un periodo. La especificación lista los campos de la petición, así que revísalos antes de automatizarlo con un script."
  - q: "¿Qué pasa si cambia la cuenta bancaria de una factura?"
    a: "Hotelier Tools lo marca con un aviso de IBAN. Es el control más importante: una cuenta bancaria distinta en una factura es una señal habitual de fraude en pagos."
  - q: "¿La IA sustituye al contable?"
    a: "No. Ahorra tecleo y ordena documentos. El contable o el propietario siguen decidiendo qué se contabiliza, y la exportación es tan buena como la revisión."
---

Las facturas de proveedores son el papeleo que nunca termina: lencería del hotel, limpieza, suministros, comisiones de reservas y software, todo llegando por correo en PDF. Hotelier Tools puede tomar esos archivos, leerlos con IA, mostrarte los campos que encontró, señalar cualquier cosa rara y exportar un conjunto limpio para tu gestoría. Este artículo explica cómo funciona ese flujo, qué aporta la API de facturas recibidas y los controles que debes seguir haciendo tú.

Si quieres la parte del correo de la configuración, lee [facturas de proveedores por correo](/blog/supplier-invoices-by-email) y [la guía de la dirección de correo del hotel](/blog/hotel-email-address).

## El flujo en cuatro pasos

1. **Llegan las facturas.** Los proveedores las envían a la dirección de facturas del hotel. Cada correo se conserva para poder revisar después el archivo original.
2. **La IA lee el PDF.** Extrae el proveedor, el número de factura, las fechas, los importes netos y de impuestos, el total y los datos bancarios.
3. **Tú revisas.** Los campos aparecen junto al documento. Puedes corregirlos, y la corrección es lo que conserva el sistema.
4. **Exportas.** Una exportación por periodo, como un trimestre, le da a la gestoría los PDF y una lista con los campos.

::screenshot{src="/images/blog/demo/en/supplier-invoices-review-iban-warning.webp" alt="Pantalla de revisión de una factura de proveedor con una tarjeta de aviso de IBAN que indica que la cuenta bancaria difiere de las facturas anteriores de este proveedor" caption="Una cuenta bancaria distinta se señala antes de pagar nada. Ese control es la razón para mantener la revisión en el proceso." path="/invoices"}
::

## Qué aporta la API

El grupo de facturas recibidas de la [REST API](/blog/hotelier-tools-openapi-rest-api-reference) cubre los mismos pasos para código:

- **Subir.** `POST /received-invoices/upload` admite hasta 10 archivos por petición (PDF, PNG, JPEG, WebP o XML), necesita `received_invoices.manage` y devuelve un resultado por archivo. Cada resultado indica si el archivo se creó, ya estaba añadido, se ignoró antes o se rechazó, con un código de motivo.
- **Leer.** Se devuelven el estado y los campos extraídos, para que veas lo que encontró la IA.
- **Exportar.** `POST /received-invoices/export` genera el paquete para la gestoría del periodo que elijas.

El grupo tiene 19 operaciones en total, incluidos cambios de estado, una llamada de estado masivo y las rutas del buzón. Consulta el OpenAPI JSON para ver los nombres exactos de los campos antes de escribir un analizador.

## Sube un PDF desde código

```bash [curl]
curl -s -X POST "https://dashboard.hotelier.tools/api/v1/received-invoices/upload" \
  -H "Authorization: Bearer $HT_API_KEY" \
  -F "file=@./supplier-invoice-march.pdf"
```

Aquí se usa `-F` porque envías un archivo local real. Lee la respuesta, guarda el ID y comprueba el estado antes de dar por hecho que se ha procesado. Leer una factura lleva un momento, así que no consultes más rápido que una vez cada pocos segundos.

::callout{type="warning" title="Comprueba antes de volver a subir"}
Una subida es una escritura. Si el mismo PDF entra dos veces, obtienes dos registros. Antes de que un script suba un archivo, compara el hash del archivo o el número de factura con lo que ya tienes, y usa el endpoint de listado para confirmarlo.
::

## En qué puede equivocarse la IA

Trata los campos extraídos como un primer borrador:

- **Importes con varios tipos de impuesto.** Las líneas con distintos tipos de IVA son donde se concentran los errores. Comprueba los totales con el PDF.
- **Fechas y números de factura con formatos poco habituales.** Una fecha leída como otro día por el formato de un proveedor es fácil de pasar por alto.
- **Páginas manuscritas o escaneadas.** Los escaneos de baja calidad reducen la precisión. Vuelve a escanear o pide al proveedor una copia digital.
- **Facturas de varias páginas.** Confirma que el número de páginas coincide con lo que ves.

## Datos bancarios y fraude

El control más valioso no es el importe. Es la cuenta bancaria. Los estafadores envían facturas que parecen auténticas pero usan un IBAN nuevo, y el personal las paga. Hotelier Tools compara la cuenta de cada factura con las facturas anteriores del mismo proveedor y muestra un aviso de IBAN cuando cambia.

Cuando aparezca ese aviso:

1. No pagues todavía.
2. Llama al proveedor a un número que ya tuvieras, no a uno impreso en la factura nueva.
3. Actualiza la cuenta bancaria guardada solo después de esa llamada.

Lee [la guía de mensajes fraudulentos](/blog/hotel-scam-messages) para conocer otros patrones a vigilar.

## Quién hace qué

| Tarea | IA | Persona |
|---|---|---|
| Ordenar las facturas del buzón | Sí | Confirmar el proveedor cuando es nuevo |
| Extraer campos | Sí | Revisar totales e impuestos |
| Señalar cambios bancarios | Sí | Verificar por teléfono |
| Decidir qué se contabiliza | No | Sí |
| Aprobar el pago | No | Sí |

## Resumen

- La IA lee los PDF de proveedores y muestra los campos para su revisión; no contabiliza ni paga nada.
- La API de facturas recibidas sube, lee y exporta; las subidas son escrituras, así que comprueba si hay duplicados.
- Revisa siempre los totales, las líneas de impuestos y, sobre todo, cualquier aviso de IBAN.
- Exporta un periodo cada vez para la gestoría.

Siguiente: [cómo la IA revisa los correos que recibe tu hotel](/blog/ai-review-hotel-emails-api) y [la guía de autenticación de la API](/blog/hotel-api-authentication-api-keys).
