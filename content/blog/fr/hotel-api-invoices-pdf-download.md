---
title: "Factures d'hôtel via l'API : lire le récapitulatif, générer une facture et télécharger le PDF (avec du code)"
seoTitle: "Factures d'hôtel via l'API : générer et télécharger le PDF"
description: "Lisez le récapitulatif de facture d'une réservation, générez une facture en sécurité et téléchargez son PDF avec l'API Hotelier Tools. Code curl et Node.js."
date: 2026-11-26
category: api
tags: [api, factures, pdf, réservations, code, little hotelier, comptabilité]
keywords: [api factures hôtel, api factures little hotelier, télécharger facture hôtel pdf api, générer facture api hôtel, automatisation facturation hôtel, endpoint pdf facture réservation, api factures hotelier tools]
feature: invoicing
demoPath: /developer/rest-api
cover: /images/blog/demo/en/invoice-at-checkout.webp
coverAlt: "Facture au départ dans Hotelier Tools montrant l'étape d'émission de la facture pour une réservation, avec les informations du client et l'option de téléchargement de la facture"
faq:
  - q: "Quel endpoint affiche les factures d'une réservation ?"
    a: "GET /reservations/{id}/invoices renvoie le récapitulatif des factures de cette réservation. Lisez-le avant de générer quoi que ce soit."
  - q: "Comment générer une facture via l'API ?"
    a: "POST /reservations/{id}/invoices. Il nécessite la permission invoicing.issue. Chaque appel peut créer une nouvelle facture : lisez donc d'abord le récapitulatif."
  - q: "Comment télécharger le PDF ?"
    a: "GET /reservations/{id}/invoices/{invoiceId}/download renvoie le PDF d'une facture. Envoyez votre en-tête Authorization et enregistrez les octets de la réponse dans un fichier."
  - q: "À quoi sert l'indicateur send ?"
    a: "Il envoie la facture au client par e-mail. Laissez-le désactivé dans les tests et les scripts, sauf si le client doit recevoir le document immédiatement."
  - q: "À quoi sert l'indicateur force ?"
    a: "Il passe outre un avertissement affiché par le serveur, par exemple un doublon possible. Ne l'utilisez qu'après qu'une personne a lu l'avertissement."
---

Les factures sont l'endroit où une erreur d'API coûte le plus cher. Un appel répété peut créer un second document, et un indicateur `send` envoie un e-mail à un client. Ce guide montre comment lire un récapitulatif de facture, en générer une et télécharger le PDF, avec les vérifications qui sécurisent le processus. Les exemples utilisent curl et Node.js 22+.

Commencez avec une clé disposant de la permission `invoicing.issue` pour générer, et `reservations.view` pour lire. Voir [l'authentification à l'API](/blog/hotel-api-authentication-api-keys).

## Étape 1 : lire d'abord le récapitulatif

Lisez toujours avant d'écrire. Le récapitulatif montre ce qui existe déjà pour la réservation.

```bash [curl]
curl -s "https://dashboard.hotelier.tools/api/v1/reservations/{id}/invoices" \
  -H "Authorization: Bearer $HT_API_KEY"
```

Si la réservation a déjà une facture, arrêtez-vous là, sauf si vous avez une raison d'en créer une autre. L'endpoint d'écriture ne vérifie rien à votre place.

## Étape 2 : générer une facture, sans l'envoyer

```js [generate-invoice.mjs]
const BASE = "https://dashboard.hotelier.tools/api/v1";
const H = {
  Authorization: `Bearer ${process.env.HT_API_KEY}`,
  "Content-Type": "application/json",
};
const reservationId = process.argv[2];
if (!reservationId) throw new Error("Usage: node generate-invoice.mjs <reservationId>");

// 1. Read the summary.
const summaryRes = await fetch(`${BASE}/reservations/${reservationId}/invoices`, { headers: H });
const summary = await summaryRes.json();
if (!summaryRes.ok) throw new Error(`summary ${summaryRes.status} ${summary.data?.code ?? ""}`);
console.log("Existing invoices:", JSON.stringify(summary).slice(0, 500));

// 2. Generate, without sending the guest an email.
const res = await fetch(`${BASE}/reservations/${reservationId}/invoices`, {
  method: "POST",
  headers: H,
  body: JSON.stringify({ send: false }),
});
const body = await res.json();
if (res.status === 402) throw new Error(`Plan does not include invoicing: ${body.data?.code}`);
if (res.status === 403) throw new Error(`Role lacks ${body.data?.permission}`);
if (!res.ok) throw new Error(`generate ${res.status} ${body.data?.code ?? ""} ${body.statusMessage ?? ""}`);
console.log("Created:", JSON.stringify(body).slice(0, 500));
```

