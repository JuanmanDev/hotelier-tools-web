---
title: "Demander à Expedia de vous payer chaque jour, automatiquement : fini de copier les ID de réservation dans Partner Central"
seoTitle: "Automatiser les demandes de paiement Expedia chaque jour"
description: "Fini les ID de réservation à copier dans Partner Central. Hotelier Tools demande chaque matin à Expedia de payer chaque séjour, sans aucun oubli."
date: 2026-12-03
category: invoicing
tags: [expedia, expedia collect, paiements, partner central, automatisation, auberge de jeunesse, tâches programmées]
keywords: [automatiser demande paiement expedia, expedia collect demande paiement automatique, copier id reservation expedia partner central, demande paiement expedia chaque jour, se faire payer par expedia automatiquement, paiements expedia collect hôtel auberge, arrêter demandes paiement expedia manuelles, automatisation paiement partner central]
feature: automated-checks
demoPath: /credentials/expedia-extranet/automatic-requests
cover: /images/blog/demo/en/expedia-collect-preview-run.webp
coverAlt: "Détails de l'exécution de la tâche Request Expedia Collect payments dans Hotelier Tools, marquée Success : en aperçu, 1 séjour serait demandé à Expedia (54,08 EUR) et 2 séjours refusés auparavant par Expedia sont laissés à une personne"
faq:
  - q: "Expedia me paie-t-il tous les jours si j'automatise les demandes ?"
    a: "Non. Ce qui tourne chaque jour, c'est la demande. Expedia règle ensuite chaque demande selon vos conditions de paiement, en général 30 jours plus tard, plus 2 à 8 jours bancaires. Demander chaque matin évite qu'un séjour attende des semaines ou soit oublié."
  - q: "Dois-je encore copier des ID de réservation dans Partner Central ?"
    a: "Pas pour les séjours Expedia Collect demandés depuis Hotelier Tools. La tâche programmée repère les séjours dont le client est parti, envoie la même demande Create Invoice que Partner Central et conserve le queue ID d'Expedia pour chacun."
  - q: "Peut-elle demander deux fois à Expedia pour le même séjour ?"
    a: "Non. Chaque séjour est réservé avant l'envoi, que la demande vienne d'une personne, de la tâche quotidienne ou du contrôle au départ. Les séjours refusés ou sans réponse d'Expedia sont laissés à l'examen d'une personne."
  - q: "Est-ce entièrement sans intervention ?"
    a: "Presque. L'outil ne se connecte jamais tout seul à Partner Central : une personne se connecte une fois, et la tâche Keep Expedia signed in maintient la session active. Si Expedia ferme la session, quelqu'un se reconnecte. Les séjours refusés demandent aussi une personne."
  - q: "Débite-t-il les cartes virtuelles Expedia ?"
    a: "Non. Les séjours réglés par carte virtuelle s'affichent comme Virtual card et sont ignorés. Débitez-les sur votre propre terminal à partir de la date d'arrivée."
  - q: "Hotelier Tools fait-il partie d'Expedia ou de Little Hotelier ?"
    a: "Non. Hotelier Tools est indépendant et n'est ni affilié à Expedia Group, SiteMinder ou Little Hotelier, ni approuvé par eux. Il fonctionne avec vos propres identifiants Little Hotelier et vos propres identifiants Partner Central."
---

Avec Expedia Collect, Expedia garde l'argent du client jusqu'à ce que vous le réclamiez. Pour la plupart des petits hôtels et auberges de jeunesse, c'est une corvée : ouvrir Partner Central, chercher une plage de dates, copier les ID de réservation, cocher les séjours, créer la facture, noter le queue ID. Si vous le faites tard, l'argent arrive tard. Si vous oubliez un séjour, Expedia ne le paie jamais. Hotelier Tools (bêta) fait ce tour pour vous chaque matin : il trouve les séjours terminés, demande à Expedia de les payer et conserve la trace de chaque réponse. Vous arrêtez de relancer Expedia et vous retrouvez vos clients.

Pour toute la mécanique (carte virtuelle, demande de paiement, paiements automatiques et limite des 365 jours), lisez [Expedia Collect : se faire payer par carte virtuelle ou demande de paiement](/blog/expedia-collect-payment-requests).

## La corvée dont vous pouvez vous passer

Demander un paiement Expedia Collect à la main ressemble à ceci, à chaque fois :

1. Connectez-vous à Partner Central et ouvrez **Payments > Request a payment from Expedia Group**.
2. Cherchez **By Date Range** (31 jours au maximum) ou collez jusqu'à 200 ID dans **By Reservation ID**.
3. Repérez quels séjours sont encore impayés et pas encore demandés, en comparant d'ordinaire avec votre liste Little Hotelier.
4. Cochez-les, vérifiez les montants et cliquez sur **Create Invoice**.
5. Copiez le **Transmission Queue ID** quelque part, pour suivre le paiement ensuite.

