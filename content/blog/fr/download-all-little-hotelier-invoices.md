---
title: "Télécharger toutes vos factures Little Hotelier d'un coup, et créer un mois entier en une fois"
seoTitle: "Télécharger toutes vos factures Little Hotelier d'un coup"
description: "Créez un mois de factures Little Hotelier en une fois sans écrire aux clients, vérifiez les erreurs et envoyez le trimestre en ZIP à votre comptable."
date: 2026-10-03
updated: 2026-12-28
category: invoicing
tags: [factures, comptabilité, little hotelier, déclaration trimestrielle, zip]
keywords: [télécharger toutes les factures little hotelier, rapport factures little hotelier, exporter factures little hotelier, facture little hotelier, facturation little hotelier, créer toutes les factures hôtel du mois, factures trimestrielles hôtel comptable]
feature: invoicing
demoPath: /invoices
cover: /images/blog/demo/en/invoices-by-quarter.webp
coverAlt: "Page Factures dans Hotelier Tools affichant 66 factures au total, le T4 et le T3 2026 chacun avec les boutons Aperçu CSV et ZIP, et septembre 2026 ouvert sous forme de tableau avec numéros de facture, clients, identifiants fiscaux, dates de départ et totaux"
featured: true
faq:
  - q: "Little Hotelier permet-il de télécharger toutes mes factures en PDF d'un coup ?"
    a: "Oui, celles qui existent déjà. Allez dans Front Desk > Reports > Invoices, filtrez les dates, cliquez sur Download invoice PDFs puis sur Download zip. Little Hotelier vous demande d'abord de confirmer avec l'authentification multifacteur."
  - q: "Si je génère tout un mois de factures, les clients reçoivent-ils un e-mail ?"
    a: "Non. Générer par date dans Hotelier Tools crée les factures et les classe, mais n'envoie rien à personne. Le bouton Émettre la facture sur la page Erreurs est différent : lui envoie bien la facture par e-mail au client."
  - q: "Puis-je télécharger un ZIP pour un seul mois ?"
    a: "Dans Hotelier Tools, le ZIP est par trimestre, selon la date de départ. Pour un seul mois, vous pouvez télécharger les factures une par une depuis ce mois, ou utiliser le rapport Invoices de Little Hotelier avec les dates exactes, qui inclut les factures déjà existantes."
  - q: "Hotelier Tools va-t-il modifier ma numérotation ou mon modèle de facture ?"
    a: "Non. Hotelier Tools demande à Little Hotelier de générer chaque facture : c'est donc le propre document de Little Hotelier, avec votre numérotation, votre logo et votre mise en page issus de Customize invoices."
  - q: "Que deviennent les factures annulées dans mon export ?"
    a: "Dans Little Hotelier, une facture finale annulée passe dans Older invoices avec le statut Cancelled, et ses données apparaissent toujours dans les exports. Prévenez votre comptable pour que le chiffre d'affaires ne soit pas compté deux fois."
  - q: "Puis-je essayer Hotelier Tools sans payer ?"
    a: "Oui. Vous commencez gratuitement, sans carte bancaire. Si vous voulez juste jeter un œil d'abord, la démo ouverte fonctionne sans inscription avec des données fictives."
---

Si votre petit hôtel, maison d'hôtes ou chambre d'hôtes utilise Little Hotelier, vous pouvez télécharger toutes les factures qui **existent déjà** dans un seul fichier ZIP : ouvrez **Front Desk > Reports > Invoices**, filtrez les dates et cliquez sur **Download invoice PDFs**. Celles que personne n'a jamais créées ne sont pas dans ce ZIP, et c'est tout l'objet de la seconde partie de ce guide : créer un mois entier de factures en une fois, sans envoyer d'e-mail à aucun client, puis transmettre le trimestre à votre comptable.

Le problème apparaît en général le 4 du mois suivant. La réception a bien fait tous les départs, mais on n'a créé une facture que lorsqu'un client en a demandé une. Votre comptable veut tout le lot. Et ouvrir quarante réservations pour créer quarante factures n'est le lundi rêvé de personne.

## Comment télécharger les factures qui existent déjà dans Little Hotelier

En décembre 2026, le centre d'aide de Little Hotelier décrit trois façons de récupérer vos factures. Celle qu'il vous faut dépend de ce que demande votre comptable.

| Méthode | Ce que vous obtenez | Le bémol |
|---|---|---|
| Rapport de factures | Un ZIP de PDF de factures, ou une liste en CSV | Uniquement les factures qui existent déjà |
| Rapport comptable | Un CSV conçu pour l'import en logiciel comptable | Uniquement les factures marquées comme finales |
| Une réservation à la fois | Un PDF (Print ou Save as PDF) | Lent pour un mois entier |

