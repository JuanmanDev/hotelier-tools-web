---
title: "Relances de paiement automatiques pour Little Hotelier : récupérez les soldes impayés avant l'arrivée"
seoTitle: "Relances de paiement pour Little Hotelier (automatiques, 2026)"
description: "Relances automatiques des réservations impayées de Little Hotelier : rappels aux clients avant l'arrivée, résumé d'équipe, aperçu et journal des envois."
date: 2026-11-25
category: operations
tags: [paiements, relances, little hotelier, solde, automatisation]
keywords: [relance paiement little hotelier, relance solde impayé hôtel, email relance paiement hôtel, réservations impayées little hotelier, relance paiement automatique hôtel, rappel avant arrivée impayé, solde dû little hotelier, relance acompte hôtel]
feature: automations
demoPath: /payments/reminders
cover: /images/blog/demo/en/payment-reminders-rule-editor.webp
coverAlt: "Éditeur de règle de relance de paiement dans Hotelier Tools avec le nom de la règle, les étapes de relance pour les clients et l'équipe, et l'interrupteur pour activer la règle"
faq:
  - q: "Little Hotelier peut-il envoyer des relances de paiement tout seul ?"
    a: "Pas sous forme de règle de relance que vous contrôlez. Hotelier Tools lit les réservations impayées dans Little Hotelier et envoie les relances que vous définissez, les jours que vous choisissez. Chaque règle reste désactivée jusqu'à ce que vous l'activiez."
  - q: "Avec quelles relances une nouvelle règle commence-t-elle ?"
    a: "Deux relances aux clients, 7 et 2 jours avant l'arrivée, plus un résumé pour l'équipe. Vous pouvez changer les jours, ajouter ou retirer des étapes et renommer la règle."
  - q: "Puis-je voir ce qu'une règle enverrait avant sa mise en service ?"
    a: "Oui. L'aperçu lit Little Hotelier et montre ce que la règle ferait aujourd'hui, y compris les réservations qu'elle contacterait. Il n'envoie rien et ne crée rien."
  - q: "Les réservations payées ou annulées sont-elles relancées ?"
    a: "Non. Une relance est refusée pour une réservation annulée ou payée, et une relance déjà envoyée pour une réservation n'est pas envoyée deux fois."
  - q: "Une relance débite-t-elle le client ?"
    a: "Non. Une relance demande au client de payer. Elle ne prélève pas d'argent, et le lien de paiement qui l'accompagne est le même que celui que vous créez dans Hotelier Tools."
---

Les soldes impayés sont la raison la plus fréquente pour laquelle un hôtel appelle un client la veille de son arrivée. Les relances de paiement automatiques envoient ce message à votre place, selon un calendrier que vous contrôlez, et enregistrent chaque envoi pour que vous sachiez qui a été relancé et qui a payé. Ce guide explique comment fonctionnent les règles dans Hotelier Tools pour Little Hotelier, comment en tester une sans risque et ce que montre le journal.

## Pourquoi automatiser la relance

La plupart des soldes impayés ne sont pas des refus. Le client a réservé, comptait payer et a oublié. Une relance une semaine avant l'arrivée, puis une plus courte deux jours avant, suffit généralement à les régler. Le faire à la main, c'est vérifier chaque réservation, rédiger chaque message et penser à s'arrêter quand le client a payé. Une règle fait les trois, et pour tous les séjours concernés en même temps.

## Ce que fait une règle

Une **règle** choisit les réservations impayées qu'elle relance, puis envoie ses relances :

- **Relances aux clients.** Chaque étape a son propre moment, par exemple 7 jours et 2 jours avant l'arrivée. Chaque relance peut inclure un lien de paiement, pour que le client paie en un clic.
- **Résumé pour l'équipe.** Un message à votre propre équipe qui liste ce qui reste dû, pour que la réception puisse relancer par téléphone.
- **Un interrupteur.** Une règle est enregistrée **désactivée**. Activez-la quand elle vous convient, et elle commence à écrire aux clients selon son calendrier.