Rien de tout cela n'est compliqué. C'est juste facile à remettre à plus tard, et chaque semaine de retard décale d'autant le compte à rebours du paiement chez Expedia. Sur un mois chargé, il est aussi facile de rater une réservation parmi des dizaines.

## Avant et après

| | À la main dans Partner Central | Avec Hotelier Tools |
|---|---|---|
| Trouver les séjours à demander | Chercher les dates, comparer avec votre PMS | Chaque séjour Expedia affiche déjà son état de paiement |
| ID de réservation | Copiés et collés, 31 jours à la fois | Jamais copiés : la tâche les récupère |
| Quand cela arrive | Quand quelqu'un y pense | Chaque jour, par défaut à 09:30 |
| Demander deux fois par erreur | Possible | Bloqué : chaque séjour est réservé une fois |
| Queue ID et réponses | Dans un carnet ou un tableur | Enregistrés sur chaque séjour, avec qui a demandé |
| Séjours oubliés | Perdus après 365 jours | Affichés en **To request** jusqu'à ce qu'on s'en occupe |

L'argent n'arrive pas plus vite que ne le prévoient les conditions d'Expedia, en général 30 jours après chaque demande. Ce qui change, c'est que chaque demande part le lendemain du départ au lieu d'attendre que quelqu'un trouve le temps.

## Comment cela fonctionne dans Hotelier Tools

### 1. Connectez Partner Central une fois

Sur **Credentials > Expedia Partner Central** (`/credentials/expedia-extranet`), vous vous connectez avec votre identifiant Partner Central, ou mieux, avec un utilisateur Partner Central distinct que vous invitez pour Hotelier Tools. Expedia peut envoyer un code par e-mail la première fois ; vous le saisissez. À partir de là, la tâche **Keep Expedia signed in** maintient la session active toutes les 20 minutes.

La même page liste chaque séjour Expedia dont le départ tombe dans les dates choisies, avec l'état de son paiement : **To request**, **Requested**, **Refused by Expedia**, **Reconciled by Expedia**, **Paid by Expedia**, **Virtual card** et d'autres.

::screenshot{src="/images/blog/demo/en/expedia-collect-payments-states.webp" alt="Carte Expedia Collect payments dans Hotelier Tools : pastilles All 7, To request 2 (€224.08), Refused by Expedia 1, Check in Partner Central 1, Requested 1, Reconciled by Expedia 1 et Cancelled 1, et sept séjours de démo avec montant, état, qui a demandé et queue ID Expedia" caption="Chaque séjour Expedia et où en est son argent. Aucun ID de réservation à copier : les séjours à demander sont déjà marqués." path="/credentials/expedia-extranet"}
::

### 2. Activez la demande quotidienne

Sur **Automatic Expedia payment requests** (`/credentials/expedia-extranet/automatic-requests`), appuyez sur **Every day at 09:30**. Cela crée la tâche programmée **Request Expedia Collect payments**. Elle démarre en **Preview** (aperçu) : chaque exécution écrit quels séjours elle demanderait sans rien envoyer, pour vous laisser vérifier quelques matins d'abord. Quand la liste vous paraît bonne, passez **What a run does** sur **Request: ask Expedia to pay**.

Les valeurs par défaut conviennent à la plupart des établissements : demander dès que le départ date d'1 jour, remonter sur 30 jours, et envoyer 20 séjours au maximum par exécution. Vous pouvez aussi plafonner le montant par séjour, afin qu'un montant inhabituellement élevé attende une personne.

::screenshot{src="/images/blog/demo/en/expedia-collect-preview-run.webp" alt="Détails de l'exécution de la tâche Request Expedia Collect payments, marquée Success : Preview, nothing sent: 1 stay would be requested from Expedia (54.08 EUR). 2 stays Expedia refused or did not answer before are left for a person" caption="En aperçu, l'exécution de chaque matin liste ce qu'elle demanderait. Passez-la sur Request quand vous faites confiance à la liste." path="/credentials/expedia-extranet/automatic-requests"}
::

### 3. Ou demandez au départ du client

Si vous utilisez déjà les contrôles **When they leave**, leur contrôle **Expedia Collect payment** peut envoyer la demande au moment du check-out. Les deux peuvent être actifs en même temps : un séjour n'est jamais réservé qu'une seule fois.

::screenshot{src="/images/blog/demo/en/expedia-collect-checkout-check.webp" alt="Page des contrôles When they leave avec le contrôle Expedia Collect payment, qui signale un montant pas encore demandé et, avec son correctif actif, demande une fois par séjour à Expedia" caption="Le contrôle au départ peut demander à Expedia chaque séjour quand le client part." path="/automated-checks/moment/at_checkout"}
::

### 4. Ne regardez que les exceptions

