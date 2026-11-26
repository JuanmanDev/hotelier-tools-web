---
title: "API hôtel : lire les prix, les types de chambre et les disponibilités par date (avec du code), et ce qu'il ne faut pas écrire"
seoTitle: "API hôtel : prix, types de chambre et disponibilités (code)"
description: "Lisez prix, inventaire et types de chambre sur une période avec l'API Hotelier Tools (curl, JavaScript) et sachez quelles écritures changent les tarifs."
date: 2026-11-26
category: api
tags: [api, prix, disponibilités, types de chambre, inventaire, code, little hotelier]
keywords: [api disponibilités hôtel, api types de chambre hôtel, api prix little hotelier, api inventaire hôtel, vérifier disponibilité hôtel code, exemple api tarifs hôtel, endpoint prix hotelier tools, api tarification hôtel lecture seule]
feature: api-mcp
demoPath: /developer/rest-api
cover: /images/blog/demo/en/rest-api-reference.webp
coverAlt: "Référence de la REST API dans Hotelier Tools montrant des groupes d'endpoints dont Prix, Tarification et Prix de la concurrence, avec des modèles de code en dessous"
faq:
  - q: "Quel endpoint me donne les prix et l'inventaire ?"
    a: "GET /prices avec startDate et endDate. Les deux paramètres sont obligatoires, et l'appel renvoie les prix et l'inventaire pour cette période."
  - q: "Comment lister les types de chambre ?"
    a: "GET /room-types avec un paramètre startDate. Il renvoie les types de chambre et leur inventaire à partir de cette date."
  - q: "L'API peut-elle indiquer à un client si des chambres sont libres ?"
    a: "Oui, grâce aux mêmes données que votre calendrier. Utilisez-la pour des vérifications internes, un tableau de bord ou un agent qui répond aux questions du personnel. Utilisez le moteur de réservation Little Hotelier pour les réservations des clients."
  - q: "Quels appels de prix modifient ce que paient les clients ?"
    a: "POST /price-recommendations/apply et les autres routes d'application ou d'écriture sous pricing modifient les prix en direct. Lisez la recommandation et le journal avant d'appliquer quoi que ce soit, et ne l'exécutez jamais dans une boucle."
  - q: "Ai-je besoin de permissions particulières pour lire les prix ?"
    a: "GET /prices nécessite pricing.view. GET /room-types nécessite reservations.view. Une clé sans la permission reçoit un 403 avec data.code permission_denied : vérifiez donc l'entrée x-permission de chaque opération."
---

Les prix, l'inventaire et les types de chambre répondent aux questions que les équipes hôtelières posent le plus souvent : qu'est-ce qui est libre le week-end prochain, combien avons-nous facturé en mars, et quels types de chambre sont presque complets. Ce guide présente les appels de lecture pour ces questions, comment les appeler en toute sécurité et quels appels de prix peuvent modifier ce que paient les clients. Les endpoints de lecture ne changent rien. Les endpoints d'écriture, si.

Pour l'authentification, lisez d'abord [le guide d'authentification à l'API](/blog/hotel-api-authentication-api-keys). Les exemples utilisent `$HT_API_KEY`.

## Lire les prix et l'inventaire sur une période

`GET /prices` nécessite à la fois `startDate` et `endDate`. Gardez la fenêtre courte, quelques semaines au maximum, pour que les réponses restent faciles à lire.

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

Affichez une réponse avant d'écrire du code d'analyse. Les noms de champs des prix et de l'inventaire sont définis dans les types de données de la spécification : vérifiez-les dans le JSON OpenAPI plutôt que de les deviner.

## Lister les types de chambre

Les types de chambre vous donnent les noms et la structure d'inventaire auxquels les prix se rapportent. Appelez-les une fois par exécution et mettez le résultat en cache, car ils changent rarement.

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

## Une vérification de disponibilité simple

« Sommes-nous libres à ces dates ? » se résume généralement à deux questions : quels types de chambre existent, et quel est leur inventaire pour chaque nuit. Réunissez-les dans votre code :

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

Deux appels en parallèle, c'est correct. N'appelez pas l'endpoint des prix une fois par nuit : cela multiplie vos requêtes contre la limite de débit.

## Les appels d'écriture : ils changent les vrais prix

Lire est sans risque. Ces appels modifient ce que voient ou paient les clients : traitez chacun comme une modification en production :

- `POST /price-recommendations/apply` applique les prix suggérés dans Little Hotelier. Il nécessite `pricing.apply` et accepte soit une liste de `updates`, soit une `window`, jamais les deux.
- D'autres appels sous `pricing` et `price-recommendations` écrivent des règles ou des prix.
- Les arrêts de vente et les changements de canal, ainsi que les liens de paiement, atteignent eux aussi les clients ou les OTA.

Avant toute écriture :

1. Lisez la recommandation ou la valeur actuelle et enregistrez-la.
2. Consultez l'endpoint du journal des prix pour voir l'avant et l'après.
3. Appliquez un seul élément, pas une liste, et vérifiez le résultat.
4. Réservez les indicateurs `force` et les options « tout appliquer » à une personne qui aura lu l'avertissement.

::callout{type="warning" title="Automatisation et prix"}
Un script qui réapplique les prix recommandés toutes les heures peut annuler une décision manuelle pendant la nuit. N'exécutez les écritures de prix que sur demande d'une personne, ou depuis un workflow avec une étape de validation claire, et gardez un journal de chaque modification.
::

## Données de la concurrence et des canaux

La même clé peut lire les prix de la concurrence et les recommandations de prix, ce qui est utile pour une comparaison hebdomadaire. Les données derrière ces endpoints proviennent des fonctions de collecte et de tarification du tableau de bord : vérifiez donc la date de fraîcheur de chaque réponse avant de l'utiliser pour fixer un prix. Lisez le [guide de la tarification dynamique](/blog/dynamic-pricing-little-hotelier) pour comprendre comment les recommandations sont construites.

## En résumé

- `GET /prices` nécessite `startDate` et `endDate` ; `GET /room-types` nécessite `startDate`.
- Combinez quelques appels en parallèle plutôt qu'un appel par nuit.
- Affichez une réponse, puis associez les champs par leur nom d'après la spécification.
- Les écritures de prix modifient ce que paient les clients. Lisez, enregistrez, appliquez un élément, vérifiez.

À lire aussi : [lister les réservations avec du code](/blog/hotel-api-list-reservations-code) et [limites de débit et relances](/blog/hotel-api-rate-limits-retries-errors).
