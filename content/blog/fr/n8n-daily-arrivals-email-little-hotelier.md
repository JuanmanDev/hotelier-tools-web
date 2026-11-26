---
title: "Workflow n8n : recevoir par e-mail les arrivées de demain depuis Little Hotelier chaque matin (avec le code)"
seoTitle: "n8n + Little Hotelier : e-mail quotidien des arrivées (2026)"
description: "Créez un workflow n8n qui appelle l'API Hotelier Tools chaque matin, filtre les arrivées de demain et les envoie par e-mail à la réception. Code inclus."
date: 2026-11-26
category: api
tags: [n8n, automatisation, workflow, little hotelier, api, arrivées, réception, no-code]
keywords: [n8n little hotelier, automatisation hôtel n8n, automatisation little hotelier n8n, workflow api hôtel n8n, e-mail quotidien arrivées hôtel automatisation, n8n http request api hôtel, automatisation réception hôtel n8n, hotelier tools n8n]
feature: automations
demoPath: /developer/rest-api
cover: /images/blog/demo/en/daily-lists-arrivals.webp
coverAlt: "Liste quotidienne des arrivées dans Hotelier Tools montrant les clients attendus aujourd'hui avec leurs types de chambre et leurs badges de statut"
faq:
  - q: "Faut-il écrire du code pour utiliser n8n avec Little Hotelier ?"
    a: "Peu. Le nœud HTTP Request effectue l'appel API sans code. Ce workflow utilise un court nœud Code pour le filtre, que vous pouvez aussi réaliser avec les nœuds If et Filter intégrés de n8n."
  - q: "Quel endpoint de l'API le workflow appelle-t-il ?"
    a: "GET /reservations avec startDate et endDate réglés sur demain, plus status=confirmed. Il nécessite la permission reservations.view sur la clé."
  - q: "Où stocker la clé API dans n8n ?"
    a: "Dans un identifiant n8n de type Header Auth, avec le nom Authorization et la valeur Bearer suivie de votre clé htk_. Ne saisissez pas la clé dans le nœud lui-même, car le nœud est visible de toute personne pouvant modifier le workflow."
  - q: "Le workflow enverra-t-il des messages aux clients ?"
    a: "Pas dans cette version. Il se contente de lire les réservations et d'envoyer un e-mail à votre équipe. Ajouter un message aux clients est une étape distincte qui nécessite sa propre validation."
  - q: "Et si l'appel API échoue à 7 h du matin ?"
    a: "Activez Retry On Fail sur le nœud HTTP Request avec une courte attente, et ajoutez une branche d'erreur qui vous envoie le code d'erreur par e-mail. Un workflow qui échoue en silence est pire qu'un workflow en retard."
---

La plupart des réceptions commencent la journée avec la même question : qui arrive aujourd'hui ou demain, et de quoi ont-ils besoin ? Ce tutoriel construit un workflow dans [n8n](https://n8n.io) qui interroge l'API Hotelier Tools chaque matin, conserve les arrivées confirmées de demain et envoie la liste par e-mail à l'équipe. Cela prend environ 20 minutes, n'utilise que l'endpoint des réservations et fonctionne sans que vous ouvriez le tableau de bord.

Il vous faut une instance n8n (cloud ou auto-hébergée), une clé API Hotelier Tools avec `reservations.view` et un nœud e-mail que vous utilisez déjà. Pour la clé, suivez [l'authentification à l'API](/blog/hotel-api-authentication-api-keys).

## Ce que fait le workflow

1. **Schedule Trigger** se déclenche à 07:00 chaque jour.
2. **HTTP Request** appelle `GET /reservations` pour demain avec `status=confirmed`.
3. **Code** ne garde que les lignes dont l'arrivée est demain et met en forme une courte liste.
4. **Send Email** envoie la liste à la réception.

## Étape 1 : stocker la clé comme identifiant

1. Dans n8n, ouvrez **Credentials, Create credential**, et choisissez **Header Auth**.
2. Nom : `Hotelier Tools`.
3. Nom de l'en-tête : `Authorization`.
4. Valeur de l'en-tête : `Bearer htk_YOUR_KEY`.

Enregistrer la clé comme identifiant la garde hors du nœud, hors des workflows exportés et hors des journaux que voient les personnes qui modifient le flux.

## Étape 2 : la planification

Ajoutez un **Schedule Trigger** avec la règle « tous les jours à 07:00 » dans le fuseau horaire de votre hôtel. Réglez aussi le fuseau horaire du workflow dans ses paramètres, pour que 07:00 corresponde à l'heure locale.

## Étape 3 : le nœud HTTP Request

Ajoutez un nœud **HTTP Request** après le déclencheur :

