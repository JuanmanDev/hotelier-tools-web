---
title: "Connecter n8n à Little Hotelier : la REST API, le serveur MCP et une configuration sûre (avec exemples)"
seoTitle: "Connecter n8n à Little Hotelier : API et MCP (2026)"
description: "Connectez n8n à Little Hotelier via la REST API ou le serveur MCP de Hotelier Tools : identifiants, test, relances, pagination et configuration sûre."
date: 2026-11-26
category: api
tags: [n8n, mcp, api, automatisation, little hotelier, intégrations, développeurs, no-code]
keywords: [n8n little hotelier api, connecter n8n pms hôtel, n8n serveur mcp hôtel, intégration n8n little hotelier, little hotelier n8n, connexion api hôtel n8n, n8n mcp client tool, configuration hotelier tools n8n]
feature: automations
demoPath: /developer/mcp-setup
cover: /images/blog/demo/en/mcp-setup.webp
coverAlt: "Page de configuration MCP dans Hotelier Tools avec l'adresse du serveur, l'emplacement de la clé Bearer et les onglets de configuration client pour connecter un client IA"
faq:
  - q: "n8n peut-il se connecter directement à Little Hotelier ?"
    a: "Little Hotelier ne propose pas d'API publique aux propriétaires d'établissement. n8n se connecte via la REST API de Hotelier Tools ou son serveur MCP, avec votre clé API Hotelier Tools, qui agit sur votre établissement Little Hotelier avec vos permissions."
  - q: "Quelle différence entre la connexion REST et la connexion MCP dans n8n ?"
    a: "La connexion REST utilise le nœud HTTP Request et des endpoints fixes que vous choisissez : le workflow est donc prévisible. La connexion MCP laisse un agent IA dans n8n choisir les outils. Utilisez REST pour les tâches planifiées et MCP pour les flux de type agent que vous relisez avec soin."
  - q: "Où mettre la clé API dans n8n ?"
    a: "Dans un identifiant Header Auth avec le nom Authorization et la valeur Bearer htk_... Réutilisez cet identifiant dans chaque nœud HTTP Request, pour ne changer la clé qu'à un seul endroit."
  - q: "Un agent n8n peut-il faire des modifications dans Little Hotelier ?"
    a: "Oui, si la clé a des permissions d'écriture et que l'agent appelle un outil d'écriture. Les outils d'écriture s'exécutent dès qu'ils sont appelés, sans carte de validation : gardez donc les agents sur des outils de lecture, sauf si une personne relit chaque étape."
  - q: "Comment tester d'abord la connexion ?"
    a: "Appelez GET /account/context avec un nœud HTTP Request. Il renvoie au nom de qui la clé agit et si le compte est en règle, et il ne nécessite aucune autre donnée."
---

n8n est l'outil que beaucoup d'équipes hôtelières choisissent pour automatiser sans développeur d'astreinte : une planification, quelques nœuds, et un e-mail ou une feuille de calcul à la fin. Ce guide montre comment connecter n8n à Little Hotelier via Hotelier Tools, soit avec la REST API pour des tâches planifiées prévisibles, soit avec le serveur MCP pour des flux de type agent. Il couvre les identifiants, un premier appel de test, les relances et les erreurs qui provoquent des échecs silencieux.

Lisez d'abord [l'authentification à l'API](/blog/hotel-api-authentication-api-keys) pour créer une clé. Little Hotelier lui-même ne propose pas d'API aux propriétaires : cette voie est donc celle à utiliser. Voir [Little Hotelier a-t-il une API ?](/blog/little-hotelier-api) pour le contexte.

## Choisir REST ou MCP

| | REST avec HTTP Request | MCP avec un nœud client MCP |
|---|---|---|
| Idéal pour | Planifications, rapports, synchronisation vers une feuille ou une base | Un agent qui répond à des questions ou choisit des étapes |
| Qui décide des appels | Vous, dans le workflow | L'agent, parmi les outils proposés par le serveur |
| Prévisibilité | Élevée : même endpoint, mêmes champs | Plus faible : l'agent peut choisir d'autres outils |
| Risque d'écriture | Vous contrôlez chaque écriture | Les écritures s'exécutent dès que l'agent les appelle |
| Commencer par | [Lister les réservations](/blog/hotel-api-list-reservations-code) | [La liste des outils](/blog/hotelier-tools-mcp-tools-list) |

Commencez par REST. Ajoutez MCP quand vous savez à quelles questions vous voulez qu'un agent réponde.

## Option 1 : REST avec le nœud HTTP Request

### Créer l'identifiant

Dans n8n, créez un identifiant **Header Auth** nommé `Hotelier Tools` :

- Nom de l'en-tête : `Authorization`
- Valeur de l'en-tête : `Bearer htk_YOUR_KEY`

Chaque nœud HTTP Request utilise cet identifiant. Si la clé change, vous ne mettez à jour qu'un seul endroit.

### Tester avec l'endpoint du compte

Ajoutez un nœud **HTTP Request** avec :

- Méthode : `GET`
- URL : `https://dashboard.hotelier.tools/api/v1/account/context`
- Authentication : Generic Credential Type, Header Auth, `Hotelier Tools`

