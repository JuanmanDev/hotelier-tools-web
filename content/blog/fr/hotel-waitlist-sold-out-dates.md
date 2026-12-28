---
title: "Liste d'attente d'hôtel avec Little Hotelier : comment la gérer quand vous affichez complet"
seoTitle: "Liste d'attente d'hôtel complet : comment la gérer"
description: "Que faire des clients qui veulent des dates complètes : un tableur, un contrôle automatique toutes les 3 heures et une page où ils s'inscrivent seuls."
date: 2026-10-03
updated: 2026-12-28
category: guests
tags: [liste d'attente, annulations, réservation directe, little hotelier, disponibilité]
keywords: [liste d'attente hôtel, sur liste d'attente hôtel signification, liste d'attente hôtel complet, liste d'attente annulation hôtel, liste d'attente little hotelier, formulaire liste d'attente hôtel, combler annulations hôtel]
feature: waitlist
demoPath: /availability-watch
cover: /images/blog/demo/en/availability-queue-history.webp
coverAlt: "Page d'historique de la liste d'attente dans Hotelier Tools : compteurs pour les demandes satisfaites, expirées, annulées et avec un message, et trois entrées clôturées en dessous ; pour la première, Pierre Dubois, une chambre s'est libérée et a été annoncée, avec un bouton Ce qui a été envoyé"
faq:
  - q: "Little Hotelier dispose-t-il d'une liste d'attente ?"
    a: "Nous n'en avons pas trouvé : une recherche de « waitlist » dans le centre d'aide de Little Hotelier n'a renvoyé aucun article en octobre 2026. Vous pouvez en tenir une dans un tableur ou utiliser un outil qui surveille la disponibilité pour vous."
  - q: "S'inscrire sur la liste d'attente d'un hôtel réserve-t-il une chambre ?"
    a: "Non. Être sur liste d'attente signifie que l'hôtel vous préviendra si une chambre se libère pour vos dates. Rien n'est réservé et vous ne payez rien tant que vous n'avez pas réellement réservé."
  - q: "En combien de temps les clients sur liste d'attente sont-ils prévenus qu'une chambre est libre ?"
    a: "Avec un tableur, dès que quelqu'un voit l'annulation et consulte la liste. Avec la liste d'attente d'Hotelier Tools, lors de la vérification suivante : toutes les 3 heures par défaut. Vous pouvez réduire cet intervalle jusqu'à toutes les 20 minutes."
  - q: "Les clients peuvent-ils s'inscrire eux-mêmes sur la liste d'attente ?"
    a: "Oui, grâce à la page publique de liste d'attente d'Hotelier Tools. Elle reste désactivée tant que vous ne l'ouvrez pas, demande le consentement et, par défaut, impose aux clients de confirmer leur adresse e-mail avant de rejoindre la liste. Si les dates sont déjà réservables sur votre site, elle propose de réserver au lieu d'attendre."
  - q: "Que se passe-t-il si seulement une partie des chambres se libère ?"
    a: "Par défaut, seul l'établissement est prévenu, une seule fois, afin que vous puissiez appeler le client et trouver une solution. La demande reste sur la liste tant que toutes les chambres demandées ne sont pas libres."
  - q: "Un formulaire de liste d'attente est-il autorisé par le RGPD ?"
    a: "Il peut l'être, à condition que les clients donnent leur accord et que vous n'utilisiez leurs coordonnées que pour ce séjour. Le formulaire d'Hotelier Tools impose une case de consentement, affiche une notice de confidentialité générée à partir des informations de votre établissement et supprime les coordonnées des entrées clôturées après 90 jours."
---

Si votre hôtel ou votre chambre d'hôtes utilise Little Hotelier et que vous affichez complet, votre liste d'attente rassemble les clients qui souhaitent ces nuits et qui auront de vos nouvelles si une chambre se libère. Vous pouvez la tenir dans un tableur, avec les alertes d'annulation de Little Hotelier, ou laisser Hotelier Tools vérifier votre disponibilité toutes les 3 heures et envoyer un message au client dès que toutes les nuits demandées sont libres.

Vous cherchez quoi répondre en août, à Pâques ou lors d'un week-end prolongé ? C'est dans [le guide de haute saison, avec des réponses prêtes à copier](/blog/hotel-waitlist-august-easter-long-weekends). Voici la méthode complète.

## Que signifie « sur liste d'attente » dans un hôtel ?

Cela signifie que vous avez demandé des dates complètes et que l'hôtel vous contactera si une chambre se libère. Rien n'est réservé et rien n'est payé. Quand le message arrive, la chambre revient à celui qui réserve en premier : un bon message de liste d'attente inclut donc un lien pour réserver ces dates.

## Pourquoi tenir une liste d'attente quand Booking.com affiche complet ?

- **Les annulations se revendent vite.** Une chambre annulée est remise en vente sur tous les canaux en même temps, et un client passant par une OTA peut la réserver avant que vous ne vous souveniez de qui l'avait demandée.
- **Le client qui vous a appelé peut réserver sur votre site**, sans la commission de l'OTA ([ce que prélève Booking.com](/blog/booking-com-commission)).
- **Elle montre la demande.** Une liste des nuits que les gens voulaient sans pouvoir les obtenir est utile quand vous fixez les tarifs de l'an prochain.

Little Hotelier ne semble pas avoir de liste d'attente intégrée : une recherche de « waitlist » dans son centre d'aide n'a renvoyé aucun article en octobre 2026. Vous en tenez donc une vous-même, à la main ou avec un outil.

## La méthode manuelle : un tableur et des alertes d'annulation

### 1. Préparer la feuille

Une ligne par demande, avec ces colonnes :

| Colonne | Exemple |
|---|---|
| Demande faite le | 3 mars |
| Nom et contact | Ana, ana@example.com, +34 600 000 000 |
| Arrivée et départ | 14–16 mai |
| Chambres et type | 1 double |
| Flexible ? | ±1 jour |
| Accepte d'être contacté | Oui, par e-mail |
| Statut | Proposé le 11 mai, 10 h 05 |

### 2. Recevoir une alerte quand une chambre se libère

- **Application mobile Little Hotelier :** appuyez sur la roue dentée des paramètres, puis sur **Notification settings**, et activez les notifications **Reservations** (elles incluent les annulations), en notification push ou par e-mail ([centre d'aide Little Hotelier](https://helpcentre.littlehotelier.com/en/articles/12055494-notifications-in-the-little-hotelier-mobile-app)).
- **Application Booking.com Pulse :** alertes en temps réel pour les nouvelles réservations et les annulations ([Aide Partenaires](https://partner.booking.com/en-us/help/first-steps/online-bookable/using-pulse-app)).

### 3. Quand une annulation arrive

1. Filtrez la feuille selon les dates libérées.
2. Vérifiez dans Little Hotelier que **chaque nuit** du séjour demandé est libre. Un client qui veut trois nuits a besoin des trois.
3. Écrivez au premier candidat correspondant avec votre lien de réservation directe et une heure limite, par exemple : « Je vous la propose en premier jusqu'à 12 h 00 ; elle n'est pas bloquée, quelqu'un d'autre pourrait donc la réserver sur le site avant vous ».
4. Pas de réponse à l'heure dite ? Passez à la personne suivante.
5. Mettez le statut à jour. Supprimez les lignes une fois les dates passées.

Le point faible, c'est l'humain. Quelqu'un doit voir l'alerte, ouvrir le tableur et vérifier chaque nuit à la main, et les annulations n'attendent pas les horaires de bureau.

## À qui proposer en premier, et faut-il bloquer la chambre ?

Choisissez une règle et écrivez-la en haut de la feuille :

- **Premier arrivé, premier servi.** Simple et facile à expliquer.
- **Meilleure correspondance en premier.** Une correspondance exacte, ou le séjour le plus long, passe en premier.
- **Tout le monde en même temps.** Écrivez à tous les candidats correspondants ; le premier qui réserve l'emporte. C'est le plus rapide, mais certains clients seront déçus.

La liste automatique d'Hotelier Tools fonctionne selon la troisième méthode : elle prévient toutes les personnes qui correspondent lors d'une même vérification. Si vous voulez respecter un ordre, faites-vous prévenir uniquement vous et appelez vous-même les clients (l'étape 3 ci-dessous montre comment faire).

**Bloquer la chambre** est une promesse que vous devez tenir sur tous les canaux. Si vous voulez la réserver pendant une heure, saisissez une réservation provisoire dans Little Hotelier afin que votre channel manager cesse de la vendre, puis envoyez un lien de paiement pour cette réservation. Avec Little Hotelier Pay, **Send Payment Request** permet de le faire ([demandes de paiement](https://helpcentre.littlehotelier.com/en/articles/8673558-little-hotelier-pay-payment-requests)). Si vous ne bloquez pas les chambres, dites-le clairement : « rien n'est bloqué tant que vous n'avez pas réservé ». Fermer des nuits sur tous les canaux relève d'un autre outil, expliqué dans [CTA, CTD, séjour minimum et stop sell](/blog/little-hotelier-cta-ctd-stop-sell).

## La méthode automatique : laisser Hotelier Tools surveiller Little Hotelier

La **File de disponibilité** dans Hotelier Tools (`/availability-watch`, bêta) tient la liste et s'occupe des vérifications. Une tâche planifiée contrôle toute la file dans Little Hotelier toutes les 3 heures, nuit comprise. Quand elle trouve toutes les chambres demandées libres sur chaque nuit, le client, vous ou vous deux recevez un message par e-mail ou WhatsApp. Rien n'est réservé ni bloqué, et le message le précise.

1. Ouvrez **File de disponibilité** et allez dans **Ajouter un séjour à surveiller**.
2. Choisissez la première et la dernière **nuit**. Indiquez **Chambres nécessaires** (sur chaque nuit) et **Types de chambre** ; laissez les types vides si n'importe quelle chambre convient. Pour un groupe mixte, cochez **Nombres différents par type de chambre**.
3. Sous **Prévenir le client**, choisissez les **Canaux** et saisissez son adresse e-mail ou son numéro de téléphone avec l'indicatif pays. Sous **Prévenir l'établissement**, ajoutez le vôtre, ou laissez l'e-mail vide pour utiliser l'adresse de votre compte. Vous préférez appeler les clients et garder votre propre ordre ? Laissez les canaux du client vides : le champ indiquera **Ne pas prévenir le client** et vous serez seul averti.
4. Choisissez quand chacun est prévenu : **Tout ce qui a été demandé est libre** (clôture la demande), **Certaines chambres se sont libérées, mais pas toutes** (par défaut uniquement l'établissement) ou **Sur le point d'expirer sans rien trouvé** (le séjour commence dans moins de 48 heures ; là encore uniquement l'établissement par défaut).
5. Cliquez sur **Ajouter à la file**.
6. Regardez la carte **Vérifications de la file**. Sur les comptes connectés à Little Hotelier, la tâche est créée automatiquement, toutes les 3 heures : elle affichera donc normalement **Active**. Si elle indique **Pas encore configurée**, cliquez sur **Vérifier toutes les 3 heures**. **Modifier** vous permet de choisir une autre fréquence, jusqu'à toutes les 20 minutes.

::screenshot{src="/images/blog/demo/en/availability-queue-requests.webp" alt="Page File de disponibilité : le bouton Ajouter à la file, la carte Page publique de liste d'attente marquée ouverte avec son adresse, et Dans la file avec trois entrées actives : Tom Walker, une chambre de n'importe quel type ; Lena Fischer, une Doble Superior ; et une agence exemple demandant trois Doble Estándar et une Familiar 4 pax" caption="Chaque demande est une entrée avec ses nuits, ses chambres et les canaux à utiliser." path="/availability-watch"}
::

Le bouton **Vérifier la file maintenant** lance immédiatement la même vérification. Attention : ce n'est pas un test à blanc, il envoie de vrais messages.

### Un exemple chiffré

L'Hostal Mirador (inventé, comme tous les noms de cet exemple) est complet pour le week-end du 14 au 16 mai 2027. Deux personnes sont sur la liste :

- **Marta Gil** veut une double pour les nuits du vendredi 14 et du samedi 15.
- **Pablo Rey** veut une double pour trois nuits : jeudi 13, vendredi 14 et samedi 15.

Le mardi 11 à 9 h 10, quelqu'un annule une double pour le vendredi et le samedi. Lors de la vérification suivante, trois heures plus tard au maximum, voici ce qui se passe :

1. Marta reçoit un e-mail, « Une chambre est libre pour vos dates », avec un bouton **Réserver maintenant** et ses dates préremplies. Sa demande se clôture.
2. Pablo ne reçoit rien, car le jeudi reste complet. Si **Proposer des dates proches** est activé et qu'il l'a accepté, on peut lui proposer du vendredi au dimanche.
3. Vous recevez la copie destinée à l'établissement.

Si Marta réserve deux nuits sur votre site à 85 €, cela fait 170 € réservés en direct. Avec une OTA facturant 15 %, à titre d'exemple, la commission sur le même séjour aurait été de 25,50 €. Et si Marta était chez le dentiste et a manqué l'e-mail, la chambre reste en vente : n'importe qui peut la prendre.

### Ce qu'il faut savoir avant de s'y fier

- **C'est la nuit la plus chargée qui décide.** Un séjour n'est considéré comme libre que si chaque nuit dispose des chambres demandées. Une nuit sans données compte comme complète, jamais comme libre.
- **Les fermetures à l'arrivée et au départ comptent.** Si le jour d'arrivée est fermé à l'arrivée, ou le jour de départ fermé au départ, le séjour est considéré comme non vendable.
- **Le tarif et Close Channels ne comptent pas.** La vérification ne regarde ni si la nuit a un tarif, ni la case **Close Channels** de Little Hotelier. Si vous avez fermé une nuit uniquement de cette façon et qu'une chambre reste invendue, le message peut partir. N'ajoutez personne pour ces nuits sans lire d'abord l'étape de préparation ci-dessous.
- **Le séjour minimum n'est pas vérifié pour le séjour exact.** Si quelqu'un attend une seule nuit alors que votre tarif en exige deux, le message peut partir et votre site l'empêchera de réserver. Retirez le minimum pour cette nuit dans Little Hotelier, ou saisissez le séjour avec les nuits que vous vendez réellement.
- **Le lien de réservation nécessite votre page de réservation directe.** Sans elle, l'e-mail part sans bouton.
- **Un seul message par séjour demandé.** Une fois envoyé, la demande se clôture. Si le client manque la chambre, il faut le réinscrire. **Historique** (`/availability-watch/history`) conserve le texte exact envoyé, ce qui aide quand un client répond.
- **Personne ne s'inscrit deux fois pour les mêmes dates.** Le contrôle se fait sur l'adresse e-mail ou le numéro de téléphone.
- **Les messages WhatsApp** partent depuis le numéro WhatsApp que vous avez connecté (voir [WhatsApp avec Little Hotelier](/blog/whatsapp-little-hotelier)). S'il n'y en a pas, seul l'e-mail est envoyé.
- **Pas de tâche, pas de vérification.** Si quelqu'un met en pause ou supprime la tâche, la liste reste figée et personne ne la réactive à votre place.

En haute saison, trois heures peuvent sembler longues. Une chambre libérée à 9 h 10 peut attendre jusqu'à presque 12 h 10, et d'ici là quelqu'un d'autre l'aura peut-être réservée. Vérifiez plus souvent, ou appelez vous-même si le séjour est pour demain. Le texte lu par le client continuera d'indiquer « toutes les 3 heures », car il est fixe.

Toutes les demandes ne concernent pas une nuit complète. Un client peut demander des dates que vous n'avez pas encore ouvertes, ou une agence peut vouloir plus de chambres que vous n'en avez. La même file gère les deux cas, mais les dates non ouvertes demandent une étape préalable : les marquer fermées à l'arrivée dans Little Hotelier. Tout est expliqué dans [comment gérer une file de demandes de disponibilité](/blog/hotel-availability-requests-queue).

### Proposer des dates proches ou une autre chambre

Souvent, une seule nuit pose problème. Sous **Dates et chambres proches** (`/availability-watch/settings`), deux options existent, toutes deux désactivées par défaut :

- **Proposer des dates proches.** L'outil cherche des séjours réservables qui partagent au moins une nuit avec celui demandé. Vous réglez **Jours avant l'arrivée** et **Jours après le départ**, de 0 à 7 ; les deux sont réglés sur 1 par défaut. Il propose trois options au maximum.
- **Proposer d'autres types de chambre.** Si la demande précise un type de chambre, l'outil en cherche un autre libre aux mêmes nuits et pouvant accueillir le même nombre de personnes.

Ici, le contrôle est plus strict : il vérifie bien les séjours minimum et maximum. Chaque suggestion n'est envoyée qu'une fois et ne clôture pas la demande ; le client reste donc en attente de ce qu'il voulait. Par défaut, elles vous sont envoyées ; le client ne les reçoit que s'il l'a accepté sur la page publique ou si vous le cochez sous **Le prévenir quand**.

### Comment la liste d'attente influence vos prix

Chaque groupe en attente pour une nuit augmente de 3 % la recommandation tarifaire de cette nuit, jusqu'à 12 % par nuit, dans la tarification dynamique d'Hotelier Tools (alpha). Une liste d'attente bien remplie est un signal de demande, et la recommandation en tient compte. Cela reste une recommandation : le pilote automatique est désactivé par défaut ([tarification dynamique pour les petits hôtels](/blog/dynamic-pricing-little-hotelier)).

::demo-cta{path="/availability-watch"}
::

## Laisser les clients s'inscrire depuis votre site : la page publique de liste d'attente

Au lieu de saisir chaque demande vous-même, laissez les clients s'inscrire seuls. La **Page publique** de la liste d'attente (`/availability-watch/public`) est désactivée tant que vous ne l'ouvrez pas.

1. Activez **Page ouverte**. L'adresse reprend le nom (slug) de votre page de réservation Little Hotelier.
2. Sous **Quels séjours**, choisissez **Tout séjour futur** ou **Uniquement les séjours entre ces dates**. Réglez le **Séjour le plus long (nuits)**, 14 par défaut ; **Quels types de chambre** vous proposez ; et **Chambres par demande (max.)**, 2 par défaut, jusqu'à 10.
3. Sous **Protection**, laissez **Demander aux clients de confirmer leur e-mail (double opt-in)** activé : le client clique sur un bouton dans un e-mail avant de rejoindre la liste, et le lien reste valable 48 heures. La page plafonne également la liste à 100 personnes en attente et 40 inscriptions par jour. **Permettre aux clients de laisser un numéro pour WhatsApp** est désactivé par défaut.
4. Si vous le souhaitez, rédigez un **Texte en haut de la page** et vérifiez les **Avertissements d'arrivée et de départ** : si vous n'acceptez pas les arrivées le dimanche, la page l'explique et suggère des dates qui fonctionnent.
5. Cliquez sur **Enregistrer les modifications**, puis sur **Copier le lien**. Placez-le sur votre site et dans vos réponses « désolé, nous sommes complets ».

Le client choisit ses dates et, s'il le souhaite, un type de chambre, laisse une adresse e-mail et coche la case de consentement. La page n'accède pas à votre Little Hotelier : ces vérifications sont effectuées par la tâche, séparément. Elle est protégée contre les bots, et les entrées clôturées perdent leurs coordonnées après 90 jours. Votre établissement est le responsable de traitement, et la notice de confidentialité est générée à partir de votre **Fiche de l'établissement** : veillez donc à bien renseigner votre raison sociale et votre adresse.

### S'il y a de la place, la page propose de réserver

Avant d'ajouter qui que ce soit, la page vérifie votre site de réservation public pour ces dates et ce nombre de personnes. Si le séjour est réservable, elle affiche les tarifs et un bouton **Réserver maintenant**, sans inscrire le client. Si seul un autre type de chambre reste disponible, elle l'affiche et le laisse s'inscrire pour celui qu'il voulait. Si elle ne parvient pas à lire votre site, elle l'indique et le laisse s'inscrire malgré tout. Cette option est activée par défaut et se modifie sous **Quand une chambre est libre maintenant**.

::screenshot{src="/images/blog/demo/en/availability-queue-bookable-now.webp" alt="Formulaire public de liste d'attente avec trois nuits sélectionnées et un encadré vert indiquant Bonne nouvelle : vous pouvez réserver ces dates dès maintenant, avec quatre types de chambre, le nombre de chambres restantes, les tarifs avec remise directe et un bouton Réserver maintenant" caption="Si les dates sont déjà réservables, le client réserve au lieu d'attendre." path="/waitlist" width="1100" height="1000"}
::

## Les listes d'attente fonctionnent-elles pour les auberges de jeunesse et les lits en dortoir ?

Oui. Choisissez le type de chambre correspondant au dortoir et le nombre d'unités dont le groupe a besoin. La vérification lit la disponibilité de la même manière que Little Hotelier la compte pour ce type de chambre : si vous vendez le dortoir au lit, demandez des lits. Pour un groupe prêt à se répartir sur plusieurs types de chambre, utilisez **Nombres différents par type de chambre**, et gardez les alertes partielles activées pour vous : une correspondance partielle mérite un coup de fil.

Vous trouverez une vue d'ensemble de tout ce que l'outil permet sur la [page liste d'attente](/tools/bot/waitlist). Vous pouvez commencer avec Hotelier Tools **gratuitement, sans carte bancaire** : [créez votre compte](https://dashboard.hotelier.tools/register), ou parcourez d'abord la [démo ouverte](https://demo.hotelier.tools), accessible sans inscription.

::callout{type="info" title="Outil indépendant"}
Hotelier Tools n'est ni affilié à SiteMinder ou Little Hotelier, ni approuvé par eux. Il lit la disponibilité avec les identifiants Little Hotelier de votre propre hôtel et ne modifie jamais une réservation depuis la liste d'attente.
::

## En résumé

- Une liste d'attente sert à prévenir les personnes qui vous ont sollicité lorsqu'une annulation libère leurs dates, afin qu'elles puissent réserver sur votre site.
- À la main : un tableur, les alertes d'annulation dans l'application Little Hotelier ou Pulse, et une règle claire sur l'ordre de priorité.
- En automatique : la **File de disponibilité** d'Hotelier Tools (bêta) vérifie chaque nuit de chaque séjour, toutes les 3 heures par défaut, et envoie un message avec un lien de réservation. Elle prévient toutes les personnes qui correspondent et ne bloque rien.
- Si ce qu'elles ont demandé reste complet, elle peut proposer des dates proches ou une autre chambre. C'est vous qui l'activez.
- Avec la page publique, les clients s'inscrivent eux-mêmes, avec consentement et confirmation par e-mail. S'il y a de la place, elle leur propose de réserver.
