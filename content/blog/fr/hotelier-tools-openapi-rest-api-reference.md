---
title: "API REST Hotelier Tools : la spécification OpenAPI, chaque groupe d'endpoints et comment l'appeler"
seoTitle: "API REST Hotelier Tools et spec OpenAPI (référence 2026)"
description: "Spec de l'API Hotelier Tools : 205 chemins, 244 opérations en 27 groupes, auth Bearer avec clés htk_, codes d'erreur, limite de débit et exemples curl."
date: 2026-11-25
category: api
tags: [api, rest, openapi, swagger, little hotelier, développeurs, référence]
keywords: [api hotelier tools, hotelier tools openapi, hotelier tools openapi json, référence api rest little hotelier, endpoints api little hotelier, little hotelier openapi, spécification openapi api hôtel, authentification api little hotelier, limite de requêtes api little hotelier]
feature: api-mcp
demoPath: /developer/rest-api
cover: /images/blog/demo/en/rest-api-reference.webp
coverAlt: "Page de référence de l'API REST dans Hotelier Tools listant les groupes d'endpoints avec leurs méthodes et leurs chemins, et une section d'exploration interactive en dessous"
faq:
  - q: "Où se trouve la spécification OpenAPI de Hotelier Tools ?"
    a: "À l'adresse https://dashboard.hotelier.tools/api/v1/openapi.json. C'est de l'OpenAPI 3.0.3, intitulée Hotelier Tools API, version 1.0.0, et vous pouvez la charger dans Swagger UI, Postman, Insomnia ou n'importe quel générateur de code."
  - q: "Comment s'authentifier auprès de l'API Hotelier Tools ?"
    a: "Envoyez Authorization: Bearer htk_YOUR_KEY. Créez la clé dans Developer, API & MCP, API Keys. Une clé agit sur un seul établissement, en tant que la personne qui l'a créée, avec le rôle actuel de cette personne. Seuls /health, /openapi.json et GET /methods sont publics."
  - q: "Que signifient les codes de statut ?"
    a: "401 signifie que la clé est absente ou invalide. 403 signifie que votre rôle n'autorise pas l'opération (data.code vaut permission_denied). 402 signifie que l'abonnement n'inclut pas la fonctionnalité. 409 account_mismatch signifie que la clé appartient à un autre établissement. 429 correspond à la limite de débit. Lisez data.code plutôt que le message."
  - q: "Quelle est la limite de débit ?"
    a: "100 requêtes par minute par adresse IP. Les réponses contiennent X-RateLimit-Limit, X-RateLimit-Remaining et X-RateLimit-Reset. Une réponse 429 inclut aussi Retry-After."
  - q: "Puis-je créer des réservations via l'API ?"
    a: "Oui, avec POST /reservations, qui nécessite reservations.edit. Si la réponse est 502 avec create_uncertain, la réservation existe peut-être déjà : vérifiez avant de renvoyer la requête."
  - q: "L'API est-elle stable ?"
    a: "Elle est en bêta. La spécification et la liste des méthodes peuvent changer, donc figez votre intégration à une date et vérifiez la spécification avant chaque version. Il n'existe pas encore de clé de sandbox publique ni de SDK officiel."
---

L'API REST de Hotelier Tools donne à votre établissement Little Hotelier une interface JSON sur HTTPS. Sa description OpenAPI publique se trouve à l'adresse **https://dashboard.hotelier.tools/api/v1/openapi.json**. Elle liste **205 chemins et 244 opérations** répartis en **27 groupes**, avec 84 types de données nommés. Cette page explique comment la spécification est organisée, comment s'authentifier, ce que signifient les erreurs et comment faire votre premier appel.

Si vous voulez seulement la version courte, lisez d'abord [Little Hotelier a-t-il une API ?](/blog/little-hotelier-api). Pour le côté IA, consultez [ce qu'est un serveur MCP](/blog/what-is-mcp-server-hotels) et [le guide de configuration MCP](/blog/little-hotelier-mcp-claude-code-cursor-vscode).

::callout{type="note" title="Une API indépendante, pas une API officielle de SiteMinder"}
Hotelier Tools n'est ni affilié à SiteMinder ou Little Hotelier, ni approuvé par eux. L'API utilise l'identifiant Little Hotelier de votre propre établissement. Elle est en bêta, et la spécification indique que `/api/v1` fait partie de la fonctionnalité API & MCP de l'abonnement Pro. Vérifiez les tarifs avant de bâtir dessus.
::

