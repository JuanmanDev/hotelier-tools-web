---
title: "Comment connecter Gemini, Grok ou Codex à Little Hotelier : ce que chacun permet"
seoTitle: "Connecter Gemini, Grok ou Codex à Little Hotelier (MCP)"
description: "Connectez Codex, Grok ou Antigravity (Google) à votre établissement Little Hotelier : ce que chacun permet, les étapes, la lecture seule et les limites."
date: 2026-12-28
category: ai
tags: [gemini, grok, codex, antigravity, mcp, little hotelier]
keywords: [connecter gemini à little hotelier, connecter grok à little hotelier, codex little hotelier, antigravity mcp, connecteur personnalisé grok, codex mcp, gemini mcp hôtel, serveur mcp little hotelier]
feature: api-mcp
demoPath: /developer/mcp-setup
cover: /images/blog/demo/en/developer-portal.webp
coverAlt: "Portail développeur d'Hotelier Tools avec quatre cartes : API REST et Swagger, Configuration MCP, Clés API et méthodes LH, et la section Authentification en dessous"
faq:
  - q: "Puis-je connecter l'application Gemini à Little Hotelier en dehors des États-Unis ?"
    a: "Pas encore. Au 26 décembre 2026, l'aide de Google indique que les applications personnalisées dans Gemini exigent d'être aux États-Unis, d'être majeur, d'utiliser un compte Google personnel et d'avoir l'historique des activités activé, et qu'elles ne fonctionnent qu'en anglais. L'autre solution de Google, Antigravity, inclut bien l'Espagne dans sa liste de pays."
  - q: "Gemini CLI fonctionne-t-il encore ?"
    a: "Seulement pour certains utilisateurs. Depuis le 18 juin 2026, Google ne prend plus en charge les comptes gratuits ni Google AI Pro et Ultra dans Gemini CLI : il les a transférés vers Antigravity CLI. Gemini CLI reste disponible pour les licences professionnelles Gemini Code Assist et pour les clés API payantes."
  - q: "Avez-vous testé ces connexions ?"
    a: "Une seule : le 26 décembre 2026, nous avons connecté Grok dans le terminal, avec une clé, à la démo publique, et il nous a indiqué qui arrivait et qui avait un solde à régler. Nous n'avons pas testé Codex, Antigravity, grok.com ni la connexion via le navigateur : ces étapes proviennent de la documentation officielle de chaque éditeur."
  - q: "Grok ou Codex peuvent-ils modifier mes réservations Little Hotelier ?"
    a: "Avec Accès complet, oui : notes, check-in, tarifs et plus encore, et la modification est appliquée dès que l'IA appelle l'outil. Avec Lecture seule, non. Rembourser un paiement, émettre des factures, créer des liens de paiement et déposer l'enquête d'occupation de l'INE (pour les hôtels en Espagne) sont bloqués par défaut pour toute IA externe."
  - q: "S'agit-il d'une intégration officielle de Little Hotelier, Google, Grok ou OpenAI ?"
    a: "Non. Hotelier Tools est un produit indépendant sans aucun lien avec ces entreprises. Il utilise MCP, un standard ouvert que ces applications prennent en charge pour connecter des serveurs tiers."
---

Si votre hôtel fonctionne avec Little Hotelier, oui, vous pouvez consulter vos réservations depuis Codex, depuis Grok et depuis Antigravity, l'outil de Google basé sur Gemini. La connexion passe par Hotelier Tools : vous indiquez à votre IA l'adresse `https://dashboard.hotelier.tools/api/mcp`, vous vous connectez et vous cochez **Lecture seule**. L'exception est l'application Gemini, sur votre téléphone et sur gemini.google.com : Google ne permet d'ajouter vos propres serveurs qu'aux États-Unis et en anglais.

Cette étape intermédiaire est nécessaire parce que Little Hotelier ne propose pas son propre serveur MCP (à la date d'octobre 2026). Si MCP vous évoque une plaque d'immatriculation, lisez d'abord [ce qu'est un serveur MCP](/blog/what-is-mcp-server-hotels) avant de revenir ici.

