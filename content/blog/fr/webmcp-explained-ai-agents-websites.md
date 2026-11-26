---
title: "WebMCP expliqué : comment les sites web donnent leurs propres outils aux agents IA (et ce que cela change pour les hôtels)"
seoTitle: "WebMCP expliqué : des outils web pour les agents IA (2026)"
description: "WebMCP permet à une page web d'offrir ses propres outils aux agents IA. Ce que dit le brouillon, registerTool, le support navigateur et l'intérêt pour un hôtel."
date: 2026-11-25
category: ai
tags: [webmcp, mcp, agents ia, navigateur, site web hôtel, seo]
keywords: [webmcp, qu'est-ce que webmcp, webmcp expliqué, navigator.modelContext, document.modelContext, registerTool webmcp, webmcp vs mcp, outils agents ia site web, webmcp site hôtel, webmcp chrome]
feature: api-mcp
demoPath: /developer/mcp-setup
cover: /images/blog/demo/en/mcp-setup.webp
coverAlt: "Page de configuration MCP dans Hotelier Tools avec une explication What is MCP et des onglets de configuration des clients, utilisée ici pour illustrer la façon dont les clients IA se connectent à des outils"
faq:
  - q: "Qu'est-ce que WebMCP, en une phrase ?"
    a: "WebMCP est une API de navigateur à l'état de brouillon qui permet à une page web d'enregistrer des outils JavaScript, avec un nom, une description et un schéma d'entrée, afin qu'un agent IA qui tourne dans le même navigateur puisse les appeler pendant que le visiteur est sur cette page."
  - q: "WebMCP, est-ce la même chose que MCP ?"
    a: "Non. MCP relie un client IA à un serveur via le réseau. WebMCP relie un agent intégré à la page à des outils que la page elle-même déclare dans le navigateur. Les deux reposent sur l'idée d'un outil nommé avec une description et un schéma d'entrée, donc un site peut proposer les deux."
  - q: "WebMCP est-il une norme du W3C ?"
    a: "Pas encore. Le document actuel est un Draft Community Group Report du Web Machine Learning Community Group, daté du 24 novembre 2026. Il précise qu'il n'est pas une norme du W3C (not a W3C Standard) et qu'il ne figure pas sur le Standards Track."
  - q: "Quels navigateurs prennent en charge WebMCP ?"
    a: "Chrome a publié une préversion anticipée et un origin trial, et Edge le propose derrière un flag. Les sources que nous avons consultées ne montraient aucun engagement ferme de Firefox ni de Safari. Consultez les notes de version du navigateur avant de construire quelque chose dont un visiteur dépend."
  - q: "Un hôtel doit-il ajouter WebMCP à son site de réservation dès maintenant ?"
    a: "Seulement à titre d'expérience. Utilisez-le pour vérifier si les disponibilités et les tarifs peuvent être lus via des outils, gardez le formulaire de réservation habituel comme parcours fonctionnel, et ne laissez jamais un outil encaisser un paiement ou annuler une réservation sans que le client le confirme."
---

WebMCP est une API de navigateur proposée qui permet à une page web de décrire ses propres actions à un agent IA. Au lieu qu'un agent devine sur quel bouton cliquer dans un formulaire de réservation, la page enregistre un outil comme `check_availability`, avec une description en langage courant et un schéma pour ses paramètres. L'agent lit cette liste, appelle l'outil et reçoit des données structurées en retour. Ce n'est encore qu'un brouillon : considérez tout ce qui suit comme un instantané de fin novembre 2026.

Cet article explique ce que dit le brouillon, à quoi ressemble le code, où en est la prise en charge par les navigateurs et ce que cela pourrait signifier pour le site web d'un hôtel. Pour la norme côté serveur qui relie Claude et ChatGPT à un logiciel comme un système de gestion hôtelière (PMS), lisez d'abord [ce qu'est un serveur MCP](/blog/what-is-mcp-server-hotels).

## WebMCP en un paragraphe

Un onglet de navigateur peut déjà exécuter du JavaScript qui dialogue avec la page. WebMCP ajoute un emplacement standard pour publier ce JavaScript sous forme d'**outils**. Un outil a un `name`, une `description`, un `inputSchema` (un JSON Schema pour ses arguments) et une fonction `execute`. Tout agent que le navigateur autorise à voir la page peut lister ces outils et les appeler, généralement pour le compte du visiteur qui est devant l'écran.

L'idée est la même que celle de MCP : nommer les actions, les décrire et laisser le modèle choisir. La différence tient à l'endroit où vivent les outils. Les outils MCP sont sur un serveur. Les outils WebMCP sont dans la page, ils peuvent donc utiliser la session du visiteur, ses cookies et ce qui est déjà affiché à l'écran.

## Ce que dit le brouillon de spécification aujourd'hui

D'après le Draft Community Group Report, voici les éléments qui comptent le plus pour un développeur :

- **Le point d'entrée est `document.modelContext`.** Les premières versions de Chrome utilisaient `navigator.modelContext`, et d'anciens guides l'utilisent encore. Le brouillon actuel définit l'API sur `Document`, donc le code doit tester les deux tant que le nom n'est pas fixé.
- **`registerTool(tool, options)`** ajoute un outil et renvoie une Promise. Il n'existe pas de `unregisterTool` séparé. Pour retirer un outil, vous déclenchez l'abandon de l'`AbortSignal` passé dans `options.signal`.
- **`getTools()`** liste les outils qu'un appelant a le droit de voir. **`executeTool()`** en appelle un.
- **Les noms d'outils** font de 1 à 128 caractères : lettres, chiffres, `_`, `-` et `.`.
- **Les annotations** indiquent aux agents le degré de prudence à adopter. `readOnlyHint` signale un outil qui ne modifie rien. `consequentialHint` signale un outil qui a un effet réel, comme un paiement, pour qu'un agent puisse d'abord demander à l'utilisateur. La spécification précise que ces indications sont consultatives et que les agents ne doivent pas se fier uniquement à ce qu'un site affirme de ses propres outils.
- **`exposedTo`** permet à un site de limiter les origines qui peuvent voir un outil, ce qui compte si votre page est intégrée dans d'autres sites.
- **Des événements** comme `ontoolchange` préviennent la page lorsque la liste des outils change.
- **Permissions.** La permission `tools` peut être déléguée à des iframes avec `allow="tools"`, ou désactivée avec un en-tête `Permissions-Policy`.

Le brouillon ne définit pas d'écran de consentement : cela est laissé au navigateur et à l'agent. Dans la version que nous avons lue, il n'a pas non plus d'attributs déclaratifs pour les formulaires HTML, les outils sont donc enregistrés en JavaScript.

## À quoi ressemble le code

Voici une esquisse de la forme prévue par le brouillon pour une page de réservation d'hôtel. Vérifiez l'editor's draft avant de la mettre en production, car les noms et les types de retour peuvent encore changer.

```js [booking-page.js]
const controller = new AbortController();

await document.modelContext.registerTool({
  name: "check_availability",
  description: "Check whether rooms are free between two dates and return the lowest price per night.",
  inputSchema: {
    type: "object",
    properties: {
      checkIn:  { type: "string", format: "date", description: "Arrival date, YYYY-MM-DD" },
      checkOut: { type: "string", format: "date", description: "Departure date, YYYY-MM-DD" },
      guests:   { type: "integer", minimum: 1, default: 2 }
    },
    required: ["checkIn", "checkOut"]
  },
  annotations: { readOnlyHint: true },
  execute: async ({ checkIn, checkOut, guests = 2 }) => {
    const res = await fetch(`/api/availability?checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}`);
    return JSON.stringify(await res.json());
  }
}, { signal: controller.signal });

// Plus tard, quand le widget disparaît :
controller.abort();
```

Remarquez ce que l'outil ne fait pas : il ne réserve rien. Un outil de réservation serait un outil distinct avec `consequentialHint: true`, et le formulaire habituel demanderait toujours au client de confirmer.

## Où en est la prise en charge par les navigateurs

- **Chrome** a publié WebMCP en préversion anticipée et en origin trial. C'est là qu'il faut expérimenter.
- **Edge** le propose derrière un flag.
- **Firefox et Safari** ne s'y étaient pas engagés dans les sources que nous avons consultées.
- **Les agents IA.** Un audit de mai 2026 indiquait qu'aucun des grands agents hébergés n'appelait directement ces outils intégrés aux pages. La plupart des agents accèdent encore aux sites web par des captures d'écran, des clics et des serveurs MCP, donc un outil WebMCP n'est pas encore un moyen d'être découvert par un assistant grand public.

En bref, WebMCP mérite d'être compris et prototypé dès maintenant, mais ce n'est pas encore un canal sur lequel vous pouvez compter pour les réservations.

## Ce que cela pourrait signifier pour le site web d'un hôtel

Le site d'un hôtel dispose déjà des données dont un agent aurait besoin : chambres, tarifs, dates et conditions. Trois expériences ont du sens :

1. **Disponibilités en lecture seule.** Exposez `check_availability` avec `readOnlyHint: true`, adossé au même moteur que le formulaire de réservation, pour que la réponse corresponde à ce qu'un client verrait.
2. **Questions sur les conditions.** Un outil `get_cancellation_policy` qui renvoie le texte de votre plan tarifaire, avec la date de sa dernière mise à jour.
3. **Passage de relais à un humain.** Un outil `request_callback` qui ouvre votre formulaire de contact avec les dates déjà remplies.

Gardez les étapes de paiement et d'annulation sur vos pages de réservation habituelles, là où le client voit le prix et clique pour confirmer.

## WebMCP et le reste de votre configuration IA

WebMCP ne remplace pas le serveur MCP qui permet à Claude ou ChatGPT de lire les données de votre établissement. Les deux répondent à des problèmes différents :

| | Serveur MCP | Outils WebMCP |
|---|---|---|
| Où vivent les outils | Sur un serveur que vous exploitez ou auquel vous vous connectez | Dans l'onglet du navigateur du visiteur |
| Qui les appelle | Un client IA comme Claude, ChatGPT, Cursor | Un agent qui tourne dans cette page |
| Le visiteur doit-il être sur votre page | Non | Oui |
| Usage typique pour un hôtel | « Quelles réservations arrivent cette semaine ? » | « Y a-t-il des chambres libres vendredi prochain ? » sur le site de réservation |
| Statut (fin 2026) | Disponible dans de nombreux clients | Brouillon, préversion anticipée dans les navigateurs |

Pour relier dès aujourd'hui les données Little Hotelier à un assistant IA, utilisez le serveur MCP décrit dans [les guides de configuration MCP](/blog/little-hotelier-mcp-claude-code-cursor-vscode). Pour le côté REST, consultez la [référence de l'API Hotelier Tools](/blog/hotelier-tools-openapi-rest-api-reference).

