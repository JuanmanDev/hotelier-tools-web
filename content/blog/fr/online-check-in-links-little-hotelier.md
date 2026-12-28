---
title: "Check-in en ligne avec Little Hotelier : envoyer le lien, voir qui l'a fait et préparer le registre de police"
seoTitle: "Check-in en ligne Little Hotelier : liens et statuts"
description: "Envoyez un lien de check-in en ligne pour Little Hotelier, voyez qui ne l'a pas encore fait et, en Espagne, préparez le registre de police SES.Hospedajes."
date: 2026-11-25
updated: 2026-12-28
category: guests
tags: [check-in en ligne, registre des voyageurs, ses hospedajes, chekin, clients, little hotelier]
keywords: [check-in en ligne little hotelier, lien check-in en ligne hôtel, enregistrement clients hôtel en ligne, ses hospedajes check-in en ligne, chekin little hotelier, fiche de police hôtel en ligne, lien d'enregistrement client hôtel, formulaire check-in en ligne maison d'hôtes]
feature: guest-inbox
demoPath: /guest-register
cover: /images/blog/demo/en/daily-lists-arrivals.webp
coverAlt: "Liste des arrivées du 7 novembre 2026 dans Hotelier Tools, avec une colonne Enregistrement en ligne : Emma Berg et Onur Marino affichent tous deux Invité, ils ont donc leur lien mais ne l'ont pas encore rempli"
faq:
  - q: "Little Hotelier dispose-t-il de son propre check-in en ligne ?"
    a: "Oui, dans Guest Engagement : des formulaires de check-in et une connexion à SES.Hospedajes, le système espagnol d'enregistrement policier des voyageurs, selon son centre d'aide en novembre 2026. Vérifiez si votre formule l'inclut. Si vous l'utilisez déjà, vous n'avez pas besoin d'un second check-in ; choisissez une seule voie pour ne pas envoyer la déclaration deux fois."
  - q: "De quoi un client a-t-il besoin pour faire son check-in en ligne ?"
    a: "De son lien, de son téléphone et de la pièce d'identité de chaque voyageur. Il n'installe rien et ne crée aucun compte. Avant l'ouverture du formulaire, il confirme son nom de famille ou la référence de réservation."
  - q: "La déclaration est-elle envoyée à la police dès que le client a terminé ?"
    a: "Non, pas par défaut. En Espagne, où la déclaration est obligatoire, le check-in attend dans le Registre des voyageurs qu'une personne le vérifie et clique sur « Transmettre à la police ». Il existe un mode automatique, désactivé par défaut, qui n'agit qu'une fois le séjour marqué comme arrivé dans Little Hotelier."
  - q: "Que faire si le client a perdu le lien ?"
    a: "Cliquez sur « Envoyer un nouveau lien par e-mail ». Il est envoyé à l'adresse e-mail de la réservation et l'ancien cesse de fonctionner. Si la réservation n'a pas d'e-mail, créez un lien à copier et envoyez-le vous-même."
  - q: "La photo de la pièce d'identité est-elle téléversée ?"
    a: "Non. Le téléphone du client lit la photo et remplit les champs ; la photo ne quitte pas le téléphone. L'exception est une case facultative, décochée et distincte, pour aider à améliorer le scanner. Elle n'apparaît que si l'établissement la propose, et l'établissement ne reçoit jamais ces photos."
  - q: "Cela fonctionne-t-il en Catalogne ou au Pays basque ?"
    a: "Pas pour l'envoi de la déclaration : ces régions ont leurs propres systèmes d'enregistrement, et cette connexion passe par SES.Hospedajes, géré par le ministère espagnol de l'Intérieur. Le lien de check-in et les données du client restent fonctionnels pour vous, mais vous devrez les déclarer par votre méthode habituelle."
---

Le check-in en ligne permet aux clients de vos réservations Little Hotelier de saisir leurs coordonnées sur leur téléphone avant d'arriver, plutôt qu'à la réception, valise en main. Avec Hotelier Tools, vous envoyez un lien par réservation, vous voyez quelles arrivées doivent encore s'enregistrer et, si votre hôtel ou maison d'hôtes se trouve en Espagne, vous utilisez ces données pour préparer le *parte de viajeros* (la déclaration de police des voyageurs).

La fonctionnalité est en **alpha** et désactivée par défaut. Voici comment l'activer, ce que voit le client, ce que signifie chaque statut et ce qu'elle ne fait pas encore.

::callout{type="info" title="Outil indépendant"}
Hotelier Tools n'est ni affilié à ni approuvé par SiteMinder ou Little Hotelier. Il se connecte avec les propres identifiants Little Hotelier de votre hôtel.
::

## Le problème : quatre voyageurs, quatre pièces d'identité et une file d'attente

