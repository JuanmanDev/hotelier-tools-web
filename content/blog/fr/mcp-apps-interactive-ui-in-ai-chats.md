---
title: "MCP Apps expliqué : des écrans d'outils interactifs dans Claude et les autres chats IA"
seoTitle: "MCP Apps expliqué : interfaces interactives dans les chats IA"
description: "MCP Apps permet à un outil d'afficher un écran interactif dans le chat IA. Fonctionnement de la ressource ui://, de _meta.ui et du sandbox, et usages hôteliers."
date: 2026-11-25
category: ai
tags: [mcp apps, mcp, interface, claude, chatgpt, agents ia, logiciel hôtelier]
keywords: [mcp apps, mcp apps expliqué, ressource ui://, text/html;profile=mcp-app, ressource ui mcp, outil mcp interactif, mcp apps claude, mcp apps chatgpt, extension mcp apps, io.modelcontextprotocol/ui]
feature: api-mcp
demoPath: /developer/mcp-setup
cover: /images/blog/demo/en/mcp-oauth-consent-card.webp
coverAlt: "Carte de consentement affichée pendant la connexion MCP dans Hotelier Tools, avec la liste des autorisations demandées et un choix Allow ou Deny, utilisée ici comme exemple d'une petite carte interactive dans un workflow IA"
faq:
  - q: "Que sont les MCP Apps ?"
    a: "MCP Apps est une extension officielle et facultative du Model Context Protocol. Elle permet à un outil de renvoyer un écran HTML interactif, comme un tableau, un formulaire ou un graphique, que l'hôte IA affiche dans le chat, dans une iframe isolée (sandbox)."
  - q: "Comment un outil est-il relié à son interface ?"
    a: "Les métadonnées de l'outil contiennent _meta.ui.resourceUri avec une adresse ui://. Le serveur sert cette adresse via resources/read en tant que text/html;profile=mcp-app. L'hôte charge le HTML dans une iframe isolée et échange avec elle des messages JSON-RPC via postMessage."
  - q: "Tous les clients IA affichent-ils les MCP Apps ?"
    a: "Non. Les hôtes doivent négocier l'extension. La spécification indique qu'un outil sans prise en charge par l'hôte se comporte comme un outil texte uniquement, donc les serveurs doivent toujours renvoyer aussi une réponse textuelle utile. Consultez la documentation de chaque client pour connaître la prise en charge actuelle."
  - q: "Les MCP Apps sont-elles sûres ?"
    a: "La spécification impose des iframes isolées, une Content Security Policy construite à partir des domaines déclarés par la ressource, et le blocage des connexions vers les domaines non déclarés. Les apps ne doivent pas supposer que les autorisations caméra, micro ou localisation sont accordées."
  - q: "Une MCP App peut-elle modifier mes données ?"
    a: "Elle peut appeler des outils, et un outil réservé à l'app peut être masqué au modèle. Toute modification passe quand même par les propres outils du serveur, donc gardez les contrôles d'écriture, les validations et les confirmations que vous utiliseriez pour un appel d'outil normal."
---

Une MCP App est un outil qui répond avec un petit écran interactif, et pas seulement avec du texte. Demandez à un assistant IA les arrivées de la semaine et, au lieu d'un paragraphe, vous obtenez un tableau triable que vous pouvez filtrer, avec des boutons qui rappellent le même serveur. L'écran s'exécute dans le chat, dans un sandbox, et il est défini par le serveur MCP.

Cet article explique comment fonctionne MCP Apps dans la spécification, ce qu'un développeur doit construire, quelles sont les règles de sécurité et ce qu'un hôtel pourrait en faire. La spécification est récente : vérifiez la version actuelle avant de développer quoi que ce soit.

## D'où vient MCP Apps

MCP Apps a commencé comme une proposition (SEP-1865) qui a fusionné deux initiatives antérieures : le projet communautaire MCP-UI et l'Apps SDK d'OpenAI. Le résultat est une extension facultative avec l'identifiant `io.modelcontextprotocol/ui`. La version que nous avons lue est datée du **2026-01-26**, et le brouillon du dépôt continue d'évoluer.

Comme il s'agit d'une extension, le client et le serveur doivent convenir de l'utiliser. Un client annonce sa prise en charge lors de l'initialisation. S'il ne le fait pas, le serveur doit se replier sur une simple réponse textuelle.

## Les trois parties d'une MCP App

1. **Un outil** qui fait le travail, comme `list_arrivals`. Comme tout outil MCP, il a un nom, une description et un schéma d'entrée.
2. **Une ressource d'interface** avec une adresse `ui://`, comme `ui://hotel-desk/arrivals`. Le serveur renvoie son HTML lorsque l'hôte le demande avec `resources/read`.
3. **Un lien** entre les deux. Le `_meta` de l'outil pointe vers la ressource.

Les règles de liaison de la spécification, en bref :

- Le type MIME de la ressource est `text/html;profile=mcp-app`. Le contenu doit être un document HTML5 valide, envoyé en texte ou en base64.
- L'outil s'y relie avec `_meta.ui.resourceUri`. L'ancienne clé `_meta["ui/resourceUri"]` est dépréciée et « will be removed before GA » (sera supprimée avant la disponibilité générale).
- `_meta.ui.visibility` indique qui peut voir l'outil : `"model"` (l'IA peut le choisir) et/ou `"app"` (l'écran lui-même peut l'appeler). Par défaut, les deux.
- Les hôtes ne doivent pas proposer un outil au modèle s'il n'inclut pas `"model"`, et doivent refuser les appels d'une app vers un outil qui n'a pas `"app"`.