::callout{type="note" title="Vérifiez le brouillon avant de développer"}
L'API WebMCP évolue encore. Le document que nous avons lu était daté du 24 novembre 2026 et renomme des éléments d'un brouillon à l'autre. Détectez la présence de `document.modelContext` et de `navigator.modelContext`, gardez un parcours de repli qui fonctionne sans aucun outil, et relisez la spécification avant chaque version.
::

## Liste de contrôle sécurité et confidentialité

- Marquez tout ce qui ne fait que lire des données avec `readOnlyHint: true`, et tout ce qui dépense de l'argent ou modifie une réservation avec `consequentialHint: true`.
- Validez chaque paramètre sur le serveur, pas seulement dans le schéma. Un agent peut envoyer n'importe quelle valeur.
- Ne renvoyez que ce qu'un client a le droit de voir. Ne renvoyez pas les noms, numéros de téléphone ou données de paiement d'autres clients.
- Utilisez `exposedTo` si votre page ne doit pas pouvoir être appelée depuis d'autres sites.
- Journalisez les appels d'outils pour voir ce qu'un agent a demandé.

## En résumé

- WebMCP est un brouillon d'API de navigateur pour des outils IA au niveau de la page, pas encore une norme du W3C.
- Le brouillon actuel utilise `document.modelContext.registerTool()` ; les versions plus anciennes utilisaient `navigator.modelContext`.
- Chrome propose une préversion anticipée, et le reste du marché des navigateurs ne s'est pas engagé.
- Pour les hôtels, commencez par des outils de disponibilités et de conditions en lecture seule sur une page de test, et gardez réservations et paiements dans votre parcours habituel, confirmé par une personne.
- Pour donner dès aujourd'hui à une IA l'accès aux données de votre établissement, utilisez un serveur MCP, et pour un logiciel sur mesure, l'API REST.
