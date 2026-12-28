---
title: "n8n et Little Hotelier : recevez les arrivées de demain par e-mail chaque jour (avec le code)"
seoTitle: "n8n + Little Hotelier : e-mail quotidien des arrivées"
description: "Créez un workflow n8n qui lit les arrivées de demain dans Little Hotelier et les envoie par e-mail à la réception. Étape par étape, code à copier."
date: 2026-11-26
updated: 2026-12-28
category: api
tags: [n8n, automatisation, workflow, little hotelier, api, arrivées, réception, no-code]
keywords: [n8n little hotelier, automatisation little hotelier n8n, automatisation hôtel n8n, workflow api hôtel n8n, e-mail arrivées quotidiennes hôtel, requête http n8n api hôtel, automatisation réception hôtel n8n, hotelier tools n8n]
feature: automations
demoPath: /daily/arrivals
cover: /images/blog/demo/en/daily-lists-arrivals.webp
coverAlt: "Listes du jour dans Hotelier Tools, onglet Arrivées du 7 novembre 2026 : deux clients de démonstration avec leurs chambres, heures d'arrivée, solde dû et une étiquette Solde dû"
faq:
  - q: "Faut-il écrire du code pour utiliser n8n avec Little Hotelier ?"
    a: "L'écrire, non : le copier. Le nœud HTTP Request effectue l'appel sans code, et le nœud Code de ce workflow est un seul bloc à coller tel quel. Si vous voulez modifier la formulation de l'e-mail, changez les phrases entre guillemets."
  - q: "Quel endpoint de l'API le workflow appelle-t-il ?"
    a: "GET /api/v1/daily/day, avec la date de demain dans le paramètre date. Il renvoie les arrivées, les départs et les clients présents ce jour-là. La clé a besoin de l'autorisation reservations.view, et le mode lecture seule suffit."
  - q: "Où enregistrer la clé API dans n8n ?"
    a: "Dans un identifiant n8n de type Header Auth, avec le nom Authorization et la valeur Bearer suivie de votre clé htk_. Ne la saisissez pas directement dans le nœud, sinon toute personne pouvant ouvrir le workflow la verra."
  - q: "Le workflow envoie-t-il des messages aux clients ?"
    a: "Non. Il lit uniquement les arrivées et envoie un e-mail à votre équipe. Avec une clé en lecture seule, il ne peut pas non plus modifier de réservation."
  - q: "Que se passe-t-il si l'appel API échoue à 7 h du matin ?"
    a: "Activez Retry On Fail dans le nœud HTTP Request et créez un second workflow avec un Error Trigger qui vous prévient. Si aucun e-mail n'arrive, pas même un message indiquant zéro arrivée, c'est que le workflow n'a pas fonctionné."
---

