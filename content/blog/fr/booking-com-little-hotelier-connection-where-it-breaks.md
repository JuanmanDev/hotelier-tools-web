---
title: "Booking.com et Little Hotelier : où la connexion casse, et comment Hotelier Tools la vérifie pour vous"
seoTitle: "Booking.com et Little Hotelier : problèmes de connexion"
description: "Réservations, restrictions, messages et paiements circulent entre Booking.com et Little Hotelier. Où ça casse, et comment Hotelier Tools vérifie chaque maillon."
date: 2026-11-26
category: operations
tags: [booking.com, little hotelier, channel manager, synchronisation, surréservation, automated checks, exploitation]
keywords: [connexion booking.com little hotelier, synchronisation little hotelier booking.com, booking.com ne se synchronise pas little hotelier, problèmes channel manager booking.com, problèmes little hotelier booking.com, surréservation booking.com little hotelier, synchronisation disponibilités booking.com hôtel, contrôle channel manager hôtel]
feature: automated-checks
demoPath: /automated-checks/issues
cover: /images/blog/demo/en/ota-missing-calendar-double-booked.webp
coverAlt: "Calendrier dans Hotelier Tools montrant une chambre réservée deux fois après qu'une réservation Booking.com n'a pas atteint à temps le calendrier de Little Hotelier"
faq:
  - q: "Qu'est-ce qui relie Booking.com à Little Hotelier ?"
    a: "Little Hotelier joue le rôle de channel manager. Les réservations arrivent de Booking.com, et les disponibilités, les tarifs et les restrictions partent vers lui. Les messages des clients et les paiements empruntent leurs propres circuits, c'est pourquoi un maillon peut fonctionner pendant qu'un autre échoue."
  - q: "Quelle est la panne de connexion la plus fréquente ?"
    a: "Une réservation qui arrive en retard ou pas du tout. La chambre reste alors en vente ailleurs, et le premier signe est une surréservation ou un client devant la porte. Vérifiez la réservation dans Booking.com le jour même où elle a été faite."
  - q: "Hotelier Tools peut-il me prévenir quand une réservation Booking.com disparaît ?"
    a: "Oui. Les automated checks et l'alerte de réservation manquante comparent ce que montrent les canaux avec ce qui figure dans Little Hotelier, de sorte qu'un écart est signalé au lieu d'être découvert à l'arrivée. L'alerte vaut ce que vaut la fenêtre de contrôle que vous définissez : révisez-la chaque semaine."
  - q: "Hotelier Tools modifie-t-il mes disponibilités Booking.com ?"
    a: "Les restrictions comme stop sell, CTA et CTD sont définies dans Little Hotelier, puis atteignent Booking.com par cette connexion. Hotelier Tools peut vous montrer la politique de restrictions et ce que contient chaque canal, afin que vous voyiez quand ils divergent. Vérifiez toute modification automatique avant de vous y fier."
  - q: "Hotelier Tools est-il un produit officiel de Booking.com ou de Little Hotelier ?"
    a: "Non. Hotelier Tools est un outil indépendant qui utilise votre propre identifiant Little Hotelier. Il n'est ni affilié à Booking.com ou SiteMinder, ni approuvé par eux, et il ne remplace pas la connexion aux canaux."
---

La plupart des hôtels voient Booking.com comme une seule chose : une page où apparaissent les réservations. En pratique, c'est une chaîne. Little Hotelier se trouve au milieu en tant que channel manager, et quatre flux différents parcourent cette chaîne : les réservations qui arrivent, les disponibilités et les tarifs qui partent, les messages des clients qui circulent dans les deux sens, et l'argent qui bouge selon son propre calendrier. Chaque maillon peut tomber en panne sans prévenir, et la panne se voit généralement à la réception. Cet article suit cette chaîne, montre où elle casse et explique ce que Hotelier Tools vérifie pour que vous trouviez l'écart avant un client.

Pour le cas détaillé d'une réservation qui n'est jamais arrivée, lisez [Réservation Booking.com ou Expedia absente de Little Hotelier](/blog/ota-bookings-missing-little-hotelier). Pour les règles de restriction, lisez [CTA, CTD, séjour minimum et stop sell](/blog/little-hotelier-cta-ctd-stop-sell).

## Les quatre flux

| Flux | Sens | Ce qui se passe mal | Ce que cela vous coûte |
|---|---|---|---|
| Réservations | Booking.com vers Little Hotelier | Réservation tardive, manquante ou en double | Surréservation, un client sans chambre ou une chambre vendue deux fois |
| Disponibilités, tarifs, restrictions | Little Hotelier vers Booking.com | Stop sell ou date fermée non mis à jour, ou tarif différent | Une vente non souhaitée, ou une vente perdue |
| Messages des clients | Dans les deux sens, souvent via l'extranet | Message vu tard ou traité au mauvais endroit | Clients mécontents, questions d'arrivée restées sans réponse |
| Argent | Booking.com vers l'hôtel, selon son propre calendrier | Carte refusée ou frais de non-présentation non encaissés | Nuits impayées, temps perdu à relancer |

Chaque ligne a ses propres signaux d'alerte. Ce tableau est la première chose à consulter quand quelque chose semble anormal.

## Où la chaîne casse en pratique

**Une réservation arrive en retard.** La chambre reste en vente quelques minutes après que le client a payé. Si un autre canal la réserve pendant ce laps de temps, vous avez une double réservation. La solution consiste à vérifier les nouvelles réservations dans le calendrier le jour même, pas en fin de semaine.

**Une restriction n'atteint pas le canal.** Vous fermez une date dans Little Hotelier, mais Booking.com la vend encore. Ou l'inverse : vous avez rouvert une nuit et le canal ne l'a jamais reçu. Dans les deux cas, le calendrier et le canal ne concordent pas, et seul un client le remarque.