::callout{type="info" title="Ce que nous avons vérifié et ce que nous n'avons pas testé"}
Le 26 décembre 2026, nous avons lu la documentation officielle de Google, Grok et OpenAI et nous l'avons comparée à ce que notre serveur prend en charge. Le même jour, nous avons connecté **Grok dans le terminal, avec une clé,** à notre démo publique : nous lui avons demandé qui arrivait et qui devait de l'argent, et il a répondu en 25 secondes environ. **Nous n'avons pas testé Codex, Antigravity, grok.com ni la connexion via le navigateur.** Les noms de menus suivent cette documentation et peuvent évoluer.
::

## Ce qui change à la réception

Sans connexion, c'est vous qui faites le travail. Vous ouvrez Little Hotelier, vous regardez les arrivées, vous ouvrez chaque réservation pour vérifier le solde et la chambre et, si vous voulez que l'IA vous aide, vous copiez la liste pour la coller dans la conversation. Dix minutes plus tard, quelqu'un réserve et votre liste est déjà périmée.

Avec la connexion, l'IA va chercher ces données elle-même quand vous lui posez une question. Vous n'exportez rien, vous ne collez rien, et la réponse vient directement de Little Hotelier, avec tout au plus quelques minutes de décalage sur les listes du jour.

## Quelle IA choisir ?

| Application | Offre requise, selon sa documentation | Demande-t-elle confirmation avant de modifier ? |
|---|---|---|
| **Codex** (application de bureau ChatGPT, terminal ou éditeur) | Terminal et éditeur : Plus et supérieur. Application de bureau : Free et Go également, au fil du déploiement | Dépend de votre configuration |
| **Grok** sur grok.com | Tous les utilisateurs. En Business et Enterprise, un administrateur l'ajoute d'abord | La page des connecteurs ne le précise pas |
| **Grok** dans le terminal | La page MCP ne le précise pas | Par défaut, un filtre automatique décide de ce qui passe |
| **Antigravity** (Google) | Offres gratuites et payantes. L'Espagne figure sur sa liste de pays | Oui, par défaut |
| **Gemini CLI** | Licences professionnelles ou clés payantes | Oui, par défaut |
| **Application Gemini** | États-Unis, anglais et compte personnel | Oui, selon Google |

