---
title: "Contrôles automatiques des réservations Little Hotelier : repérez chambres, pièces d'identité et soldes manquants à chaque étape du séjour"
seoTitle: "Contrôles automatiques des réservations Little Hotelier (2026)"
description: "Les contrôles lisent Little Hotelier à cinq moments du séjour et signalent chambres, pièces d'identité, adresses, soldes et clients à ne pas reprendre."
date: 2026-11-25
category: operations
tags: [contrôles automatiques, réservations, little hotelier, réception, conformité]
keywords: [little hotelier contrôles automatiques, contrôle réservations hôtel, chambre non attribuée hôtel, contrôle pièce d'identité client hôtel, automatisation check-list arrivée hôtel, alerte solde impayé hôtel, liste clients à ne pas reprendre hôtel, problèmes réservations little hotelier]
feature: automated-checks
demoPath: /automated-checks/issues
cover: /images/blog/demo/en/automated-checks-issues.webp
coverAlt: "Page des problèmes Automated Checks dans Hotelier Tools listant des problèmes de réservation comme une chambre manquante, une pièce d'identité manquante ou un solde impayé, regroupés par réservation avec un bouton Verify"
faq:
  - q: "Que recherchent les contrôles automatiques dans Little Hotelier ?"
    a: "Une chambre non attribuée, une pièce d'identité ou une adresse manquante, un solde impayé, et un client figurant sur votre liste des clients à ne pas reprendre. Les contrôles exécutés dépendent du moment du séjour."
  - q: "Les contrôles modifient-ils mes réservations ?"
    a: "Non. Ils ne font qu'alerter. Aucun contrôle ne modifie, n'annule ni ne débite une réservation. La seule exception est le check-out automatique facultatif, qui écrit dans Little Hotelier et est désactivé par défaut."
  - q: "Comment clôturer un problème ?"
    a: "Corrigez la réservation dans Little Hotelier, puis appuyez sur Verify sur le problème. Les contrôles s'exécutent à nouveau sur cette seule réservation, et le problème se clôt quand il a disparu."
  - q: "À quelle fréquence les contrôles s'exécutent-ils ?"
    a: "Au plus une fois par heure pour chaque tâche, car chaque exécution se connecte à Little Hotelier."
  - q: "Quels contrôles dois-je encore faire à la main ?"
    a: "Les cartes Booking.com invalides, le nombre de clients et les heures d'arrivée. Ils demandent qu'une personne lise la réservation et décide."
---

La plupart des problèmes de réception sont visibles dans Little Hotelier des jours avant l'arrivée du client : un séjour sans chambre, une pièce d'identité manquante, une adresse vide, un solde que personne n'a relancé. Les contrôles automatiques lisent vos réservations selon un calendrier et réunissent ces problèmes dans une seule liste, regroupés par réservation, pour qu'ils soient corrigés avant que le client ne se présente à la réception. Ce guide explique les cinq moments d'un séjour, comment les activer et comment un problème se clôt.

## Cinq moments d'un séjour

Chaque moment est une tâche planifiée distincte et contrôle un ensemble différent d'éléments :

| Moment | Quelles réservations | Ce qui est contrôlé |
|---|---|---|
| Après la réservation | Réservées hier et aujourd'hui | Chambre, pièce d'identité, adresse et liste des clients à ne pas reprendre |
| Avant l'arrivée | Arrivée d'aujourd'hui à 7 jours (de 1 à 60 jours, réglable) | Chambre, paiement et liste des clients à ne pas reprendre |
| À l'arrivée | Arrivée aujourd'hui | Pièce d'identité, adresse et chambre |
| Pendant le séjour | Arrivée au cours des 7 derniers jours (réglable) | Pièce d'identité et adresse |
| Au départ | Départ aujourd'hui | Pièce d'identité, adresse et solde |

Le moment « avant l'arrivée » est le meilleur point de départ. Il repère un séjour sans chambre tant qu'il reste du temps pour en attribuer une.

## Activez un moment

Ouvrez le moment sur **Automated Checks** (`/automated-checks`), activez ou désactivez ses contrôles, puis appuyez sur **Save and activate task**. Hotelier Tools crée la tâche avec un calendrier. Avant de vous y fier, vérifiez le calendrier sur la page des tâches planifiées, pour savoir quand elle s'exécute.

Little Hotelier doit être connecté dans **Credentials**, et les destinataires des rapports définis dans **Settings > Notifications**. Chaque exécution envoie un rapport par email à ces destinataires.

::callout{type="note" title="Bêta, et seulement des alertes"}
Les contrôles automatiques sont en bêta. Ils lisent Little Hotelier et signalent des problèmes, mais ils ne modifient, n'annulent ni ne débitent aucune réservation. Vérifiez la liste des problèmes avant d'agir, et gardez votre propre processus pour contacter les clients.
::

## Traitez les problèmes

Les problèmes apparaissent sur **Issues** (`/automated-checks/issues`), regroupés par réservation : une réservation avec deux problèmes apparaît donc comme une seule entrée. Pour chacune :

1. Ouvrez la réservation et corrigez-la dans Little Hotelier : attribuez la chambre, ajoutez la pièce d'identité, complétez l'adresse ou enregistrez le paiement.
2. De retour sur le problème, appuyez sur **Verify**. Les contrôles s'exécutent à nouveau sur cette seule réservation, et le problème se clôt s'il a disparu.

Si ce n'est pas à vous de corriger le problème, par exemple un client qui n'a pas envoyé sa pièce d'identité, laissez le problème ouvert et notez l'étape suivante dans la réservation. Le rapport continue de l'afficher jusqu'à sa résolution.

## La liste des clients à ne pas reprendre

La **liste des clients à ne pas reprendre** (`/automated-checks/watchlist`) contient les clients que vous avez signalés. Chaque nuit, les contrôles comparent les nouvelles réservations et les arrivées à venir avec cette liste. Une correspondance devient un problème et une ligne dans le rapport.

Une correspondance ne refuse jamais un client. Elle indique à votre équipe qu'une réservation demande une décision. Comment tenir une telle liste dans le respect de la loi, et quoi y inscrire, est expliqué dans [le guide sur la liste des clients indésirables](/blog/hotel-do-not-rent-list).

## Ce que les contrôles ne font pas

Certains problèmes demandent une personne, et les contrôles ne prétendent pas le contraire :

- Les **cartes Booking.com invalides** demandent de décider quoi faire avec le client.
- Le **nombre de clients et les heures d'arrivée** ne sont pas contrôlés automatiquement ; ils restent un contrôle manuel.
- Les **paiements** sont signalés comme solde impayé, mais la relance et la conversation restent entre vos mains. Pour les relances, voir [les relances de paiement automatiques](/blog/payment-reminders-little-hotelier).

Pour la routine derrière les contrôles, lisez [la check-list de la réception](/blog/hotel-front-desk-checklist-automation).

## Limites à connaître

- **Fréquence.** Au plus une fois par heure pour chaque tâche, car chaque exécution se connecte à Little Hotelier.
- **Connexion.** Si votre mot de passe Little Hotelier expire, les tâches se mettent en pause au lieu de réessayer, jusqu'à ce que vous enregistriez le nouveau.
- **Alertes uniquement.** Rien n'est modifié dans Little Hotelier, sauf si vous activez le check-out automatique facultatif, désactivé par défaut.

## En résumé

- Les contrôles s'exécutent à cinq moments du séjour, chacun avec sa propre tâche et sa propre liste de contrôles.
- Les problèmes sont regroupés par réservation : une réservation avec plusieurs problèmes forme un seul élément.
- Corrigez la réservation dans Little Hotelier, puis appuyez sur Verify pour clôturer le problème.
- La liste des clients à ne pas reprendre est comparée chaque nuit, et une correspondance est une décision pour votre équipe, pas un refus automatique.
- Les contrôles ne font qu'alerter, et trois cas restent manuels : les cartes Booking.com invalides, le nombre de clients et les heures d'arrivée.
