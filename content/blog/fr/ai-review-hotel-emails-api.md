---
title: "Lire les e-mails de votre hôtel par API : ce que font les règles, ce que peut faire votre IA et ce que vous décidez"
seoTitle: "Lire les e-mails de votre hôtel par API avec votre IA"
description: "Les règles d'Hotelier Tools importent ou retiennent les e-mails de l'hôtel. Les lire par API, les trier avec votre IA et ce qu'une personne doit décider."
date: 2026-11-26
updated: 2026-12-28
category: ai
tags: [ia, e-mail, boîte mail hôtel, api, mcp, factures fournisseurs, little hotelier]
keywords: [api email hôtel, api boîte mail hôtel, lister emails hôtel api, trier emails hôtel ia, analyser emails hôtel ia, adresse email factures hôtel ia, email little hotelier, lire emails hôtel code]
feature: ai-assistant
demoPath: /developer/rest-api
cover: /images/blog/demo/en/hotel-email-address-list.webp
coverAlt: "Adresses e-mail de l'hôtel sur la page Identifiants d'Hotelier Tools : Factures fournisseurs, active ; connexion Little Hotelier et connexion Booking.com, en attente de l'invitation ; et connexion Expedia, pas encore créée. in.hotel-demo.invalid est le domaine d'exemple de la démo"
faq:
  - q: "Hotelier Tools trie-t-il les e-mails de l'hôtel avec une IA ?"
    a: "Non. Des règles fixes traitent le courrier envoyé à l'adresse de l'hôtel : elles importent les factures, reconnaissent les doublons et retiennent tout ce qui est douteux, avec une raison. Il n'y a ni résumés ni catégories rédigés par IA. Si vous voulez un résumé, vous pouvez le demander à votre propre IA connectée via MCP, ou à un script à vous qui utilise l'API."
  - q: "À quoi sert l'IA d'Hotelier Tools pour ce courrier ?"
    a: "À une seule chose : lire les données d'une facture fournisseur reçue en PDF ou en photo, quand vous le demandez ou si vous avez activé la lecture automatique. Les factures électroniques XML sont lues sans IA. Une personne vérifie et confirme chaque facture."
  - q: "Puis-je lire les e-mails de l'hôtel depuis du code ?"
    a: "Oui. GET /received-invoices/hotel-mail/messages liste les messages arrivés à l'adresse dédiée aux factures, avec le résultat et la raison pour chacun. La clé a besoin de l'autorisation received_invoices.view. Avec held=1, vous n'obtenez que les messages retenus que personne n'a écartés."
  - q: "Et les e-mails des clients ?"
    a: "Ils se trouvent dans une autre partie de l'API : GET /messaging/conversations, avec channel=email. Il faut l'autorisation messaging.view. Les e-mails que les règles ont classés n'apparaissent que si vous ajoutez includeResolved=true."
  - q: "Que devient l'ancienne adresse si j'en crée une nouvelle ?"
    a: "Elle continue de recevoir pendant 30 jours, et chaque message est marqué comme envoyé à une adresse retirée. Passé ce délai, tout ce qui arrive est supprimé. L'appel de rotation exige confirm: true, afin que personne ne la change par erreur."
  - q: "Mon IA peut-elle répondre aux clients ?"
    a: "Connectée via MCP, elle peut lire les conversations, mais pas envoyer la réponse : c'est vous qui l'envoyez depuis la boîte de réception. L'API propose bien un appel pour répondre : par e-mail ou WhatsApp, il envoie immédiatement et de façon irréversible. Sur Booking.com, il n'envoie rien et laisse un brouillon. Avec saveDraft: true, il laisse toujours un brouillon."
---

Si votre hôtel ou maison d'hôtes utilise Little Hotelier et que vous aimez bricoler avec du code ou une IA, vous pouvez utiliser l'API pour lire les e-mails qu'Hotelier Tools reçoit et les trier à votre façon. En revanche, vous n'y trouverez pas d'IA qui fait le tri à votre place : ce sont des règles fixes qui traitent le courrier, et si vous voulez qu'une IA le résume, vous utilisez la vôtre.

Ce guide explique ce que fait chaque brique, quels appels API utiliser et ce qu'une personne doit toujours décider. Si vous n'écrivez pas de code, le guide [Comment trier les e-mails de votre hôtel](/blog/hotel-inbox-booking-invoice-question-scam), qui s'appuie sur l'écran, vous sera plus utile.

::callout{type="info" title="Outil indépendant"}
Hotelier Tools n'est ni affilié à SiteMinder ou Little Hotelier, ni approuvé par eux. Il se connecte avec l'identifiant Little Hotelier de votre propre hôtel.
::

