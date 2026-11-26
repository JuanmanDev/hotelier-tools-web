---
title: "Lister les réservations Little Hotelier via l'API : exemples curl, Node.js et Python"
seoTitle: "Lister les réservations via l'API Hotelier Tools (code)"
description: "Exemples pour lister les réservations par date et statut, en obtenir une et parcourir les périodes chargées avec l'API Hotelier Tools (curl, Node.js, Python)."
date: 2026-11-26
category: api
tags: [api, réservations, code, curl, node.js, python, little hotelier, rest]
keywords: [api réservations little hotelier, lister réservations api, exemple api réservations hôtel, little hotelier api curl, little hotelier api node.js, réservations hôtel python, endpoint réservations hotelier tools, obtenir réservation par id api hôtel]
feature: api-mcp
demoPath: /developer/rest-api
cover: /images/blog/demo/en/rest-api-reference.webp
coverAlt: "Page de référence de la REST API dans Hotelier Tools listant les groupes d'endpoints, avec le groupe Réservations et des modèles de code pour cURL, JavaScript, Python et PowerShell"
faq:
  - q: "Quel est l'endpoint pour lister les réservations ?"
    a: "GET https://dashboard.hotelier.tools/api/v1/reservations avec les paramètres de requête startDate, endDate, et en option status et limit. Il nécessite la permission reservations.view."
  - q: "Quel est le nombre maximal de réservations par appel ?"
    a: "100 par appel. La valeur par défaut est 50. Pour en obtenir davantage, réduisez la fenêtre de dates et rappelez, plutôt que de demander des milliers de lignes d'un coup."
  - q: "Comment obtenir une seule réservation ?"
    a: "Appelez GET /reservations/{id} avec l'identifiant numérique ou l'UUID. Une réservation d'un autre établissement renvoie le même 404 qu'une réservation inexistante."
  - q: "Pourquoi mon code affiche-t-il une structure différente de celle des exemples ?"
    a: "Le schéma Reservation est décrit comme pouvant varier dans sa forme. Affichez une fois la réponse complète, vérifiez les champs dont vous avez besoin, et lisez-les par leur nom plutôt que par leur position."
  - q: "Puis-je filtrer les réservations par statut ?"
    a: "Oui. Le paramètre status accepte des valeurs comme confirmed, cancelled, checked_in, checked_out et no_show, telles qu'elles figurent dans le schéma Reservation."
---

Lister les réservations est le premier appel que font la plupart des intégrations : un rapport quotidien, une feuille de calcul, un tableau de bord ou une automatisation qui vérifie qui arrive demain. Ce guide présente l'appel `GET /reservations` avec sa fenêtre de dates et son filtre de statut, la consultation d'une seule réservation, et une façon simple de parcourir une période chargée. Les exemples sont en curl, Node.js 22+ et Python 3.11+.

Avant de commencer, créez une clé comme décrit dans [l'authentification à l'API](/blog/hotel-api-authentication-api-keys). La clé nécessite la permission `reservations.view`.

## La requête

| Paramètre | Obligatoire | Remarques |
|---|---|---|
| `startDate` | Oui en pratique | Début de la fenêtre, `YYYY-MM-DD` |
| `endDate` | Oui en pratique | Fin de la fenêtre, `YYYY-MM-DD` |
| `status` | Non | `confirmed`, `cancelled`, `checked_in`, `checked_out` ou `no_show` |
| `limit` | Non | De 1 à 100, 50 par défaut |

Les dates correspondent à la fenêtre d'arrivée que l'API utilise pour la requête. Choisissez une fenêtre que vous pourriez expliquer à un collègue, comme « les arrivées de la semaine prochaine », et gardez-la courte.

La réponse comporte un indicateur `success`, un `count` et les lignes dans `data`. Lisez le tableau depuis `body.data`, pas depuis le niveau supérieur.

## curl

```bash [Terminal]
curl -s "https://dashboard.hotelier.tools/api/v1/reservations?startDate=2027-01-01&endDate=2027-01-07&status=confirmed&limit=100" \
  -H "Authorization: Bearer $HT_API_KEY"
```

Faites passer la sortie par `jq` si vous l'avez, pour la lire pendant que vous découvrez sa structure :

```bash [Terminal]
curl -s "https://dashboard.hotelier.tools/api/v1/reservations?startDate=2027-01-01&endDate=2027-01-07&limit=5" \
  -H "Authorization: Bearer $HT_API_KEY" | jq .
```

## Node.js

Cette version affiche un résumé lisible et échoue bruyamment en cas d'erreur, afin qu'une clé défectueuse ne passe pas pour « aucune réservation ».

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

## Obtenir une réservation

Lorsque vous avez un identifiant issu d'une liste, récupérez la fiche complète. L'identifiant peut être l'ID numérique ou l'UUID.

```bash [Terminal]
curl -s "https://dashboard.hotelier.tools/api/v1/reservations/{id}" \
  -H "Authorization: Bearer $HT_API_KEY"
```

## Parcourir une période chargée

Ce guide ne suit aucun curseur : le schéma sûr consiste donc à découper la période en fenêtres et à garder chaque appel sous la limite de 100 lignes. Par exemple, un appel par semaine de l'année plutôt qu'un seul appel pour douze mois :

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

Si une fenêtre renvoie exactement 100 lignes, coupez-la en deux et rappelez. Vous restez ainsi bien en dessous de la limite de débit décrite dans [limites de débit et relances](/blog/hotel-api-rate-limits-retries-errors).

## Vérifier les données obtenues

- Affichez une réponse complète avant d'écrire du code d'analyse. Les lignes se trouvent dans `body.data`. Le schéma Reservation est documenté comme pouvant varier dans sa forme.
- Comparez les totaux avec le calendrier Little Hotelier pour un jour que vous connaissez bien. Les écarts viennent généralement de la fenêtre de dates, pas de l'API.
- Traitez `cancelled` et `no_show` comme des états à part dans vos rapports. Ne les comptez pas comme des réservations.

## Pour aller plus loin

- Lisez les prix et les types de chambre pour la même fenêtre : [prix, types de chambre et disponibilités](/blog/hotel-api-prices-room-types-availability).
- Automatisez une liste quotidienne des arrivées sans écrire de code : [le workflow n8n des arrivées quotidiennes](/blog/n8n-daily-arrivals-email-little-hotelier).

## En résumé

- `GET /reservations` avec `startDate`, `endDate`, et en option `status` et `limit` jusqu'à 100.
- Affichez une fois la structure complète, puis lisez les champs par leur nom.
- Découpez les longues périodes en fenêtres ; ne bouclez jamais sur des appels sans pause.
- Les erreurs arrivent avec `data.code`. Lisez cela, pas la phrase.
