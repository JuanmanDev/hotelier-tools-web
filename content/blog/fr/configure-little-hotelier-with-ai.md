---
title: "Configurer Little Hotelier avec votre IA : ce qu'elle peut changer et ce qui reste à votre charge"
seoTitle: "Configurer Little Hotelier avec l'IA : ce qu'elle change"
description: "Quels réglages Little Hotelier une IA (Claude, ChatGPT) peut modifier, ceux qu'elle ne touche jamais et comment le lui demander prudemment, étape par étape."
date: 2026-12-28
category: ai
tags: [ia, little hotelier, configuration, mcp, tarification, canaux]
keywords: [configurer little hotelier avec ia, little hotelier chatgpt, little hotelier claude, modifier prix little hotelier ia, fermer arrivées booking little hotelier, réglages little hotelier, automatiser little hotelier]
feature: api-mcp
demoPath: /price-recommendations
cover: /images/blog/demo/en/price-recommendations-apply-dialog.webp
coverAlt: "La fenêtre Appliquer à Little Hotelier dans la démo d'Hotelier Tools : trois nuits de la chambre Doble Estándar avec le prix actuel et le nouveau prix, ainsi qu'un avertissement indiquant qu'il n'y a pas d'annulation automatique"
faq:
  - q: "ChatGPT peut-il configurer Little Hotelier ?"
    a: "En partie. Connecté via Hotelier Tools, il peut lire vos prix, vos restrictions et vos descriptions, et en modifier certains si vous lui donnez un accès complet. Selon votre offre OpenAI, il peut ne vous autoriser que la lecture. La création de chambres, de tarifs ou de taxes reste à faire dans Little Hotelier."
  - q: "L'IA peut-elle modifier quelque chose sans me demander ?"
    a: "Cela dépend d'où vous l'utilisez. Dans le Chat IA d'Hotelier Tools, chaque modification attend que vous cliquiez sur « Confirmer et exécuter ». Avec votre propre IA, cette carte n'existe pas : si elle appelle un outil qui écrit, le changement est appliqué. C'est pourquoi il vaut mieux la connecter en Lecture seule."
  - q: "Peut-elle créer de nouveaux types de chambres ou de nouveaux tarifs ?"
    a: "Non. Elle ne touche pas non plus aux taxes, aux lits, aux photos, aux utilisateurs ni aux connexions de canaux. Tout cela se fait dans Little Hotelier."
  - q: "Peut-on annuler un changement de prix ?"
    a: "Il n'y a pas d'annulation automatique. Notez l'ancien prix, ou demandez à l'IA de vous l'afficher d'abord, et ressaisissez-le si besoin. Chaque prix appliqué figure dans Historique et résultats."
  - q: "Les descriptions modifiées par l'IA s'affichent-elles sur ma page de réservation ?"
    a: "Pas par défaut. Elles sont enregistrées dans Hotelier Tools. Pour que les voyageurs les lisent en réservant, vous devez les copier-coller dans Little Hotelier."
  - q: "Est-ce une fonctionnalité officielle de Little Hotelier ?"
    a: "Non. Hotelier Tools est un produit indépendant qui se connecte avec les identifiants de votre hôtel. Il n'est affilié ni à SiteMinder ni à Little Hotelier."
---

Si votre hôtel ou votre maison d'hôtes utilise Little Hotelier, vous pouvez modifier une partie de sa configuration depuis une IA comme Claude ou ChatGPT, en la connectant via Hotelier Tools. Les prix et les fermetures aux arrivées ou aux départs arrivent aussitôt dans Little Hotelier, les fermetures sur un seul canal passent par son channel manager, et les descriptions restent dans Hotelier Tools tant que vous ne les collez pas.

Le reste dépend de vous : créer des chambres, des tarifs et des taxes, ou connecter des canaux. Ce guide sépare clairement les deux, pour éviter de croire qu'un réglage est en place alors qu'il n'a jamais quitté votre écran.

