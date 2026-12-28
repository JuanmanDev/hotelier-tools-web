---
title: "Réservation, facture, question ou arnaque ? Comment trier les e-mails de votre hôtel"
seoTitle: "Comment trier les e-mails d'un hôtel en quatre piles"
description: "Réservations, factures, questions et arnaques dans une seule boîte. Une méthode en quatre piles pour petits hôtels et maisons d'hôtes sur Little Hotelier."
date: 2026-12-28
category: operations
tags: [e-mail hôtel, boîte de réception, arnaques, factures, réception, little hotelier]
keywords: [comment trier les e-mails d'un hôtel, gestion boîte mail hôtel, gérer les e-mails d'hôtel, e-mail réception hôtel, filtres gmail hôtel, arnaque e-mail hôtel, demande facture client hôtel, e-mail little hotelier]
feature: guest-inbox
demoPath: /messaging
cover: /images/blog/demo/en/hotel-email-invoice-address.webp
coverAlt: "Carte Adresse pour les factures dans Hotelier Tools avec les e-mails récents de trois fournisseurs déjà triés : un e-mail de commande retenu faute de facture jointe, un changement urgent de coordonnées bancaires retenu car il ressemble à une fraude, et une facture importée. Données de démonstration fictives"
faq:
  - q: "Comment organiser la messagerie d'un petit hôtel ?"
    a: "Utilisez quatre piles : veut venir, veut une facture, a une question et je m'en méfie. Attribuez à chacune un indice, une action et un responsable. Utilisez ensuite les règles de messagerie pour écarter le répétitif, et laissez à une personne tout ce qui touche à l'argent ou aux données."
  - q: "Hotelier Tools trie-t-il les e-mails tout seul ?"
    a: "Il ne les étiquette pas en réservation, facture, question ou arnaque. Il classe les newsletters et les notifications automatiques, évalue le risque d'arnaque de chaque e-mail et cherche la réservation de l'expéditeur dans Little Hotelier. Avec ces indices, c'est vous qui décidez."
  - q: "Détecte-t-il toutes les arnaques ?"
    a: "Non. Il vous donne des signes d'alerte avec un pourcentage et les raisons. Certaines arnaques lui échappent, et un vrai client qui envoie son passeport via un lien peut être signalé. En cas de doute, vérifiez la réservation et passez un coup de fil."
  - q: "Ai-je besoin de l'intelligence artificielle pour cela ?"
    a: "Non. Le filtre à newsletters, le score d'arnaque, la recherche de réservation et la détection des coordonnées de facturation reposent sur des règles fixes. L'IA ne sert qu'à rédiger des réponses ou à lire des factures reçues en PDF ou en photo."
  - q: "Un client écrit pour demander une facture. Est-elle émise automatiquement ?"
    a: "Non. Si l'expéditeur correspond à une réservation et a indiqué les coordonnées de son entreprise, vous pouvez les enregistrer dans Little Hotelier en un clic. Vous émettez la facture vous-même, ou elle part le jour du départ si vous avez configuré la tâche Facture au départ."
  - q: "Cela fonctionne-t-il avec mon Gmail ou mon Outlook habituel ?"
    a: "Oui, une fois cette boîte mail connectée. Google et Microsoft utilisent leur propre connexion, si elle est disponible sur votre installation ; les autres fournisseurs passent par IMAP et SMTP. Vos e-mails restent où ils sont et vous pouvez toujours les lire comme d'habitude."
---

Organiser les e-mails d'un hôtel ne demande que quatre piles : ceux qui veulent réserver, ceux qui veulent une facture, ceux qui ont une question et ceux qui essaient de vous arnaquer. Si vous utilisez Little Hotelier, vous avez déjà la moitié de la réponse, car la question qui distingue le mieux une pile d'une autre est toujours la même : cet expéditeur a-t-il une réservation ?

Voici la méthode complète. Elle fonctionne avec du papier et de la patience, s'améliore avec des règles Gmail ou Outlook et va encore plus vite avec la boîte de réception d'Hotelier Tools.

::callout{type="info" title="Outil indépendant"}
Hotelier Tools n'est ni affilié à SiteMinder ou Little Hotelier, ni approuvé par eux. Il se connecte avec les identifiants Little Hotelier de votre propre hôtel.
::

## Le problème : tout arrive au même endroit