**Deux systèmes modifient la même chambre.** Un tarif modifié dans l'extranet de Booking.com, puis modifié de nouveau dans Little Hotelier. La dernière écriture l'emporte, et ce n'est peut-être pas celle que vous vouliez. Choisissez un seul endroit pour modifier les prix et les restrictions, et considérez l'autre comme une simple vue.

**Les messages restent dans l'extranet.** Un client écrit sur Booking.com à propos d'une arrivée tardive. Personne à la réception ne le voit, car le message se trouve dans un écran que la réception n'ouvre pas. Un message qui attend un jour devient une réclamation.

**La carte échoue, ou le client ne se présente pas.** Une réservation Booking.com avec une carte invalide ou une non-présentation demande une réponse différente d'un séjour normal : un prélèvement, une note ou une annulation, selon la politique. [Carte invalide ou non-présentation sur Booking.com : que faire](/blog/booking-com-invalid-card-no-show) détaille les étapes.

## Pourquoi cela se reproduit

La chaîne a quatre responsables : Booking.com, SiteMinder (qui gère la connexion aux canaux derrière Little Hotelier), Little Hotelier, et vous. Aucun ne voit l'ensemble du tableau, donc personne ne surveille l'écart. La connexion fonctionne aussi mieux avec un rythme régulier. Si un mot de passe change, qu'une connexion est ré-autorisée ou qu'un abonnement est suspendu, les flux s'arrêtent discrètement.

::screenshot{src="/images/blog/demo/en/ota-missing-checks-issues.webp" alt="Liste des problèmes d'Automated checks dans Hotelier Tools signalant une réservation présente sur un canal mais absente de Little Hotelier" caption="Un écart entre le canal et Little Hotelier apparaît comme un problème, avec la réservation et le canal nommés, donc il n'est pas découvert à l'arrivée." path="/automated-checks/issues"}
::

## Ce que Hotelier Tools vérifie pour vous

Hotelier Tools ne remplace pas la connexion. Il surveille les résultats de la connexion, depuis un second point de vue :

- **Réservations manquantes.** Le contrôle des OTA compare ce que Booking.com affiche avec ce qui figure dans Little Hotelier, et déclenche une alerte en cas d'écart. Voir [le guide des automated checks](/blog/automated-checks-little-hotelier-reservations).
- **Doubles réservations.** Le contrôle du calendrier montre où deux séjours se chevauchent sur une même chambre, afin que vous voyiez le conflit le jour même.
- **Restrictions.** Les politiques de restrictions vous permettent de voir à quoi sont réglés stop sell, CTA et CTD, pour les comparer avec ce que contient chaque canal. Lisez [le guide des restrictions](/blog/little-hotelier-cta-ctd-stop-sell) pour le fonctionnement de chacun.
- **Messages.** Les messages Booking.com se lisent dans la même boîte de réception que WhatsApp et l'e-mail, ce qui permet à la réception de les voir sans ouvrir l'extranet. Voir [comment gérer les messages des clients Booking.com](/blog/booking-com-guest-messages).
- **Argent.** La vue des commissions montre ce que Booking.com retient, pour que le net attendu corresponde au net reçu. Voir [quelle commission prend Booking.com](/blog/booking-com-commission).

::screenshot{src="/images/blog/demo/en/ota-missing-calendar-double-booked.webp" alt="Calendrier des réservations dans Hotelier Tools avec une chambre affichée deux fois la même nuit, signalée comme double réservation" caption="Une double réservation est visible dans le calendrier le jour même où elle se produit, et non à l'arrivée." path="/reservations/calendar"}
::

## Une routine quotidienne de cinq minutes

1. **Ouvrez la liste des problèmes.** Traitez tout problème d'OTA ou de calendrier des dernières 24 heures.
2. **Vérifiez les nouvelles réservations.** Confirmez que chacune de Booking.com existe dans Little Hotelier avec les mêmes dates et la même chambre.
3. **Jetez un œil au calendrier.** Cherchez toute chambre ayant deux réservations la même nuit.
4. **Lisez les messages Booking.com.** Répondez, ou faites en sorte que la réception les prenne en charge avant la prochaine arrivée.
5. **Notez toute erreur de connexion.** Une connexion échouée ou suspendue est transmise le jour même au responsable du compte.

## Ce qu'il ne faut pas faire

- Ne modifiez pas le même prix ou la même restriction à deux endroits.
- Ne présumez pas que le canal a raison parce qu'il a l'air sûr de lui ; vérifiez le calendrier.
- N'annulez pas une réservation Booking.com pour résoudre un problème de synchronisation avant d'avoir confirmé qu'il s'agit d'un doublon.
- Ne partagez pas un identifiant pour faciliter la résolution de la connexion. Utilisez les identifiants d'équipe et les rôles décrits dans [rôles et autorisations de l'équipe](/blog/team-roles-permissions-little-hotelier).

## Résumé

- Le lien avec Booking.com se compose de quatre flux, pas d'un seul : réservations, restrictions, messages et argent.
- Chaque flux peut tomber en panne discrètement, et le premier signe apparaît généralement à la réception.
- Little Hotelier reste le channel manager ; Hotelier Tools vérifie les résultats depuis un second point de vue.
- Une routine quotidienne de cinq minutes détecte la plupart des écarts avant l'arrivée d'un client.

Guides associés : [réservations OTA manquantes](/blog/ota-bookings-missing-little-hotelier), [restrictions et stop sell](/blog/little-hotelier-cta-ctd-stop-sell) et [automated checks](/blog/automated-checks-little-hotelier-reservations).