Quand vous créez une règle, elle démarre avec les deux relances aux clients et le résumé pour l'équipe déjà configurés. Vous pouvez la renommer, changer les jours, remplacer ses réglages dans leur ensemble ou la supprimer. Supprimer une règle la retire avec son calendrier, mais les messages déjà envoyés restent dans le journal.

## Testez avant la mise en service

Utilisez l'**aperçu** sur n'importe quelle règle avant de l'activer. L'aperçu lit Little Hotelier et montre ce que la règle ferait aujourd'hui : quelles réservations elle contacterait, dans quelle étape de relance tombe chacune et combien est dû. Il n'envoie rien et ne crée rien. Vous pouvez aussi prévisualiser des réglages non enregistrés, pour essayer une modification avant de la valider.

::prompt{label="Claude"}
Parmi les arrivées de cette semaine, lesquelles doivent encore de l'argent, et que leur enverrait aujourd'hui une règle de relance ?
::

Si l'aperçu liste une réservation inattendue, corrigez-la dans Little Hotelier avant d'activer la règle. Une fois activée, une règle écrit aux clients toute seule.

## Ce qui bloque une relance

Les relances font attention à ce qu'elles envoient :

- Une réservation **annulée** n'est jamais relancée.
- Une réservation **payée** n'est pas relancée.
- Une relance **déjà envoyée** pour une réservation n'est pas renvoyée.
- Une **relance unique** peut aussi être envoyée immédiatement, en dehors de son calendrier, pour une seule réservation. Elle est refusée pour une réservation annulée, payée ou déjà relancée.

Ces vérifications portent sur la réservation en direct, pas sur une copie : un client qui paie après l'aperçu n'est donc pas relancé par erreur.

## Lisez le journal

Le journal liste chaque relance, de la plus récente à la plus ancienne. Pour chacune, vous voyez :

- la réservation, et si le message est allé au client ou à l'équipe,
- s'il a été envoyé, a échoué ou a été ignoré, et la raison quand il n'a pas été envoyé,
- le montant encore dû au moment de l'envoi,
- si le lien de paiement qui l'accompagnait a été payé.

Consultez le journal après les premiers jours. Une série d'échecs indique généralement une adresse client qui rebondit, que vous pouvez corriger dans Little Hotelier avant l'étape suivante.

## Les relances et le reste de votre configuration

Les relances de paiement fonctionnent avec les autres outils qui lisent déjà vos réservations :

- Les **contrôles automatiques** signalent un solde impayé à l'arrivée, pour que la réception le voie même si la relance n'a pas atteint le client. Voir [les contrôles automatiques des réservations](/blog/hotel-front-desk-checklist-automation).
- Les **liens de paiement** sont le lien qu'une relance peut contenir. Créez-en un pour une réservation dans [les liens de paiement pour Little Hotelier](/blog/little-hotelier-payment-links).
- Les exécutions planifiées utilisent le même système de tâches que les autres automatisations, avec un journal et un email en cas d'échec.

## Bonnes pratiques

- Commencez par une règle pour un type de chambre ou un canal, et surveillez le journal pendant une semaine avant d'en ajouter d'autres.
- Gardez la première relance assez tôt pour que le client puisse encore payer avant l'arrivée.
- N'utilisez pas une relance pour un litige. Confiez-les à une personne.
- Relisez le résumé pour l'équipe chaque matin ; c'est le moyen le plus simple de repérer ce à quoi le client n'a pas répondu.

## En résumé

- Une règle de relance lit les réservations impayées de Little Hotelier et envoie les relances que vous définissez, les jours que vous choisissez.
- Les nouvelles règles démarrent avec deux relances aux clients (7 et 2 jours avant l'arrivée) et un résumé pour l'équipe, et elles démarrent désactivées.
- L'aperçu montre ce que ferait une règle sans rien envoyer ni créer.
- Les réservations annulées, payées et déjà relancées sont ignorées.
- Le journal montre chaque envoi, échec et omission, avec le montant dû.