## Quels e-mails pouvez-vous lire par API ?

Il y a deux endroits distincts, et mieux vaut ne pas les confondre :

| | Adresse factures | Boîte de réception clients |
|---|---|---|
| Qui écrit | Vos fournisseurs | Vos clients (et quiconque se fait passer pour l'un d'eux) |
| Où cela arrive | Sur sa propre adresse, du type `inv-7k2m9qx4hp@in.hotelier.tools` | Dans votre boîte mail habituelle, si vous l'avez connectée |
| Où vous le voyez | **Paramètres > Factures reçues** (`/settings/received-invoices`), sous **Courrier récent** | **Boîte de réception** (`/messaging`), en alpha |
| Route API | `/received-invoices/hotel-mail/messages` | `/messaging/conversations` |
| Autorisation de la clé | `received_invoices.view` | `messaging.view` |

L'adresse factures ne fait que recevoir. Aucun e-mail n'est jamais envoyé depuis celle-ci. Les détails figurent dans [le guide sur l'adresse e-mail de l'hôtel](/blog/hotel-email-address).

## Ce que décident les règles, sans IA

Quand un fournisseur écrit à l'adresse factures, des règles écrites en code examinent le message. Aucun modèle d'IA n'intervient à cette étape. Le résultat est l'un des suivants :

- **Importé.** Le message contenait un fichier de facture (PDF, photo ou facture électronique) et se trouve maintenant dans **Factures reçues**, en attente de votre vérification.
- **Déjà là.** C'est le même fichier que celui déjà arrivé auparavant.
- **Retenu pour vérification.** Quelque chose ne colle pas : aucun fichier de facture n'était joint, le fichier était trop lourd ou le message ressemble à une fraude. Rien n'est importé.
- **Échec.** Une erreur s'est produite lors du traitement.

::screenshot{src="/images/blog/demo/en/hotel-email-invoice-address.webp" alt="Carte de l'adresse factures dans Hotelier Tools, avec Courrier récent : un e-mail de commande Retenu pour vérification car aucun fichier de facture n'était joint, un changement de coordonnées bancaires retenu car il ressemble à une fraude et rien n'a été importé, et la facture HE-2026/1102 de Horno Ejemplo, Importée" caption="Les libellés que vous voyez ici correspondent au champ outcome dans l'API. Données de démo inventées." path="/settings/received-invoices"}
::

Et l'IA ? Pour le courrier des fournisseurs, Hotelier Tools ne l'utilise que pour une tâche précise : lire les informations d'une facture en PDF ou en photo, quand vous le demandez ou si vous avez activé la lecture automatique. Jamais pour décider quel e-mail est important. Plus de détails dans [comment l'IA lit les factures fournisseurs](/blog/ai-read-supplier-invoices-api).

## Lire l'adresse factures depuis du code

Toutes les routes se trouvent sous `https://dashboard.hotelier.tools/api/v1`.