## Où trouver la spécification

- **JSON OpenAPI :** `https://dashboard.hotelier.tools/api/v1/openapi.json`. Version 3.0.3, titre « Hotelier Tools API », version 1.0.0, contact support support@hotelier.tools.
- **Serveurs :** la spécification liste `https://dashboard.hotelier.tools/api/v1` comme production et `/api/v1` comme serveur relatif pour l'hôte courant.
- **Explorateur interactif :** la page de l'API REST dans Developer, **REST API & Swagger** (`/developer/rest-api`), avec des modèles de code.

Importez le JSON dans Swagger UI, Postman, Insomnia ou le générateur de code de votre choix. La spécification est aussi la liste de paramètres la plus exacte, car cet article ne reprend pas chaque champ.

::demo-cta{path="/developer/rest-api"}
::

::screenshot{src="/images/blog/demo/en/rest-api-demo-live.jpg" alt="Page REST API et Swagger de la démo Hotelier Tools : avertissement d'instance de démonstration, zone d'autorisation rapide pour un jeton Bearer, URL de base https://demo.hotelier.tools/api/v1 et modèles de code cURL, JavaScript, Python et PowerShell" caption="La page REST API dans la démo : collez une clé dans Autorisation rapide pour tester l'explorateur, ou copiez un modèle de code." path="/developer/rest-api" width="1568" height="744"}
::

## Authentification

Tous les endpoints sauf `GET /health`, `GET /openapi.json` et `GET /methods` nécessitent un jeton Bearer. Deux types sont acceptés :

- **Clé API**, commençant par `htk_`, envoyée sous la forme `Authorization: Bearer htk_xxxxxxxx`. Créez-en une dans **Developer > API & MCP > API Keys**. Vous pouvez avoir jusqu'à 10 clés.
- **JWT Supabase** issu d'une session de navigateur, utilisé par le tableau de bord Hotelier Tools lui-même.

Une clé est liée à un seul établissement et agit en tant que la personne qui l'a créée, avec le rôle **actuel** de cette personne. Trois conséquences comptent en pratique :

1. Une clé de la réception peut faire ce que la réception a le droit de faire, et rien de plus.
2. Si quelqu'un est retiré de l'équipe, ses clés cessent de fonctionner dès la requête suivante.
3. Vous n'envoyez pas d'en-tête d'établissement. Une clé d'un autre établissement renvoie `409 account_mismatch`.

Chaque opération indique ce dont elle a besoin, à la fois dans sa description (« Access ») et dans une extension `x-permission`. Par exemple `reservations.view`, `reservations.edit`, `invoicing.issue`, `pricing.view` et `invoice_links.manage`. La spécification renvoie vers un document de permissions du projet, pour que vous puissiez voir quel rôle a quelle permission.

Stockez la clé dans une variable d'environnement, pas dans un fichier que vous commitez :

::screenshot{src="/images/blog/demo/en/api-keys-demo-live.jpg" alt="Page des clés API de la démo Hotelier Tools : guide en quatre étapes, formulaire de création de clé avec champ de nom et bouton, puis liste des clés actives" caption="Nommez chaque clé d'après l'outil qui l'utilise. La clé n'est affichée qu'une fois, à sa création, et vous pouvez la révoquer à tout moment." path="/developer/api-keys" width="1568" height="744"}
::

```bash [Terminal]
export HT_API_KEY="htk_YOUR_KEY"
curl -s https://dashboard.hotelier.tools/api/v1/reservations?startDate=2027-01-01&endDate=2027-01-07&limit=20 \
  -H "Authorization: Bearer $HT_API_KEY"
```

## Erreurs

Les erreurs ont toutes la même forme :

```json [error body]
{
  "statusCode": 403,
  "statusMessage": "Forbidden",
  "data": { "code": "permission_denied", "permission": "invoicing.issue" }
}
```

Lisez `data.code`, pas la phrase, car la phrase peut changer. Les codes de statut qui ont une signification :