Le corps accepte les indicateurs `force` et `send`. Gardez les deux désactivés dans les scripts. N'utilisez `send: true` que lorsque le client doit recevoir la facture tout de suite, et seulement après qu'une personne a validé ce workflow.

## Étape 3 : télécharger le PDF

Le téléchargement nécessite `invoicing.view`. Utilisez l'identifiant de facture issu du récapitulatif ou de la réponse de génération. Enregistrez les octets dans un fichier plutôt que de les afficher.

```bash [curl]
curl -s -o invoice.pdf \
  "https://dashboard.hotelier.tools/api/v1/reservations/{id}/invoices/{invoiceId}/download" \
  -H "Authorization: Bearer $HT_API_KEY"
file invoice.pdf   # should report a PDF document, not JSON
```

Si le fichier contient du JSON, l'appel a échoué. Ouvrez-le dans un éditeur de texte et lisez `data.code`.

## Export par lot pour un comptable

Pour un mois de factures, parcourez les réservations que vous connaissez déjà, pas toutes les réservations de l'établissement. Faites une pause entre les appels et gardez un journal de ce que vous avez créé, afin qu'une nouvelle exécution ne duplique pas les documents.

```js [batch-download.mjs]
import { writeFile } from "node:fs/promises";

const BASE = "https://dashboard.hotelier.tools/api/v1";
const H = { Authorization: `Bearer ${process.env.HT_API_KEY}` };

async function downloadInvoice(reservationId, invoiceId) {
  const res = await fetch(`${BASE}/reservations/${reservationId}/invoices/${invoiceId}/download`, { headers: H });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(`${reservationId}/${invoiceId}: ${res.status} ${body.data?.code ?? ""}`);
  }
  const bytes = Buffer.from(await res.arrayBuffer());
  await writeFile(`invoices/${reservationId}-${invoiceId}.pdf`, bytes);
}

// Example pairs; in practice load them from the summary calls above.
const pairs = [["123", "456"]];
for (const [r, i] of pairs) {
  await downloadInvoice(r, i);
  await new Promise((resolve) => setTimeout(resolve, 700)); // stay well under 100 requests per minute
}
```

Créez d'abord le dossier `invoices`, sinon l'écriture échoue.

## Ce qui peut mal tourner

- **Factures en double.** Deux scripts, ou un script et une personne, ont généré une facture pour le même séjour. Lisez le récapitulatif avant chaque appel de génération.
- **E-mails envoyés par erreur aux clients.** Un `send` laissé actif dans un test. Testez sur une réservation qui vous appartient, avec `send` à false.
- **Mauvais émetteur.** Si vous utilisez des émetteurs de factures pour une autre société, vérifiez d'abord l'émetteur de la réservation. Les endpoints des émetteurs de factures sont distincts de ce chemin.
- **Erreurs de forfait et de rôle.** Un 402 signifie que le forfait n'inclut pas la fonctionnalité. Un 403 signifie que votre rôle n'a pas `invoicing.issue`. Aucun des deux n'est un bug de votre code.

## En résumé

- Lisez le récapitulatif avant toute écriture.
- `POST /reservations/{id}/invoices` crée un document à chaque appel ; gardez `send` et `force` désactivés dans les scripts.
- `GET .../download` renvoie le PDF ; vérifiez le type du fichier après l'enregistrement.
- Traitez par lot avec des pauses et un journal pour que les nouvelles exécutions ne créent pas de doublons.

À lire aussi : [limites de débit et relances](/blog/hotel-api-rate-limits-retries-errors), et le [guide de la facture au départ](/blog/send-invoice-to-guest-at-checkout) pour le parcours dans le tableau de bord.
