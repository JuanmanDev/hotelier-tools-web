---
title: "Lits d'appoint et lits bébé pour Little Hotelier : sachez qui en a besoin avant l'arrivée"
seoTitle: "Lits d'appoint et lits bébé dans Little Hotelier (auto, 2026)"
description: "Repérez chaque arrivée qui a besoin d'un lit d'appoint ou d'un lit bébé dans Little Hotelier, voyez les types de chambre concernés et prévenez à temps."
date: 2026-11-25
category: operations
tags: [lits d'appoint, lits bébé, little hotelier, réception, chambres, arrivées]
keywords: [little hotelier lit d'appoint, little hotelier lit bébé, gestion lit d'appoint hôtel, demande lit bébé hôtel, capacité chambre lit d'appoint hôtel, enfants dans le lit hôtel, rappel lit d'appoint hôtel, little hotelier capacité chambre]
feature: automations
demoPath: /extra-beds/upcoming
cover: /images/blog/demo/en/extra-beds-upcoming.webp
coverAlt: "Arrivées à venir dans Hotelier Tools qui ont besoin d'un lit d'appoint ou d'un lit bébé, listées par date avec le type de chambre et le nombre de lits d'appoint"
faq:
  - q: "Comment le système décide-t-il qu'un séjour a besoin d'un lit d'appoint ?"
    a: "Il compare les clients de la réservation avec les lits inclus dans chaque type de chambre. Les enfants qui partagent un lit et les nourrissons qui ont besoin d'un lit bébé sont comptés comme vous l'avez défini dans les réglages des lits d'appoint."
  - q: "Et si le nombre de lits de la chambre n'est pas connu ?"
    a: "L'arrivée est listée à part, comme une arrivée dont les lits de la chambre ne sont pas connus. Rien n'est jamais deviné. Saisissez le nombre de lits pour ce type de chambre, ou laissez Hotelier Tools relire les types de chambre dans Little Hotelier."
  - q: "Qui est prévenu des lits d'appoint ?"
    a: "Les personnes que vous choisissez dans les réglages, par les canaux que vous choisissez, selon le calendrier de la tâche notifyExtraBeds. Les destinataires doivent être vos propres adresses, et un numéro WhatsApp doit être au format international."
  - q: "Est-ce que cela modifie quelque chose dans Little Hotelier ?"
    a: "Non. La lecture des types de chambre et des arrivées à venir ne modifie rien dans Little Hotelier, et les notifications ne partent qu'à votre équipe ou à vos propres adresses."
  - q: "Que se passe-t-il quand la connexion à Little Hotelier est suspendue ?"
    a: "La lecture des chambres est refusée avec un message clair, et rien n'est tenté. Rétablissez la connexion dans Little Hotelier, puis relisez les types de chambre."
---

Les lits d'appoint et les lits bébé font partie des surprises les plus fréquentes à la réception. Une famille réserve une double standard, la réservation compte trois clients, et personne n'a préparé de lit. Ce guide montre comment Hotelier Tools repère les arrivées qui ont besoin d'un lit d'appoint ou d'un lit bébé, prévient les personnes qui préparent la chambre, et ce qu'il faut faire quand le type de chambre n'indique pas combien de lits il compte.

## Ce qui compte comme lit d'appoint ou lit bébé

Little Hotelier enregistre les clients d'une réservation, mais pas toujours le nombre de lits réel d'un type de chambre. Hotelier Tools le calcule avec deux règles que vous définissez :

- **Enfants dans un lit.** Un enfant qui partage un lit est compté comme un client qui a besoin d'une place : une chambre avec deux clients inclus et un enfant devient donc un séjour avec lit d'appoint.
- **Nourrissons dans un lit bébé.** Un nourrisson qui a besoin d'un lit bébé est listé à part, pour que la réception en prépare un même quand la chambre a assez de lits.

Chaque type de chambre a son propre nombre de lits : les clients que Little Hotelier inclut, et le nombre saisi par votre établissement quand il est différent. La page des réglages affiche les deux, pour que vous voyiez d'où vient le nombre d'un type de chambre.

## Voyez les arrivées concernées

**Upcoming** (`/extra-beds/upcoming`) liste les arrivées qui ont besoin d'un lit d'appoint ou d'un lit bébé, d'aujourd'hui jusqu'à la date que vous choisissez. Par défaut, ce sont les 14 prochains jours, et le maximum est de 31. Chaque ligne affiche la date d'arrivée, la chambre, les clients et ce qu'il faut prévoir. Une liste séparée montre les arrivées dont les lits de la chambre ne sont pas connus, pour que rien ne soit deviné.

::callout{type="tip" title="Vérifiez d'abord les inconnues"}
Une arrivée dont les lits de la chambre sont inconnus n'est pas une erreur. Cela signifie que le type de chambre n'a pas encore de nombre de lits. Renseignez ce type de chambre une fois, et chaque arrivée future dans cette chambre est décidée automatiquement.
::

## Prévenez l'équipe à temps

La tâche **notifyExtraBeds** envoie la notification aux personnes que vous choisissez, selon le calendrier que vous définissez. Elle enregistre aussi sa dernière exécution, pour que vous voyiez que l'équipe a été prévenue. Vous choisissez :

- qui reçoit la notification, uniquement parmi vos propres adresses,
- les canaux, comme l'email ou WhatsApp ; un numéro WhatsApp doit être au format international.

Comparez la notification avec la page des arrivées à venir lors des premières exécutions, pour vous assurer que les deux concordent pour votre établissement.

## Gardez les types de chambre à jour

La page des types de chambre de Little Hotelier comporte un nombre de clients et un maximum pour chaque chambre. Hotelier Tools lit cette page quand vous le lui demandez, et la tâche notifyExtraBeds fait de même à chaque exécution. Si vous modifiez une chambre dans Little Hotelier, relisez les types de chambre pour que la décision utilise les nouveaux nombres. Si vous avez besoin d'un autre nombre pour vos propres règles maison, saisissez-le dans le type de chambre. Vous pouvez aussi envoyer un `null` explicite pour revenir au nombre de Little Hotelier.

Certains réglages sont refusés plutôt que corrigés en silence : un nombre hors limites, une adresse qui n'est pas la vôtre ou un numéro WhatsApp sans l'indicatif international. Le message indique ce qu'il faut changer, pour que vous ne restiez jamais avec une valeur fausse sans le savoir.

## Quand la connexion à Little Hotelier est suspendue

Si Little Hotelier suspend la connexion après des échecs d'identification, Hotelier Tools vous le signale et ne tente pas du tout la lecture. Rétablissez d'abord la connexion dans Little Hotelier, puis relisez les types de chambre.

## Liste de contrôle pratique

- Définissez une fois le nombre de lits de chaque type de chambre, et vérifiez-le après la rénovation d'une chambre.
- Décidez qui reçoit la notification et jusqu'à quelle date elle regarde.
- Gardez la liste des arrivées à venir ouverte pendant le service du matin la première semaine.
- Pour une famille avec un bébé, confirmez le lit bébé avec le client ; la notification est un rappel, pas une réservation.

## En résumé

- La liste des arrivées à venir montre chaque arrivée qui a besoin d'un lit d'appoint ou d'un lit bébé, avec une liste séparée pour les lits de chambre inconnus.
- Les enfants qui partagent un lit et les nourrissons qui ont besoin d'un lit bébé sont comptés selon les règles que vous définissez.
- La tâche notifyExtraBeds prévient votre équipe selon le calendrier, par les canaux que vous choisissez.
- Rien ne change dans Little Hotelier ; les notifications partent vers vos propres adresses.
- Une connexion suspendue bloque la lecture des chambres avec un message clair. Rétablissez la connexion, puis relisez les types de chambre.