## La réponse courte

- **Passe tout de suite :** le prix de nuits précises, ainsi que l'ouverture ou la fermeture aux arrivées et aux départs.
- **Passe par le channel manager (SiteMinder) :** fermer les ventes, les arrivées ou les départs sur un seul canal, comme Booking.com.
- **Reste dans Hotelier Tools :** les règles de tarification, les descriptions, les traductions et les détails des chambres.
- **L'IA ne le fait pas :** les chambres, les tarifs, les taxes, les photos, les utilisateurs et les connexions de canaux.

## Le problème : trois décisions et plusieurs menus

La fête de la ville approche. Vous voulez augmenter le prix de la double le vendredi et le samedi, empêcher toute arrivée le samedi pour une seule nuit, et fermer les arrivées du dimanche uniquement sur Booking.com. Ce sont trois décisions que vous prenez en une minute, café en main.

Ensuite, il faut aller les chercher dans les menus. Les prix et les arrivées pour tous les canaux se trouvent à un endroit ; la fermeture sur Booking.com est ailleurs.

Pour une seule nuit, le faire à la main convient très bien. L'IA devient rentable dès que la modification porte sur plusieurs nuits, plusieurs chambres et un canal traité à part.

## Où modifier chaque réglage à la main dans Little Hotelier

Voici la carte, avec d'autres réglages sur lesquels vous pourriez aussi interroger une IA :