Lundi, 8 h 10. Quatorze e-mails non lus vous attendent dans `reservas@`, votre adresse de réservations. Un couple se renseigne pour le mois de mai. Une entreprise réclame sa facture « dans les plus brefs délais ». La blanchisserie annonce qu'elle a changé de banque. Quelqu'un demande si vous avez un parking. Et un monsieur très poli vous a envoyé sa carte bancaire via un lien, pour que vous puissiez la débiter.

Ils portent tous la même enveloppe, et aucun n'indique ce qu'il contient. Si vous les ouvrez par ordre d'arrivée, le plus urgent tombera toujours en dernier.

## Les quatre piles

C'est une méthode pour vous, pas un jeu d'étiquettes qu'un logiciel colle à votre place. Chaque pile a son indice, son action et son responsable :

| Pile | Comment la repérer | Ce que vous faites | Qui |
|---|---|---|---|
| **Veut venir** | Donne des dates et demande un tarif ou une disponibilité. N'a pas de réservation | Répondre le jour même, avec un prix et un lien de réservation | Réception |
| **Veut une facture** | A déjà une réservation. Indique raison sociale, numéro fiscal et adresse | Enregistrer les coordonnées sur la réservation avant le départ | Réception ou administration |
| **A une question** | A une réservation. Heure d'arrivée, parking, petit-déjeuner | Répondre, idéalement avec un texte préparé à l'avance | Réception |
| **Je m'en méfie** | Vous presse, contient des liens étranges ou parle d'argent | Ne cliquer sur rien. Vérifier par un autre canal | Une personne désignée, toujours la même |

Il existe un cinquième groupe qui ne concerne pas du tout les clients : **les factures fournisseurs**. Sortez-les de cette boîte dès que possible. Nous verrons comment plus bas.

### La question qui trie les piles

Avant de répondre, cherchez l'adresse e-mail de l'expéditeur dans Little Hotelier. Trois réponses sont possibles :

1. **Il a une réservation.** C'est une question ou une demande de facture.
2. **Pas de réservation, et il demande des dates.** Il veut venir.
3. **Pas de réservation, et il parle d'un séjour passé, d'un remboursement ou d'un paiement.** Prudence. Il peut s'agir d'une agence, d'un proche qui écrit d'une autre adresse, ou de quelqu'un qui tente sa chance.

Le troisième cas n'est pas toujours une arnaque. Il mérite toujours deux minutes de vérification.

Attention avec Booking.com : ses réservations portent souvent une adresse relais, du type `…@guest.booking.com`. Si ce client vous écrit depuis son adresse personnelle, il semblera n'avoir aucune réservation. Cherchez aussi par nom.

## Avec les règles Gmail ou Outlook

Les règles de votre messagerie sont parfaites pour le répétitif, et vous les avez déjà sous la main.