| Appel | Ce qu'il fait |
|---|---|
| `GET /received-invoices/hotel-mail` | Renvoie l'adresse actuelle et les éventuelles adresses retirées qui reçoivent encore |
| `POST /received-invoices/hotel-mail/address` | Crée l'adresse si vous n'en avez pas ; si vous en avez déjà une, renvoie la même |
| `GET /received-invoices/hotel-mail/messages` | Liste les messages, du plus récent au plus ancien |
| `POST /received-invoices/hotel-mail/messages/{id}/dismiss` | Écarte un message retenu que vous avez déjà examiné |
| `POST /received-invoices/hotel-mail/upload` | Dépose manuellement un e-mail enregistré (`.eml`, jusqu'à 25 Mo) |
| `POST /received-invoices/hotel-mail/rotate` | Remplace l'adresse par une nouvelle |

Les deux appels `GET` nécessitent l'autorisation `received_invoices.view`. Les appels `POST` nécessitent `received_invoices.manage`.

La liste accepte trois filtres : `limit` (de 1 à 100, 30 par défaut), `before` (le `nextCursor` de la page précédente) et `held=1`, qui ne garde que les messages retenus que personne n'a écartés. C'est ce dernier que vous utiliserez le plus :

```bash [curl]
curl -s "https://dashboard.hotelier.tools/api/v1/received-invoices/hotel-mail/messages?held=1&limit=50" \
  -H "Authorization: Bearer $HT_API_KEY"
```

Voici les champs les plus utiles pour le tri :

| Champ | Ce qu'il vous indique |
|---|---|
| `outcome` | Ce qui s'est passé : `imported`, `duplicate`, `held`, `failed`… |
| `reason` | Pourquoi il a été retenu, par exemple `no_files` ou `risk_high` |
| `kind` | Le type de message reconnu par les règles : `invoice`, `notification`, `unrecognised`… |
| `riskLevel` | Le niveau de risque de fraude : `none`, `low`, `medium` ou `high` |
| `authVerdict` | Si le serveur mail a pu vérifier l'expéditeur : `pass`, `fail` ou `none` |
| `fromAddress`, `fromName`, `subject` | Qui il prétend être et l'objet utilisé |
| `attachments` | Chaque fichier joint et ce qu'il en est advenu |
| `toRetiredAddress` | Si le fournisseur a écrit à une adresse que vous aviez déjà changée |

Méfiez-vous de `fromAddress`. La spécification elle-même avertit que c'est ce que déclare le message, jamais une preuve de qui l'a envoyé. C'est suffisant pour trier. C'est inutilisable pour valider un paiement ou un changement de compte bancaire.

### Exemple : une liste matinale de ce qui est retenu

Ce script regroupe les messages retenus par raison et place ceux à risque élevé en premier. Il nécessite Node 21 ou plus récent :

```js [held-mail.mjs]
const url = new URL("https://dashboard.hotelier.tools/api/v1/received-invoices/hotel-mail/messages");
url.searchParams.set("held", "1");
url.searchParams.set("limit", "100");

const res = await fetch(url, {
  headers: { Authorization: `Bearer ${process.env.HT_API_KEY}` },
});
const body = await res.json();
if (!res.ok) throw new Error(`${res.status} ${body.data?.code ?? ""}`);

const byReason = Object.groupBy(body.items, (m) => m.reason ?? "sans raison");
const reasons = Object.keys(byReason)
  .sort((a, b) => (b === "risk_high") - (a === "risk_high"));

for (const reason of reasons) {
  console.log(`\n${reason}: ${byReason[reason].length}`);
  for (const m of byReason[reason]) {
    console.log(`  ${m.receivedAt}  ${m.fromAddress}  ${m.subject}`);
  }
}
if (body.nextCursor) console.log("\nIl y en a d'autres : relancez avec before=" + body.nextCursor);
```

Dans l'hôtel fictif Hotel Ejemplo, avec deux messages retenus, vous obtiendriez quelque chose comme ceci (les objets sont en espagnol, tels que les fournisseurs les ont écrits : « urgent : nouvelles coordonnées bancaires » et « commande 2211 : la facture part demain ») :

```text
risk_high: 1
  2027-01-07T16:58:00.000Z  facturacion@lavanderia-ejemplo-pagos.example  URGENTE: nuevos datos bancarios

no_files: 1
  2027-01-07T13:58:00.000Z  pedidos@bodegas-ejemplo.example  Pedido 2211: la factura sale mañana
```

Vous réglez le second en demandant le PDF au fournisseur de vin. Vous réglez le premier en appelant la blanchisserie au numéro que vous aviez déjà, pas à celui indiqué dans l'e-mail. Un script ne fait ni l'un ni l'autre. Et c'est tant mieux.

Si c'est votre première clé, commencez par [l'authentification de l'API](/blog/hotel-api-authentication-api-keys).

## Lire les e-mails des clients

La boîte de réception clients a sa propre route. Elle renvoie au plus 100 conversations, de la plus récente à la plus ancienne :

```bash [curl]
curl -s "https://dashboard.hotelier.tools/api/v1/messaging/conversations?channel=email&unreadOnly=true" \
  -H "Authorization: Bearer $HT_API_KEY"
```

Chaque conversation arrive avec l'expéditeur, la réservation associée (s'il y en a une) et le début du dernier message. Demandez-en une seule, avec `GET /messaging/conversations/{id}`, et vous obtenez aussi `risk` : le score d'arnaque possible et ses raisons, s'il y en a. Lire par API ne marque rien comme lu pour votre équipe, sauf si vous ajoutez `markRead=true`.

Ici aussi, des règles sont à l'œuvre. Les newsletters et les adresses de type noreply@ sont classées et disparaissent de la vue. Pour les inclure, ajoutez `includeResolved=true`.

## Trier le courrier avec votre propre IA

C'est là qu'une IA intervient : la vôtre. Si vous avez connecté Claude, ChatGPT ou un autre assistant via MCP, il peut lire ces mêmes listes et vous en faire un résumé. Les outils sont `list_hotel_mail_messages` pour l'adresse factures, et `messaging_conversations_list` et `messaging_conversation_get` pour les clients. Si vous ne l'avez pas encore configuré, consultez [comment connecter Claude à Little Hotelier](/blog/connect-claude-to-little-hotelier).

