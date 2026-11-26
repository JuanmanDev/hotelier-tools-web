---
title: "Limites de débit et relances de l'API hôtel : gérer 429, 502 et create_uncertain sans dupliquer les réservations"
seoTitle: "API hôtel : limites de débit et relances (429, 502, 2026)"
description: "L'API Hotelier Tools autorise 100 requêtes par minute et par IP. Lisez les en-têtes de limite, patientez sur un 429 et relancez après create_uncertain."
date: 2026-11-26
category: api
tags: [api, limite de débit, relances, erreurs, fiabilité, little hotelier, code]
keywords: [limite de débit api hôtel, limite de débit api little hotelier, api 429 retry after, logique de relance api hôtel, create_uncertain api réservation, gestion des erreurs api hôtel, api réservation idempotente, limite de débit hotelier tools]
feature: api-mcp
demoPath: /developer/rest-api
cover: /images/blog/demo/en/rest-api-reference.webp
coverAlt: "Page de référence de la REST API dans Hotelier Tools avec le tableau des groupes d'endpoints et des exemples de code pour la gestion des erreurs"
faq:
  - q: "Quelle est la limite de débit de l'API Hotelier Tools ?"
    a: "100 requêtes par minute et par adresse IP. Chaque réponse porte les en-têtes X-RateLimit-Limit, X-RateLimit-Remaining et X-RateLimit-Reset. Un 429 porte aussi Retry-After."
  - q: "Que faire lorsque je reçois un 429 ?"
    a: "Attendez le nombre de secondes indiqué dans Retry-After, puis réessayez. Ne réessayez pas immédiatement dans une boucle. Réduisez le nombre d'appels en regroupant par fenêtre de dates."
  - q: "Que signifie create_uncertain sur POST /reservations ?"
    a: "Un 502 avec create_uncertain signifie que Little Hotelier a peut-être créé la réservation alors que l'appel a échoué. Recherchez la réservation avant de renvoyer la même requête, sinon vous risquez de créer un doublon."
  - q: "Peut-on relancer un POST en échec sans risque ?"
    a: "Pas automatiquement. Les requêtes GET peuvent être répétées sans risque. Un POST qui crée ou envoie quelque chose demande une vérification préalable, par exemple la lecture du récapitulatif, de la liste ou de la réservation."
  - q: "Que signifie une réponse 423 ?"
    a: "La connexion à Little Hotelier est suspendue pour l'établissement après plusieurs échecs de connexion (lh_frozen). Rien n'a été tenté : réessayer ne servira à rien tant que l'identifiant n'est pas corrigé."
---

La plupart des bugs d'intégration ne concernent pas le scénario idéal. Ils apparaissent lorsque l'API dit « doucement » ou « je n'ai pas pu joindre l'autre système » en plein milieu d'une tâche. Ce guide explique la limite de débit de Hotelier Tools, comment patienter sur un 429 et comment relancer après un 502 sans créer une seconde réservation.

Les exemples utilisent Node.js 22+. Pour le tableau complet des erreurs, consultez la [référence de la REST API](/blog/hotelier-tools-openapi-rest-api-reference).

## La limite

La limite est de **100 requêtes par minute et par adresse IP**. Les en-têtes vous indiquent où vous en êtes :

- `X-RateLimit-Limit` : votre plafond pour la fenêtre
- `X-RateLimit-Remaining` : appels restants
- `X-RateLimit-Reset` : moment de réinitialisation de la fenêtre

Si vous la dépassez, vous obtenez un `429`, avec `Retry-After` en secondes. La limite est par IP : un serveur qui exécute dix scripts via une même adresse partage un seul budget.

## Lire les en-têtes à chaque appel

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

## Patienter sur un 429

Utilisez `Retry-After` lorsqu'il est présent, et repliez-vous sur un backoff exponentiel lorsqu'il ne l'est pas. Plafonnez le nombre de tentatives pour qu'une tâche défaillante s'arrête au lieu de tourner dans le vide.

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

Utilisez ce wrapper uniquement pour les lectures. Relancer une lecture est sans risque. Relancer une écriture demande les vérifications ci-dessous.

## Relancer en toute sécurité : GET ou POST

| Type d'appel | Peut-on le répéter ? | Que faire avant une relance |
|---|---|---|
| `GET` (listes, lectures, téléchargements) | Oui | Relancez simplement avec backoff |
| `POST` qui crée quelque chose (`/reservations`, factures, liens de paiement) | Pas aveuglément | Cherchez d'abord l'objet |
| `POST` qui envoie (e-mails, messages aux clients, dépôts) | Non | Vérifiez le journal ou la boîte d'envoi avant de renvoyer |
| `POST /price-recommendations/apply` et autres écritures de prix | Non | Lisez la valeur actuelle et le journal des prix |

## Le cas dangereux : create_uncertain

Lorsque `POST /reservations` renvoie `502` avec `create_uncertain`, le serveur n'a pas pu confirmer si Little Hotelier a créé la réservation. Elle existe peut-être. Renvoyer le même corps peut créer un doublon.

La séquence sûre :

1. Arrêtez-vous. Ne renvoyez pas la requête.
2. Recherchez la réservation avec `GET /guests?query=` en utilisant le nom, l'e-mail ou le téléphone du client, ou listez les réservations pour la fenêtre d'arrivée.
3. Si vous la trouvez, notez l'identifiant et poursuivez.
4. Si vous ne la trouvez pas après une courte attente, créez-la une seule fois de plus et consignez les deux tentatives.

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

## Autres codes de statut qui demandent une réaction différente

- **423 `lh_frozen`.** La connexion à Little Hotelier est suspendue pour l'établissement après des échecs de connexion. Rien n'a été tenté. Réessayer en boucle peut prolonger la suspension. Corrigez l'identifiant sur la page Identifiants.
- **502 `lh_unavailable`.** Little Hotelier n'a pas répondu. L'écriture n'a pas eu lieu. Patientez et réessayez, comme pour les lectures.
- **503.** Le service ne peut pas le faire pour l'instant, par exemple parce qu'un fournisseur d'e-mail est en panne. Réessayez plus tard.
- **402 ou 403.** Forfait ou permission. Réessayer ne changera pas la réponse.

## Concevoir des tâches qui se comportent bien

- **Étalez le travail.** Une tâche qui effectue 300 lectures en une minute atteindra le 429. Exécutez-la par fenêtres, comme décrit dans [lister les réservations avec du code](/blog/hotel-api-list-reservations-code).
- **Journalisez chaque écriture.** Gardez la requête, le statut de la réponse et le code de données. Vous en aurez besoin lorsque `create_uncertain` apparaît.
- **Une tâche par usage.** Un rapport nocturne et un tableau de bord en direct n'ont pas besoin de partager la même boucle.
- **Arrêtez-vous sur 401 et 403.** Ce sont des problèmes de configuration. Le backoff ne les résoudra pas et ne fera que les masquer.

## En résumé

- 100 requêtes par minute et par IP. Lisez `X-RateLimit-Remaining` et respectez `Retry-After`.
- Patientez et relancez les lectures librement ; vérifiez avant de relancer tout ce qui crée ou envoie.
- `create_uncertain` signifie : cherchez d'abord, décidez ensuite. Ne renvoyez jamais aveuglément.
- 401, 402, 403 et 423 ne sont pas des problèmes de relance. Corrigez la cause.

À lire aussi : [authentification et erreurs de clé](/blog/hotel-api-authentication-api-keys) et [les factures via l'API](/blog/hotel-api-invoices-pdf-download).