Il est vingt heures. Une famille de quatre personnes arrive, un couple attend derrière et le téléphone sonne. En Espagne, vous devez enregistrer **chaque** voyageur, enfants compris, et le déclarer dans les 24 heures suivant l'arrivée ([guide du registre des voyageurs](/blog/ses-hospedajes-little-hotelier)). Quatre personnes, c'est quatre noms, quatre dates de naissance et une adresse que quelqu'un épelle dans le brouhaha.

Si ces informations arrivent saisies depuis chez eux, il ne reste à la réception qu'à vérifier les pièces d'identité et à remettre la clé.

## Comment cela se fait aujourd'hui

Il existe trois méthodes courantes, et aucune n'est mauvaise :

- **À la main.** Vous demandez la pièce d'identité, vous saisissez les données et vous téléversez la déclaration sur le site du ministère. Cela fonctionne. La limite, c'est la file d'attente.
- **Avec Little Hotelier.** Son module Guest Engagement propose des formulaires de check-in et peut envoyer les données à SES.Hospedajes, le système du ministère de l'Intérieur pour les hôtels en Espagne. En novembre 2026, la configuration se fait dans **Guest Engagement > Check-in > Settings** ([centre d'aide](https://helpcentre.littlehotelier.com/en/articles/10303885-how-to-connect-automated-compliance-reporting-to-ses-hospedajes-platform)). Vérifiez si votre formule l'inclut.
- **Avec un service externe**, comme Chekin, qui [se connecte à Little Hotelier](https://helpcentre.littlehotelier.com/en/articles/8674162-connecting-to-chekin).

::callout{type="warning" title="Une seule voie pour la déclaration"}
Si vous envoyez déjà vos déclarations avec Guest Engagement ou Chekin, n'activez pas un autre outil qui les envoie aussi. Décidez lequel transmet la déclaration et utilisez les autres uniquement pour consulter.
::

## Comment l'activer dans Hotelier Tools

1. Dans le menu, ouvrez **Registre des voyageurs > Paramètres du registre** (`/guest-register/settings`).
2. Activez **Check-in en ligne**.
3. Si vous êtes en Espagne et comptez déclarer depuis ici, renseignez **Connexion à SES.Hospedajes** : code bailleur, code établissement, ainsi que le nom d'utilisateur et le mot de passe du service web. Laissez **Environnement** sur **Test (pruebas)** et cliquez sur **Tester la connexion**.
4. Enregistrez vos modifications.

L'étape 3 peut attendre. Sans ces codes, les clients peuvent tout de même s'enregistrer et vous pouvez voir leurs coordonnées ; la seule chose que vous ne pourrez pas faire est d'envoyer la déclaration depuis l'application.

## Envoyer le lien

### Un par un, ou toutes les arrivées d'un coup

Ouvrez **Registre des voyageurs** (`/guest-register`). En haut, choisissez la période : **Aujourd'hui**, **Demain**, **7 prochains jours** ou **7 derniers jours**. Chaque arrivée sans lien dispose d'un bouton **Inviter**, qui l'envoie à l'e-mail de la réservation. Pour plusieurs à la fois, cochez les cases et cliquez, par exemple, sur **Inviter (6)**.

Pas d'e-mail sur la réservation, ou vous préférez l'envoyer autrement ? Utilisez **Créer un lien à copier**. Il ne s'affiche qu'une seule fois, copiez-le donc tout de suite.

### Laisser l'envoi se faire tout seul

Dans les paramètres, sous **E-mails aux clients**, vous pouvez activer :

- **Envoyer automatiquement le lien de check-in par e-mail.** Par défaut, 3 jours avant l'arrivée à partir de 9:00. Vous pouvez choisir entre 1 et 14 jours. Chaque réservation ne reçoit qu'une seule invitation.
- **Un rappel la veille de l'arrivée.** Uniquement pour ceux qui n'ont pas encore fait leur check-in. Il contient un nouveau lien qui remplace l'ancien.
- **Message pour le client.** Jusqu'à 600 caractères. Par exemple : « La réception ferme à 22:00. Si vous arrivez plus tard, prévenez-nous. »

La langue de l'e-mail est définie **Selon le pays du client**, ou vous pouvez en fixer une vous-même. Votre message n'est pas traduit automatiquement : vous le rédigez dans chaque langue souhaitée.

Deux détails qui évitent de chercher longtemps. Les invitations automatiques partent toujours vers l'e-mail de la réservation. S'il n'y a pas d'e-mail, rien n'est envoyé et l'arrivée affiche un avertissement jaune.

## Ce que voit le client sur son téléphone

1. Il ouvre le lien et **confirme son identité** avec son nom de famille ou la référence de réservation. Cette question est activée par défaut et il vaut mieux la laisser ainsi. Cinq mauvaises réponses bloquent le lien, et c'est vous qui le débloquez.
2. Il clique sur **Scanner le document** ou saisit les informations à la main. Le téléphone lit la photo et remplit les champs. La photo n'est pas téléversée.
3. Il complète ce qui manque : document, prénom et noms, date de naissance, sexe, nationalité, adresse et un numéro de téléphone ou un e-mail. Pour les enfants, le lien de parenté.
4. Avec **Ajouter un autre voyageur**, il répète l'opération pour chaque accompagnant.
5. Il clique sur **Envoyer le check-in** et voit « Check-in reçu, merci ! ».

Une faute de frappe ? Il peut revenir la corriger tant que la déclaration n'a pas été envoyée. Si vous préférez que chaque lien ne serve qu'une fois, ce que l'application elle-même recommande, modifiez ce réglage sous **Sécurité du lien**.

La page existe en huit langues. Le lien reste actif jusqu'à la fin du lendemain du départ, et jamais moins de 48 heures.

::demo-cta{path="/guest-register"}
::

## Les statuts, et que faire pour chacun

Sous **Arrivées**, chaque réservation a un statut :

| Statut | Ce que cela signifie | Ce que vous faites |
|---|---|---|
| **Pas encore de lien** | Personne ne leur a rien envoyé | Cliquez sur **Inviter** |
| **Invité** | Un lien existe et personne ne l'a ouvert | Attendez, ou envoyez-en un nouveau. S'il est indiqué que la réservation n'a pas d'e-mail, envoyez-le autrement |
| **Lien ouvert** | Ils l'ont ouvert mais n'ont rien envoyé | Un court message suffit en général |
| **Check-in reçu** | Les données sont là | Comparez-les avec la pièce d'identité à l'arrivée |
| **Transmission en cours** | La déclaration est en cours d'envoi | Rien |
| **Transmis à la police** | Le ministère a répondu qu'il l'accepte | Rien |
| **Refusé** | Le ministère ne l'a pas acceptée, ou elle n'a pas pu être envoyée | Lisez le motif, corrigez et transmettez à nouveau |
| **À vérifier** | La déclaration est restée sans confirmation, ou elle a échoué et le check-in doit être refait | Commencez par celles-ci |

L'onglet **Liens d'enregistrement** raconte autre chose : le suivi de chaque lien, et non de chaque réservation. Les statuts y sont **Non envoyé**, **Envoyé**, **Ouvert**, **Enregistrement reçu**, **Transmis à la police**, **Expiré**, **Bloqué** et **Révoqué**. C'est là qu'il faut regarder quand un client jure n'avoir rien reçu : vous voyez quand le lien est parti et par quel moyen.

Si vous travaillez depuis la liste du matin, **Listes du jour > Arrivées** (`/daily/arrivals`) dispose d'une colonne **Enregistrement en ligne** qui résume la même chose : **Non envoyé**, **Invité**, **Reçu** ou **Déclaré**.

### Exemple : un vendredi avec six arrivées

Hostal Ejemplo, une maison d'hôtes fictive de 12 chambres, a six arrivées ce vendredi. Les invitations sont parties toutes seules mardi. Vendredi à 10:00, Marta, la réceptionniste, ouvre **Aujourd'hui** et voit ceci :

- **Trois sur « Check-in reçu ».** Elle dispose déjà des coordonnées de sept voyageurs. Elle vérifiera les pièces d'identité à la réception.
- **Une sur « Lien ouvert ».** Paul Martin a ouvert le lien et n'a rien envoyé. Marta lui écrit : « Paul, nous voyons que vous avez ouvert le check-in mais il ne nous est pas parvenu. Puis-je vous aider ? »
- **Une sur « Invité ».** Ils ont reçu le rappel jeudi et l'ont ignoré. Marta relèvera leurs coordonnées à leur arrivée, avec **Enregistrer à la réception**.
- **Une autre sur « Invité », avec un avertissement jaune :** « La réservation n’a pas d’e-mail du client : envoyez le lien par un autre moyen. » C'était une réservation par téléphone : deux nuits, 156,00 €. Marta clique sur **Nouveau lien à copier** et l'envoie.

Sur six arrivées, Marta n'a que deux relances à faire. Les noms sont inventés. La file du vendredi, beaucoup moins.

## En Espagne : préparer la déclaration pour SES.Hospedajes

Une fois le check-in arrivé, cliquez sur **Vérifier et transmettre**. L'application contrôle que les données sont complètes et vous affiche les voyageurs. Par défaut, rien ne part tant que vous ne cliquez pas sur **Transmettre à la police**.

Sous **Partes envoyés** (`/guest-register/communications`), vous voyez le sort de chaque déclaration : **En traitement**, **Accepté**, **Refusé**, **Échec**, **Incertain**, **Annulation en cours** ou **Annulé**. Celui à surveiller est **Incertain** : cela signifie que la connexion a coupé et que personne ne sait si la déclaration est bien arrivée. L'application ne la renvoie pas d'elle-même. Vérifiez sur le site du ministère avant de la renvoyer.

Pour corriger une déclaration déjà acceptée, vous devez d'abord l'**annuler**, puis en envoyer une autre.

::callout{type="warning" title="Commencez en mode Test"}
La connexion à SES.Hospedajes est nouvelle et **aucune déclaration réelle n'a encore été envoyée avec elle**. Utilisez l'environnement de test et, au passage en production, vérifiez les premières déclarations sur le site du ministère. En attendant, conservez votre méthode habituelle.
::

Il existe un mode appelé **Transmettre automatiquement une fois le client arrivé**. Il est désactivé par défaut et n'envoie la déclaration que lorsque Little Hotelier marque le séjour comme arrivé. Notre conseil : ne l'activez pas avant d'avoir passé quelques semaines à vérifier manuellement.

## Si vous utilisez déjà Chekin

Vous pouvez connecter votre compte sous **Identifiants** (`/credentials`), sur la carte Chekin. Hotelier Tools ne fait que lire : il ne modifie rien là-bas. En retour, chaque réservation indique si les clients ont fait leur check-in sur Chekin et si Chekin a envoyé la déclaration, sans ouvrir un autre onglet. Si quelque chose n'a pas pu être lu, il le signale, au lieu de supposer qu'il manque.

## Qui peut voir les documents

Les listes affichent le statut, jamais un numéro de pièce d'identité. Les photos n'arrivent pas à votre hôtel : elles sont lues sur le téléphone du client. Elles ne le quittent que si vous proposez la case facultative pour améliorer le scanner (désactivée par défaut) et que le client la coche. Dans ce cas, c'est Hotelier Tools qui les reçoit, pas vous. Les données des voyageurs ne peuvent être ouvertes que par une personne autorisée à gérer le registre. Accordez cette autorisation avec soin ; voici comment fonctionnent les [rôles et autorisations d'équipe](/blog/team-roles-permissions-little-hotelier).

Les données sont conservées 3 ans après le départ, ce qu'exige la réglementation espagnole pour le registre, puis supprimées. Vous pouvez modifier cette durée sous **Confidentialité et notifications**.

## Ce qu'il ne fait pas encore

- **Il ne déclare pas la réservation.** En Espagne, il y a deux déclarations : celle des voyageurs, et celle de la réservation elle-même, dans les 24 heures après qu'elle a été effectuée. Seule la première est couverte ici.
- **Il ne recueille pas la signature du client** sur le formulaire.
- **Il n'envoie pas vers d'autres registres.** La Catalogne et le Pays basque ont leurs propres systèmes.
- **Il ne remplace pas la vérification de la pièce d'identité.** Le client saisit les données et vous vérifiez qu'elles correspondent bien à son document.
- **Il ne garantit pas votre conformité.** Il prépare et transmet des données. Vous restez responsable du registre.

Si votre établissement se trouve hors d'Espagne, consultez d'abord [ce que demande chaque pays](/blog/guest-registration-rules-by-country).

## En résumé

- Activez-le dans **Registre des voyageurs > Paramètres du registre**. La fonction est en alpha et désactivée par défaut.
- Un lien par réservation, envoyé par e-mail à l'adresse de la réservation ou copié. Un nouveau lien annule l'ancien.
- Le client le remplit sur son téléphone, pour chaque voyageur. La photo de la pièce d'identité n'est pas téléversée.
- Sous **Arrivées**, vous voyez qui doit encore s'enregistrer. Commencez par « À vérifier » et les avertissements jaunes.
- En Espagne, par défaut, rien n'est déclaré tant que vous ne cliquez pas sur **Transmettre à la police**. Commencez dans l'environnement de test.
- Si vous envoyez déjà vos déclarations avec Little Hotelier ou Chekin, tenez-vous-en à une seule voie.

Vous pouvez commencer avec Hotelier Tools **gratuitement, sans carte bancaire** : [créez votre compte](https://dashboard.hotelier.tools/register), ou regardez d'abord la [démo ouverte](https://demo.hotelier.tools), sans inscription.

Guides associés : [pages clients en libre-service](/blog/hotel-guest-self-service-pages), [listes du jour Little Hotelier](/blog/little-hotelier-daily-lists) et [le registre des voyageurs SES.Hospedajes](/blog/ses-hospedajes-little-hotelier).