Si votre hôtel, maison d'hôtes ou chambre d'hôtes utilise Little Hotelier, ce workflow [n8n](https://n8n.io) vous envoie chaque jour par e-mail les arrivées de demain : nom, chambre, heure d'arrivée et montant restant à régler. Il lit les données via l'API d'Hotelier Tools, utilise quatre nœuds et ne modifie rien dans vos réservations.

Dans la plupart des réceptions, cette liste est faite à la main. Quelqu'un ouvre Little Hotelier, filtre les arrivées, note qui arrive tard et vérifie les paiements manquants. C'est bien fait presque tous les jours. Le jour où cela rate, c'est en général celui de la famille qui arrive à 23 h et de la chambre que personne n'a attribuée.

Avant de tout monter, une alternative : si vous voulez simplement consulter ou imprimer la liste, **Listes du jour** (`/daily`) l'affiche déjà, sans n8n. C'est expliqué dans [les listes du jour de Little Hotelier](/blog/little-hotelier-daily-lists). Ce workflow sert quand vous voulez que la liste vienne à vous.

## Ce dont vous avez besoin

- Little Hotelier connecté à Hotelier Tools, dans **Identifiants**.
- Un compte n8n, sur leur cloud ou sur votre propre serveur.
- Un nœud d'envoi d'e-mail déjà fonctionnel : Send Email, Gmail ou Outlook.
- Une clé Hotelier Tools. Dans **API et MCP > Clés API** (`/developer/api-keys`), choisissez **Lecture seule** sous **Ce qu'elle peut faire** et **365 jours** sous **Expire après**. Cliquez sur **Générer la clé** et copiez-la, car elle ne s'affichera plus.

## Ce que fait le workflow

1. **Schedule Trigger** démarre à 07:00.
2. **HTTP Request** demande à Hotelier Tools les arrivées de demain.
3. **Code** rédige l'e-mail avec les arrivées.
4. **Send Email** l'envoie à la réception.

## Étape 1 : enregistrer la clé comme identifiant

1. Dans n8n, créez un nouvel identifiant **Header Auth**.
2. Nommez-le `Hotelier Tools`.
3. Nom de l'en-tête : `Authorization`.
4. Valeur de l'en-tête : `Bearer htk_VOTRE_CLE`, avec un espace après `Bearer`.

Ainsi, la clé n'est pas écrite directement dans le nœud, où toute personne ouvrant le workflow pourrait la voir.

## Étape 2 : régler l'heure et le fuseau horaire

Ajoutez un **Schedule Trigger** qui s'exécute tous les jours à 07:00.

Ouvrez ensuite les paramètres du workflow et choisissez le fuseau de votre hôtel dans **Timezone**, par exemple `Europe/London`. On l'oublie vite. Sans cela, 07:00 peut correspondre à 07:00 à New York, et « demain » aussi.

## Étape 3 : demander les arrivées de demain

Ajoutez un nœud **HTTP Request** après le déclencheur :

| Paramètre | Valeur |
|---|---|
| Method | GET |
| URL | `https://dashboard.hotelier.tools/api/v1/daily/day` |
| Authentication | Generic Credential Type > Header Auth > `Hotelier Tools` |
| Send Query Parameters | Activé |
| Parameter name | `date` |
| Parameter value, en tant qu'expression | `{{ $now.plus({ days: 1 }).toFormat('yyyy-MM-dd') }}` |

Dans **Settings**, activez **Retry On Fail** avec 3 tentatives. L'attente maximale entre deux tentatives dans n8n est de 5 secondes : assez pour une microcoupure de connexion, pas pour une longue panne.

Exécutez le nœud. Dans la réponse, les arrivées se trouvent dans `data.arrivals`, et chacune comporte ces champs :

| Champ | Ce que c'est | Attention |
|---|---|---|
| `guestName` | Nom et prénom | |
| `rooms` | Chambres attribuées | Vide s'il n'y en a aucune |
| `roomTypes` | Types de chambres | |
| `nights` | Nuits du séjour | |
| `adults`, `children`, `infants` | Personnes | `null` si la valeur n'a pas pu être lue |
| `eta` | Heure d'arrivée, telle que Little Hotelier la fournit | `null` si le client ne l'a pas indiquée |
| `balanceDue` | Montant restant à payer | `null` signifie « non lu », pas zéro |
| `flags` | Alertes, comme `no_room` ou `unpaid` | |

Les réservations annulées ne figurent pas dans la liste.

::screenshot{src="/images/blog/demo/en/daily-lists-arrivals.webp" alt="Listes du jour dans Hotelier Tools, onglet Arrivées du 7 novembre 2026, avec les colonnes Client, Chambre, Clients, Séjour, Canal, Heure d'arrivée, Solde dû, Enregistrement en ligne et Notes" caption="Les mêmes arrivées dans Hotelier Tools. Ouvrez la date de demain et comparez-la avec ce que reçoit n8n." path="/daily/arrivals"}
::

## Étape 4 : rédiger l'e-mail

Ajoutez un nœud **Code** en mode **Run Once for All Items** et collez ceci :

```js [Code : arrivées de demain]
const day = $input.first().json.data;
const [year, month, number] = day.date.split('-');
const months = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin',
  'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const date = `${Number(number)} ${months[Number(month) - 1]} ${year}`;

const count = (n, one, many) => `${n} ${n === 1 ? one : many}`;

const money = n => (n === null
  ? 'non lu, à vérifier dans Little Hotelier'
  : `${n.toFixed(2)} ${day.currency ?? ''}`.trim());

const people = r => {
  if (r.adults === null) return 'nombre de personnes non lu';
  const parts = [count(r.adults, 'adulte', 'adultes')];
  if (r.children) parts.push(count(r.children, 'enfant', 'enfants'));
  if (r.infants) parts.push(count(r.infants, 'bébé', 'bébés'));
  return parts.join(', ');
};

const room = r => {
  const parts = [...r.rooms];
  if (r.flags.includes('no_room')) parts.push('À ATTRIBUER');
  return parts.join(' + ') || 'non lue';
};

const cards = day.arrivals.map(r => [
  r.guestName || 'Client sans nom',
  `  Chambre : ${room(r)} (${r.roomTypes.join(', ') || 'type non lu'})`,
  `  Séjour : ${r.nights === null ? 'nuits non lues' : count(r.nights, 'nuit', 'nuits')}, ${people(r)}`,
  `  Heure d'arrivée : ${r.eta ?? 'non indiquée'}`,
  `  Reste à payer : ${money(r.balanceDue)}`,
  `  Réservation : ${r.bookingReference}`,
].join('\n'));

const total = day.arrivals.length;