Sources vérifiées le 26 décembre 2026 : [offres Codex](https://learn.chatgpt.com/docs/pricing), [connecteurs Grok](https://docs.grok.com/grok/connectors), [permissions Grok dans le terminal](https://docs.grok.com/build/features/permissions), [MCP dans Antigravity](https://antigravity.google/docs/mcp), [Gemini CLI](https://github.com/google-gemini/gemini-cli) et [applications personnalisées Gemini](https://support.google.com/gemini/answer/17209137?hl=en).

En résumé :

- **Vous utilisez déjà Grok dans le navigateur :** c'est le chemin le plus court, un formulaire et une adresse.
- **Vous utilisez déjà l'application de bureau ChatGPT :** essayez Codex depuis ses paramètres, sans terminal.
- **Vous utilisez Gemini ou préférez rester chez Google :** Antigravity, sur votre ordinateur.
- **Peu vous importe l'outil :** commencez par Claude ou ChatGPT. Codex et Antigravity ont été conçus pour des développeurs, et cela se sent parfois.

## Avant de commencer

### L'adresse du serveur

Il vous faut trois choses :

1. **Little Hotelier connecté** dans Hotelier Tools, sur la page **Identifiants** (`/credentials`).
2. **Un compte disposant de l'accès API.** Par défaut, le Propriétaire, l'Administrateur et le Responsable l'ont. La Réception ne l'a pas.
3. **L'adresse du serveur**, identique pour toutes les applications : `https://dashboard.hotelier.tools/api/mcp`

Vous la trouverez aussi dans le menu, sous **API et MCP → Configuration MCP** (`/developer/mcp-setup`). La connexion MCP est en version bêta.

### Accès en lecture seule et expiration

La première fois que votre IA se connecte, une page d'Hotelier Tools s'ouvre dans le navigateur : **Autoriser l'accès MCP**. C'est l'écran le plus important de toute la procédure.

1. Connectez-vous avec votre compte Hotelier Tools.
2. Si vous gérez plusieurs établissements, choisissez-en un sous **Établissement**. Chaque connexion ne vaut que pour un seul établissement.
3. Sous **Ce qu'elle peut faire**, cochez **Lecture seule**. Attention : **Accès complet** est coché par défaut.
4. Sous **Expire après**, choisissez 30, 90, 180 ou 365 jours.
5. Cliquez sur **Autoriser l'accès**.

Pourquoi insister autant sur Lecture seule ? Dans le tableau de bord d'Hotelier Tools, chaque modification proposée par l'IA attend votre clic. En dehors du tableau de bord, cette carte de validation n'existe pas : si Grok ou Codex appelle un outil qui écrit, l'action s'exécute. Le seul frein est la confirmation demandée par votre propre application et, comme le montre le tableau, toutes ne procèdent pas de la même façon.

Deux précisions. Lecture seule limite uniquement cette connexion, pas votre compte Little Hotelier. Et ce choix ne peut pas être modifié après coup : si vous souhaitez un jour un Accès complet, il faudra créer une autre connexion.

### Se connecter ou utiliser une clé

La connexion via le navigateur est la plus simple. L'autre option est une clé API : elle est utile quand l'application n'arrive pas à ouvrir ou finaliser correctement cette fenêtre, et c'est ainsi que nous avons testé Grok.

1. Ouvrez **API et MCP → Clés API** (`/developer/api-keys`).
2. Sous **Générer une nouvelle clé**, saisissez un nom facile à reconnaître, par exemple `codex-front-desk`.
3. Cochez **Lecture seule**, choisissez **Expire après** et cliquez sur **Générer la clé**.
4. Copiez-la tout de suite : elle ne s'affichera plus ensuite. Elle commence par `htk_`.

Traitez-la comme le passe-partout de l'hôtel. Ne la collez pas dans une conversation et ne l'envoyez pas par WhatsApp.

## Comment connecter Gemini à Little Hotelier

### Peut-on le faire avec l'application Gemini ?

Uniquement si vous êtes aux États-Unis, donc pas depuis l'Espagne ni ailleurs en Europe. Google permet d'ajouter une « application personnalisée » avec l'adresse d'un serveur MCP, mais [sa page d'aide](https://support.google.com/gemini/answer/17209137?hl=en) impose d'être aux États-Unis, d'avoir plus de 18 ans, de se connecter avec un compte personnel (les comptes professionnels ne sont pas acceptés) et d'avoir l'historique des activités activé. Cela ne fonctionne en outre qu'en anglais.

Si votre hôtel se trouve aux États-Unis, rendez-vous sur gemini.google.com, **Settings → Connected Apps → Add a custom app**, puis collez l'adresse.

### Antigravity, étape par étape sur votre ordinateur

[Antigravity](https://antigravity.google/docs/mcp) est la plateforme d'agents de Google. Elle fonctionne sur Windows, macOS et Linux. Son application mobile n'est pas disponible dans l'Espace économique européen ; faites donc l'opération sur un ordinateur.

1. Dans la barre latérale, ouvrez **Plugins → Installed** et cherchez **MCP Servers**.
2. Si cette section n'apparaît pas, allez dans **Settings → General → Interface Layout** et choisissez **Software Engineering**. La vue **Knowledge Work** la masque.
3. Cliquez sur **Add MCP Server** (**+**), puis sur **+ Custom**.
4. Dans **Server URL**, collez `https://dashboard.hotelier.tools/api/mcp` et cliquez sur **Continue**.
5. Nommez-le `hotelier-tools`, laissez **OAuth client** sur **Automatic** et cliquez sur **Add**.
6. Cliquez sur **Authenticate**. Dans le navigateur, cochez **Lecture seule** et cliquez sur **Autoriser l'accès**.
7. Copiez le code qui s'affiche et collez-le dans **Enter authorization code**. Faites vite : notre code n'est valable qu'une minute. Cliquez sur **Submit**.

Par défaut, Antigravity vous demande l'autorisation avant d'utiliser un outil issu d'un serveur MCP. Laissez ce réglage tel quel.

### Antigravity dans le terminal

Si vous préférez l'écran noir, la commande est `agy`. Avec une clé :

```bash [Terminal]
agy mcp add --type http -H "Authorization: Bearer htk_YOUR_API_KEY" hotelier-tools https://dashboard.hotelier.tools/api/mcp
```

Pour vous connecter sans clé, retirez la partie `-H "…"`, lancez `agy`, tapez `/mcp`, sélectionnez le serveur et cliquez sur **Authenticate**. Si vous enregistrez la clé, elle reste écrite dans un fichier sur votre ordinateur (`~/.gemini/config/mcp_config.json`). Une raison de plus de la limiter à la lecture seule.

### Gemini CLI : réservé aux comptes professionnels

Beaucoup de guides renvoient encore vers Gemini CLI. Google a [annoncé le changement](https://developers.googleblog.com/an-important-update-transitioning-gemini-cli-to-antigravity-cli/) en mai 2026 : depuis le 18 juin 2026, il ne prend plus en charge les comptes gratuits ni Google AI Pro et Ultra. Il continue de fonctionner pour les licences Gemini Code Assist Standard et Enterprise ainsi que pour les clés API payantes.

Si c'est votre cas, la configuration figure dans [Claude Code, Cursor, VS Code et Gemini CLI](/blog/little-hotelier-mcp-claude-code-cursor-vscode). Ne copiez pas ce fichier tel quel dans Antigravity : Gemini CLI utilise `httpUrl` tandis qu'Antigravity utilise `serverUrl`.

## Comment connecter Codex à Little Hotelier

Codex est l'agent d'OpenAI. Selon [sa documentation](https://learn.chatgpt.com/docs/extend/mcp), l'application de bureau ChatGPT, le terminal et l'extension d'éditeur partagent la même liste de serveurs : configurez-le dans l'un et il fonctionnera dans les trois.

### Dans l'application de bureau

1. Ouvrez **Settings → MCP servers** et cliquez sur **Add server**.
2. Tapez `hotelier-tools`, choisissez **Streamable HTTP** et collez `https://dashboard.hotelier.tools/api/mcp`.
3. Enregistrez et cliquez sur **Restart**.
4. Dans la liste, cliquez sur **Authenticate**. Sur la page d'Hotelier Tools, cochez **Lecture seule** et cliquez sur **Autoriser l'accès**.
5. Dans la zone de texte, tapez `/mcp` pour vérifier que la connexion est bien active.

### Dans le terminal

```bash [Terminal]
codex mcp add hotelier-tools --url https://dashboard.hotelier.tools/api/mcp
codex mcp login hotelier-tools
```

La seconde commande ouvre le navigateur : cochez **Lecture seule** et cliquez sur **Autoriser l'accès**. Si la connexion n'aboutit pas, utilisez une clé. Stockez-la dans une variable nommée `HT_API_KEY` (sous Windows, `setx HT_API_KEY "htk_YOUR_API_KEY"` ; sous macOS, `export HT_API_KEY="htk_YOUR_API_KEY"` dans `~/.zshrc`), ouvrez un nouveau terminal et modifiez le fichier de configuration :

```toml [~/.codex/config.toml]
[mcp_servers.hotelier-tools]
url = "https://dashboard.hotelier.tools/api/mcp"
bearer_token_env_var = "HT_API_KEY"
default_tools_approval_mode = "writes"
```

La dernière ligne oblige Codex à demander votre accord avant d'utiliser tout outil qui n'est pas marqué en lecture seule. Dans Hotelier Tools, les outils qui ne font que lire portent cette marque.

## Comment connecter Grok à Little Hotelier

### Sur grok.com

[La documentation de Grok](https://docs.grok.com/grok/connectors) indique que les connecteurs sont accessibles à tous les utilisateurs et que vous pouvez ajouter votre propre serveur MCP :

1. Rendez-vous sur [grok.com/connectors](https://grok.com/connectors).
2. Cliquez sur **New Connector** et choisissez **Custom**.
3. Collez `https://dashboard.hotelier.tools/api/mcp` et terminez la connexion demandée.
4. Sur la page d'Hotelier Tools, cochez **Lecture seule** et cliquez sur **Autoriser l'accès**.

Dans Grok Business et Enterprise, [un administrateur l'ajoute d'abord](https://docs.grok.com/grok/connector-management) via **+ Add Connector → Other**. Chacun connecte ensuite son propre compte.

Cette page ne précise pas si Grok demande confirmation avant de modifier quoi que ce soit sur un serveur que vous avez ajouté vous-même. Tant que vous ne l'avez pas vérifié par vous-même, connectez-le uniquement en **Lecture seule**.

### Dans le terminal

Grok existe aussi en version terminal, [Grok Build](https://docs.grok.com/build/features/mcp-servers) :

```bash [Terminal]
grok mcp add --transport http hotelier-tools https://dashboard.hotelier.tools/api/mcp
```

À la première utilisation, le navigateur s'ouvre pour vous permettre de vous connecter. Cochez **Lecture seule**, comme précédemment.

Avec une clé — la méthode que nous avons testée — voici la commande (vérifiez bien que la clé est en lecture seule) :

```bash [Terminal]
grok mcp add --transport http -H "Authorization: Bearer htk_YOUR_API_KEY" hotelier-tools https://dashboard.hotelier.tools/api/mcp
```

`grok mcp doctor hotelier-tools` vous indique ce qui ne va pas, le cas échéant. La clé est enregistrée dans `~/.grok/config.toml`, ne partagez donc pas ce fichier.

Ici, le mode par défaut est automatique : un filtre approuve tout ce qu'il juge sûr. Pour lui faire demander confirmation, ajoutez `permission_mode = "ask"` dans la section `[ui]` de `~/.grok/config.toml`.

## Claude et ChatGPT

Ces deux outils ont leurs propres guides, détaillés écran par écran : [connecter Claude à Little Hotelier](/blog/connect-claude-to-little-hotelier) et [connecter ChatGPT à Little Hotelier](/blog/connect-chatgpt-to-little-hotelier). Dans ChatGPT, ce que vous pouvez faire dépend de votre abonnement.

## Votre première question

Commencez par une question dont vous connaissez déjà la réponse. Vous vérifiez ainsi la connexion et, au passage, si l'IA sait compter.

::prompt{label="Codex, Grok ou Antigravity"}
Avec Hotelier Tools, qui arrive demain ? Fais-moi un tableau avec le client, les nuits, la chambre attribuée et le montant restant à payer. Mets en premier les personnes pour lesquelles il manque quelque chose, et indique-moi quelle date tu as vérifiée.
::

Un exemple inventé de l'Hostal Tres Limones, qui n'existe pas non plus :

| Client | Nuits | Chambre | Reste à payer |
|---|---|---|---|
| Kenji Tanaka | 3 | Non attribuée | 186 € |
| Sophie Laurent | 1 | 7 | 62 € |
| Marta Ibáñez | 2 | 4 | 0 € |

Marta est prête. Sophie doit 62 €. Il manque à la fois une chambre et le paiement pour Kenji, et mieux vaut le savoir aujourd'hui que demain avec sa valise devant la réception. Cela fait 248 € à encaisser au total.

L'IA vous prévient, mais elle n'attribue pas la chambre : elle n'a pas d'outil pour cela. Vous le faites dans Little Hotelier. Les premières fois, comparez le tableau avec **Listes du jour** (`/daily`).

Une fois que tout fonctionne, vous trouverez d'autres idées dans [25 prompts pour une journée à la réception](/blog/ai-prompts-little-hotelier-recipes).

## Ce qu'une IA externe peut et ne peut pas faire

Avec **Lecture seule**, elle voit ce que vous voyez : réservations, soldes, factures, tarifs, problèmes. Elle ne modifie rien.

Avec **Accès complet**, elle peut notamment ajouter des notes internes, enregistrer des arrivées ou des départs et écrire des tarifs dans Little Hotelier. Avant d'aller jusque-là, lisez [comment configurer Little Hotelier avec votre IA](/blog/configure-little-hotelier-with-ai).

Dans aucun des deux cas elle ne peut rembourser un paiement, émettre ou renvoyer une facture, créer un lien de paiement, inviter un membre dans l'équipe ni déposer l'enquête de l'INE (l'enquête officielle d'occupation, pour les hôtels en Espagne). Ces actions sont bloquées par défaut pour toute IA externe.

### Où vont les données de vos clients ?

Chez l'entreprise qui édite l'IA que vous utilisez. Les noms, dates et montants entrent dans la conversation et sont traités par Google, Grok ou OpenAI selon les conditions de votre offre. Vérifiez si votre offre utilise les conversations pour entraîner des modèles et désactivez cette option si vous le pouvez. Votre hôtel reste responsable de ces données : ne demandez donc que ce dont vous avez besoin.

## Si la connexion ne fonctionne pas

| Ce qui s'affiche | Cause probable | Que faire |
|---|---|---|
| Erreur 401 | L'accès a expiré ou a été révoqué, ou la clé a été mal copiée | Reconnectez-vous ou générez une nouvelle clé |
| « No Little Hotelier credentials configured » | Little Hotelier n'est pas encore connecté | Connectez-le sur **Identifiants** (`/credentials`) |
| Erreur 403 `api_access_not_allowed` | Votre rôle n'a pas l'accès API | Demandez-le au propriétaire |
| Erreur 403 `permission_denied` | Votre rôle n'a pas l'autorisation pour cette action précise | Demandez-la au propriétaire |
| Erreur 423 `lh_frozen` | La connexion à Little Hotelier est suspendue après des tentatives échouées | Vérifiez l'identifiant et le mot de passe sur **Identifiants** avant de réessayer |
| `key_read_only` | L'IA a tenté de modifier quelque chose avec un accès Lecture seule | Rien : la protection a fonctionné |
| Antigravity refuse le code | Plus d'une minute s'est écoulée | Cliquez sur **Authenticate** et collez-le plus vite |
| Antigravity n'accepte pas `httpUrl` | Vous avez copié la configuration de Gemini CLI | Remplacez-le par `serverUrl` |
| La connexion n'aboutit jamais | L'application et le navigateur ne s'entendent pas | Utilisez une clé en lecture seule |

Pour couper l'accès, ouvrez **API et MCP → Clés API** et cliquez sur **Révoquer** sous **Clés actives**. Tout ce que l'IA a déjà lu reste dans la conversation concernée.

::callout{type="info" title="Outil indépendant"}
Hotelier Tools n'est ni affilié à ni approuvé par Little Hotelier, SiteMinder, Google, Grok ou OpenAI. Il se connecte à l'aide des propres identifiants Little Hotelier de votre établissement.
::

Vous pouvez commencer avec Hotelier Tools **gratuitement, sans carte bancaire** : [créez votre compte](https://dashboard.hotelier.tools/register), ou jetez d'abord un œil à la [démo ouverte](https://demo.hotelier.tools), qui ne demande aucune inscription.

## En résumé

- **Codex** et **Grok** acceptent votre propre serveur MCP, par connexion ou avec une clé. L'adresse est `https://dashboard.hotelier.tools/api/mcp`.
- Chez **Google**, la solution en dehors des États-Unis est **Antigravity** (l'Espagne figure sur sa liste de pays ; vérifiez le vôtre). L'application Gemini ne l'autorise qu'aux États-Unis, et Gemini CLI est désormais réservé aux entreprises et aux clés payantes.
- Nous avons testé Grok dans le terminal, avec une clé, sur la démo. Les autres étapes proviennent de la documentation officielle, vérifiée le 26 décembre 2026.
- Cochez **Lecture seule** lors de l'autorisation : en dehors du tableau de bord, Hotelier Tools ne vous demande pas de confirmer les modifications. Si votre application ne vous le demande pas non plus, elles s'appliquent directement.
- Première question à poser : qui arrive demain, qui doit de l'argent et qui n'a pas encore de chambre.
