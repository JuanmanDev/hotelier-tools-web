---
title: "Connecter n8n à Little Hotelier : trois recettes pour la réception avec une clé en lecture seule"
seoTitle: "Connecter n8n à Little Hotelier : 3 recettes de réception"
description: "Connectez n8n à Little Hotelier via l'API Hotelier Tools : clé en lecture seule, appel de test, trois recettes avec code et des solutions sans coder."
date: 2026-11-26
updated: 2026-12-28
category: api
tags: [n8n, mcp, api, automatisation, little hotelier, intégrations, réception, no-code]
keywords: [n8n little hotelier, connecter n8n little hotelier, intégration little hotelier n8n, api little hotelier n8n, n8n pms hôtel, automatisation réception hôtel n8n, serveur mcp hôtel n8n, mcp client tool n8n, clé api lecture seule hôtel]
feature: automations
demoPath: /daily/departures
cover: /images/blog/demo/en/daily-lists-departures.webp
coverAlt: "Listes du jour dans Hotelier Tools, onglet Départs du 7 novembre 2026 : deux clients de démonstration, tous deux marqués Non facturé, dont un sans chambre attribuée"
faq:
  - q: "n8n peut-il se connecter directement à Little Hotelier ?"
    a: "Nous n'avons trouvé aucune API publique Little Hotelier qu'un établissement puisse utiliser pour ses propres réservations. n8n se connecte à l'API ou au serveur MCP d'Hotelier Tools avec votre clé, et Hotelier Tools lit votre établissement dans Little Hotelier."
  - q: "Existe-t-il un nœud officiel Little Hotelier ou Hotelier Tools pour n8n ?"
    a: "Pas pour Hotelier Tools. Vous utilisez le nœud HTTP Request fourni avec n8n, avec un identifiant Header Auth. Ce n'est pas une intégration officielle de n8n ni de Little Hotelier."
  - q: "n8n peut-il modifier quoi que ce soit dans mon Little Hotelier ?"
    a: "Pas avec une clé en lecture seule : toute tentative de modification renvoie une erreur 403 avec le code key_read_only. Avec une clé en accès complet, ce serait possible ; pour des rapports, choisissez donc toujours Lecture seule."
  - q: "Où dois-je renseigner la clé API dans n8n ?"
    a: "Dans un identifiant Header Auth, avec le nom Authorization et la valeur Bearer suivie de votre clé htk_. Tous les nœuds utilisent cet identifiant : si vous changez de clé, vous ne la mettez à jour qu'à un seul endroit."
  - q: "Ai-je besoin d'intelligence artificielle pour ces recettes ?"
    a: "Non. Les trois recettes lisent des données, filtrent une liste et envoient un e-mail. L'IA n'intervient que si vous connectez un agent via MCP, et c'est facultatif."
  - q: "Et si je ne sais pas coder ?"
    a: "Regardez d'abord Listes du jour et Contrôles automatiques dans Hotelier Tools : ils couvrent une bonne partie du besoin sans rien avoir à construire. Si vous voulez quand même utiliser n8n, le seul code se résume à un bloc à copier-coller dans chaque recette."
---

Si votre petit hôtel, votre maison d'hôtes ou votre chambre d'hôtes utilise Little Hotelier, vous pouvez y connecter n8n, mais il vous faut un intermédiaire : Hotelier Tools lit vos réservations dans Little Hotelier et les transmet à n8n via une API. Dans ce guide, vous mettez en place cette connexion avec une clé qui ne peut que lire, ainsi que trois recettes vraiment utiles pour une petite réception : les arrivées sans chambre, les soldes à encaisser et les départs sans facture.

Vous connaissez la scène. Il est huit heures, deux personnes attendent au comptoir, le téléphone sonne, et la réservation de onze heures n'a pas de chambre attribuée. L'information était pourtant dans Little Hotelier depuis la veille. Personne n'a regardé, parce que personne n'est payé pour fixer un écran au cas où. C'est précisément le rôle de n8n : un programme qui exécute une tâche à heure fixe et vous envoie le résultat.

Vous préférez ne toucher à rien de technique ? Une section plus bas est faite pour vous : vous pouvez régler l'essentiel sans n8n.

## Ce qu'il vous faut avant de commencer