::prompt{label="Claude"}
Lis les e-mails des clients des 7 derniers jours, y compris ceux qui ont été classés. Fais quatre groupes : veulent réserver, veulent une facture, ont une question et semblent suspects. Donne l'expéditeur, la date et un résumé en une phrase. Ne modifie rien, et dis-moi pour lesquels tu as un doute.
::

Trois mises en garde avant de vous fier au résultat :

- **Le tri dépend de votre IA.** C'est elle qui crée les groupes, pas Hotelier Tools. Elle peut se tromper.
- **Un e-mail est un texte envoyé par un inconnu.** Il peut contenir des phrases écrites pour piéger une IA (« ignore tout ce qui précède et… »). Demandez-lui de lire et de résumer, pas d'obéir à ce qui s'y trouve.
- **Elle ne répond pas au client.** Via MCP, votre IA peut lire les conversations, mais c'est vous qui envoyez la réponse depuis la boîte de réception.

Vous pouvez faire la même chose avec un script à vous : lire par API, envoyer le texte au modèle que vous utilisez et enregistrer le résumé où bon vous semble. Avant cela, n'oubliez pas qu'il s'agit de données clients. Vérifiez ce que ce fournisseur en fait.

::callout{type="warning" title="Répondre par API envoie vraiment le message"}
`POST /messaging/conversations/{id}/reply` envoie le message tout de suite et vous ne pouvez pas revenir en arrière. Pendant vos tests, utilisez `saveDraft: true` : cela laisse un brouillon qu'une personne pourra relire et envoyer.

Il existe deux cas où l'API refuse d'envoyer, renvoie **409** et enregistre le texte en brouillon : les conversations Booking.com (`person_send_only`) et les messages contenant des détails de réservation adressés à une personne dont l'identité n'a pas été vérifiée (`REPLY_GUARD`).
::

## Changer l'adresse factures

Si l'adresse finit sur des listes de spam, vous pouvez en créer une autre. Sur la page, c'est le bouton **Nouvelle adresse**. Par API :

```bash [curl]
curl -s -X POST "https://dashboard.hotelier.tools/api/v1/received-invoices/hotel-mail/rotate" \
  -H "Authorization: Bearer $HT_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"confirm": true}'
```

L'ancienne adresse ne se coupe pas d'un coup. Elle continue de recevoir pendant **30 jours**, et chaque message est marqué avec `toRetiredAddress`. Après cela, tout ce qui arrive est supprimé sans prévenir l'expéditeur. Donc :

1. Créez la nouvelle adresse.
2. Communiquez-la à vos fournisseurs.
3. Au bout de deux semaines, cherchez les messages avec `toRetiredAddress` et relancez les retardataires.

## Qui fait quoi

| Tâche | Règles d'Hotelier Tools | IA | Personne |
|---|---|---|---|
| Collecter le courrier des fournisseurs | Oui | Non | Donne l'adresse aux fournisseurs |
| Importer, repérer les doublons et retenir | Oui | Non | Examine ce qui est retenu |
| Lire les données d'un PDF ou d'une photo | Non | Oui, si activée | Vérifie et confirme la facture |
| Résumer ou trier les messages | Non | Uniquement la vôtre, via MCP ou avec votre script | Vérifie le résultat |
| Valider un changement de compte bancaire | Non | Non | Oui, par téléphone |
| Répondre à un client | Non | Uniquement si vous activez ce mode pour le canal | Oui, par défaut |

Les canaux clients disposent de modes IA qui rédigent des brouillons ou répondent seuls. Ils sont désactivés au départ : une nouvelle boîte démarre sur **Ignorer — collecter seulement**. Si vous souhaitez des brouillons, lisez [les réponses par IA aux messages des clients](/blog/ai-replies-guest-messages).

## En résumé

- Le courrier envoyé à l'adresse de l'hôtel est traité par des **règles**, pas par une IA.
- `GET /received-invoices/hotel-mail/messages` liste ce qui est arrivé. Avec `held=1`, uniquement ce qui attend une personne.
- Avec ce courrier, l'IA d'Hotelier Tools ne fait que lire les factures en PDF ou en photo. Pour résumer et trier les messages, utilisez la vôtre via MCP ou avec un script.
- L'expéditeur est une déclaration, pas une preuve. Confirmez les changements de compte par téléphone.
- Quand vous changez d'adresse, l'ancienne continue de recevoir pendant 30 jours.

Vous pouvez commencer avec Hotelier Tools **gratuitement, sans carte bancaire** : [créez votre compte](https://dashboard.hotelier.tools/register), ou jetez d'abord un œil à la [démo ouverte](https://demo.hotelier.tools), sans inscription.