| Paramètre | Valeur |
|---|---|
| Method | GET |
| URL | `https://dashboard.hotelier.tools/api/v1/reservations` |
| Authentication | Generic Credential Type, puis Header Auth, puis **Hotelier Tools** |
| Send Query Parameters | On |
| `startDate` | `{{ $now.plus({ days: 1 }).toFormat('yyyy-MM-dd') }}` |
| `endDate` | `{{ $now.plus({ days: 2 }).toFormat('yyyy-MM-dd') }}` |
| `status` | `confirmed` |
| `limit` | `100` |

Dans **Settings** de ce nœud, activez **Retry On Fail** avec trois essais et 60 secondes d'attente. Un bref incident côté Little Hotelier n'arrête alors pas l'e-mail du matin.

Exécutez le nœud une fois. La sortie contient les champs `success`, `count` et `data`, et les réservations se trouvent dans `data`. Chaque réservation a `guestName`, `status`, `checkIn`, `checkOut`, `roomType` et `totalAmount`. Vérifiez votre propre sortie, car le schéma indique que sa forme peut varier.

::screenshot{src="/images/blog/demo/en/daily-lists-arrivals.webp" alt="Liste quotidienne des arrivées dans Hotelier Tools avec les noms des clients, les types de chambre et les badges de statut des clients attendus aujourd'hui" caption="Les mêmes arrivées que vous enverrez par e-mail depuis n8n, affichées dans le tableau de bord pour comparer les totaux d'une journée." path="/daily-lists"}
::

## Étape 4 : filtrer dans un nœud Code

Ajoutez un nœud **Code** en mode « Run Once for All Items », et collez ceci :

```js [Code node]
// Keep only reservations whose check-in is tomorrow, and build one text line per guest.
const tomorrow = $now.plus({ days: 1 }).toFormat('yyyy-MM-dd');
const rows = ($input.first().json.data ?? []).filter(r => r.checkIn === tomorrow);

const lines = rows
  .sort((a, b) => String(a.roomType ?? '').localeCompare(String(b.roomType ?? '')))
  .map(r => `- ${r.guestName ?? 'Guest'} | ${r.roomType ?? 'room type not set'} | ${r.status}`);

return [{
  json: {
    date: tomorrow,
    count: rows.length,
    subject: `Arrivals tomorrow (${tomorrow}): ${rows.length}`,
    body: rows.length
      ? `Confirmed arrivals for ${tomorrow}:\n\n${lines.join('\n')}`
      : `No confirmed arrivals for ${tomorrow}.`,
  },
}];
```

Deux détails comptent ici. Le filtre compare `checkIn` comme une simple chaîne `YYYY-MM-DD`, donc pas de surprise de fuseau horaire. Et un jour sans aucune arrivée envoie quand même un e-mail, ce qui indique à l'équipe que le workflow s'est exécuté.

## Étape 5 : envoyer l'e-mail

Ajoutez un nœud **Send Email** (ou Gmail, Outlook ou Slack, selon ce que lit l'équipe). Associez :

- **To :** l'adresse de votre réception
- **Subject :** `{{ $json.subject }}`
- **Text :** `{{ $json.body }}`

Envoyez un test à vous-même, puis activez le workflow.

## Erreurs et points de vigilance

- **401 Unauthorized.** L'identifiant est erroné ou la clé a été révoquée. Créez une nouvelle clé et mettez à jour l'identifiant, pas les nœuds.
- **403 avec `permission_denied`.** La clé n'a pas `reservations.view`. Lisez `data.permission` dans le corps de l'erreur.
- **429.** Trop d'appels en une minute. Un workflow quotidien ne devrait jamais en arriver là : vérifiez qu'aucun autre script ne partage l'IP.
- **Zéro ligne un jour chargé.** Vérifiez que le statut de la réservation est `confirmed` et non autre chose. Confirmez aussi la fenêtre de dates dans la sortie.

Ajoutez un workflow **Error Trigger** qui vous envoie un e-mail lorsque celui-ci échoue. Une liste du matin qui n'arrive jamais passe facilement inaperçue.

## L'améliorer, sans prendre de risque

- Ajoutez un second e-mail pour les départs du lendemain matin, avec le même schéma en utilisant `checkOut`.
- Envoyez la liste à Slack plutôt que par e-mail avec la même sortie du nœud Code.
- Gardez le workflow en lecture seule. Un message aux clients ou une modification de réservation doit être une étape distincte et délibérée, avec la validation d'une personne.

Pour les autres façons de connecter n8n, lisez [n8n et Little Hotelier : connecter l'API et le serveur MCP](/blog/n8n-little-hotelier-api-mcp-connect). Pour le détail de l'appel, voyez [lister les réservations avec du code](/blog/hotel-api-list-reservations-code).

## En résumé

- Schedule, HTTP Request, Code, Email : quatre nœuds.
- La clé vit dans un identifiant Header Auth, jamais dans un nœud.
- Filtrez sur `checkIn` comme chaîne de date et envoyez un e-mail même lorsque la liste est vide.
- Activez les relances et un workflow d'erreur, puis restez en lecture seule.
