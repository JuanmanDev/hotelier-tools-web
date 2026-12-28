---
title: "Votre client dort, mais pour Little Hotelier il n'est jamais arrivé : que se passe-t-il si vous oubliez son check-in"
seoTitle: "Check-in oublié dans Little Hotelier ? La marche à suivre"
description: "Ce qui bloque quand on oublie le check-in dans Little Hotelier, comment repérer ces réservations le soir ou le lendemain, et une routine de fin de journée."
date: 2026-12-28
category: operations
tags: [check-in, réception, arrivées, no-show, listes du jour, little hotelier]
keywords: [oubli check-in client little hotelier, enregistrer arrivée client little hotelier, client non enregistré hôtel, changer statut réservation little hotelier, réservation toujours confirmée après arrivée, no-show little hotelier, arrivées non enregistrées]
feature: dashboard
demoPath: /daily
cover: /images/blog/demo/en/daily-lists-arrivals.webp
coverAlt: "Listes du jour d'Hotelier Tools dans l'onglet Arrivées pour le samedi 7 novembre 2026 : Emma Berg en chambre 201 et Onur Marino en chambre 104, et aucun des deux n'affiche « Arrivé » dans la colonne Notes"
faq:
  - q: "Comment enregistrer l'arrivée d'un client dans Little Hotelier ?"
    a: "Dans la version classique, ouvrez la réservation depuis Front Desk, dans Reservations ou Calendar, allez dans l'onglet Details et changez le statut de Confirmed à Checked-in dans le menu déroulant en bas à droite. Cela se fait réservation par réservation."
  - q: "Puis-je enregistrer l'arrivée d'un client le lendemain ?"
    a: "Oui, si le client est bien venu. Le rapport INE dans Hotelier Tools (l'enquête d'occupation hôtelière en Espagne) comptabilise l'arrivée selon la date d'arrivée de la réservation, et non selon l'heure à laquelle vous avez cliqué : l'enregistrer en retard ne décale donc pas l'arrivée à un autre jour."
  - q: "Hotelier Tools m'avertit-il le soir même s'il manque un check-in ?"
    a: "Non. Il n'existe aucune alerte pour les arrivées du jour. Vous devez ouvrir Listes du jour, aller dans l'onglet Arrivées et repérer les noms sans « Arrivé ». Le lendemain, le bloc « Demande une intervention » affiche tous les clients toujours sur place dont l'arrivée n'a pas été enregistrée."
  - q: "Little Hotelier dispose-t-il d'un statut no-show ?"
    a: "Nous n'en avons pas trouvé dans son centre d'aide. Le filtre des réservations de la nouvelle plateforme propose Confirmed, Checked in, Checked out et Cancelled. Si le client n'est pas venu, la réservation reste sur Confirmed tant que personne ne l'annule ou ne la modifie."
  - q: "Que faire si le client est déjà parti sans que j'aie enregistré son arrivée ?"
    a: "Vérifiez d'abord qu'il a bien dormi sur place, enregistrez son arrivée puis son départ, dans cet ordre. Vérifiez ensuite manuellement s'il lui manque une facture."
  - q: "Hotelier Tools est-il développé par Little Hotelier ?"
    a: "Non. Hotelier Tools est indépendant : il n'est ni affilié à SiteMinder ou Little Hotelier, ni approuvé par eux. Il lit et modifie vos réservations à l'aide des identifiants Little Hotelier de votre propre établissement."
---

Si votre petit hôtel, votre maison d'hôtes ou votre chambre d'hôtes utilise Little Hotelier et que vous oubliez d'enregistrer le check-in, la réservation reste sur **Confirmed**, même quand le client dort depuis six heures. Pour corriger cela, il suffit de passer le statut sur **Checked-in**, ce que vous pouvez aussi faire le lendemain. Le corriger est simple. Le remarquer, beaucoup moins.

Cela arrive à tout le monde. Trois couples arrivent en même temps, le téléphone sonne, vous remettez les clés, expliquez le petit-déjeuner et remettez le clic à plus tard. À onze heures du soir, le client de la chambre 12 ronfle et, pour l'ordinateur, il n'est toujours pas arrivé.