| Statut | Signification |
|---|---|
| 400 | Requête incorrecte ou paramètre manquant |
| 401 | L'identifiant est absent ou invalide. Seul ce statut a cette signification. |
| 402 | L'abonnement n'inclut pas cela (`plan_blocked`), ou toutes les places sont prises (`seat_limit`). Uniquement là où le serveur applique les abonnements. |
| 403 | Votre rôle n'a pas la permission (`permission_denied`, avec `data.permission`), ou l'action est réservée au propriétaire |
| 404 | Introuvable. Un enregistrement d'un autre établissement reçoit la même réponse. |
| 409 | L'état actuel le refuse, par exemple `already_member` ou `link_closed`, ou `account_mismatch` pour une clé d'un autre établissement |
| 422 | Paramètres de requête invalides |
| 423 | La connexion à Little Hotelier est suspendue pour cet établissement après des échecs de connexion (`lh_frozen`). Rien n'a été tenté. |
| 429 | Limite de débit atteinte. Respectez `Retry-After`. |
| 500 | Erreur inattendue côté serveur |
| 502 | Little Hotelier n'a pas répondu (`lh_unavailable`), ou un e-mail a échoué (`email_failed`, rien n'a changé). Pour `POST /reservations`, `create_uncertain` signifie que la réservation existe peut-être : vérifiez avant de renvoyer. |
| 503 | Le serveur ne peut pas le faire maintenant, par exemple si le service d'e-mail est en panne (`invite_email_failed`) |

La spécification les définit comme des réponses partagées : BadRequest, Unauthorized, PaymentRequired, Forbidden, NotFound, Conflict, ValidationError, Locked, RateLimited, InternalError, BadGateway et ServiceUnavailable.

## Limite de débit

La limite est de **100 requêtes par minute par adresse IP**. Chaque réponse contient :

- `X-RateLimit-Limit` : votre plafond
- `X-RateLimit-Remaining` : les appels restants dans la fenêtre
- `X-RateLimit-Reset` : le moment où la fenêtre se réinitialise

Quand vous l'atteignez, vous recevez `429` avec `Retry-After`. Regroupez vos lectures, par exemple un `GET /reservations` par fenêtre de dates, et non un appel par réservation.

## Les groupes d'endpoints

Le tableau liste chaque groupe de la spécification, son nombre d'opérations et ce qu'il couvre. Les nombres comptent les opérations, pas les chemins.

| Groupe | Ops | Ce qu'il couvre |
|---|---|---|
| Réservations | 24 | Lister, créer, lire et modifier les réservations, les factures et la journée de la réception |
| Méthodes | 26 | Méthodes Little Hotelier découvertes automatiquement, exécutées par leur nom |
| Factures reçues | 19 | Factures fournisseurs : envoi, lecture par l'IA, statut, export pour le comptable |
| Liens de facture client | 23 | Liens qui permettent aux clients de saisir leurs informations de facturation, et vérification de ce qu'ils envoient |
| Équipe | 12 | Membres, invitations, rôles personnalisés et journal d'audit de l'équipe |
| Établissement | 13 | Informations sur l'établissement, noms, profil client et traductions par IA, publiés dans Little Hotelier |
| Enquête INE | 13 | Fiche de l'établissement, rapports d'occupation enregistrés, validation et dépôt auprès de l'INE |
| Facturation au départ | 8 | Facturation automatique : inscription, la tâche quotidienne et son résumé |
| Relances de paiement | 8 | Règles de relance, aperçus, envois et journal |
| Codes promo | 11 | Codes promo du site web, aperçus, écritures avec journal, pause et reprise |
| Émetteurs de factures | 11 | Émetteurs de factures, logos et facturation d'un séjour au nom d'une autre société |
| Registre des clients | 10 | Arrivées, statut du registre de police et liens d'enregistrement |
| E-mails reçus | 5 | E-mails de l'équipe, leur analyse par l'IA et les abonnements |
| Messagerie client | 6 | Boîte de réception des clients, conversations liées aux réservations et réponses |
| File de disponibilité | 6 | Attente de dates complètes : file, exécution immédiate et paramètres |
| Contrôles automatiques | 5 | Problèmes détectés par les contrôles, résolution, nouvelle vérification et suppression |
| Liste des clients à ne pas reprendre | 5 | Liste de surveillance des clients et vérifications sur une réservation |
| Boîte mail de l'hôtel | 6 | L'adresse de facturation qui reçoit le courrier des fournisseurs |
| Paiements | 7 | Liens de paiement, paramètres de prépaiement OTA |
| Paiements Expedia | 5 | Séjours Expedia Collect et demandes de paiement |
| Recommandations de prix | 4 | Prix recommandés, recalcul, application et journal des prix |
| Prix des concurrents | 4 | Prix des concurrents, parité entre canaux et demandes de collecte |
| Tarification | 3 | Règles de tarification et prix avec inventaire |
| Lits d'appoint | 4 | Paramètres des lits d'appoint et arrivées qui nécessitent un lit ou un lit bébé |
| Tâches planifiées | 3 | Tâches en arrière-plan : vérifier, planifier, mettre en pause et exécuter maintenant |
| Clients | 1 | Rechercher des clients par nom, téléphone, e-mail ou référence de réservation |
| Compte | 1 | En tant que qui et où la clé agit |
| Système | 1 | Contrôle de santé (public) |