**Dans Gmail** ([aide Google](https://support.google.com/mail/answer/6579?hl=en)) :

1. Dans la barre de recherche en haut, cliquez sur **Afficher les options de recherche**.
2. Saisissez la condition. Par exemple, l'adresse de votre blanchisserie dans **De**.
3. Cliquez sur **Créer un filtre**.
4. Choisissez l'action (appliquer un libellé, archiver, transférer, etc.) puis cliquez de nouveau sur **Créer un filtre**.

**Dans Outlook** ([aide Microsoft](https://support.microsoft.com/en-us/outlook/mail/manage-email-messages-by-using-rules-in-outlook)) : dans le nouvel Outlook, faites un clic droit sur un message de cet expéditeur, choisissez **Règles > Créer une règle**, sélectionnez le dossier et validez. Dans la version web, vous pouvez aussi passer par **Paramètres > Courrier > Règles > Ajouter une nouvelle règle**.

Trois règles utiles pour commencer :

- Vos fournisseurs habituels partent dans un dossier **Fournisseurs**.
- Les newsletters que vous ne lisez jamais restent hors de la boîte de réception. Mieux encore, désabonnez-vous.
- Les e-mails contenant « facture » dans l'objet reçoivent un libellé. Gardez à l'esprit que cela mélange les clients qui en demandent une et les fournisseurs qui vous en envoient une.

La limite est claire. Une règle de messagerie sait qui écrit et quels mots sont employés. Elle ne sait pas si cette personne dort en chambre 204.

## Avec la boîte de réception d'Hotelier Tools

La **Boîte de réception** (`/messaging`) rassemble les e-mails des clients avec les messages WhatsApp et Booking.com. Elle est en **alpha**. Ce qu'elle ajoute à votre messagerie habituelle, ce sont des indices : l'alerte d'arnaque, la réservation de l'expéditeur et les éventuelles coordonnées de facturation qu'il a indiquées. Elle ne classe pas les messages dans une pile. C'est vous qui le faites, mais avec les faits sous les yeux.

### Connecter la boîte mail

1. Ouvrez **Identifiants > Boîte mail clients** (`/credentials/messaging-email`) et cliquez sur **Ajouter une connexion**.
2. Choisissez votre mode de connexion : **Connecter avec Google**, **Connecter avec Microsoft** (s'ils apparaissent sur votre écran) ou **Autre (IMAP/SMTP)**. Outlook et Microsoft 365 n'acceptent pas le mot de passe habituel.
3. Cliquez sur **Lire toutes les 5 minutes**. Si vous sautez cette étape, personne ne relève la boîte.

La boîte démarre en mode **Ignorer — collecter seulement**. Cela paraît peu, mais c'est le choix raisonnable : elle récupère les e-mails, vous avertit des arnaques et cherche la réservation. Elle ne répond à personne.

### Ce qui disparaît de la vue

Des règles fixes, sans IA, mettent de côté les newsletters, les avis de non-distribution et les expéditeurs automatiques comme noreply@. Vous ne les voyez plus dans la boîte de réception, mais ils restent dans votre messagerie habituelle.

Vous pouvez ajouter vos propres exclusions dans **Canaux** (`/messaging/channels`), à la section **Quels e-mails sont des clients ?**. Dans **Ne jamais analyser le courrier de**, saisissez par exemple `@yoursupplier.com` et cliquez sur **Enregistrer les modifications**.

### Les questions des clients

Quand vous ouvrez un e-mail, le panneau de réservation répond à la grande question :

- **Identité vérifiée.** L'adresse correspond à un seul client. Sa réservation s'affiche juste à côté.
- **Ambigu — refusé.** Elle correspond à deux clients. L'application ne choisit pas à votre place.
- **Aucune réservation correspondante.** Aucune réservation ne porte cette adresse. Si le texte contient des dates et un nom, l'outil suggère des réservations qui pourraient correspondre, en précisant que l'expéditeur n'est pas vérifié.

Vous répondez au même endroit et cliquez sur **Envoyer**. Pour ne plus retaper la réponse sur le parking chaque semaine, voyez [comment apprendre à l'IA vos réponses habituelles](/blog/teach-hotel-ai-your-faq-and-house-notes).

### Les demandes de facture

Laura Gil, qui a une réservation de deux nuits d'un montant de 148,00 €, écrit depuis la même adresse que celle fournie lors de la réservation :

```text
Bonjour, j'ai besoin de la facture de mon séjour.
Société : Talleres Ejemplo S.L.
CIF : B12345678
Adresse : Calle Inventada 7, 28000 Madrid
```

L'hôtel étant en Espagne, l'entreprise donne son CIF, le numéro fiscal espagnol. Comme l'expéditeur correspond à une réservation et que chaque donnée est libellée (Société, CIF, Adresse), la boîte de réception affiche **Coordonnées de facturation détectées** ainsi que deux boutons : **Enregistrer sur la réservation** et **Enregistrer et inscrire**. Le premier complète les champs manquants dans Little Hotelier, sans toucher à ceux déjà remplis. Le second inscrit aussi le séjour pour que la facture parte le jour du départ, ce qui ne fonctionne que si la tâche **Facture au départ** (bêta) est activée.

Aucun des deux boutons n'émet la facture sur-le-champ, et personne ne vérifie le CIF auprès du fisc espagnol. Vérifiez-le vous-même. Si cela vous arrive souvent, il est plus simple de faire remplir un formulaire au client : voyez [les factures au nom d'une entreprise](/blog/invoice-in-company-name).

### Les factures fournisseurs

Les factures d'électricité et de blanchisserie n'ont rien à faire au milieu de vos clients. Elles vont dans **Factures reçues** (`/received-invoices`, bêta), par l'une de ces deux voies, dans **Paramètres > Factures reçues** :

- Activez **Lire pour les factures** sur votre boîte mail. Une relève quotidienne récupère les pièces jointes sans rien marquer, déplacer ni supprimer.
- Créez une adresse dédiée aux factures, si l'option apparaît sur votre écran, et donnez-la à vos fournisseurs.

Une vérification importante intervient ici. Si une facture porte **un autre IBAN** (numéro de compte bancaire) que celui des factures précédentes de ce fournisseur, vous ne pouvez pas la confirmer tant que vous n'avez pas coché **J'ai vérifié ce fournisseur par un moyen connu**. Pour cela, l'outil doit avoir lu l'IBAN et disposer d'au moins une facture antérieure confirmée ou payée.

::screenshot{src="/images/blog/demo/en/scam-received-invoice-iban-changed.webp" alt="Facture reçue d'Electra Norte marquée À vérifier, avec l'encadré rouge Vérifiez cette facture avant de la valider : le compte bancaire (IBAN) n'est pas celui des factures précédentes de ce fournisseur, la case J'ai vérifié ce fournisseur par un moyen connu et le bouton Prendre acte" caption="Le fournisseur « change » de banque et la facture reste bloquée tant que personne n'a téléphoné. Données de démonstration fictives." path="/received-invoices"}
::

Le pas-à-pas est détaillé dans [les factures fournisseurs par e-mail](/blog/supplier-invoices-by-email).

### La demande hebdomadaire de l'INE (hôtels en Espagne)

Si votre hôtel se trouve en Espagne et participe à l'enquête d'occupation hôtelière de l'INE (l'institut national de la statistique), son e-mail est reconnu et affiché avec la date limite et un bouton pour générer le rapport. Rien n'est envoyé tout seul. Nous l'expliquons dans [l'enquête d'occupation hôtelière de l'INE](/blog/ine-hotel-occupancy-survey).

### Les arnaques possibles

Quand vous ouvrez un e-mail présentant des signes d'alerte, un bandeau apparaît en haut avec un pourcentage et les raisons détaillées :

| Bandeau | Pourcentage |
|---|---|
| **Arnaque probable** | 70 % ou plus |
| **À vérifier avant de répondre** | 40 à 69 % |
| **Risque d'arnaque faible** | 15 à 39 % |

Sous 15 %, rien n'apparaît, sauf si l'e-mail mentionne une réclamation, un remboursement ou des avocats. Vous voyez alors **À traiter avec soin**, sans pourcentage. L'avertissement figure à l'intérieur de l'e-mail, pas dans la liste.

## Un e-mail, deux histoires : un exemple concret

Cet e-mail est inventé, mais le style vous dira quelque chose :

> Bonjour, avez-vous une chambre double disponible les 14 et 15 mai ? Les documents et la photo de la carte sont sur ce lien Drive. Merci de débiter la carte immédiatement. J'attends aussi toujours le remboursement de mon séjour de mars.

On veut venir en mai et, dans la même phrase, se faire rembourser mars. Avec les règles actuelles, voici les indices qui s'additionnent :

- Il demande si une chambre est libre **et** réclame un remboursement : deux histoires qui ne collent pas ensemble.
- Il renvoie vers un service de partage de fichiers au lieu de joindre quoi que ce soit.
- Il dit envoyer des documents et une carte, mais ce qui arrive est un lien.
- Il vous demande de débiter une carte envoyée via un lien.
- Il demande un remboursement, mais l'expéditeur ne correspond à aucune réservation.
- Il vous presse.

Le résultat tourne autour de 89 %. Comme c'est au-dessus de 75 %, l'IA ne prépare aucune réponse, même si vous l'avez activée : l'e-mail attend un humain.

Ce que vous faites :

1. N'ouvrez pas le lien. Pas même « juste pour voir ».
2. Cherchez dans Little Hotelier un séjour en mars à ce nom.
3. S'il n'y en a pas, ouvrez le bandeau, cliquez sur **Signaler une arnaque** et confirmez avec **Classer comme indésirable**.

L'e-mail part dans le dossier courrier indésirable de votre boîte mail et l'application cesse d'analyser tout ce que cette adresse envoie. Uniquement cette adresse : si l'escroc en crée une autre, il faudra la signaler à nouveau.

::screenshot{src="/images/blog/demo/en/scam-inbox-file-as-junk.webp" alt="Boîte de dialogue Classer cet e-mail comme indésirable avec Spam (courrier indésirable) et Arnaque / hameçonnage (sélectionné), Le déplacer dans le dossier indésirable de la boîte coché, Ignorer les prochains e-mails de l'adresse de l'expéditeur coché, et le bouton Classer comme indésirable" caption="La dernière étape avant le classement. L'e-mail derrière la fenêtre est un autre exemple de démonstration, pas une arnaque." path="/messaging"}
::

Nous décortiquons ces ruses dans [les messages d'arnaque envoyés aux hôtels](/blog/hotel-scam-messages).

## Ce qu'une règle décide et ce que vous décidez

| Décision | Règle | Vous |
|---|---|---|
| Mettre une newsletter de côté | Oui | Seulement s'il manque quelque chose |
| Chercher la réservation de l'expéditeur | Oui | Si elle indique « Ambigu » ou « Aucune réservation correspondante » |
| Signaler des indices d'arnaque | Oui | Vous décidez si c'en est une |
| Enregistrer des coordonnées de facturation | Les suggère | Vous vérifiez et vous cliquez |
| Répondre au client | Pas par défaut | Oui |
| Payer sur un nouveau compte | Jamais | Après un appel au numéro que vous aviez déjà |

La dernière ligne n'est pas négociable. Si un e-mail vous demande de déplacer de l'argent, la réponse ne se fait pas par e-mail.

## Une routine de cinq minutes

Deux fois par jour, disons à 9 h 00 et à 17 h 00 :

1. **D'abord, les expéditeurs que vous ne connaissez pas.** Ouvrez l'e-mail et regardez s'il y a un bandeau en haut. Classez ce qui est évident.
2. **Ensuite, ceux qui veulent venir.** Le vôtre n'est probablement pas le seul hôtel auquel ils ont écrit.
3. **Puis, les factures des personnes qui partent aujourd'hui.** Demain, elles seront de retour au bureau et vous relanceront.
4. **Et les questions.** Avec vos réponses habituelles sous la main, cela va vite.
5. **Le vendredi, les fournisseurs.** Un passage dans **Factures reçues** et c'est réglé.

Si vous êtes plusieurs, mettez-vous d'accord sur qui s'occupe de la quatrième pile. Les arnaques réussissent surtout quand chacun pense que quelqu'un d'autre a vérifié.

## Les limites à connaître

- **L'outil est en alpha.** Utilisez-le en parallèle de votre messagerie, pas à sa place.
- **Il ne reconnaît pas toutes les arnaques.** Beaucoup d'expressions qu'il surveille sont en anglais. Un « je paie en trop et vous me renvoyez la différence » écrit en espagnol peut passer sans alerte.
- **Il se trompe aussi dans l'autre sens.** Un vrai client qui envoie son passeport via un lien Drive obtient un score de 55 %.
- **Il ne vous avertit pas des faux e-mails Booking.com** qui arrivent d'une adresse noreply@ : ils sont classés comme les vrais. Accédez à l'extranet en tapant l'adresse vous-même, jamais depuis un lien.
- **Les e-mails classés n'apparaissent pas dans la boîte de réception.** Cherchez-les dans votre messagerie habituelle. Les adresses comme billing@ ou invoices@ sont classées elles aussi, raison de plus pour envoyer les fournisseurs vers **Factures reçues**.
- **Il ne crée pas de réservations** à partir d'un e-mail.
- **Ce n'est pas un antivirus.** Il examine l'expéditeur, les liens et le texte, pas le contenu des pièces jointes.

## En résumé

- Quatre piles : veut venir, veut une facture, a une question, je m'en méfie. Les fournisseurs vont ailleurs.
- La question clé est de savoir si l'expéditeur a une réservation dans Little Hotelier.
- Les règles Gmail ou Outlook écartent le répétitif.
- La **Boîte de réception** d'Hotelier Tools affiche la réservation à côté, les coordonnées de facturation détectées et une alerte d'arnaque éventuelle avec ses raisons. Elle n'étiquette pas les e-mails et ne décide pas à votre place.
- Un changement de compte bancaire se confirme par téléphone. Toujours.

Vous pouvez commencer avec Hotelier Tools **gratuitement, sans carte bancaire** : [créez votre compte](https://dashboard.hotelier.tools/register), ou regardez d'abord la [démo ouverte](https://demo.hotelier.tools), accessible sans inscription.

Guides associés : [répondre aux messages Booking.com](/blog/booking-com-guest-messages), [réponses IA aux messages clients](/blog/ai-replies-guest-messages) et [lire les e-mails d'un hôtel par API](/blog/ai-review-hotel-emails-api).