Ce guide explique ce qui bloque, comment repérer ces réservations à la main ou avec Hotelier Tools, et comment gérer le client qui n'est vraiment pas venu. Nous avons vérifié les étapes de Little Hotelier dans son centre d'aide en décembre 2026. Les noms de ses menus sont donnés en anglais, comme dans le centre d'aide ; sur votre écran, ils peuvent apparaître traduits.

## Que se passe-t-il si vous n'enregistrez pas le check-in dans Little Hotelier ?

Cette nuit-là, presque rien. Le client dort tout aussi bien. Les ennuis viennent après, car de nombreuses tâches s'appuient sur le statut de la réservation pour décider quoi faire.

L'aide de Little Hotelier précise que **Confirmed** signifie que le client n'a pas encore fait son check-in, et que les statuts servent à garder des rapports justes et à savoir quand une chambre est prête pour le ménage ([Change the status of a reservation](https://helpcentre.littlehotelier.com/en/articles/8674163-change-the-status-of-a-reservation)).

| Ce qui bloque | Pourquoi |
|---|---|
| **Vos totaux de clients** | Little Hotelier avertit qu'un client ayant séjourné mais resté sur Confirmed n'est pas comptabilisé ([aide sur l'exportation des réservations](https://helpcentre.littlehotelier.com/en/articles/8673668-run-and-export-reservations-information)) |
| **La déclaration d'arrivée aux autorités**, si vous utilisez Guest Engagement de Little Hotelier | Son aide indique que la déclaration est envoyée [après le check-in](https://helpcentre.littlehotelier.com/en/articles/10066500-automated-compliance-reporting) |
| **Check-out automatique** dans Hotelier Tools, si vous l'avez activé | Il ne clôture que les séjours dont l'arrivée a été enregistrée. Il laisse les autres tels quels |
| **Facture au départ** dans Hotelier Tools (`/invoice-on-leave`, bêta) | Elle n'est envoyée que pour les séjours clôturés. Si la réservation reste sur Confirmed, aucune facture ne part |
| **Le rapport INE** dans Hotelier Tools (l'enquête d'occupation hôtelière pour l'institut national de la statistique espagnol ; hôtels en Espagne uniquement) | Une réservation sans check-in n'ajoute ni arrivée ni nuitée, et le rapport n'est pas prêt tant qu'une arrivée passée reste sans explication |
| **Le contrôle des informations manquantes** dans Hotelier Tools (bêta) | La vérification du pays et de la province porte sur les réservations avec un check-in ou un check-out enregistré. Personne ne réclame quoi que ce soit à un client qui « n'est pas arrivé » |

Six éléments qui tiennent à un seul clic.

## Comment repérer les clients du jour dont l'arrivée n'est pas enregistrée ?

Faites-le le soir, quand vous n'attendez presque plus personne. La liste est courte et vous avez encore les visages en tête.

### Dans Little Hotelier

Dans la version classique :

1. Allez dans **My Apps > Front Desk > Reservations**.
2. Choisissez **Check-in** comme type de date et sélectionnez aujourd'hui.
3. Choisissez le statut **Confirmed** et cliquez sur **Search**.

Sur la nouvelle plateforme, passez par l'onglet **Reservations** : type de date **Check-in**, statut **Confirmed**, la date du jour en premier et dernier jour, puis **Search** ([aide de la plateforme](https://help-platform.littlehotelier.com/en/articles/10748772-managing-reservations-in-little-hotelier)).

Vous obtenez les arrivées du jour que personne n'a enregistrées. Le calendrier aide aussi : une réservation confirmée apparaît en orange ou en jaune, et une arrivée enregistrée en vert. Vous trouverez plus de détails sur les couleurs dans [le guide du calendrier des réservations](/blog/little-hotelier-reservation-calendar).

Pour corriger une réservation dans la version classique, ouvrez-la, allez dans l'onglet **Details** et changez le statut dans le menu déroulant en bas à droite. Réservation par réservation.

### Dans Hotelier Tools : Listes du jour, onglet Arrivées

1. Ouvrez **Listes du jour** et allez dans l'onglet **Arrivées** (`/daily/arrivals`).
2. Cliquez sur **Actualiser**. La page conserve les données lues pendant quelques minutes, et le soir il vous faut les plus récentes.
3. Regardez la colonne **Notes**. Les clients déjà enregistrés affichent « Arrivé ». Les autres sont ceux à vérifier.
4. Cliquez sur le nom du client. La réservation s'ouvre dans un panneau latéral, sans quitter la liste.
5. Si le client est bien dans l'établissement, cliquez sur **Enregistrer l'arrivée** et confirmez. La modification est enregistrée dans Little Hotelier.

::screenshot{src="/images/blog/demo/en/daily-lists-arrivals.webp" alt="Onglet Arrivées de Listes du jour pour le samedi 7 novembre 2026 dans la démo d'Hotelier Tools : Emma Berg en chambre 201 avec un solde dû de 342,78 € et une note Solde dû, et Onur Marino en chambre 104 ; aucun n'a de note Arrivé" caption="Deux arrivées et aucune n'affiche « Arrivé » sous Notes. S'ils sont déjà dans leurs chambres, il manque un clic à chacun." path="/daily/arrivals"}
::

Ne confondez pas deux colonnes. **Enregistrement en ligne** indique si le client a rempli le formulaire en ligne avant son arrivée. « Arrivé », sous **Notes**, indique que son arrivée a bien été marquée. Un client peut avoir un formulaire impeccable et rester sur Confirmed.

Si vous vous trompez de client, le même panneau propose **Annuler l'arrivée**. Vous devez disposer d'un identifiant autorisé à modifier les réservations.

### Une vue enregistrée pour ne pas refaire les filtres chaque soir

Le tableau **Réservations** (`/reservations`) fait la même chose avec des filtres. Choisissez **Aujourd'hui** pour les dates, réglez « Dates de » sur **Arrivée** et **Statut** sur **Confirmée**. Il ne reste que les arrivées du jour sans check-in.

Enregistrez-la avec **Enregistrer comme nouvelle vue…** et donnez-lui un nom clair, comme « Arrivées du jour non enregistrées ». Avec **Partager avec l'équipe**, toute l'équipe de réception peut la consulter. Demain, elle affichera les arrivées de demain.

::callout{type="warning" title="Aucune alerte le jour même"}
Aucune de ces listes ne fera sonner votre téléphone à onze heures du soir. Hotelier Tools n'envoie aucune alerte pour les arrivées du jour sans check-in : c'est à vous d'ouvrir la liste. Cela fonctionne donc mieux comme un réflexe de fermeture de réception que comme une bonne résolution.
::

## Et celles d'hier ? Le bloc « Demande une intervention »

Le lendemain matin, ouvrez **Listes du jour** (`/daily`) sur l'onglet **Vue d'ensemble**. Le bloc **Demande une intervention** affiche une ligne du type « Nuria Campos n'est toujours pas enregistré » pour chaque client arrivé un jour précédent, toujours sur place et dont l'arrivée n'a pas été enregistrée. Dans l'onglet **Clients présents**, la même réservation porte la mention « Arrivée non enregistrée ».

Il y a un angle mort à connaître : **les séjours d'une nuit n'y apparaissent pas**. Un client arrivé hier et qui repart aujourd'hui n'est plus considéré comme sur place. Pour le voir, cliquez sur la flèche **Jour précédent** et ouvrez **Arrivées**. Toute personne de la liste d'hier sans « Arrivé » a été oubliée, qu'elle reste une nuit ou dix.

| Quand vous regardez | Où | Ce que vous trouvez | Ce qui manque |
|---|---|---|---|
| Ce soir | **Arrivées** du jour | Toutes les arrivées du jour non enregistrées | Rien, mais il faut l'ouvrir vous-même |
| Demain | **Vue d'ensemble**, « Demande une intervention » | Les clients toujours sur place sans check-in | Les séjours d'une nuit |
| Demain | **Jour précédent** et **Arrivées** | Toutes les arrivées d'hier non enregistrées | Celles des jours précédents |
| Avec la tâche de check-out activée | Son e-mail de rapport | Les réservations confirmées des 30 derniers jours dont la date d'arrivée est passée | Les arrivées du jour |

À propos de cette dernière ligne : la tâche **Enregistrer les départs**, dans **Contrôles automatiques** (`/automated-checks`), liste ces réservations comme no-shows possibles et n'y touche pas. Mais son rôle principal est autre : elle clôture, dans Little Hotelier, les séjours qui peuvent l'être. Elle est désactivée par défaut. Activez-la si vous voulez les deux fonctions, pas uniquement la liste. Elle est en bêta, et nous la détaillons dans [la check-list de réception](/blog/hotel-front-desk-checklist-automation).

## Exemple : trois réservations non enregistrées, trois réponses différentes

L'Hostal Mirador (un *hostal* est une petite pension espagnole) est fictif et compte douze chambres. Le jeudi 14 janvier 2027, il attendait cinq arrivées. À onze heures du soir, dans **Arrivées**, deux affichent « Arrivé » et trois non :

| Client | Chambre | Séjour | Montant | Ce qui s'est vraiment passé |
|---|---|---|---|---|
| Nuria Campos, 2 personnes | 12 | 14 au 16 janvier | 138,00 € | Arrivée à dix-huit heures |
| Paul Weber, 1 personne | 7 | 14 au 15 janvier | 62,00 € | Arrivé à vingt et une heures, a demandé une facture |
| Tomás Rivas, 2 personnes | 3 | 14 au 17 janvier | 207,00 € | N'est pas venu |

Si quelqu'un ouvre la liste ce soir-là, tout se règle en deux clics et un coup de fil à Tomás.

Si personne ne l'ouvre, voici à quoi ressemble le vendredi :

- **« Demande une intervention » affiche Nuria et Tomás.** Tous deux semblent sur place, car leurs nuits sont encore en cours. Le logiciel ne sait pas que l'une prend son petit-déjeuner et que l'autre ne s'est jamais présenté. Vous seul le savez.
- **Paul n'apparaît pas.** Il repart ce vendredi même. Il faut aller le chercher dans les **Arrivées** du jeudi.
- **La facture de Paul n'est pas générée.** La tâche de facturation cherche les séjours clôturés, et le sien est toujours sur Confirmed.
- **Si personne ne corrige et que l'établissement répond à l'enquête INE, son rapport affichera 3 arrivées et 5 nuitées en moins.** Nuria compte pour 2 personnes sur 2 nuits, soit 4. Paul compte pour 1 personne sur 1 nuit, soit 1.

La correction du vendredi : enregistrer l'arrivée de Nuria ; enregistrer l'arrivée puis le départ de Paul, et vérifier sa facture ; et pour Tomás, aucun check-in.

## Et s'il n'est pas venu ? Gérer un no-show dans Little Hotelier

Avant de cliquer sur quoi que ce soit, demandez-vous si cette personne a bien dormi sur place. **N'enregistrez jamais l'arrivée de quelqu'un qui n'est pas venu** juste pour nettoyer la liste. Vous créeriez un séjour fictif : il serait compté dans le rapport INE et pourrait déboucher sur un check-out et une facture.

Nous n'avons pas trouvé de statut no-show dans l'aide de Little Hotelier. Un client qui n'est pas venu et un client que personne n'a enregistré se ressemblent en tout point ; mieux vaut donc trancher tôt, tant qu'un membre de l'équipe s'en souvient.

Selon le cas :

1. **Réservation Booking.com :** signalez le no-show sur Booking.com dans le délai prévu. Les étapes et les délais sont détaillés dans [carte invalide ou no-show sur Booking.com](/blog/booking-com-invalid-card-no-show).
2. **Réservation directe ou par téléphone :** appelez d'abord. Appliquez ensuite vos conditions et, si nécessaire, annulez la réservation dans Little Hotelier. Il n'existe pas de bouton pour annuler une réservation depuis le tableau de bord d'Hotelier Tools.
3. **Si vous répondez à l'enquête INE (Espagne) :** dans le rapport Hotelier Tools, vous pouvez cliquer sur **Pas venu** à côté de la réservation pour qu'elle cesse de bloquer le rapport. Nous détaillons la procédure étape par étape dans [le guide de l'enquête d'occupation hôtelière INE](/blog/ine-hotel-occupancy-survey).

## Une courte routine avant de fermer la réception

Collez ceci à côté de l'ordinateur :

1. Ouvrez les **Arrivées** du jour et cliquez sur **Actualiser**.
2. Pour chaque nom sans « Arrivé », posez-vous la question : est-il dans l'établissement ?
3. **S'il y est :** complétez d'abord ses informations, puis enregistrez le check-in.
4. **S'il n'y est pas mais peut encore arriver :** vérifiez l'heure d'arrivée prévue et laissez une note à l'équipe suivante.
5. **S'il n'y est pas et que vous ne l'attendez plus :** appelez, puis traitez le dossier comme un no-show.
6. Le matin, cliquez sur **Jour précédent** et passez en revue les **Arrivées** de la veille. Vous rattraperez ainsi les personnes arrivées tard dans la nuit.

L'ordre de l'étape 3 compte si vous utilisez Guest Engagement. Little Hotelier demande de compléter la fiche de check-in **avant** de passer la réservation sur Checked-in, faute de quoi la déclaration risque de partir avec des informations manquantes.

En Espagne, les données des voyageurs doivent aussi être transmises dans les 24 heures suivant le début du séjour, que le check-in soit enregistré ou non. Les détails figurent dans [SES.Hospedajes avec Little Hotelier](/blog/ses-hospedajes-little-hotelier) (SES.Hospedajes est le registre des voyageurs du ministère de l'Intérieur espagnol).

::demo-cta{path="/daily"}
::

## Vous pouvez aussi demander à votre IA

Si vous avez connecté votre propre assistant à Hotelier Tools, il peut lire la liste du jour. La connexion est en bêta, et un guide existe pour [Claude](/blog/connect-claude-to-little-hotelier), un pour [ChatGPT](/blog/connect-chatgpt-to-little-hotelier) et un pour [Gemini, Grok et Codex](/blog/connect-gemini-grok-codex-to-little-hotelier). Copiez ceci :

::prompt{label="Claude"}
Qui arrive aujourd'hui et n'a pas encore fait son check-in ? Donne-moi le nom, la chambre, la référence de réservation et l'heure d'arrivée prévue. Vérifie aussi les arrivées d'hier. Ne modifie rien, donne-moi juste la liste.
::

Il répond quand vous le lui demandez. Il ne monte pas la garde à la porte. Et gardez bien le « ne modifie rien » : l'assistant peut aussi enregistrer un check-in si vous le lui demandez, mais c'est vous qui savez si le client est dans la chambre.

## Les limites, pour éviter toute surprise

- **Il n'y a pas d'alerte le jour même**, ni par e-mail ni sur votre téléphone.
- **Hotelier Tools ne sait pas qui a franchi la porte.** Il vous montre quelles réservations ne sont pas enregistrées. Décider si le client est venu reste votre rôle.
- **Les statuts suivent un ordre précis.** Dans Hotelier Tools, une réservation confirmée passe en arrivée enregistrée puis en départ enregistré, sans sauter d'étape.
- **Enregistrer en retard corrige le statut, pas le reste.** Si le client est déjà parti, vérifiez manuellement sa facture et ses informations. Vous trouverez de l'aide dans [comment envoyer sa facture au client au départ](/blog/send-invoice-to-guest-at-checkout).
- **Le tableau de bord d'Hotelier Tools est indiqué en bêta.** Son registre des voyageurs est en alpha, et l'envoi automatique ne reprend que les réservations dont l'arrivée a été enregistrée.

Hotelier Tools est un outil indépendant. Il n'est ni affilié à SiteMinder ou Little Hotelier, ni approuvé par eux. Il utilise les identifiants Little Hotelier de votre propre établissement.

Vous pouvez commencer avec Hotelier Tools **gratuitement, sans carte bancaire** : [créez votre compte](https://dashboard.hotelier.tools/register), ou explorez d'abord la [démo ouverte](https://demo.hotelier.tools), qui ne demande aucune inscription.

## En résumé

- Sans check-in, la réservation reste sur Confirmed, et vos totaux, le check-out, la facture et, en Espagne, le rapport INE en dépendent tous.
- Ce soir : **Listes du jour > Arrivées** (`/daily/arrivals`) pour voir qui n'affiche pas « Arrivé ». Dans Little Hotelier, Reservations par date de check-in et statut Confirmed.
- Demain : « Demande une intervention » pour les clients encore sur place, et **Jour précédent** avec **Arrivées** pour les séjours d'une nuit.
- Vérifiez d'abord que le client est bien venu. Enregistrer l'arrivée de quelqu'un qui n'est pas venu crée un séjour fictif.
- S'il est déjà parti, enregistrez l'arrivée, puis le départ, et vérifiez la facture.

Pour avoir toutes les listes du matin sur papier, poursuivez avec [les listes imprimables d'arrivées, de départs et de ménage](/blog/little-hotelier-daily-lists).