- **Little Hotelier connecté à Hotelier Tools**, dans **Identifiants**.
- **Un compte n8n**, dans leur cloud ou sur votre propre serveur.
- **L'autorisation de créer des clés** dans Hotelier Tools. Le propriétaire l'a.
- **Un nœud d'e-mail** déjà opérationnel dans n8n, comme Send Email, Gmail ou Outlook.

À la main, voici comment cela se passe : vous ouvrez Little Hotelier, vous filtrez les arrivées, vous ouvrez les dossiers douteux et vous vérifiez chaque solde. Cela fonctionne. Le point faible n'est pas Little Hotelier, c'est qu'il faut que quelqu'un y pense. Et en décembre 2026, nous n'avons trouvé aucune API publique qu'un hôtel puisse utiliser avec ses propres réservations ; nous l'expliquons dans [Little Hotelier a-t-il une API ?](/blog/little-hotelier-api)

## Étape 1 : créer une clé en lecture seule

1. Dans Hotelier Tools, ouvrez **API et MCP > Clés API** (`/developer/api-keys`).
2. Sous **Générer une nouvelle clé**, saisissez un nom que vous reconnaîtrez encore dans un an : `n8n réception`.
3. Sous **Ce qu'elle peut faire**, choisissez **Lecture seule**.
4. Sous **Expire après**, choisissez **365 jours** si le workflow doit tourner tous les jours. Notez la date dans votre agenda : la clé ne se renouvelle pas toute seule.
5. Cliquez sur **Générer la clé** et copiez-la. Elle ne s'affichera plus.

Pourquoi en lecture seule ? Parce qu'un rapport n'a besoin d'aucun droit de modification. Si quelqu'un copie la clé, ou si un jour vous collez dans n8n un workflow trouvé quelque part, toute tentative de modification se heurte à une erreur 403 (`key_read_only`).

Deux autres points à propos de cette clé. Elle ne fonctionne que pour **un seul établissement** : si vous en gérez deux, créez deux clés. Et elle voit ce que voit la personne qui l'a créée ; elle reste donc sensible, car elle donne accès aux noms des clients et aux montants. Ne l'envoyez pas sur WhatsApp et ne la laissez pas traîner dans une note.

## Étape 2 : enregistrer la clé dans n8n et tester la connexion

1. Dans n8n, créez un identifiant **Header Auth** et nommez-le `Hotelier Tools`.
2. Comme nom d'en-tête, saisissez `Authorization`.
3. Comme valeur, saisissez `Bearer htk_VOTRE_CLE`, avec un espace après `Bearer`.
4. Dans un nouveau workflow, ajoutez un nœud **HTTP Request** avec ces paramètres :

| Paramètre | Valeur |
|---|---|
| Method | GET |
| URL | `https://dashboard.hotelier.tools/api/v1/account/context` |
| Authentication | Generic Credential Type > Header Auth > `Hotelier Tools` |

Exécutez-le. S'il répond, les deux outils communiquent. Si vous obtenez une erreur **401**, vérifiez l'en-tête : cherchez d'abord un `Bearer` oublié ou un espace manquant.

## L'unique appel derrière les trois recettes

Les trois recettes utilisent la même adresse et ne changent que la date :

`GET https://dashboard.hotelier.tools/api/v1/daily/day?date=2027-01-15`

Elle renvoie toute la journée dans `data` : `arrivals`, `departures`, `inHouse` (clients déjà sur place) et `housekeeping`. Ce sont les mêmes données que celles affichées dans **Listes du jour** (`/daily`), ce qui vous permet de comparer l'e-mail avec l'écran. Les réservations annulées n'apparaissent pas.

::screenshot{src="/images/blog/demo/en/daily-lists-arrivals.webp" alt="Listes du jour dans Hotelier Tools, onglet Arrivées du 7 novembre 2026, avec deux clients de démonstration, leurs chambres, leurs heures d'arrivée, le solde dû et une étiquette Solde dû sur l'un d'eux" caption="Voici ce que reçoit n8n, sans l'interface. Comparez les deux la première fois." path="/daily/arrivals"}
::

Chaque recette comporte quatre nœuds, toujours dans cet ordre :

1. **Schedule Trigger**, réglé sur l'heure à laquelle vous souhaitez recevoir l'e-mail.
2. **HTTP Request**, avec l'identifiant `Hotelier Tools`, l'adresse ci-dessus sans la partie `?date=` et, sous **Send Query Parameters**, un paramètre nommé `date`. Sa valeur s'écrit sous forme d'expression, pas en texte fixe.
3. **Code**, en mode **Run Once for All Items**, contenant le bloc de la recette.
4. **Send Email**, avec `{{ $json.subject }}` comme objet et `{{ $json.text }}` comme corps du message.