return [{ json: {
  subject: `Arrivées de demain (${date}) : ${total}`,
  text: total
    ? `Bonjour,\n\nDemain, le ${date}, nous avons ${count(total, 'arrivée', 'arrivées')}.\n\n${cards.join('\n\n')}`
    : `Bonjour,\n\nDemain, le ${date}, il n'y a aucune arrivée.`,
} }];
```

Ce code ne devine rien. Si une information manque, il l'indique. Et si personne n'arrive, il envoie quand même un message, pour que vous sachiez que le workflow a tourné.

## Étape 5 : l'envoyer par e-mail à la réception

Ajoutez un nœud **Send Email** (ou Gmail, ou Outlook) et renseignez :

- **To Email** : l'adresse de la réception
- **Subject** : `{{ $json.subject }}`
- **Email Format** : texte, pas HTML, afin que les sauts de ligne soient conservés
- **Text** : `{{ $json.text }}`

### L'e-mail que vous recevrez

Les clients sont fictifs.

**Objet :** Arrivées de demain (15 janvier 2027) : 3

```text [Exemple d'e-mail]
Bonjour,

Demain, le 15 janvier 2027, nous avons 3 arrivées.

Berg, Emma
  Chambre : 201 (Double standard)
  Séjour : 5 nuits, 1 adulte
  Heure d'arrivée : 17:00
  Reste à payer : 342.78 EUR
  Réservation : EXAMPLE-1031

Marino, Onur
  Chambre : 104 (Simple)
  Séjour : 2 nuits, 1 adulte
  Heure d'arrivée : non indiquée
  Reste à payer : 0.00 EUR
  Réservation : EXAMPLE-1036

Vidal, Clara
  Chambre : À ATTRIBUER (Familiale)
  Séjour : 3 nuits, 2 adultes, 1 enfant
  Heure d'arrivée : 23:00
  Reste à payer : 96.00 EUR
  Réservation : EXAMPLE-1042
```

Avec cette liste, à 7 h 05 vous savez trois choses : Clara a besoin d'une chambre, il faut appeler Onur pour connaître son heure d'arrivée, et quelqu'un doit être là à 23 h.

## Comment tester le workflow avant de le publier

1. Mettez votre propre adresse dans **To Email**.
2. Cliquez sur **Execute workflow**.
3. Ouvrez **Listes du jour > Arrivées** à la date de demain et comparez : même nombre d'arrivées, mêmes chambres, mêmes montants.
4. Testez un jour sans arrivée : saisissez une date fixe dans le paramètre `date`.
5. Remettez l'expression, remplacez l'adresse par celle de la réception et publiez le workflow. Dans les anciennes versions de n8n, c'est un interrupteur appelé **Active**.

Nous avons écrit ce workflow à partir de la documentation de l'API et de n8n, mais nous ne l'avons pas exécuté sur une véritable installation n8n. Ne sautez pas ce test.

## Erreurs et points de vigilance

- **401.** La clé a été mal copiée, a expiré ou a été révoquée. Créez-en une autre et mettez à jour l'identifiant.
- **403 avec `permission_denied`.** La clé n'a pas l'autorisation `reservations.view`. Vérifiez le rôle de la personne qui l'a créée.
- **409 avec `lh_not_connected`.** Little Hotelier doit encore être connecté dans **Identifiants**.
- **423 avec `lh_frozen`.** L'accès à Little Hotelier est suspendu après des échecs de connexion. Réglez le problème dans Hotelier Tools avant de relancer le workflow.
- **502 avec `lh_unavailable`.** Little Hotelier n'a pas répondu. C'est généralement passager : relancez le workflow un peu plus tard.
- **Zéro arrivée un jour chargé.** Vérifiez quelle date a été envoyée dans `date` et quel fuseau horaire utilise le workflow.

Créez un second workflow qui commence par **Error Trigger** et vous envoie un e-mail, puis choisissez-le comme workflow d'erreur dans les paramètres du premier.

## Améliorations simples et sans risque

- **Une deuxième exécution plus tard dans la journée.** Une réservation faite à midi pour le lendemain ne figurait pas dans l'e-mail de 7 h. Ajoutez un second horaire au Schedule Trigger, par exemple 20:00.
- **Départs.** Ils se trouvent dans la même réponse, dans `data.departures`. [Les trois recettes n8n pour la réception](/blog/n8n-little-hotelier-api-mcp-connect) contiennent le code pour les soldes impayés et les départs sans facture.
- **Un autre canal.** Remplacez Send Email par le nœud de la messagerie que lit votre équipe. Le texte reste le même.

Gardez le workflow en lecture seule. Écrire à un client ou modifier une réservation relève d'une décision humaine. Et comme l'e-mail contient des noms et des montants, envoyez-le uniquement à des adresses de l'hôtel.

::callout{type="info" title="Outil indépendant"}
Hotelier Tools n'est ni affilié à ni approuvé par SiteMinder, Little Hotelier ou n8n. Il n'existe pas de nœud n8n officiel : ce workflow utilise le nœud HTTP Request standard. Le portail développeur est en version alpha et peut évoluer.
::

Vous pouvez commencer avec Hotelier Tools **gratuitement, sans carte bancaire** : [créez votre compte](https://dashboard.hotelier.tools/register), ou consultez d'abord la [démo ouverte](https://demo.hotelier.tools), accessible sans inscription.

## En résumé

- Quatre nœuds : Schedule Trigger, HTTP Request, Code et Send Email.
- L'appel est `GET /api/v1/daily/day` avec la date de demain, et les arrivées se trouvent dans `data.arrivals`.
- Utilisez une clé en lecture seule, conservée dans un identifiant Header Auth.
- Réglez le fuseau horaire du workflow. Sans cela, « demain » peut correspondre à un autre jour.
- Envoyez l'e-mail même lorsqu'il y a zéro arrivée, et créez un workflow d'erreur qui vous alerte.
- Comparez le premier e-mail avec **Listes du jour** avant de publier.
