---
title: "Authentification à l'API Hotelier Tools : créer, stocker et renouveler une clé API (avec curl, Node et Python)"
seoTitle: "API Hotelier Tools : authentification et clés API (2026)"
description: "Créez une clé API htk_, envoyez-la en jeton Bearer, stockez-la en sécurité, renouvelez-la et gérez les erreurs 401 et 403. Exemples curl, Node.js et Python."
date: 2026-11-26
category: api
tags: [api, authentification, clé api, jeton bearer, little hotelier, sécurité, développeurs]
keywords: [clé api hotelier tools, clé api little hotelier, authentification api hôtel, jeton bearer api hôtel, clé api htk, authentification api little hotelier, sécurité api hôtel, renouveler clé api hôtel]
feature: api-mcp
demoPath: /developer/api-keys
cover: /images/blog/demo/en/api-keys.webp
coverAlt: "Page des clés API dans Hotelier Tools avec le formulaire Générer une nouvelle clé, un champ de nom, le bouton Générer la clé et une clé active listée avec un bouton Révoquer"
faq:
  - q: "Comment obtenir une clé API pour Hotelier Tools ?"
    a: "Connectez-vous, reliez Little Hotelier dans Identifiants si ce n'est pas déjà fait, puis ouvrez Développeur, API et MCP, Clés API. Saisissez un nom, appuyez sur Générer la clé et copiez-la aussitôt. Elle commence par htk_ et n'est affichée qu'une seule fois."
  - q: "Combien de clés API puis-je avoir ?"
    a: "Jusqu'à 10 par compte. Donnez à chaque outil sa propre clé, par exemple n8n-prod ou claude-code-laptop, pour pouvoir en révoquer une sans casser les autres."
  - q: "Que signifie une réponse 401 ?"
    a: "La clé est absente, mal saisie, révoquée ou invalide. Seul le 401 signifie cela. Un 403 signifie que la clé fonctionne, mais que votre rôle n'a pas la permission requise par l'appel."
  - q: "Une clé API peut-elle accéder à deux établissements ?"
    a: "Non. Une clé est liée à un seul établissement. Envoyer la clé d'un autre établissement renvoie 409 account_mismatch, et vous n'envoyez aucun en-tête d'établissement."
  - q: "Comment renouveler une clé sans interruption ?"
    a: "Créez d'abord la nouvelle clé, basculez-y vos scripts ou workflows, effectuez un appel réussi, puis révoquez l'ancienne clé sur la page Clés API. Révoquer d'abord arrête toutes les tâches qui l'utilisent encore."
---

Chaque appel à la REST API de Hotelier Tools, et chaque connexion MCP qui utilise une clé, commence par la même chose : un jeton Bearer qui commence par `htk_`. Ce guide explique comment en créer un, où le conserver, comment le renouveler et ce que signifient les erreurs d'authentification. Les exemples utilisent curl, Node.js et Python pour que vous puissiez copier celui qui correspond à votre stack.

Pour la liste complète des endpoints, consultez la [référence de la REST API](/blog/hotelier-tools-openapi-rest-api-reference). Pour le premier vrai appel en lecture, voyez [lister les réservations avec du code](/blog/hotel-api-list-reservations-code).

## Ce que la clé peut et ne peut pas faire

Une clé est liée à trois éléments :

1. **Un seul établissement.** Vous n'envoyez jamais d'identifiant d'établissement. Une clé d'un autre établissement renvoie `409 account_mismatch`.
2. **Une seule personne.** La clé agit comme l'utilisateur qui l'a créée, avec le rôle **actuel** de cet utilisateur. Si vous abaissez ensuite son rôle, la clé perd aussi ces permissions.
3. **Uniquement ses permissions.** Une clé de réception ne peut pas émettre de factures si la réception n'en a pas le droit. La spécification indique pour chaque opération la permission requise, comme `reservations.view`, `reservations.edit` ou `invoicing.issue`.

Deux conséquences comptent en pratique. Si un membre de l'équipe part, ses clés cessent de fonctionner dès la requête suivante. Et une clé n'est jamais plus puissante que l'accès qui se trouve derrière.

## Étape 1 : créer la clé

1. Ouvrez **Développeur, API et MCP, Clés API** (`/developer/api-keys`).
2. Nommez-la d'après l'endroit où elle va vivre, par exemple `n8n-production` ou `cursor-laptop`.
3. Appuyez sur **Générer la clé** et copiez la valeur immédiatement. Elle n'est affichée qu'une fois.

::screenshot{src="/images/blog/demo/en/api-keys.webp" alt="Page des clés API dans Hotelier Tools : le formulaire Générer une nouvelle clé avec un champ de nom, le bouton Générer la clé et une clé active listée avec un bouton Révoquer" caption="Une clé par outil : lorsqu'un outil est retiré, vous ne révoquez que sa clé." path="/developer/api-keys"}
::

## Étape 2 : gardez-la hors de votre code

Ne collez jamais une clé dans un fichier qui part dans Git. Stockez-la dans une variable d'environnement et lisez-la à l'exécution.

```bash [macOS / Linux]
echo 'export HT_API_KEY="htk_YOUR_KEY"' >> ~/.zshrc   # or ~/.bashrc, then open a new terminal
```