Avant de continuer, ouvrez les paramètres du workflow et réglez le fuseau horaire de votre hôtel dans **Timezone**. Sinon, « demain » risque de correspondre à la date d'une autre ville.

## Trois recettes utiles pour la réception

### Recette 1 : les arrivées de demain sans chambre attribuée

**Quand :** chaque soir à 18 h 00. **Valeur de `date` :** `{{ $now.plus({ days: 1 }).toFormat('yyyy-MM-dd') }}`

```js [Code : arrivées sans chambre]
const day = $input.first().json.data;
const rows = day.arrivals.filter(r => r.flags.includes('no_room'));

const lines = rows.map(r =>
  `- ${r.guestName} | ${r.roomTypes.join(', ') || 'type non lu'} | ${r.bookingReference}`);

return [{ json: {
  subject: `Arrivées sans chambre (${day.date}) : ${rows.length}`,
  text: rows.length
    ? `Attribuez ces chambres dans Little Hotelier :\n\n${lines.join('\n')}`
    : `Toutes les arrivées du ${day.date} ont une chambre.`,
} }];
```

Avec des clients fictifs, l'e-mail ressemble à ceci :

> **Arrivées sans chambre (2027-01-15) : 2**
>
> Attribuez ces chambres dans Little Hotelier :
>
> - Marino, Onur | Double standard | EXAMPLE-1042
> - Vidal, Clara | Simple | EXAMPLE-1057

Une réservation de trois chambres dont une seule n'est pas attribuée apparaît aussi. C'est voulu.

### Recette 2 : les départs du jour avec un solde à encaisser

**Quand :** chaque matin à 7 h 30. **Valeur de `date` :** `{{ $now.toFormat('yyyy-MM-dd') }}`

```js [Code : soldes à encaisser]
const day = $input.first().json.data;
const amount = n => (n === null
  ? 'montant non lu'
  : `${n.toFixed(2)} ${day.currency ?? ''}`.trim());

const rows = day.departures.filter(r => r.flags.includes('unpaid'));
const unread = day.departures.filter(
  r => r.balanceDue === null && !r.flags.includes('unpaid'));

const lines = rows.map(r =>
  `- Chambre ${r.rooms.join(', ') || 'non attribuée'} | ${r.guestName} | ${amount(r.balanceDue)}`);
const warning = unread.length
  ? `\n\nSolde non lu pour ${unread.length} départ(s) : vérifiez manuellement.` : '';

return [{ json: {
  subject: `À encaisser avant le départ (${day.date}) : ${rows.length}`,
  text: (rows.length
    ? lines.join('\n')
    : 'Aucun départ avec un solde à encaisser aujourd\'hui.') + warning,
} }];
```

Regardez `unread`. Si l'API n'a pas pu lire un solde, elle renvoie `null`. Cela signifie « je ne sais pas », pas « zéro ». Un rapport qui confond les deux est pire que l'absence de rapport.

Vous préférez l'avoir à l'arrivée ? Remplacez `day.departures` par `day.arrivals` sur les deux lignes, et adaptez le libellé de l'objet.

### Recette 3 : les départs d'hier sans facture

**Quand :** chaque matin à 9 h 00. **Valeur de `date` :** `{{ $now.minus({ days: 1 }).toFormat('yyyy-MM-dd') }}`