Une définition d'outil simplifiée ressemble à ceci :

```json [tool definition]
{
  "name": "list_arrivals",
  "description": "List reservations arriving between two dates, with payment status.",
  "inputSchema": {
    "type": "object",
    "properties": {
      "startDate": { "type": "string", "format": "date" },
      "endDate":   { "type": "string", "format": "date" }
    },
    "required": ["startDate", "endDate"]
  },
  "_meta": {
    "ui": {
      "resourceUri": "ui://hotel-desk/arrivals",
      "visibility": ["model", "app"]
    }
  }
}
```

## Comment l'écran dialogue avec l'hôte

Le HTML s'exécute dans une iframe. L'iframe et l'hôte échangent des messages **JSON-RPC 2.0** via `postMessage`. La spécification nomme les messages que vous verrez le plus souvent :

- **Initialisation :** la vue envoie `ui/initialize`, puis `ui/notifications/initialized`. L'hôte ne doit rien envoyer à la vue avant d'avoir reçu cette notification.
- **Données entrantes :** l'hôte envoie `ui/notifications/tool-input` puis `ui/notifications/tool-result`. Un `tool-input-partial` facultatif peut transmettre les arguments en flux pendant qu'ils arrivent encore.
- **Appels sortants :** la vue peut utiliser les méthodes standard `tools/call` et `resources/read`, ainsi que `ui/open-link`, `ui/message`, `ui/request-display-mode` (`inline`, `fullscreen` ou `pip`) et `ui/update-model-context`.
- **Dimensionnement et fermeture :** `ui/notifications/size-changed` et `ui/resource-teardown`.

Vous l'écrivez rarement à la main. Le SDK officiel `@modelcontextprotocol/ext-apps` s'en charge, et sa documentation est le bon point de départ.

## Des règles de sécurité sur lesquelles vous pouvez compter

La spécification est stricte sur le sandbox :

- **Iframes isolées.** Tout le contenu des vues « MUST be rendered in sandboxed iframes with restricted permissions » (doit être affiché dans des iframes isolées aux autorisations restreintes). Sur les hôtes web, la vue se trouve derrière un proxy, sur une origine différente.
- **CSP par défaut.** Si la ressource n'en déclare pas, l'hôte applique une politique restrictive : `default-src 'none'`, aucune connexion réseau (`connect-src 'none'`), et des images, scripts et styles uniquement depuis la même origine ou `data:` lorsque c'est prévu.
- **Uniquement les domaines déclarés.** `_meta.ui.csp` peut lister `connectDomains`, `resourceDomains`, `frameDomains` et `baseUriDomains`. Tout ce qui n'est pas déclaré est bloqué, et les hôtes ne doivent pas assouplir la politique.
- **Autorisations.** `_meta.ui.permissions` peut demander `camera`, `microphone`, `geolocation` ou `clipboardWrite`. Les hôtes peuvent les accorder, et les apps ne doivent pas supposer qu'elles le seront.