```powershell [Windows PowerShell]
setx HT_API_KEY "htk_YOUR_KEY"   # then open a new terminal
```

Pour un fichier `.env` utilisé par un projet Node ou Python, ajoutez le fichier à `.gitignore` avant de le créer :

```bash [.env]
HT_API_KEY=htk_YOUR_KEY
```

## Étape 3 : l'envoyer comme jeton Bearer

L'en-tête est le même dans tous les langages : `Authorization: Bearer htk_...`. Voici d'abord un appel en lecture seule au contrôle de santé public, qui ne nécessite aucune clé, puis un appel authentifié à `GET /account/context`, qui vous indique au nom de qui la clé agit.

```bash [curl]
# Public: no key needed
curl -s https://dashboard.hotelier.tools/api/v1/health

# Authenticated: who does this key act as?
curl -s https://dashboard.hotelier.tools/api/v1/account/context \
  -H "Authorization: Bearer $HT_API_KEY"
```

```js [Node.js 22+]
const res = await fetch("https://dashboard.hotelier.tools/api/v1/account/context", {
  headers: { Authorization: `Bearer ${process.env.HT_API_KEY}` }
});
const body = await res.json();
if (!res.ok) {
  console.error(res.status, body.data?.code ?? "", body.statusMessage);
  process.exit(1);
}
console.log(JSON.stringify(body, null, 2));
```

```python [Python 3.11+]
import os, json, urllib.request, urllib.error

req = urllib.request.Request(
    "https://dashboard.hotelier.tools/api/v1/account/context",
    headers={"Authorization": f"Bearer {os.environ['HT_API_KEY']}"},
)
try:
    with urllib.request.urlopen(req, timeout=15) as r:
        print(json.dumps(json.load(r), indent=2))
except urllib.error.HTTPError as e:
    print(e.code, e.read().decode())
```

Seuls `GET /health`, `GET /openapi.json` et `GET /methods` sont publics. Tout le reste nécessite l'en-tête.

## Lire les erreurs d'authentification

| Statut | Signification | Que faire |
|---|---|---|
| 401 | Clé absente, mal saisie, révoquée ou invalide | Vérifiez que la variable est définie dans l'environnement qui exécute le code, puis comparez les premiers caractères. Créez une nouvelle clé si nécessaire. |
| 403 | La clé fonctionne, mais votre rôle n'a pas la permission (`permission_denied`, avec `data.permission`) | Demandez au propriétaire de modifier votre rôle, ou utilisez la clé d'une personne disposant de cette permission. |
| 409 | `account_mismatch` : la clé appartient à un autre établissement | Utilisez la clé créée sur l'établissement que vous appelez. |
| 423 | La connexion à Little Hotelier est suspendue après des échecs de connexion (`lh_frozen`) | Rien n'a été tenté. Corrigez l'identifiant Little Hotelier dans Identifiants avant de réessayer. |

Lisez toujours `data.code` plutôt que la phrase, car la phrase peut changer d'une version à l'autre.

## Renouveler une clé en toute sécurité

Renouvelez les clés lorsqu'une personne part, lorsqu'une clé a pu fuiter, ou une fois par an par routine. L'ordre sûr est le suivant :

1. Générez une nouvelle clé avec un nom clair, comme `n8n-production-2027`.
2. Mettez à jour votre variable d'environnement, l'identifiant du workflow ou votre fichier `.mcp.json` pour l'utiliser.
3. Effectuez un appel sans risque, comme la requête `/account/context` ci-dessus, et vérifiez qu'elle renvoie 200.
4. Révoquez l'ancienne clé sur la page Clés API.

Révoquer d'abord casse tous les scripts qui utilisent encore l'ancienne valeur, et vous le découvrirez par une exécution en échec.

## Si une clé fuite

1. Révoquez-la immédiatement sur `/developer/api-keys`. La révocation prend effet à la requête suivante.
2. Consultez le journal d'audit de l'équipe pour repérer les appels inattendus.
3. Créez une clé de remplacement et mettez à jour tous les endroits qui utilisaient l'ancienne.

N'attendez pas de confirmer la fuite pour révoquer. Une clé révoquée vous coûte quelques minutes de configuration. Une clé active dans un dépôt public peut être utilisée par n'importe qui.

::callout{type="warning" title="Ne donnez pas de clé à une application IA publique ou partagée"}
Une clé permet à quiconque la détient d'agir sur votre établissement avec vos permissions. Utilisez une clé par outil de confiance, et désactivez les permissions d'écriture pour tout outil qui n'a besoin que de lire.
::

## En résumé

- Une clé `htk_` par outil, liée à un établissement et à la personne qui l'a créée.
- Conservez-la dans une variable d'environnement ou un coffre de secrets, jamais dans Git.
- Envoyez-la en `Authorization: Bearer` ; un 401 signifie que la clé elle-même est erronée, un 403 que c'est le rôle.
- Renouvelez en créant d'abord, en basculant ensuite, en révoquant en dernier.

Ensuite : [listez vos réservations avec du code](/blog/hotel-api-list-reservations-code), ou lisez [le guide des limites de débit et des relances](/blog/hotel-api-rate-limits-retries-errors).
