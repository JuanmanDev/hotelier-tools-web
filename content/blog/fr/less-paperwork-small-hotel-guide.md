---
title: "Moins de paperasse, plus d'hôtel : guide pour les petits hôtels sur Little Hotelier"
seoTitle: "Moins de paperasse à l'hôtel avec Little Hotelier"
description: "Journée et mois type en petit hôtel sur Little Hotelier : arrivées, e-mails, tarifs, factures, enquête INE et plan sur 7 jours pour réduire la paperasse."
date: 2026-12-28
category: tips
tags: [paperasse, petit hôtel, maison d'hôtes, réception, factures, ine, little hotelier]
keywords: [réduire paperasse hôtel, gestion administrative petit hôtel, gérer une maison d'hôtes, automatiser tâches hôtel, gestion réception hôtel, guide little hotelier]
feature: dashboard
demoPath: /daily
cover: /images/blog/demo/en/daily-lists-housekeeping.webp
coverAlt: "Listes du jour d'Hotelier Tools, onglet Ménage : chaque chambre, ce qu'il y a à y faire et quel client part, arrive ou reste. Données de démonstration fictives"
faq:
  - q: "Par où commencer pour réduire la paperasse dans un petit hôtel ?"
    a: "Enregistrez chaque check-in avant de fermer la réception. Cela ne coûte rien, cela se fait dans Little Hotelier, et le check-out automatique, la facture au départ ainsi que, en Espagne, l'enquête d'occupation de l'INE en dépendent tous."
  - q: "Faut-il quitter Little Hotelier pour utiliser Hotelier Tools ?"
    a: "Non. Vos réservations, vos tarifs et vos factures restent dans Little Hotelier. Hotelier Tools lit ce qui s'y trouve. Il n'y écrit que lorsque vous le lui demandez, lorsqu'une tâche que vous avez activée arrive à échéance ou lorsqu'un client remplit un formulaire que vous lui avez envoyé."
  - q: "Qu'est-ce qui tourne tout seul dès que je connecte Little Hotelier ?"
    a: "Quelques tâches qui ne modifient rien dans Little Hotelier. Les deux plus visibles sont le contrôle Avant l'arrivée, qui prévient votre équipe, et le contrôle de la liste d'attente, qui avertit les personnes ayant demandé certaines dates dès qu'elles se libèrent. Le check-out automatique, la facture au départ, les rappels de paiement et le pilote automatique des prix sont désactivés par défaut."
  - q: "Ai-je besoin de l'intelligence artificielle ?"
    a: "Non. Les listes, les contrôles, les factures, la liste d'attente et le rapport INE fonctionnent selon des règles fixes. L'IA est facultative : vous pouvez vous en servir pour poser des questions en langage courant, traduire un texte ou préparer des brouillons."
  - q: "Est-ce utile si mon hôtel n'est pas en Espagne ?"
    a: "Oui, à deux exceptions près. L'enquête d'occupation de l'INE et la déclaration des voyageurs à la police via SES.Hospedajes sont des obligations propres aux hôtels en Espagne. Tout le reste fonctionne pour n'importe quel hôtel utilisant Little Hotelier."
---

Pour réduire la paperasse dans un petit hôtel qui utilise Little Hotelier, notez chaque information une seule fois et au bon moment : le check-in, la chambre, la pièce d'identité, l'entreprise, la province. Ce guide suit un *hostal* (une petite maison d'hôtes espagnole) sur une journée puis sur un mois, et vous montre à chaque étape ce que vous faites dans Little Hotelier, ce qu'Hotelier Tools peut prendre en charge et où trouver le guide complet.

L'Hostal Siete Gatos (« Sept Chats ») est inventé, tout comme ses clients. Il compte douze chambres, une propriétaire, Pilar, et un réceptionniste d'après-midi, Rubén. Des chats, pour l'instant, aucun.

::callout{type="info" title="Outil indépendant"}
Hotelier Tools n'est ni affilié à SiteMinder ou Little Hotelier, ni approuvé par eux. Il se connecte avec les identifiants Little Hotelier de votre propre établissement.
::

## Où passe le temps dans un petit hôtel ?

Presque jamais dans une seule grosse tâche. Il part à chercher, encore une fois, un détail que personne n'a noté. Voici ce qui bloque dans Hotelier Tools quand une information manque dans Little Hotelier :

| Ce qui manque sur la réservation | Ce qui bloque ensuite |
|---|---|
| **Le check-in** | Le check-out automatique l'ignore, la facture au départ ne part pas et, en Espagne, le rapport INE (l'enquête d'occupation de l'institut de statistiques) n'est pas prêt |
| **La chambre** | Cette arrivée n'a aucune ligne sur la feuille de ménage |
| **Le paiement** | Le check-out automatique laisse la main à un humain |
| **La pièce d'identité** | Le check-out automatique ne clôture pas le séjour non plus et, à la facturation de fin de mois, la réservation tombe dans **Erreurs** |
| **Le CIF (numéro fiscal espagnol) ou l'adresse de l'entreprise** | La facture au nom de l'entreprise n'est pas émise |
| **Le pays ou la province** | Le rapport INE reste en attente |

Nous ne vous dirons pas combien d'heures vous allez gagner, car nous ne l'avons pas mesuré. Mesurez-le vous-même : pendant une semaine, faites un trait sur une feuille chaque fois que vous ouvrez une réservation pour retrouver une information que vous aviez déjà demandée.

## Avant l'arrivée des clients : chambres et soldes impayés

Vendredi 12 février 2027, 9 h 20. Pilar ouvre ses e-mails avec son premier café.

**À la main**, il faudrait aller dans **Front Desk > Reservations** dans Little Hotelier, filtrer par date d'arrivée et repérer les cases vides dans les colonnes **Room** et **Outstanding**. Cela fonctionne, si quelqu'un y pense tous les jours.

**Avec Hotelier Tools**, le contrôle **Avant l'arrivée** examine chaque matin les arrivées des 7 prochains jours et ne vous envoie un e-mail que s'il y a du nouveau ou un changement. Il est créé automatiquement quand vous connectez Little Hotelier, si vous n'avez pas déjà un autre contrôle. Vérifiez-le dans **Contrôles automatiques** (`/automated-checks`, bêta).

Il n'y est pas ? Activez-le avec **Enregistrer et activer la tâche**, mais regardez d'abord ses interrupteurs. Si vous le créez vous-même, **Ajuster les centimes automatiquement** et **Enregistrer les prépaiements OTA à cette étape** sont activés par défaut, et tous deux écrivent dans Little Hotelier. (Une OTA est une agence de voyages en ligne, comme Booking.com.)

L'e-mail du jour contient deux alertes :

- La famille Duarte a réservé hier soir, arrive aujourd'hui et n'a pas de chambre.
- Ana Ferrer, qui a réservé sur le site de l'hostal, arrive vendredi 19 et doit 116,00 €.

L'alerte de solde laisse de côté les réservations saisies à la main dans Little Hotelier : vérifiez celles-là vous-même.

Pilar attribue la chambre dans Little Hotelier et clique sur **Vérifier** dans **Problèmes**. Pour les cas comme celui d'Ana, il existe les **Rappels de paiement**, qui écrivent au client aux jours de votre choix. Ils sont désactivés par défaut, et **Aperçu d'aujourd'hui** montre à qui ils écriraient sans rien envoyer.

Pour aller plus loin : [les 8 problèmes à repérer avant l'arrivée des clients](/blog/hotel-front-desk-checklist-automation) et [liens et rappels de paiement](/blog/little-hotelier-payment-links).

### Et les coordonnées des voyageurs ?

Elles peuvent arriver avant les valises. Avec le [check-in en ligne](/blog/online-check-in-links-little-hotelier) (alpha, désactivé par défaut), le client renseigne les coordonnées de tout son groupe depuis son téléphone. Si vous le faites déjà avec Little Hotelier ou Chekin, n'en activez pas un second : deux formulaires, c'est plus de paperasse, pas moins.

## E-mails et messages : ont-ils une réservation ?

12 h 30. Quatre e-mails non lus et quatre tâches différentes :

| Ce que dit le message | Ont-ils une réservation ? | Ce que fait Pilar |
|---|---|---|
| Javier Olmo demande une facture au nom de son entreprise | Oui, arrive aujourd'hui | Lui envoie le formulaire de facturation |
| Un couple se renseigne pour mai | Non | Répond avec un tarif et un lien de réservation |
| Irene Soler demande s'il y a un ascenseur | Oui, arrive aujourd'hui | Répond et note de vérifier le descriptif |
| Quelqu'un exige un remboursement et joint un lien | Non | Ne clique sur rien et vérifie à part |

La question qui permet de trier trouve sa réponse en cherchant l'expéditeur dans Little Hotelier. Une fois votre boîte mail connectée, la **Boîte de réception** (`/messaging`, alpha) fait cette recherche pour vous, affiche la réservation à côté du message et vous avertit si elle repère des signes d'arnaque. Elle ne les détecte pas toutes et ne décide pas à votre place. La méthode complète est détaillée dans [comment trier les e-mails de votre hôtel](/blog/hotel-inbox-booking-invoice-question-scam), et les pièges les plus courants dans [les messages frauduleux visant les hôtels](/blog/hotel-scam-messages). Si vous savez coder, vous pouvez aussi [lire les e-mails de votre hôtel via l'API](/blog/ai-review-hotel-emails-api).

Si l'on vous pose la question de l'ascenseur toutes les semaines, le problème vient de votre page de réservation, qui n'en parle pas. Corrigez-le une bonne fois pour toutes, dans toutes les langues : [améliorer et traduire le descriptif de votre établissement](/blog/translate-property-description-little-hotelier).

## Tarifs et dates complètes

### Suis-je trop bon marché samedi prochain ?

17 h 00. Pilar regarde le samedi 20 février, pour deux personnes. Sa chambre double est à 54 € dans Little Hotelier et s'affiche à 63 € sur Booking.com. Sur le même site, ses trois voisins demandent 74 €, 78 € et 81 €.

La comparaison juste se fait de site de réservation à site de réservation : 63 € face à 74 €, soit 11 € de moins que le moins cher. Elle monte la double à 60 € dans **Front Desk > Inventory** et, avec la même majoration sur ce site, elle s'affichera autour de 70 €.

Vous pouvez suivre cela dans le rapport **Competitor rates** de Little Hotelier, si votre compte y donne accès, ou dans **Prix des concurrents** (`/competitor-prices`, bêta), qui rassemble plusieurs sites de réservation. Ce ne sont pas des prix en temps réel, et la page ne modifie aucun tarif. Plus de détails dans [les prix des hôtels concurrents](/blog/competitor-prices-hotel-market).

### Que répondre quand on affiche complet ?

17 h 40. Carla Nieto appelle : elle veut une double du jeudi 25 au dimanche 28 mars, pendant la semaine de Pâques. Il ne reste rien. Rubén pourrait la noter dans le cahier, qui compte déjà trois Carla sans nom de famille. À la place, il l'ajoute à la **File de disponibilité** (`/availability-watch`, bêta), la liste d'attente.

Par défaut, la disponibilité est vérifiée toutes les 3 heures. Si les trois nuits se libèrent, Carla reçoit un message avec le lien de réservation. La liste ne bloque pas la chambre pour elle et prévient en même temps toutes les personnes dont la demande correspond.

- Quoi dire et quoi préparer : [août, Pâques et les ponts](/blog/hotel-waitlist-august-easter-long-weekends).
- La marche à suivre : [une liste d'attente pour les dates complètes](/blog/hotel-waitlist-sold-out-dates).
- Agences et groupes : [la file des demandes de disponibilité](/blog/hotel-availability-requests-queue).

## Le jour J : une liste imprimée et un check-in validé

Le matin, Pilar avait imprimé les **Listes du jour** (`/daily`) : arrivées, départs, clients présents et ménage, avec **Imprimer toutes les listes**. Little Hotelier dispose aussi de [ses propres rapports du matin](/blog/little-hotelier-daily-lists). Voici les arrivées :

| Client | Chambre | Nuits | Restant dû | À faire |
|---|---|---|---|---|
| Famille Duarte, 4 personnes | 11, juste attribuée | 3 | 0,00 € | Prévenir le ménage |
| Javier Olmo | 5 | 1 | 0,00 € | Facturer à son entreprise |
| Irene Soler, 2 personnes | 3 | 2 | 0,00 € | Rien |
| Lukas Brandt | 9 | 1 | 58,00 € | Encaisser à l'arrivée |

Lukas arrive à 21 h 40, alors que le téléphone sonne. Rubén encaisse, enregistre le paiement, lui remet la clé et lui explique le petit-déjeuner. Il oublie de marquer le check-in.

Cela se serait vu dans l'onglet **Arrivées**, où Lukas est le seul sans la mention « Arrivé ». Mais il faut que quelqu'un l'ouvre : **aucune alerte n'arrive le soir même**. Rubén ferme et rentre chez lui. Gardez Lukas en tête.

La routine qui évite cet oubli se trouve dans [ce qui se passe si vous oubliez de marquer le check-in](/blog/forgotten-check-in-little-hotelier).

## Le départ et la facture

Samedi 13. Javier part tôt et sa facture part toute seule. Voici ce qui s'est passé en coulisses :

1. **Il a saisi ses coordonnées lui-même.** Vendredi, dans **Liens pour les clients** (`/invoice-on-leave/links`, désactivé tant que vous ne l'activez pas), Pilar a cliqué sur **Nouveau lien** puis choisi **Créer et envoyer au client**. Javier a renseigné son entreprise, son CIF et son adresse. Comme ces champs étaient vides, ils ont été copiés directement sur la réservation.
2. **Pilar a vérifié et marqué le séjour.** Dans **Facture au départ > Ajouter des réservations** (`/invoice-on-leave/add`), elle a activé **Facture auto**.
3. **À 15 h 05**, la tâche de check-out a clôturé son séjour. Son check-in était fait, sa pièce d'identité enregistrée et son solde à zéro.
4. **À 16 h 00**, la tâche de facturation a demandé à Little Hotelier de générer la facture et de l'envoyer par e-mail.

Ces deux tâches sont désactivées par défaut, car l'une modifie les réservations et l'autre écrit à vos clients. Vous les créez dans **Facture au départ** (`/invoice-on-leave`, bêta). Sans la tâche de facturation, le formulaire enregistre les coordonnées et tout s'arrête là.

**À la main**, dans Little Hotelier, il faut passer par **Invoices > Generate invoice** puis **Email > Invoice** sur chaque réservation. Pour deux départs, cela suffit largement.

Et Lukas ? Il est parti lui aussi. Sa réservation reste sur **Confirmed**, donc rien ne la clôture. L'e-mail de la tâche de check-out le signale comme *no-show* possible ce jour-là et les jours suivants, mais personne ne prend le temps de le lire.

::screenshot{src="/images/blog/demo/en/daily-lists-departures.webp" alt="Onglet Départs des Listes du jour dans la démo : deux clients sur le départ, chacun avec un solde de 0,00 € et la mention Non facturé" caption="Les départs du jour, avec ce qu'ils doivent et s'ils ont déjà une facture." path="/daily/departures"}
::

Pour aller plus loin : [envoyer la facture au départ](/blog/send-invoice-to-guest-at-checkout), [facturer au nom d'une entreprise](/blog/invoice-in-company-name) et [les pages où les clients le font eux-mêmes](/blog/hotel-guest-self-service-pages).

## Fin de mois : l'enquête INE et les factures

### L'enquête INE, en Espagne

Lundi 22 février. L'INE, l'institut national de la statistique espagnol, a sélectionné Siete Gatos pour son enquête d'occupation (hôtels en Espagne uniquement) et demande la semaine du 15 au 21 février. À la main, Pilar compterait les voyageurs et les nuitées par pays et par province avant de tout saisir sur le site de l'INE. Dans **Origine des clients** (`/reports/guest-origins`), elle génère le rapport du 1er au 21, car le fichier commence le 1er jour du mois.

L'écran affiche **Pas encore prêt à être envoyé**, pour deux raisons : trois réservations n'ont pas de province, et un certain Lukas Brandt, arrivé le 12, n'a toujours pas son check-in.

Rubén se souvient de lui : il est venu, a dormi et a laissé un beau pourboire. Pilar marque son check-in et son check-out dans Little Hotelier, complète les provinces et actualise le rapport, qui gagne une arrivée et une nuitée. Si Lukas n'était pas venu, elle aurait cliqué sur **Pas venu**.

Le clic oublié un vendredi est ressorti dix jours plus tard. Plus de détails dans [l'enquête INE depuis Little Hotelier](/blog/ine-hotel-occupancy-survey).

### Les factures du mois

Lundi 1er mars. Pilar ouvre **Téléchargement de factures** (`/invoices`), clique sur **Générer les factures** et choisit **Le mois dernier**. Avant de lancer l'opération, elle passe en revue les cases à cocher, car certaines sont cochées par défaut et écrivent dans Little Hotelier : clôturer les check-outs en attente, marquer comme payées les réservations déjà encaissées par le site de réservation et, selon vos réglages, corriger les écarts de quelques centimes.

L'hostal a eu 43 départs en février. À la fin, 41 ont une facture et 2 se retrouvent dans **Erreurs** avec la mention « DNI manquant » (le DNI est la carte d'identité espagnole), car le formulaire exige une pièce d'identité tant que vous ne décochez pas cette case. Celle de Javier existait déjà et n'est pas recréée. Rien n'est envoyé aux clients.

Le ZIP regroupant tous les PDF est établi par trimestre, pas par mois : Pilar téléchargera donc l'exemplaire du comptable en avril. Les étapes et les cases à cocher sont expliquées dans [télécharger et émettre les factures Little Hotelier](/blog/download-all-little-hotelier-invoices). L'autre moitié, la blanchisserie et l'électricité, est traitée dans [les factures fournisseurs par e-mail](/blog/supplier-invoices-by-email).

## Avec votre propre IA

Vous pouvez aussi poser des questions au lieu d'ouvrir des écrans. Connectez [Claude](/blog/connect-claude-to-little-hotelier), [ChatGPT](/blog/connect-chatgpt-to-little-hotelier) ou [Grok, Codex et les options de Google](/blog/connect-gemini-grok-codex-to-little-hotelier), choisissez **Lecture seule** et essayez ceci au moment de fermer :

::prompt{label="Avant de fermer la réception"}
Avec Hotelier Tools : qui devait arriver aujourd'hui et n'a toujours pas fait son check-in ? Qui arrive demain sans chambre attribuée ? Qui part demain avec un solde à régler ? Indique-moi les dates vérifiées et ne modifie rien.
::

La première question aurait rattrapé Lukas. Attention toutefois : l'IA répond quand vous lui demandez, elle ne surveille pas toute seule. Et tout ce qu'elle lit, noms et montants compris, est transmis à l'entreprise qui la fournit.

- D'autres requêtes : [25 prompts pour la réception](/blog/ai-prompts-little-hotelier-recipes).
- Sans connecter une autre IA : [le chat IA du tableau de bord](/blog/ai-assistant-hotel-front-desk) (bêta).
- Pour modifier des prix ou fermer des ventes : [configurer Little Hotelier avec votre IA](/blog/configure-little-hotelier-with-ai).
- Pour le recevoir par e-mail sans rien demander : [trois recettes n8n](/blog/n8n-little-hotelier-api-mcp-connect) et [les arrivées de demain](/blog/n8n-daily-arrivals-email-little-hotelier).

## Ce qui reste votre travail

- **Savoir qui a franchi la porte.** Aucun logiciel n'a vu Lukas.
- **Vérifier les données.** Personne ne vérifie le CIF auprès de Hacienda (le fisc espagnol), et c'est vous qui regardez la pièce d'identité.
- **Décider.** Le prix, le remboursement, l'e-mail suspect et l'envoi du rapport INE relèvent d'une décision humaine.
- **Garder un œil sur les nouveautés.** Le tableau de bord est en bêta, tandis que la Boîte de réception, le check-in en ligne et le portail client sont en alpha. Gardez votre méthode habituelle tant que vous ne leur faites pas pleinement confiance.

## Votre première semaine, jour par jour

Une seule chose par jour, dans cet ordre :

| Jour | Ce que vous faites | Comment savoir que ça fonctionne |
|---|---|---|
| **1** | Connectez Little Hotelier dans **Identifiants** (`/credentials`), de préférence avec le compte **Avancé**. Choisissez qui reçoit les alertes dans **Paramètres > Destinataires des rapports** | Dans **Réservations**, une réservation que vous connaissez affiche ses dates et sa chambre |
| **2** | Imprimez les **Listes du jour** et utilisez-les en parallèle de votre liste habituelle. Le soir, passez en revue **Arrivées** | Les deux listes disent la même chose et toutes les personnes qui dorment à l'hôtel affichent « Arrivé » |
| **3** | Ouvrez **Problèmes** et corrigez ce qu'**Avant l'arrivée** a repéré | Quand vous cliquez sur **Vérifier**, l'alerte se ferme |
| **4** | Créez la tâche **Facture au départ** et activez **Facture auto** pour une seule réservation disposant d'une adresse e-mail. Faites le check-out vous-même, avant 16 h 00 | Le client reçoit une seule facture, une seule fois, avec ses coordonnées |
| **5** | Ajoutez dans la **File de disponibilité** une personne qui a demandé une date complète | La carte **Vérifications de la file** indique **Active** |
| **6** | Dans **Concurrents et marché**, saisissez votre ville, le nom de votre hôtel et ceux de trois à cinq voisins, exactement tels qu'ils apparaissent sur le site de réservation. Enregistrez puis, dans **Prix des concurrents**, cliquez sur **Collecter les données…** et **Mettre la collecte en file** | Vous voyez votre prix et les leurs pour la même nuit |
| **7** | Connectez votre IA en **Lecture seule** et interrogez-la sur les arrivées de demain | Elle donne les mêmes informations que les **Listes du jour** |

**Laissez désactivé cette semaine :** le check-out automatique (dans **Facture au départ**, un encadré rouge vous le suggérera ; cela peut attendre), les rappels de paiement, le pilote automatique des prix et l'**Accès complet** pour l'IA. **Pour la deuxième semaine :** la boîte mail, le formulaire de facturation et, si vous en avez besoin, le check-in en ligne.

La configuration écran par écran est détaillée dans [le guide du premier jour](/blog/hotelier-tools-first-day-setup-guide).

::demo-cta{path="/daily"}
::

Vous pouvez commencer avec Hotelier Tools **gratuitement, sans carte bancaire** : [créez votre compte](https://dashboard.hotelier.tools/register), ou jetez d'abord un œil à la [démo ouverte](https://demo.hotelier.tools), sans inscription.

## En résumé

- La paperasse dans un petit hôtel consiste surtout à courir après des informations manquantes. Notez-les une seule fois, avec le client devant vous.
- La première, c'est le check-in : sans lui, le check-out automatique, la facture au départ et, en Espagne, le rapport INE s'arrêtent tous.
- Le matin, **Avant l'arrivée** et **Listes du jour**. Le soir, **Arrivées**. En début de mois, **Générer les factures** et vider **Erreurs**.
- Activez une chose par jour et vérifiez chacune d'elles avant de passer à la suivante.