### Le rapport de factures (PDF dans un ZIP)

1. Ouvrez les rapports dans **My Apps > Front Desk > Reports** et cliquez sur **Invoices**.
2. Choisissez la plage de dates. Vérifiez à quelle date correspond le filtre : la page d'aide parle de **Reservation date** pour le rapport et de **Stay date** pour télécharger les PDF, et les deux ne donnent pas la même liste.
3. Si vous le souhaitez, filtrez par **Invoice status** et **Payment status**, puis cliquez sur **Apply**.
4. Cliquez sur **Download invoice PDFs**, puis sur **Download zip**.
5. Confirmez l'invite d'authentification multifacteur. Le ZIP se télécharge.

Le bouton **Export** du même rapport vous donne plutôt un CSV. Source : [Comment exécuter un rapport de factures](https://helpcentre.littlehotelier.com/en/articles/14390555-how-to-run-an-invoice-report).

Si toutes vos factures ont déjà été créées, vous n'avez besoin de rien d'autre. Vraiment : c'est le chemin le plus court.

### Le rapport comptable et les réservations une par une

Dans **My Apps > Front Desk > Reports > Accounting**, vous choisissez les dates — qui sont ici les dates de création des factures — et cliquez sur **Export**. Vous obtenez un CSV avec les coordonnées, le numéro de facture, les dates, les montants et les codes de taxe. Seules les factures **marquées comme finales** sont incluses, et vous importez le fichier vous-même, à la main ([centre d'aide](https://helpcentre.littlehotelier.com/en/articles/8672956-accounting-export-invoices-marked-as-final)).

Pour une seule facture, ouvrez la réservation, cliquez sur **Print**, choisissez **Invoice** puis sélectionnez **Save as PDF** ([centre d'aide](https://helpcentre.littlehotelier.com/en/articles/8673812-generate-print-and-email-a-guest-invoice)). Si vous le faites souvent, le script gratuit [Extra Invoice Print Button](/tools/ui/extra-invoice-print-button) ajoute sur la réservation un lien pour imprimer directement.

### Ce que l'export ne fait pas

- **Il ne crée pas les factures manquantes.** Le centre d'aide décrit comment les créer une par une (onglet **Invoices** > **Generate invoice**). Un séjour sur lequel personne n'a cliqué ne figure pas dans le ZIP, et le ZIP ne vous le dira pas.
- **Il n'empêche pas les doublons.** Chaque demande de génération crée un nouveau document dans Little Hotelier. Si deux personnes facturent le même séjour, votre comptable reçoit deux factures là où il n'en attend qu'une.
- **Il n'empêche pas les factures anticipées.** Une facture émise avant le départ devient caduque dès qu'un supplément est ajouté. Pour corriger, il faut un autre document : en Espagne, une *factura rectificativa* (une facture rectificative).

## Comment créer un mois entier de factures en une fois

Hotelier Tools est un tableau de bord qui se connecte à Little Hotelier avec vos propres identifiants. Sa page **Téléchargement de factures** (`/invoices`) lit les réservations sur une période donnée et demande à Little Hotelier la facture de chaque séjour qui remplit les conditions. Les séjours déjà facturés ne sont pas émis à nouveau : leur PDF est simplement classé.

Si vous n'avez pas encore de compte, inscrivez-vous d'abord et connectez Little Hotelier dans **Identifiants**. Suivez ensuite ces étapes.

### 1. Choisissez les dates

1. Ouvrez **Téléchargement de factures** dans le menu et cliquez sur **Générer les factures**.
2. Sous **Dates**, cliquez sur **Le mois dernier**. Si vous ne touchez à rien, le formulaire propose le mois en cours jusqu'à aujourd'hui.
3. Sous **Type de date**, laissez **Date de départ**. Un séjour du 30 décembre au 2 janvier compte alors sur janvier.
4. Sous **Langue de la facture**, vérifiez comment elles sortiront. Les options sont expliquées plus bas.

### 2. Vérifiez les conditions

Prenez votre temps ici, car certaines de ces cases écrivent dans Little Hotelier. Ce n'est pas un simple rapport en lecture seule.

| Case à cocher | État initial | Ce que cela implique pour vous |
|---|---|---|
| **Check-out automatique des réservations en attente** | Cochée | Si un client est toujours « checked-in » alors que sa date de départ est arrivée, l'application effectue son check-out dans Little Hotelier |
| **Marquer comme payées les réservations Expedia/OTA prépayées** | Cochée | Enregistre le paiement sur les réservations que la plateforme de réservation (OTA) a déjà encaissées |
| **Corriger les écarts d'arrondi de centimes** | Suit vos réglages | Solde un reste de quelques centimes dû à un arrondi |
| **Exiger une pièce d'identité (NIF/passeport)** | Cochée | Un séjour sans numéro de pièce d'identité n'est pas facturé et passe dans **Erreurs**. Le NIF est le numéro fiscal espagnol |
| **Recréer les factures existantes** | Décochée | Laissez-la ainsi : cochée, elle crée de nouvelles factures avec de nouveaux numéros |
| **EXPORT UNIQUEMENT : télécharger un CSV des réservations** | Décochée | Laissez-la ainsi : activée, aucune facture n'est créée |

Si vous préférez effectuer les départs ou enregistrer les paiements des plateformes de réservation vous-même, décochez ces deux cases avant de lancer. Toute case absente de ce tableau peut rester telle quelle.

La case sur la pièce d'identité est celle qui risque le plus de vous surprendre. La facture d'un particulier peut être émise à son nom sans numéro de pièce d'identité, mais le formulaire démarre en mode strict. Si beaucoup de vos clients particuliers n'ont pas de DNI (la carte d'identité espagnole) ou d'autre numéro de pièce d'identité enregistré, et que votre comptable est d'accord, décochez-la. Une facture d'entreprise sans CIF (le numéro fiscal d'une société espagnole) ou sans adresse fiscale enregistrée n'est jamais émise.

### 3. Cliquez sur Lancer la génération

Vous pouvez fermer la fenêtre : la tâche continue en arrière-plan et la page affiche sa progression. Une seule exécution peut tourner à la fois par compte ; un second clic impatient ne règle donc rien.

Une fois terminée, la carte **Dernière génération** s'affiche, avec les factures créées et le lien **Voir toutes les erreurs**.

### Ce que cette exécution ne fait pas

- **Elle n'envoie d'e-mail à aucun client.** Pas un seul. Elle crée la facture et la classe. Si vous voulez que chaque client reçoive la sienne, voyez [comment envoyer la facture au départ](/blog/send-invoice-to-guest-at-checkout). Pour une facture précise, ouvrez la réservation et utilisez **Renvoyer** : cela renvoie la même facture, sans nouveau numéro.
- **Elle ne facture pas les séjours dont personne n'a enregistré l'arrivée.** Si un client a dormi chez vous mais que la réservation indique toujours « confirmed », elle apparaît comme « Pas encore parti ». Pour éviter que cela ne se reproduise, lisez [que faire quand un check-in a été oublié](/blog/forgotten-check-in-little-hotelier).
- **Elle ne facture ni les départs futurs, ni les annulations, ni les no-shows.**
- **Elle ne vérifie pas les numéros fiscaux auprès de l'administration fiscale espagnole.** Elle vérifie seulement que leur format est cohérent.
- **Elle ne modifie pas votre modèle.** La numérotation, le logo et la mise en page de **Customize invoices** restent ceux de Little Hotelier.

::callout{type="info" title="Outil indépendant"}
Hotelier Tools n'est ni affilié à SiteMinder ou Little Hotelier, ni approuvé par eux. Il se connecte avec les identifiants Little Hotelier de votre propre hôtel.
::

## La liste d'erreurs : ce qui a échoué et quoi faire

Tout ce qui n'a pas pu être facturé va dans **Erreurs** (`/invoices/errors`), à raison d'une ligne par réservation avec le motif indiqué en clair. La page s'ouvre sur le trimestre en cours. Durant les premières semaines d'un nouveau trimestre, elle affiche le précédent, celui que vous êtes en train de clôturer.

::screenshot{src="/images/blog/demo/en/invoice-failures.webp" alt="Page Erreurs et problèmes du 1er juillet au 30 septembre 2026 avec Copier le CSV, des filtres par type de problème tels que DNI manquant, Paiement en attente, Pas encore parti et Échec du téléchargement, et un tableau de réservations avec numéro de facture, dates de séjour, total, libellé du problème, motif (en espagnol dans ces données de démo) et actions" caption="Chaque réservation en erreur, avec le motif et ses actions. Les motifs dans cette démo sont en espagnol." path="/invoices/errors"}
::

### Un exemple : décembre à l'Hostal Los Tilos

La maison d'hôtes est fictive, les clients aussi. Le 4 janvier, Clara lance **Le mois dernier**. Voici cinq des séjours :

| Séjour | Ce que voit Clara | Ce qu'elle fait |
|---|---|---|
| Marta Ruiz, partie le 3, 142,00 € | Facture créée | Rien |
| Noah Nilsson, parti le 9, 96,00 € | **DNI manquant** (pas de numéro de pièce d'identité) | Demande sa pièce d'identité au client et l'ajoute à la réservation |
| Talleres Ficticios, S.L., parti le 15, 310,00 € | **DNI manquant** | Demande à l'entreprise son CIF et son adresse fiscale enregistrée |
| Camila Berg, partie le 20, 188,00 € | **Pas encore parti** | Personne n'avait marqué son arrivée : elle corrige la réservation dans Little Hotelier |
| Onur Marino, parti le 28, 254,00 € | **Paiement en attente** de 68,00 € | Vérifie si cela a été payé en espèces sans être noté |

Le dernier cas a une subtilité. Un séjour dont le départ est enregistré mais où il reste un solde à payer peut apparaître dans **Erreurs** tout en ayant quand même une facture. N'essayez donc pas de faire correspondre « factures créées plus erreurs » au nombre de séjours. Ce n'est pas toujours égal, et vous ne vous êtes pas trompé dans vos comptes.

### Le bon ordre des opérations

1. **Corrigez l'information dans Little Hotelier** : la pièce d'identité, le paiement ou le départ.
2. **Cliquez à nouveau sur Générer les factures avec les mêmes dates.** Les séjours déjà facturés ne sont pas dupliqués.
3. **Repassez dans Erreurs** et ne laissez que ce qui ne doit vraiment pas avoir de facture, comme une annulation.

Les boutons de la page aident, mais chacun a son rôle propre.

- **Vérifier si c'est résolu** relit la réservation et ferme la ligne si l'information est désormais présente. N'en faites pas votre dernière étape : corriger l'information ne crée pas la facture. Sur une ligne « Pas encore parti » dont la date est passée, ce bouton peut aussi effectuer le check-out du client dans Little Hotelier.
- **Marquer comme résolu** n'est qu'une coche pour vous. Cela ne crée rien non plus.
- **Corriger les centimes** solde un écart d'arrondi.
- **Copier le CSV** vous donne la liste à partager avec un collègue.

::callout{type="warning" title="Émettre la facture envoie bien un e-mail au client"}
Le bouton avec l'éclair, **Émettre la facture**, crée la facture pour cette réservation et l'envoie par e-mail au client. Utilisez-le lorsque c'est exactement ce que vous voulez. Pour boucler le mois discrètement, retournez dans **Générer les factures**.
::

## Comment télécharger le trimestre en un seul ZIP avec récapitulatif CSV

Vos factures apparaissent regroupées par trimestre et par mois. Le bouton **ZIP** se trouve sur le trimestre, pas sur le mois.

1. Cliquez sur **Aperçu CSV** et vérifiez le récapitulatif : numéro de facture, date de départ, total, NIF, réservation et nom.
2. Repérez les trous ou les doublons dans la numérotation.
3. Cliquez sur **ZIP**. À l'intérieur se trouvent les PDF et le même récapitulatif en CSV. Si Excel ouvre tout dans une seule colonne, importez le fichier en choisissant la tabulation comme séparateur.
4. Comptez : le nombre de PDF doit correspondre aux lignes du CSV. Si un PDF n'a pas pu être lu, il est écarté du ZIP sans avertissement. Téléchargez cette facture depuis son mois avec **Télécharger la facture**.

::screenshot{src="/images/blog/demo/en/invoices-quarter-zip-downloaded.webp" alt="Page Factures regroupée par trimestre, avec les boutons Aperçu CSV et ZIP sur le T4 et le T3 2026, le tableau des factures de septembre 2026 ouvert, et un avis Lot téléchargé confirmant le téléchargement du lot de factures du T3 2026" caption="Chaque trimestre a son propre ZIP de PDF et un récapitulatif CSV. Un clic sur ZIP télécharge tout le trimestre." path="/invoices"}
::

Deux détails qui évitent des coups de fil :

- **C'est la date de départ qui détermine le trimestre**, pas la date d'émission. Si vous émettez les factures de décembre en janvier, elles se rangent dans le T4 2026. Demandez à votre comptable si, pour lui, c'est la date de facture qui compte.
- **Seules les factures classées dans Hotelier Tools sont incluses.** Si un séjour a été facturé à la main dans Little Hotelier et n'est jamais passé par une génération, il n'y figure pas. Générer tout le mois classe celles-là aussi, sauf celles restées dans **Erreurs** faute de numéro de pièce d'identité.

Et pour un seul mois ? Ouvrez-le dans le trimestre et téléchargez chaque PDF avec **Télécharger la facture**. S'il y en a beaucoup, utilisez le rapport **Invoices** de Little Hotelier : une fois les factures créées, ce ZIP les inclut.

::demo-cta{path="/invoices"}
::

## Quoi envoyer à votre comptable chaque trimestre

Aucun bouton n'envoie les factures à votre comptable. Vous téléchargez le ZIP et vous l'envoyez vous-même, ce qui vous laisse l'occasion de le vérifier d'abord. Cette routine évite quelques questions :

1. **Générez chaque mois au début du suivant**, une fois tous les départs clôturés. Trois courtes vérifications sont plus simples qu'une longue.
2. **Videz Erreurs** jusqu'à ce qu'il ne reste que les séjours sans facture.
3. **Téléchargez le ZIP** et comparez les PDF avec le CSV.
4. **Signalez les factures annulées.** Dans Little Hotelier, une facture finale annulée passe dans **Older invoices** avec le statut Cancelled, et ses données restent dans les exports ([centre d'aide](https://helpcentre.littlehotelier.com/en/articles/8672961-mark-reservation-invoices-as-final)).
5. **Écrivez trois lignes** sur ce que les fichiers ne montrent pas.

Clara, dans notre maison d'hôtes fictive, écrit ceci :

> Bonjour Andrés, je vous joins les factures émises pour le T4, regroupées par date de départ, avec le récapitulatif CSV. Il y a une facture annulée et remplacée, pour le départ du 12 novembre. Talleres Ficticios reste en attente, car ils ne nous ont pas encore envoyé leur CIF.

Pour les hôtels en Espagne, cela alimente votre déclaration trimestrielle de TVA (IVA), le [modelo 303](https://sede.agenciatributaria.gob.es/Sede/procedimientoini/G414.shtml). Le CSV contient des totaux sans ventilation de TVA : c'est donc un index et non un registre de TVA. Si vous utilisez VeriFactu (le système espagnol de facturation vérifiée), Little Hotelier marque les factures comme finales en les envoyant à l'AEAT, l'administration fiscale espagnole ([centre d'aide](https://helpcentre.littlehotelier.com/en/articles/15220249-mark-an-invoice-as-final-spain-with-verifactu)). Hotelier Tools n'a pas de fonction VeriFactu propre : cette étape reste donc dans Little Hotelier. Dans les autres pays où la facturation électronique est obligatoire, considérez le ZIP comme des copies pour vos archives et vérifiez les règles avec votre comptable.

Votre comptable voudra aussi l'autre moitié : la blanchisserie, l'électricité, la commission des plateformes de réservation. C'est le rôle de [la page des factures reçues](/blog/supplier-invoices-by-email). Et s'il veut les données de réservation, voyez [comment exporter les réservations vers Excel](/blog/export-little-hotelier-reservations-excel).

## Dans quelle langue seront les factures ?

Votre préférence est enregistrée dans **Paramètres > Factures** (`/settings/invoices`) :

- **Selon le pays du client** : chaque facture utilise la langue du pays indiqué dans l'adresse du client. Si le pays manque ou n'est pas reconnu, votre langue de repli est utilisée.
- **Toujours la même langue** : toutes les factures dans la même langue, quel que soit le client.

Choisissez la **Langue de repli** et cliquez sur **Enregistrer les modifications**. Le plafond de correction des centimes se trouve sur la même page.

Vous pouvez commencer avec Hotelier Tools **gratuitement, sans carte bancaire** : [créez votre compte](https://dashboard.hotelier.tools/register), ou regardez d'abord la [démo ouverte](https://demo.hotelier.tools), qui ne demande aucune inscription.

## En résumé

- Le **rapport de factures** de Little Hotelier regroupe dans un ZIP les factures qui existent déjà. Si vous les avez toutes, c'est le chemin le plus court.
- Pour créer les factures manquantes d'un mois, ouvrez **Téléchargement de factures**, cliquez sur **Générer les factures**, choisissez **Le mois dernier** et vérifiez les conditions.
- L'exécution n'envoie aucun e-mail aux clients. **Émettre la facture**, sur la page Erreurs, en envoie un.
- Corrigez l'information, relancez la génération sur les mêmes dates et repassez dans **Erreurs**. Les séjours déjà facturés ne sont pas dupliqués.
- Le ZIP est par trimestre, selon la date de départ. Comparez les PDF avec le CSV avant de l'envoyer.
- Pour éviter qu'elles ne s'accumulent, [envoyez chaque facture au départ](/blog/send-invoice-to-guest-at-checkout) ou voyez [comment réduire la paperasse dans un petit hôtel](/blog/less-paperwork-small-hotel-guide). Tout ce que fait la fonctionnalité se trouve sur la [page Facturation](/tools/bot/invoicing).