| Ce que vous voulez modifier | Où le trouver dans Little Hotelier |
|---|---|
| Prix, séjour minimum, arrivées et départs | **Front Desk > Inventory**, nuit par nuit ou avec **Bulk Update** ([guide](https://helpcentre.littlehotelier.com/en/articles/8673827-front-desk-manage-rates-availability-and-restrictions-in-the-inventory-grid)) |
| Fermer les ventes sur un seul canal | **Channel Manager > Inventory**, bouton **Channels** du tarif et **Stop Sell** ([guide](https://helpcentre.littlehotelier.com/en/articles/8673615-add-or-remove-stop-sells-for-specific-channels)) |
| Fermer les arrivées sur un seul canal | **Channel Manager > Inventory**, si votre compte vous permet de les modifier. Le guide de la ligne précédente ne couvre que les ventes |
| Chambres et leurs détails | **Front Desk > Setup > Property & Room Settings > Rooms & Rates** ([guide](https://helpcentre.littlehotelier.com/en/articles/8851270-create-edit-or-delete-room-types-in-front-desk)) |
| Textes et langues de la page de réservation | **Direct Booking > Setup > Property** ([guide](https://helpcentre.littlehotelier.com/en/articles/9427844-add-languages-and-translations)) |
| Codes promotionnels | **Direct Booking > Setup > Promotion Codes** ([guide](https://helpcentre.littlehotelier.com/en/articles/8673900-set-up-and-manage-promotion-codes)) |

**Channel Manager** et **Direct Booking** s'ouvrent depuis **My Apps**. Les guides sont les guides officiels, et les menus peuvent varier légèrement selon votre compte.

## Ce que votre IA peut changer et jusqu'où elle va

Voici le tableau à garder sous la main :

| Ce que vous demandez | Est-ce envoyé à Little Hotelier ? | Ce qu'il faut savoir |
|---|---|---|
| Écrire le prix de certaines nuits | **Oui, tout de suite** | Jusqu'à 200 nuits individuelles par demande. Ne modifie pas le prix d'un tarif dérivé, comme un non remboursable calculé à partir d'un autre |
| Ouvrir ou fermer les arrivées et les départs | **Oui, tout de suite** | Les tarifs dérivés s'ouvrent ou se ferment en même temps que la chambre. Si cette nuit n'a pas pu être lue avant, l'outil refuse de la modifier |
| Modifier le séjour minimum | **Oui, si vous le gérez ici** | Vous devez activer **Gérer le séjour minimum** dans **Arrivées, départs et séjours** |
| Fermer ou rouvrir les ventes sur un canal | **Passe par SiteMinder** | Jusqu'à 180 jours par demande. Nécessite un accès au channel manager |
| Fermer les arrivées ou les départs sur un canal | **Passe par SiteMinder** | Hostelworld ne le prend pas en charge. Ensuite, chaque nuit est relue pour vérifier si elle a changé |
| Enregistrer un prix fixe pour une nuit | **Pas encore** | C'est une règle. Elle n'est envoyée que lorsque vous recalculez et appliquez les prix |
| Modifier les règles de tarification ou les concurrents | **Non** | Cela change les calculs futurs, pas les prix d'aujourd'hui |
| Descriptions, traductions, détails des chambres | **Non** | Ils sont enregistrés dans Hotelier Tools. Vous les transférez par copier-coller |
| Créer ou mettre en pause des codes promo | **Ne comptez pas dessus** | Nous ne l'avons pas testé en conditions réelles. Faites-le à la main, dans **Promotion Codes** |

SiteMinder est l'entreprise derrière Little Hotelier, et son channel manager est le **Channel Manager** que vous ouvrez depuis votre compte. Si CTA, CTD et Stop Sell se confondent un peu dans votre esprit, tout est expliqué dans [comment fermer les arrivées, les départs et les ventes](/blog/little-hotelier-cta-ctd-stop-sell).

### Calculer un prix ne veut pas dire l'appliquer

Il est facile de confondre les choses, car il y a trois étapes distinctes :

1. **La règle** indique ce que vous voulez. Par exemple, « la Double à 95 € le 4 juin ».
2. **Le calcul** transforme vos règles en un prix recommandé pour chaque nuit.
3. **L'application** écrit ce prix dans Little Hotelier.

L'IA peut exécuter les trois, mais l'une n'entraîne pas automatiquement la suivante. Si elle répond « enregistré », demandez-lui où.

::screenshot{src="/images/blog/demo/en/pricing-settings-arrivals-departures-stays.webp" alt="Page Arrivées, départs et séjours dans la démo d'Hotelier Tools, avec la règle Pas d'arrivées, les jours de la semaine, un champ pour des dates précises et le texte avertissant que rien ici n'écrit dans Little Hotelier" caption="Une page de règles. Ce que vous enregistrez ici modifie les prochaines propositions, mais rien n'est écrit dans Little Hotelier tant que vous n'appliquez pas." path="/pricing/settings/restrictions"}
::

### Les descriptions n'arrivent pas seules sur votre page de réservation

Votre IA peut corriger ou traduire une description et l'enregistrer dans Hotelier Tools. Dès lors, l'IA qui prépare vos réponses aux clients l'utilise, mais votre page de réservation reste inchangée. La publication directe vers Little Hotelier est désactivée par défaut et nous ne l'avons pas testée en conditions réelles. La marche à suivre complète est dans [comment traduire la description de votre hôtel](/blog/translate-property-description-little-hotelier).

## Ce qu'elle ne peut pas changer

**À faire dans Little Hotelier :**

- créer des types de chambres, des tarifs ou des extras
- les taxes, les lits, les photos, les utilisateurs et les connexions de canaux
- annuler une réservation, changer ses dates ou marquer un client en no-show

Aucun outil n'est prévu pour cela. Mais avec un **Accès complet**, votre IA voit aussi certains outils techniques qui ne vérifient pas ce qu'on leur envoie. Si vous voulez la certitude qu'elle ne touchera à aucune réservation, utilisez la **Lecture seule**.

**Impossible à écrire canal par canal :** le prix et le séjour minimum. Le prix de chaque canal vient de votre tarif Little Hotelier plus la règle de ce canal. Pour faire bouger Booking.com, vous modifiez le tarif ou la règle.

**Décidé par une personne dans Hotelier Tools :** activer le **Pilote automatique** des prix ou ouvrir le **Portail client**.

**Bloqué par défaut pour une IA externe :** rembourser une somme, émettre ou renvoyer une facture, créer un lien de paiement, déposer l'enquête INE (l'enquête officielle de fréquentation pour les hôtels en Espagne), inviter quelqu'un dans l'équipe et répondre à un client depuis la boîte de réception.

## Votre propre IA ou le Chat IA d'Hotelier Tools ?

Il existe deux portes d'entrée, et leur comportement diffère précisément là où cela compte le plus :

| | Votre propre IA (Claude, ChatGPT…) | **Chat IA** (`/chat`), en bêta |
|---|---|---|
| Avant une modification | Dépend de votre application. Si elle appelle un outil qui écrit, il s'exécute | Une carte **Confirmation requise** s'affiche et rien ne se passe avant **Confirmer et exécuter** |
| Rembourser ou émettre des factures | Bloqué par défaut | Avec une carte de confirmation |
| Qui fournit l'IA | Votre compte Claude ou ChatGPT | Hotelier Tools, si l'IA est activée dans le tableau de bord. Consomme votre crédit IA |

Si l'idée qu'une machine touche à vos prix vous met mal à l'aise, utilisez le Chat IA pour modifier et votre propre IA pour poser des questions.

## Permissions : Lecture seule ou Accès complet

Quand vous connectez votre IA, la fenêtre **Autoriser l'accès MCP** s'ouvre. Vous avez deux choix à faire :

- **Ce qu'elle peut faire.** **Accès complet** est coché au départ. Passez-le sur **Lecture seule** pour commencer : elle voit ce que voit votre rôle et ne modifie rien.
- **Expire après.** 30, 90, 180 ou 365 jours. L'accès ne se renouvelle pas tout seul.

La permission ne se modifie pas après coup. Pour passer de l'une à l'autre, il faut reconnecter l'IA.

::callout{type="warning" title="Ce que signifie Accès complet"}
Avec cet accès, votre IA peut créer des réservations, modifier des prix, fermer les ventes, arrêter des tâches planifiées ou changer le mot de passe Little Hotelier enregistré, toujours dans les limites de votre rôle. Demander une proposition dans le chat est une bonne habitude, pas un verrou. Le verrou, c'est la **Lecture seule**.
::

Par défaut, le Propriétaire, l'Administrateur et le Responsable peuvent connecter une IA. La réception ne le peut pas, sauf si vous lui accordez cette permission. Les rôles sont détaillés dans [qui peut faire quoi dans votre équipe](/blog/team-roles-permissions-little-hotelier).

Un dernier point : la **Lecture seule** limite la connexion avec Hotelier Tools. Votre identifiant Little Hotelier permet toujours de tout modifier directement dans Little Hotelier.

## Comment procéder, étape par étape

### 1. Connectez votre IA en Lecture seule

Little Hotelier doit être connecté dans **Identifiants** (`/credentials`). L'adresse du serveur se trouve dans **API et MCP > Configuration MCP** (`/developer/mcp-setup`) :

`https://dashboard.hotelier.tools/api/mcp`

Les étapes propres à chaque application sont dans son guide : [Claude](/blog/connect-claude-to-little-hotelier), [ChatGPT](/blog/connect-chatgpt-to-little-hotelier) ou [Gemini, Grok et Codex](/blog/connect-gemini-grok-codex-to-little-hotelier).

### 2. Demandez d'abord une proposition

Précisez la chambre, les dates avec l'année, le canal et ce à quoi il ne faut pas toucher. « Augmente le week-end » peut vouloir dire bien des choses ; « la Double, nuits des 4 et 5 juin 2027, à 95 € » n'a qu'un seul sens.

### 3. Choisissez qui applique la modification

- **Vous**, dans **Configuration des prix** (`/price-recommendations`), avec la proposition sous les yeux.
- **Le Chat IA**, avec sa carte de confirmation.
- **Votre IA**, avec une nouvelle connexion en **Accès complet** qui expire après 30 jours. Dans Claude, ouvrez le connecteur, allez dans **Permissions** et réglez les outils qui écrivent sur **Always ask**. Cette option est déployée progressivement sur les offres payantes, vous ne l'avez peut-être pas encore ([aide Claude](https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork)).

### 4. Faites un essai sur une nuit lointaine

Une chambre, une nuit, dans plusieurs mois. Si quelque chose tourne mal, vous avez le temps de corriger avant que quelqu'un ne réserve.

### 5. Vérifiez et fermez l'accès

Contrôlez le résultat dans Little Hotelier. Si vous avez créé une connexion en **Accès complet**, coupez-la une fois terminé, dans **API et MCP > Clés API** (`/developer/api-keys`), avec **Révoquer**. Celle en **Lecture seule** peut rester active.

## Exemple : week-end de fête à l'Hostal Las Tinajas

L'Hostal Las Tinajas est fictif, tout comme ses douze chambres et sa propriétaire, Marta. La fête a lieu du vendredi 4 au dimanche 6 juin 2027. Avec son IA en **Lecture seule**, elle écrit :

::prompt{label="Votre IA, en Lecture seule"}
Avec Hotelier Tools, regarde la Double pour les nuits des 4, 5 et 6 juin 2027. Je veux 95 € le vendredi et le samedi, pas d'arrivées le samedi, et pas d'arrivées le dimanche uniquement sur Booking.com. Fais-moi un tableau avec ce qui est en place actuellement, ce qui changerait et où chaque élément est écrit. Ne modifie rien.
::

Le tableau qu'elle obtient :

| Nuit | Actuel | Proposition | Où c'est écrit |
|---|---|---|---|
| Vendredi 4 | 78 €, arrivées ouvertes | 95 € | Little Hotelier |
| Samedi 5 | 82 €, arrivées ouvertes | 95 €, pas d'arrivées | Little Hotelier |
| Dimanche 6 | 70 €, arrivées ouvertes | 70 €, pas d'arrivées sur Booking.com | SiteMinder |

Marta remarque deux choses. D'abord, fermer les arrivées du samedi dans Little Hotelier ne vaut pas que pour Booking.com : cela s'applique aussi à son site web et aux autres canaux qui gèrent cette restriction. Cela lui convient : ceux qui arrivent le vendredi peuvent rester les deux nuits. Ensuite, son tarif non remboursable n'apparaît pas dans le tableau. Il est dérivé : son prix est calculé à partir de la Double, et la fermeture du samedi s'applique aussi à lui.

Elle garde le tableau avec les anciens prix, au cas où elle voudrait revenir en arrière. Elle applique ensuite les prix et les arrivées dans le Chat IA, vérifie la carte et confirme. Elle demande la fermeture Booking.com séparément, afin de contrôler chaque chose au bon endroit.

::callout{type="tip" title="Votre pilote automatique est-il activé ?"}
Un prix saisi à la main peut bouger au prochain calcul. Si vous voulez qu'il reste fixe, demandez aussi qu'il soit enregistré comme prix fixe pour ces nuits, et que les fermetures soient conservées telles que vous les avez réglées. Vous retrouverez le prix fixe dans **Paramètres de tarification > Règles par date** (`/pricing/settings/dates`).
::

## Cinq prompts à copier

Remplacez ce qui est entre crochets. Les quatre premiers ne font que lire. Le cinquième modifie vraiment quelque chose : il demande un **Accès complet** ou le Chat IA.

::prompt{label="1. Les nuits impossibles à vendre"}
Avec Hotelier Tools, dis-moi quelles nuits des 30 prochains jours ne peuvent pas être réservées pour chaque chambre et pourquoi : pas de prix, pas d'arrivées, pas de départs ou non lue.
::

::prompt{label="2. Les règles en langage simple"}
Explique-moi mes règles de tarification comme si je venais de commencer à l'hôtel, et dis-moi pourquoi [chambre] a ce prix recommandé pour la nuit du [date avec l'année].
::

::prompt{label="3. Les descriptions qui se contredisent"}
Lis la description de mon établissement, les descriptions des chambres et mes conditions. Y a-t-il des contradictions sur les horaires, le parking, le petit-déjeuner, les lits ou les animaux ? Fais-moi une liste et ne modifie rien.
::

::prompt{label="4. Ce qui a changé"}
Montre-moi les prix écrits dans Little Hotelier au cours des 7 derniers jours, avec l'ancienne valeur, la nouvelle et la raison.
::

::prompt{label="5. Un seul canal"}
Je veux fermer les arrivées sur Booking.com pour la nuit du [date avec l'année] pour [chambre]. Montre-moi d'abord l'état actuel et attends mon feu vert. Ne touche ni aux autres canaux ni aux autres dates. Quand tu as fini, dis-moi ce qui a réellement changé et ce qui n'a pas bougé.
::

Vous trouverez d'autres idées pour le quotidien dans [des prompts pour utiliser Little Hotelier avec une IA](/blog/ai-prompts-little-hotelier-recipes).

## Comment vérifier que le changement est arrivé dans Little Hotelier

Un « C'est fait » de l'IA ne suffit pas. Vérifiez ici :

| Ce que vous avez modifié | Où vérifier |
|---|---|
| Prix, arrivées, départs, séjour minimum | **Front Desk > Inventory** dans Little Hotelier |
| Ventes ou arrivées d'un canal | **Channel Manager > Inventory** dans Little Hotelier |
| Chaque prix appliqué, avec date et raison | **Historique et résultats** (`/pricing-log`) dans Hotelier Tools |
| Descriptions | Votre page de réservation, après les avoir collées |

Quand l'IA applique des prix, un e-mail récapitulant les changements est aussi envoyé aux destinataires de vos rapports, sauf si vous lui demandez de ne pas l'envoyer. Si vous les appliquez vous-même depuis la page, cochez d'abord **M'envoyer un e-mail avec ces changements**.

## Limites

- La connexion avec votre IA et le Chat IA sont en **bêta**. La partie tarification est en **alpha**.
- Une IA peut mal lire une date ou une chambre. Relisez le tableau avant de dire oui.
- Il n'y a pas d'annulation automatique.
- Ce que lit votre IA est transmis à l'entreprise qui la fournit. Elle n'a pas besoin du nom des clients pour régler vos paramètres, ne les lui demandez donc pas.

::callout{type="info" title="Outil indépendant"}
Hotelier Tools n'est ni affilié ni approuvé par SiteMinder, Little Hotelier, Anthropic ou OpenAI. Il se connecte avec les identifiants Little Hotelier de votre propre hôtel.
::

::demo-cta{path="/price-recommendations"}
::

Vous pouvez commencer avec Hotelier Tools **gratuitement, sans carte bancaire** : [créez votre compte](https://dashboard.hotelier.tools/register), ou jetez d'abord un œil à la [démo ouverte](https://demo.hotelier.tools), sans inscription.

## En résumé

- Une IA peut modifier les prix de nuits précises, les arrivées et les départs dans Little Hotelier. Les fermetures par canal passent par SiteMinder.
- Les règles de tarification et les descriptions restent dans Hotelier Tools tant que vous ne les appliquez ou ne les collez pas.
- Les chambres, les tarifs, les taxes, les photos et les connexions restent à votre charge.
- Commencez en **Lecture seule**, demandez un tableau avant/après et testez sur une nuit lointaine.
- Vérifiez toujours dans **Inventory**. Si ce n'est pas là, ce n'est pas arrivé.