Exécutez-le. Une réponse saine indique au nom de qui la clé agit. Si vous obtenez un 401, la valeur de l'en-tête est erronée. Si vous obtenez un 403, la clé n'a pas une permission nécessaire pour l'étape suivante.

### Appeler l'endpoint des réservations

Utilisez `GET /reservations` avec `startDate` et `endDate` dans les paramètres de requête, comme dans [le workflow n8n des arrivées](/blog/n8n-daily-arrivals-email-little-hotelier). Gardez la fenêtre courte. L'endpoint renvoie jusqu'à 100 lignes par appel, et les lignes se trouvent dans `data`.

### Rendre le nœud tolérant aux incidents

Sur le nœud HTTP Request, ouvrez **Settings** et réglez :

- **Retry On Fail :** activé, trois essais, espacés de 60 secondes
- **Continue On Fail :** seulement si un nœud suivant vérifie les erreurs, sinon laissez-le désactivé

Relancez les lectures librement. N'ajoutez pas de relances à un nœud qui crée une réservation ou envoie un message, car une relance peut dupliquer l'action. [Le guide des limites de débit et des relances](/blog/hotel-api-rate-limits-retries-errors) explique le cas `create_uncertain`.

### Découper les longues périodes avec un nœud Loop

Pour récupérer un mois, utilisez un nœud **Split In Batches** ou **Loop Over Items** avec une liste de fenêtres hebdomadaires, et un court nœud **Wait** entre les appels. L'API autorise 100 requêtes par minute et par IP : un appel par fenêtre reste donc largement dans la limite.

Voici un nœud Code qui construit les fenêtres, que vous pouvez coller avant la boucle :

```js [Code node: weekly windows]
// Produces one item per 7-day window starting from a date, for a month or more.
const start = new Date($json.startDate + 'T00:00:00Z');
const weeks = Number($json.weeks ?? 4);
const items = [];
for (let i = 0; i < weeks; i++) {
  const s = new Date(start); s.setUTCDate(s.getUTCDate() + i * 7);
  const e = new Date(s);     e.setUTCDate(e.getUTCDate() + 7);
  items.push({ json: {
    startDate: s.toISOString().slice(0, 10),
    endDate: e.toISOString().slice(0, 10),
  }});
}
return items;
```

Associez `startDate` et `endDate` de chaque élément aux paramètres de requête du nœud HTTP Request.

## Option 2 : MCP dans n8n

Les versions récentes de n8n incluent un nœud client MCP. Les libellés exacts changent d'une version à l'autre : consultez donc la documentation de votre version pour le nœud MCP Client Tool. Les paramètres nécessaires sont les mêmes partout :

- **Endpoint :** `https://dashboard.hotelier.tools/api/mcp`
- **Transport :** HTTP streamable (la page de configuration MCP indique la valeur actuelle)
- **Authentification :** un en-tête nommé `Authorization` avec `Bearer htk_YOUR_KEY`

Connectez-le à un nœud AI Agent, et donnez à l'agent une consigne claire, par exemple : « Réponds aux questions sur les arrivées et les chambres. Utilise uniquement les outils de lecture. Ne modifie jamais une réservation. »

::callout{type="warning" title="Les outils d'écriture s'exécutent sans carte de validation"}
Dans le tableau de bord Hotelier Tools, une modification attend qu'une personne la valide. Via MCP, un outil d'écriture s'exécute dès que l'agent l'appelle. Donnez à l'agent une clé avec des permissions de lecture uniquement, sauf si une personne relit chaque étape avant que l'agent n'agisse.
::

## Liste de contrôle de sécurité

- Gardez la clé dans un identifiant, jamais dans les paramètres d'un nœud ni dans des notes.
- Créez une clé pour n8n et nommez-la `n8n-production`, pour pouvoir la révoquer seule.
- Donnez à cette clé uniquement les permissions dont les workflows ont besoin.
- Utilisez une clé distincte pour les tests, avec un établissement de test si vous en avez un.
- Exportez les workflows sans les identifiants, et vérifiez tout export avant de le partager.

## Dépannage

- **Le nœud fonctionne dans l'éditeur mais pas selon la planification.** Vérifiez le fuseau horaire du workflow et que le workflow est actif.
- **Résultats vides.** Affichez une fois la réponse complète et vérifiez la fenêtre de dates et le filtre `status`.
- **Erreurs inexplicables.** Lisez `data.code` dans le corps de la réponse. C'est plus fiable que le message.

## En résumé

- Utilisez des identifiants Header Auth avec `Authorization: Bearer htk_...`.
- Testez avec `GET /account/context` avant toute autre chose.
- Utilisez REST pour le travail planifié et ne relancez que les lectures.
- Utilisez MCP pour les agents, avec des permissions de lecture, sauf si une personne valide chaque écriture.

Ensuite : [le workflow des arrivées quotidiennes](/blog/n8n-daily-arrivals-email-little-hotelier), ou [la liste complète des outils MCP](/blog/hotelier-tools-mcp-tools-list).
