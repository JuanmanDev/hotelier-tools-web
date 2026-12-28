---
title: "Laissez faire le client : facturation, check-in et liste d'attente sur son téléphone"
seoTitle: "Portail client pour petits hôtels : 4 pages en libre-service"
description: "Little Hotelier vous donne la page de réservation. Ces quatre pages ajoutent liste d'attente, données de facturation, check-in en ligne et portail client."
date: 2026-12-28
category: guests
tags: [libre-service, portail client, enregistrement en ligne, facture, liste d'attente, little hotelier]
keywords: [portail client petit hôtel, libre-service client hôtel, page libre-service hôtel, formulaire facturation hôtel, check-in en ligne maison d'hôtes, liste d'attente hôtel en ligne, portail client little hotelier]
feature: waitlist
demoPath: /waitlist/hotel-demo-sol
cover: /images/blog/demo/en/guest-invoice-links-invite.webp
coverAlt: "Paramètres des liens client dans Hotelier Tools : l'invitation part le jour du départ à 11:00 par e-mail et, à droite, Ce que voit le client affiche le formulaire de facturation de Hotel Demo Sol"
faq:
  - q: "Qu'est-ce qu'un portail client pour hôtel ?"
    a: "Une page propre à votre établissement où les clients demandent eux-mêmes ce dont ils ont besoin. Dans Hotelier Tools, il propose jusqu'à quatre options : le lien vers leur facture, leur lien d'enregistrement, la liste d'attente et votre page de réservation. Il n'affiche pas la réservation et ne permet ni de payer ni d'annuler."
  - q: "Little Hotelier ne fait-il pas déjà cela ?"
    a: "Little Hotelier vous fournit la page de réservation et, dans Guest Engagement, ses propres formulaires d'enregistrement ; vérifiez si votre formule les inclut. Si vous utilisez déjà cet enregistrement, laissez celui d'Hotelier Tools désactivé et n'activez que les pages qui vous manquent."
  - q: "Les clients doivent-ils installer une application ou créer un compte ?"
    a: "Non. Ce sont des pages web qui s'ouvrent sur téléphone ou ordinateur. Sur certaines, le client confirme son identité avec son nom de famille ou sa référence de réservation."
  - q: "Ces pages sont-elles activées par défaut ?"
    a: "Non, aucune d'entre elles. La liste d'attente et le formulaire de facturation sont en bêta ; l'enregistrement en ligne et le portail sont en alpha. Vous activez chacune séparément et vous pouvez vous contenter d'une seule."
  - q: "Dans quelles langues sont-elles disponibles ?"
    a: "Espagnol, anglais, français, allemand, italien, portugais, indonésien et thaï. Les textes que vous rédigez vous-même ne sont pas traduits automatiquement."
  - q: "Puis-je intégrer ces pages dans mon site web ?"
    a: "Seule la liste d'attente peut être intégrée dans un autre site, en copiant un extrait de code. Les autres s'ouvrent via un lien que vous pouvez placer sur un bouton, dans un e-mail ou sur une carte."
---

Si vous utilisez Little Hotelier, vous avez déjà la page sur laquelle vos clients réservent. Hotelier Tools peut leur en offrir quatre autres, pour qu'ils fassent depuis leur téléphone ce qui finit d'habitude à la réception : les données de facturation, l'enregistrement, la liste d'attente et un portail qui rassemble le tout.

Elles fonctionnent sur votre compte Little Hotelier et **elles sont toutes désactivées par défaut**. Vous pouvez en activer une et garder les autres pour plus tard.

::callout{type="info" title="Outil indépendant"}
Hotelier Tools n'est ni affilié à, ni approuvé par SiteMinder ou Little Hotelier. Il se connecte avec les identifiants Little Hotelier de votre propre hôtel.
::

## Le problème : des questions auxquelles seul le client peut répondre

Certaines informations vous échappent tant que personne ne vous les donne : le numéro fiscal de leur entreprise (en Espagne, le CIF), leur numéro de passeport, les dates qui leur conviendraient. Les demander au comptoir crée une file d'attente. Les demander par e-mail entraîne trois allers-retours.

Aujourd'hui, on se débrouille avec un peu de tout :

- Une feuille à la réception pour les coordonnées de facturation, écrite comme une ordonnance.
- Un modèle d'e-mail qu'on copie, qu'on colle et qu'on oublie parfois d'envoyer.
- Un carnet avec les personnes qui se sont renseignées pour août.
- Le formulaire d'enregistrement de Little Hotelier (Guest Engagement), si votre formule l'inclut et que vous l'avez activé.

Tout cela fonctionne. Le souci, c'est que chaque étape passe par vos mains.

## Les quatre pages

| Page | À quoi elle sert | Comment le client y accède | Statut |
|---|---|---|---|
| **Formulaire de facturation** | Saisit l'entreprise, le numéro fiscal ou d'identité (CIF ou DNI en Espagne) et l'adresse | Un lien personnel, envoyé par e-mail ou copié | Bêta |
| **Enregistrement en ligne** | Renseigne les coordonnées de chaque voyageur avant l'arrivée | Un lien personnel, envoyé par e-mail ou copié | Alpha |
| **Liste d'attente** | Demande à être prévenu si une chambre se libère | Une adresse publique, ou intégrée dans votre site | Bêta |
| **Portail client** | Rassemble les trois autres pages et votre page de réservation | Une adresse publique fixe | Alpha |

Dans le menu d'Hotelier Tools, elles sont regroupées sous **Libre-service client**. Aucune n'a besoin d'intelligence artificielle. Et elles partagent leur apparence, vos coordonnées et les langues : vous réglez tout cela une seule fois.

## Formulaire de facturation : le numéro fiscal est saisi par celui qui le connaît

**Où :** **Facture au départ > Réglages des liens** (`/invoice-on-leave/links/settings`).

1. Activez **Liens client**.
2. Pour une réservation précise, ouvrez **Liens pour les clients** (`/invoice-on-leave/links`), cliquez sur **Nouveau lien** puis choisissez **Créer et envoyer au client** ou **Créer et copier le lien**.
3. Pour ne plus le faire à la main, activez **Envoyer l'invitation automatiquement**, sous **Inviter tous les clients**. Par défaut, elle part le jour du départ à 11:00, par e-mail, une fois par séjour.

Le client voit un formulaire court : entreprise, pièce d'identité, adresse et langue de la facture. Il ne peut modifier ni son e-mail ni son numéro de téléphone.

Que deviennent les informations saisies ? Par défaut, si elles ne font que **combler des champs vides**, elles vont directement dans Little Hotelier. Si elles **modifient une donnée déjà présente**, elles attendent votre validation. Vous pouvez aussi choisir **Tout vérifier**.

::callout{type="note" title="Des données enregistrées ne sont pas une facture émise"}
Le formulaire recueille les coordonnées. Pour que la facture parte toute seule le jour du départ, il vous faut aussi la tâche **Facture au départ**. Et personne ne vérifie le numéro fiscal auprès de l'administration (Hacienda en Espagne) : si le client se trompe d'un chiffre, il restera faux.
::

Le guide complet se trouve dans [factures au nom d'une entreprise](/blog/invoice-in-company-name).

## Enregistrement en ligne : les fiches arrivent avant la valise

**Où :** **Registre des voyageurs > Paramètres du registre** (`/guest-register/settings`), l'interrupteur **Check-in en ligne**.

Le client reçoit son lien, confirme son identité, scanne sa pièce d'identité avec l'appareil photo ou saisit ses coordonnées, ajoute les personnes qui voyagent avec lui et envoie le tout. La photo est lue directement sur son téléphone et n'est pas téléversée, sauf si vous proposez une case facultative pour aider à améliorer le scanner et que le client la coche. Vous disposez d'une liste indiquant qui l'a fait et qui ne l'a pas encore fait.

Pour les hôtels en Espagne, ces données servent à préparer le *parte de viajeros* (la fiche de déclaration des voyageurs) pour SES.Hospedajes, le système du ministère de l'Intérieur. Par défaut, aucune déclaration ne part tant qu'une personne n'a pas appuyé sur le bouton. C'est la partie la plus récente : elle démarre en environnement de test, car aucune déclaration réelle n'a encore été envoyée avec.

Si vous faites déjà l'enregistrement avec Little Hotelier ou Chekin, vous n'avez pas besoin d'un autre. Deux formulaires pour le même client, c'est un de trop. Plus de détails dans [enregistrement en ligne avec Little Hotelier](/blog/online-check-in-links-little-hotelier).

## Liste d'attente : pour les dates déjà complètes

**Où :** **File de disponibilité > Page publique** (`/availability-watch/public`).

1. Activez **Page ouverte**.
2. Choisissez **Tout séjour futur** ou **Uniquement les séjours entre ces dates**. La seconde option est très pratique pour août ou Pâques.
3. Enregistrez et cliquez sur **Copier le lien**.

Hotelier Tools doit connaître votre page de réservation Little Hotelier : c'est de là que viennent l'adresse de la page et le tarif affiché au client. Si la page indique qu'elle n'a pas encore d'adresse, vérifiez vos accès Little Hotelier dans **Identifiants**.

Le client choisit ses dates et laisse son e-mail. Si ces nuits **sont déjà réservables**, la page ne l'inscrit pas : elle affiche le prix de votre site et un bouton **Réserver maintenant**. Si elles sont complètes, le client confirme son e-mail et rejoint la liste.

Par défaut, l'application vérifie la disponibilité toutes les 3 heures. Dès que toutes les nuits demandées sont libres, elle lui écrit une fois avec un lien pour réserver. **Elle ne bloque pas la chambre et ne tient pas d'ordre de passage** : elle prévient tous ceux dont la demande correspond, et le premier qui réserve l'emporte.

C'est la seule des quatre pages qui peut s'intégrer dans votre site : **Partager et intégrer** (`/availability-watch/embed`) vous fournit le lien et le code.

::screenshot{src="/images/blog/demo/en/availability-queue-embed.webp" alt="La page Partager et intégrer de la liste d'attente : champs facultatifs pour préremplir le lien (nuits, chambres, adultes, enfants, type de chambre, langue et code promo) et, dessous, le lien public de la démo avec un bouton Copier le lien" caption="Le lien peut déjà contenir les dates du pont que vous voulez remplir." path="/availability-watch/embed"}
::

::demo-cta{path="/waitlist/hotel-demo-sol"}
::

Plus de détails dans [la liste d'attente pour août, Pâques et les ponts](/blog/hotel-waitlist-august-easter-long-weekends).

## Portail client : une seule adresse pour tout

**Où :** **Portail client** (`/settings/guest-portal`).

Les liens de facturation et d'enregistrement sont personnels : un par réservation. Impossible de les imprimer sur une carte. C'est à cela que sert le portail, avec une adresse fixe telle que `…/p/example-hotel`.

1. Saisissez l'**Adresse de la page** : de 3 à 40 lettres, chiffres et tirets.
2. Sous **Ce que la page propose**, cochez ce que vous souhaitez : **Obtenir ma facture**, **Enregistrement en ligne**, **Rejoindre la liste d'attente** et **Réserver en direct**.
3. Activez **Page activée**, enregistrez et cliquez sur **Copier l'adresse**.

Un bouton n'apparaît que si la fonction correspondante est déjà en service. Si vous n'avez pas activé l'enregistrement, il n'y figure pas.

Pour la facture et l'enregistrement, le client saisit sa **référence de réservation** et son **nom de famille**. Jamais son e-mail. Si les informations correspondent, le lien part à l'adresse déjà enregistrée sur la réservation. La page renvoie toujours la même réponse, que la réservation existe ou non : « Regardez vos e-mails. Si nous trouvons cette réservation, nous envoyons le lien à l'adresse qui y figure. » Personne ne peut donc s'en servir pour savoir qui dort dans votre hôtel.

### Ce que le portail ne fait pas

- **Il n'affiche pas la réservation**, et ne permet ni de la modifier, ni de l'annuler, ni de la payer.
- **Il n'envoie pas de second lien.** Si ce séjour en a déjà reçu un, aucun autre ne part et le client voit le même message que d'habitude. Dans votre liste **Demandes**, la ligne apparaît comme **Déjà envoyé**, et c'est à vous de décider d'en renvoyer un nouveau. Cela arrive par exemple à quelqu'un qui a déjà reçu l'invitation automatique le jour du départ.
- **Sans e-mail sur la réservation, rien n'arrive.** Vous le voyez aussi dans **Demandes**.
- **Il ne génère pas de QR code.** Il vous donne l'adresse, et vous pouvez créer le code avec n'importe quel générateur. Si vous changez l'adresse plus tard, le code imprimé cesse de fonctionner.

## Vos couleurs et vos coordonnées sur les quatre pages

Une page qui ne ressemble en rien à votre hôtel éveille la méfiance, et à juste titre. Dans **Paramètres du site public** (`/settings/guest-profile`), vous réglez une seule fois :

- **L'apparence.** Sept thèmes : Classique, Nordique, Côtier, Patrimoine, Plaza, Minuit et **Comme ma page de réservation**, qui reprend les couleurs de votre page de réservation une fois importées.
- **Les coordonnées.** Nom, adresse, téléphone et e-mail, exactement tels que le client les verra.
- **Les horaires et la carte.**

Sous **Aperçu de ce que voient les clients** (`/settings/guest-profile/preview`), vous pouvez ouvrir le formulaire de facturation, l'enregistrement et la liste d'attente dans votre thème, au format téléphone et ordinateur. Jetez-y un œil avant d'envoyer le premier lien.

Les pages existent en huit langues. Tout ce que vous rédigez vous-même, comme un message de bienvenue, n'est pas traduit automatiquement.

## Ce que vous demandez et comment le lien est protégé

Un lien personnel est une clé. Voici les protections en place et ce qui relève de votre responsabilité :

| | Formulaire de facturation | Enregistrement en ligne |
|---|---|---|
| Demande-t-il qui vous êtes ? | Oui sur les liens utilisables plusieurs fois ; sur ceux à usage unique, si vous l'activez | Oui, par défaut |
| Mauvaises réponses | La cinquième le bloque | La cinquième le bloque |
| Deux liens peuvent-ils fonctionner en même temps pour une même réservation ? | Non : le nouveau annule l'ancien | Non : le nouveau annule l'ancien |

Ne demandez que ce dont vous avez besoin. Vous n'avez pas besoin des passeports des enfants pour établir une facture. Et vérifiez la mention de confidentialité affichée sur chaque page : c'est votre établissement qui est responsable de ces données. Une seule exception : Hotelier Tools répond des photos issues de la case facultative du scanner.

## Exemple : un vendredi avec les quatre pages activées

L'Hôtel Exemple compte 14 chambres et une seule personne à la réception.

- **11:00.** Nuria Prat vient de partir : trois nuits, 267,00 €. Elle reçoit l'invitation et saisit depuis le taxi le nom de son entreprise et son CIF (numéro fiscal espagnol). Ces champs étaient vides : ils s'enregistrent directement dans la réservation.
- **12:30.** Tom Becker arrive lundi et a déjà effectué l'enregistrement en ligne pour son groupe de quatre personnes. Le **Registre des voyageurs** affiche **Check-in reçu**.
- **16:00.** Un couple souhaite venir à Pâques et l'hôtel est complet. Il s'inscrit sur la liste d'attente depuis le site de l'hôtel. Samedi, une chambre se libère pour toutes ces nuits et, à la vérification suivante, il reçoit l'alerte avec le lien de réservation.
- **19:00.** Iván Soto, qui reste jusqu'à dimanche, voit dans sa chambre la carte avec l'adresse du portail. Il veut régler la question de la facture. Il saisit sa référence et son nom de famille, puis reçoit le lien sur l'adresse e-mail de la réservation.

La réception a toujours son rôle à jouer : vérifier les pièces d'identité de Tom et s'assurer que le CIF de Nuria semble correct. Ce qu'elle ne fait plus, c'est les recopier.

## Par laquelle commencer

Une à la fois. Cet ordre est généralement le plus logique :

1. **Si vous facturez des entreprises**, le formulaire de facturation. Il est utile dès le premier départ.
2. **Si vous affichez complet en saison**, la liste d'attente. Chargez d'abord les tarifs et les disponibilités de ces dates dans Little Hotelier.
3. **Si vous avez de l'attente à l'arrivée**, l'enregistrement en ligne. Il est en alpha : testez-le d'abord sur quelques réservations.
4. **Le portail, en dernier.** Sans les autres pages activées, il n'a presque rien à proposer.

Testez chaque page comme si vous étiez le client. Si vous ne la comprenez pas du premier coup sur votre téléphone, lui non plus.

## En résumé

- Little Hotelier vous donne la page de réservation. Hotelier Tools ajoute les données de facturation, l'enregistrement, une liste d'attente et un portail qui réunit le tout.
- Elles sont toutes désactivées par défaut. La liste d'attente et le formulaire de facturation sont en bêta ; l'enregistrement et le portail sont en alpha.
- Le portail ne demande jamais d'e-mail et ne dit jamais si une réservation existe. Le lien part à l'adresse e-mail qui figure sur la réservation.
- La liste d'attente prévient les clients ; elle ne réserve pas. Le formulaire enregistre les coordonnées ; il n'émet pas la facture.
- Si vous utilisez déjà l'enregistrement de Little Hotelier ou Chekin, n'en activez pas un autre.

Vous pouvez commencer avec Hotelier Tools **gratuitement, sans carte bancaire** : [créez votre compte](https://dashboard.hotelier.tools/register), ou jetez d'abord un œil à la [démo ouverte](https://demo.hotelier.tools), accessible sans inscription.