**Expedia payments** (`/automated-checks/expedia-payments`) garde chaque demande : qui a demandé (une personne, la tâche quotidienne, le contrôle au départ, l'assistant ou l'API), le queue ID et la réponse d'Expedia. La plupart des jours, il n'y a rien à faire. Quand Expedia refuse un séjour, par exemple parce que le montant ne correspond pas, il apparaît ici avec la raison et un bouton **Ask again**.

::screenshot{src="/images/blog/demo/en/expedia-collect-payments-history.webp" alt="Page d'historique Expedia payments avec filtres, pastilles Requested 12, Refused by Expedia 1 et Check in Partner Central 1, un bouton Ask again et la liste des demandes avec qui a demandé et la réponse d'Expedia" caption="Le registre de chaque demande. Vous ne l'ouvrez que pour les quelques séjours qu'Expedia a refusés ou laissés sans réponse." path="/automated-checks/expedia-payments"}
::

## Ce que vous récupérez

- **Du temps.** Plus de session hebdomadaire dans Partner Central, plus d'ID copiés, plus de tableur de queue ID.
- **L'argent que vous auriez manqué.** Un séjour que personne n'a demandé reste visible en **To request**, au lieu d'expirer en silence au bout de 365 jours.
- **Une trésorerie plus régulière.** Les demandes partent chaque jour, les paiements d'Expedia arrivent donc étalés sur le mois au lieu d'un gros versement tardif.
- **La tranquillité d'esprit.** Chaque demande a un responsable, un queue ID et une réponse à montrer à votre comptable.
- **De l'attention pour les clients.** La réception passe son temps sur les arrivées et les messages, pas sur un extranet.

## Ce qu'il ne fait pas

Être honnête sur les limites compte plus que la promesse :

- **Bêta.** Les demandes de paiement Expedia sont sorties en novembre 2026.
- **Il ne se connecte jamais tout seul.** Si Expedia ferme la session, une personne se reconnecte avant que la demande suivante puisse partir.
- **Il ne débite jamais les cartes virtuelles.** Ces séjours sont marqués **Virtual card** ; débitez-les sur votre terminal.
- **Il ne redemande jamais de lui-même** un séjour qu'Expedia a refusé ou laissé sans réponse. Une personne vérifie d'abord Partner Central, car demander deux fois pourrait vouloir dire être payé deux fois.
- **Il utilise votre propre utilisateur Partner Central.** Les conditions partenaires d'Expedia restreignent l'accès automatisé à Partner Central ; Hotelier Tools agit donc uniquement comme l'utilisateur avec lequel vous vous connectez, et rien n'est partagé entre établissements.

## Expedia n'en est qu'une partie

Les demandes de paiement ne sont qu'une des tâches qu'Hotelier Tools retire du bureau d'un petit hôtel ou d'une auberge sur Little Hotelier. Le même tableau de bord fait aussi ceci :

- **Surveille les réservations Expedia et Booking.com** et avertit quand l'une manque dans Little Hotelier. Voir [les réservations OTA absentes de Little Hotelier](/blog/ota-bookings-missing-little-hotelier).
- **Rassemble les messages clients Expedia** dans une seule boîte de réception avec WhatsApp, Booking.com et l'e-mail. Voir [les messages clients Expedia](/blog/expedia-guest-messages).
- **Contrôle chaque réservation** à cinq moments du séjour : chambre, paiement, pièce d'identité et adresse. Voir [les contrôles automatiques](/blog/automated-checks-little-hotelier-reservations).
- **Émet les factures au départ** et les garde prêtes pour votre comptable. Voir la [page Facturation](/tools/bot/invoicing).
- **Rédige des réponses aux clients avec l'IA**, que vous approuvez avant l'envoi. Voir la [page Boîte de réception clients](/tools/bot/guest-inbox).

La liste complète est sur [ce que peut faire Hotelier Tools](/what-hotelier-tools-can-do). Le tableau de bord est gratuit pour tous les hôtels jusqu'au début de la facturation, le 10 janvier 2027.

::demo-cta{path="/credentials/expedia-extranet/automatic-requests"}
::

::callout{type="info" title="Outil indépendant"}
Hotelier Tools n'est ni affilié à Expedia Group, SiteMinder ou Little Hotelier, ni approuvé par eux. Il se connecte avec les identifiants Little Hotelier de votre hôtel et vos propres identifiants Expedia Partner Central.
::

## Résumé

- L'argent Expedia Collect n'est versé qu'une fois que vous le demandez, séjour par séjour.
- Hotelier Tools demande chaque matin à Expedia les séjours dont le client est parti, sans ID de réservation à copier.
- Il démarre en aperçu, ne demande jamais deux fois, ne débite jamais les cartes virtuelles et ne se connecte jamais tout seul.
- Expedia paie toujours selon ses propres conditions, en général 30 jours après chaque demande ; la différence est qu'aucune demande n'est tardive ni oubliée.
- Vous ne regardez que les quelques séjours refusés par Expedia, et passez le reste du temps avec vos clients.