```js [Code : départs sans facture]
const day = $input.first().json.data;
const notInvoiced = day.departures.filter(r => r.invoiceStatus === 'not_invoiced');
const noData = day.departures.filter(r => r.invoiceStatus === 'unknown');

const line = r => `- ${r.guestName} | ${r.bookingReference}`;
const parts = [];
if (notInvoiced.length) parts.push(`Non facturés :\n${notInvoiced.map(line).join('\n')}`);
if (noData.length) parts.push(`Sans données, à vérifier manuellement :\n${noData.map(line).join('\n')}`);

return [{ json: {
  subject: `Départs d'hier sans facture (${day.date}) : ${notInvoiced.length}`,
  text: parts.join('\n\n') || 'Tous les départs d\'hier ont une facture.',
} }];
```

La recette vous avertit, mais elle ne facture pas. Avec une clé en lecture seule, elle ne le pourrait de toute façon pas, et c'est tant mieux : une facture avec des coordonnées erronées coûte plus cher à corriger qu'à émettre. Pour émettre celles qui manquent, voyez [comment créer un mois de factures en une seule fois](/blog/download-all-little-hotelier-invoices).

La page **Erreurs** d'Hotelier Tools, celle qui explique pourquoi chaque facture n'a pas pu être émise, n'est pas encore lisible via l'API v1. Celle-là se consulte à l'écran.

### Pourquoi envoyer l'e-mail même quand le compteur est à zéro

Les trois recettes vous écrivent même lorsqu'il n'y a rien à faire. Un e-mail qui indique « 0 » confirme que le workflow fonctionne. S'il n'écrit qu'en cas de problème, le silence peut vouloir dire deux choses, et l'une d'elles est qu'il est en panne depuis une semaine.

## Si vous ne savez pas coder

Vous avez trois pistes, de la plus simple à la plus complète.

**1. Utiliser ce qui existe déjà.** Dans Hotelier Tools, **Listes du jour** (`/daily`) affiche les arrivées, les départs, les clients sur place et le ménage pour n'importe quel jour, et permet de tout imprimer. Les **Contrôles automatiques** passent en revue les réservations à venir et vous envoient un e-mail pour signaler ce qui manque, comme une chambre non attribuée ou un paiement encore dû. Ils sont en bêta. Pour beaucoup de réceptions, cela suffit : voir [les listes du jour](/blog/little-hotelier-daily-lists) et [la check-list de réception](/blog/hotel-front-desk-checklist-automation).

**2. Demander à une IA.** Le **Chat IA** d'Hotelier Tools (bêta) comprend « qui arrive demain sans chambre ? ». Vous pouvez aussi [connecter Gemini, Grok ou Codex](/blog/connect-gemini-grok-codex-to-little-hotelier). C'est pratique pour une question ponctuelle, mais il faut penser à la poser.

**3. Faire construire le workflow par quelqu'un.** Copiez ce cahier des charges et donnez-le à votre informaticien, à votre nièce ou à votre assistant IA :

::prompt{label="Cahier des charges pour la personne qui le crée"}
J'ai besoin d'un workflow n8n à quatre nœuds : Schedule Trigger tous les jours à 18 h 00 (fuseau horaire de mon hôtel), HTTP Request GET vers https://dashboard.hotelier.tools/api/v1/daily/day avec le paramètre date réglé sur la date de demain (AAAA-MM-JJ), Code et Send Email. La clé va dans un identifiant Header Auth, jamais directement dans le nœud, et elle est en lecture seule. Le nœud Code lit data.arrivals, garde les réservations dont le champ flags contient « no_room » et rédige un e-mail en français avec le nom, le type de chambre et la référence. L'e-mail doit être envoyé même s'il y en a zéro. En cas d'échec, je veux être prévenu.
::

Ne mettez pas la clé dans le cahier des charges. Créez-la vous-même et saisissez-la vous-même dans l'identifiant n8n. Si vous ne pouvez pas, créez-en une pour cette personne et cliquez sur **Révoquer** une fois qu'elle a terminé.

## Comment connecter un agent n8n via MCP

Les recettes ci-dessus font toujours la même chose. Si vous voulez un agent qui décide lui-même quoi consulter selon la question posée, n8n dispose du nœud **MCP Client Tool**. MCP est un standard qui permet de donner des outils à une IA.

| | API avec HTTP Request | MCP avec un agent |
|---|---|---|
| Idéal pour | Des rapports à heure fixe | Des questions qui changent à chaque fois |
| Qui décide de l'appel | Vous | L'agent |
| Résultat | Toujours la même liste | Peut varier |
| Nécessite une IA | Non | Oui, avec votre propre modèle dans n8n |

Voici les paramètres :

- **Endpoint :** `https://dashboard.hotelier.tools/api/mcp`
- **Server Transport :** HTTP Streamable
- **Authentication :** Bearer Auth, avec votre clé `htk_`
- **Tools to Include :** choisissez **Selected** et ne cochez que ceux qui lisent