### Quelques appels pour commencer

- `GET /reservations?startDate=&endDate=&status=&limit=` : fenêtre d'arrivée, jusqu'à 100 par appel (50 par défaut). Nécessite `reservations.view`.
- `GET /reservations/{id}` : une réservation par ID numérique ou UUID.
- `GET /reservations/{id}/invoices` et `POST /reservations/{id}/invoices` : lire le résumé des factures, ou en générer une. La génération nécessite `invoicing.issue`, et son corps accepte les indicateurs `force` et `send`. `send` envoie un e-mail au client, à utiliser avec prudence.
- `GET /reservations/{id}/invoices/{invoiceId}/download` : le PDF d'une facture.
- `GET /prices?startDate=&endDate=` : prix et inventaire pour une plage de dates (les deux sont obligatoires).
- `GET /guests?query=` : recherche par nom, téléphone, e-mail et référence de réservation, avec pagination.
- `GET /room-types?startDate=` : types de chambres et leur inventaire à partir d'une date de début.
- `GET /methods` et `POST /methods/{methodName}` : découvrir et exécuter les méthodes Little Hotelier. `GET /methods` est public, donc un client IA peut les lister sans clé.

Le schéma `Reservation` est décrit comme « shape may vary » (la forme peut varier) et contient `id`, `guestName`, `status` (`confirmed`, `cancelled`, `checked_in`, `checked_out` ou `no_show`), `checkIn`, `checkOut`, `roomType` et `totalAmount`. Vérifiez la réponse réelle pour chaque champ dont vous avez besoin.

## Les écritures et les points de vigilance

Les appels en lecture ne modifient rien. Les appels en écriture modifient de vraies données dans Little Hotelier :

- La création d'une facture est répétable : chaque `POST /reservations/{id}/invoices` peut en créer une nouvelle. Lisez d'abord le résumé.
- Les e-mails aux clients et à l'équipe sont réels. Les opérations `send`, `email` et `submit-ine` envoient des messages ou des déclarations.
- Les écritures de prix, comme `POST /price-recommendations/apply`, changent ce que paient les clients.
- Les liens de paiement et les relances peuvent atteindre les clients.

Utilisez les endpoints `preview` lorsqu'ils existent (relances de paiement, codes promo, offres de liens de facture), et réservez l'indicateur `force` aux cas où une personne a lu l'avertissement.

## Vérifications rapides dans le code

```js [Node 22+]
const res = await fetch("https://dashboard.hotelier.tools/api/v1/reservations?startDate=2027-01-01&endDate=2027-01-07&limit=20", {
  headers: { Authorization: `Bearer ${process.env.HT_API_KEY}` }
});
if (res.status === 429) console.log("Wait", res.headers.get("Retry-After"), "seconds");
const body = await res.json();
if (!res.ok) console.error(body.data?.code, body.statusMessage);
```

## En résumé

- La spécification se trouve à `https://dashboard.hotelier.tools/api/v1/openapi.json` : OpenAPI 3.0.3, 205 chemins, 244 opérations, 27 groupes.
- Authentifiez-vous avec `Authorization: Bearer htk_...`. La clé agit en tant que son créateur, avec son rôle actuel.
- Lisez `data.code` en cas d'erreur. 401 concerne l'authentification, 403 la permission, 402 l'abonnement.
- La limite est de 100 requêtes par minute par IP, avec `Retry-After` sur les 429.
- Les écritures modifient de vraies données : utilisez les étapes d'aperçu et de confirmation.
- L'API est en bêta. Figez votre code à une date et revérifiez la spécification avant chaque version.