Lisez le reste de la section sécurité de la spécification avant de publier une app publique. Elle demande aussi aux hôtes de limiter l'utilisation du processeur et de la mémoire par les vues.

## Ce qu'un hôtel pourrait construire avec

Une MCP App a du sens lorsqu'un tableau, un formulaire ou un calendrier est plus clair qu'un paragraphe. De bons candidats pour un hôtel :

- **Tableau des arrivées.** `list_arrivals` renvoie un tableau avec des badges de statut. Des boutons peuvent appeler `send_invoice`, uniquement si le serveur l'autorise pour les apps.
- **Calendrier des disponibilités.** Une grille mensuelle d'occupation, avec un outil en lecture seule derrière.
- **Vérification de facture.** Une carte pour une réservation qui indique si une facture existe et pourquoi elle ne peut pas encore être émise.

Gardez les écritures derrière une confirmation. Un bouton d'app qui modifie une réservation doit passer par la même étape proposition puis application que celle utilisée par le serveur MCP de Hotelier Tools pour les modifications, afin qu'aucun client ne reçoive d'e-mail par erreur.

## Quels clients le prennent en charge ?

Nous n'avons pas pu confirmer la prise en charge actuelle pour chaque client. Les exemples de la spécification citent Claude Desktop comme hôte. L'Apps SDK d'OpenAI a été l'une des sources de l'extension, mais nous n'avons pas trouvé, dans les documents consultés, de déclaration ferme sur la prise en charge actuelle des MCP Apps par ChatGPT. Avant de vous appuyer sur une app, testez-la dans le client que le personnel utilise réellement, et assurez-vous que la réponse textuelle seule reste utile.

## Le lien avec le serveur MCP de Hotelier Tools

Le serveur MCP de Hotelier Tools donne dès aujourd'hui à Claude, ChatGPT, Cursor et VS Code plus de 100 outils hôteliers, sous forme de texte et de résultats structurés. Hotelier Tools n'a pas annoncé d'écrans MCP App interactifs. Si vous voulez la configuration fonctionnelle dès maintenant, suivez [le guide de configuration MCP](/blog/little-hotelier-mcp-claude-code-cursor-vscode), et consultez [ce qu'est un serveur MCP](/blog/what-is-mcp-server-hotels) si ces termes sont nouveaux pour vous.

::prompt{label="Claude"}
Montre-moi les arrivées de cette semaine sous forme de tableau que je peux trier, avec le statut de paiement.
::

::screenshot{src="/images/blog/demo/en/mcp-setup-demo-live.jpg" alt="Page de configuration MCP de la démo Hotelier Tools : explication Qu'est-ce que MCP ? et onglets de configuration client pour Claude Desktop, VS Code, Cursor et Custom / SDK" caption="Choisissez l'onglet de votre client et copiez sa configuration. La démo affiche une adresse d'exemple ; utilisez la vôtre." path="/developer/mcp-setup" width="1568" height="744"}
::

::callout{type="tip" title="Gardez toujours la réponse textuelle"}
Tous les hôtes n'affichent pas les apps. Renvoyez un court résumé textuel dans chaque résultat d'outil, pour que la réponse fonctionne aussi dans un client qui n'affiche que du texte.
::

## En résumé

- MCP Apps est une extension MCP officielle et facultative (`io.modelcontextprotocol/ui`, version de spécification 2026-01-26) pour des écrans d'outils interactifs.
- Un outil pointe vers une ressource `ui://` via `_meta.ui.resourceUri`. La ressource est servie en tant que `text/html;profile=mcp-app`.
- L'écran s'exécute dans une iframe isolée et dialogue avec l'hôte en JSON-RPC via `postMessage`.
- Les domaines CSP déclarés sont le seul accès réseau autorisé. Les autorisations sont des demandes, pas des garanties.
- Renvoyez toujours aussi une réponse textuelle, et gardez les écritures derrière les mêmes contrôles que pour tout autre outil.