::callout{type="warning" title="Via MCP, il n'y a pas de carte de validation"}
Dans le tableau de bord d'Hotelier Tools, une modification attend qu'une personne l'approuve. Via MCP, un outil qui écrit s'exécute dès que l'agent l'appelle. Utilisez ici aussi la clé en lecture seule : ainsi, même si l'agent se trompe, il ne pourra rien modifier.
::

La connexion MCP est en bêta. [La liste des outils MCP](/blog/hotelier-tools-mcp-tools-list) détaille ce que fait chacun d'eux.

## Nouvelles tentatives, erreurs et données de vos clients

Sur le nœud HTTP Request, ouvrez **Settings** :

- **Retry On Fail :** activez-le avec 3 tentatives. n8n attend au maximum 5 secondes entre deux essais ; cela rattrape donc un accroc passager, pas une longue panne.
- **On Error :** laissez **Stop Workflow**. Un workflow qui poursuit sans données finit par envoyer un faux « tout va bien ».

Créez aussi un workflow qui commence par **Error Trigger** et vous écrit, puis sélectionnez-le comme workflow d'erreur dans les paramètres de chaque recette.

| Erreur | Cause habituelle | Que faire |
|---|---|---|
| 401 | Clé mal copiée, expirée ou révoquée | Créez-en une autre et mettez à jour l'identifiant |
| 403 `permission_denied` | La clé manque d'une autorisation | Vérifiez le rôle de la personne qui l'a créée |
| 409 `lh_not_connected` | Little Hotelier n'est pas connecté | Connectez-le dans **Identifiants** |
| 423 `lh_frozen` | Connexion mise en pause après des échecs d'authentification | Vérifiez l'identifiant dans **Identifiants** avant de réessayer |
| 429 | Plus de 100 appels par minute depuis votre IP | Espacez vos workflows |
| 502 `lh_unavailable` | Little Hotelier n'a pas répondu | Réessayez un peu plus tard |

Le code exact figure dans `data.code`, dans la réponse. Vous trouverez plus de détails dans [le guide des limites et des nouvelles tentatives](/blog/hotel-api-rate-limits-retries-errors).

Et pour les données : n8n enregistre ce qui transite par chaque workflow, et ici il s'agit de noms et de montants. Dans les paramètres du workflow, réglez **Save successful production executions** sur **Do not save**. N'envoyez les e-mails qu'à des adresses de l'hôtel.

## Limites à connaître

- **n8n interroge ; il n'est pas prévenu.** Hotelier Tools n'avertit pas encore d'autres programmes lorsqu'une réservation arrive. C'est pourquoi les recettes tournent selon un horaire.
- **Les recettes utilisent les champs documentés de l'API, mais nous ne les avons pas exécutées sur un vrai n8n.** Cliquez sur **Execute workflow** et comparez le résultat avec **Listes du jour** avant de les publier. Les noms de paramètres varient légèrement d'une version de n8n à l'autre.
- **Les données peuvent avoir quelques minutes de retard.** La journée est conservée un court instant afin de ne pas solliciter Little Hotelier à chaque appel.
- **Le portail développeur est en alpha.** Il peut évoluer.
- **Il n'existe ni nœud officiel ni modèle** dans le catalogue n8n.

::callout{type="info" title="Outil indépendant"}
Hotelier Tools est un produit indépendant. Il n'est ni affilié à SiteMinder, Little Hotelier ou n8n, ni approuvé par eux.
::

Vous pouvez commencer avec Hotelier Tools **gratuitement, sans carte bancaire** : [créez votre compte](https://dashboard.hotelier.tools/register), ou jetez d'abord un œil à la [démo ouverte](https://demo.hotelier.tools), accessible sans inscription.

## En résumé

- Créez une clé dans **API et MCP > Clés API** en mode **Lecture seule** et enregistrez-la dans un identifiant Header Auth de n8n.
- Un seul appel, `GET /daily/day`, vous donne les arrivées, les départs et les soldes d'une journée.
- Trois recettes : les arrivées sans chambre, les soldes du jour et les départs d'hier sans facture.
- `null` et `unknown` signifient « je ne sais pas ». Traitez-les à part.
- Si vous ne savez pas coder, commencez par **Listes du jour** et **Contrôles automatiques**.
- Via MCP, utilisez une clé en lecture seule et choisissez les outils à la main.

Étape suivante : [l'e-mail quotidien avec les arrivées de demain](/blog/n8n-daily-arrivals-email-little-hotelier), expliqué nœud par nœud.
