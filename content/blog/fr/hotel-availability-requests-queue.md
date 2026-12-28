---
title: "Un client demande des dates que vous ne pouvez pas encore vendre ? Tenez une file de disponibilité"
seoTitle: "Demandes de disponibilité à l'hôtel : n'en perdez plus"
description: "Dates complètes ou sans tarif : l'e-mail se perd vite. Tenez un registre, ou laissez une file vérifier et prévenir le client dès qu'il y a de la place."
date: 2026-11-05
updated: 2026-12-28
category: operations
tags: [disponibilité, liste d'attente, demandes, little hotelier, demandes de groupe, réservation directe]
keywords: [client demande dates pas encore ouvertes hôtel, suivi demandes disponibilité hôtel, modèle registre demandes hôtel, prévenir client chambre disponible, tarifs hôtel pas encore chargés moteur de réservation, demande groupe hôtel complet, liste d'attente hôtel dates futures, liste d'attente little hotelier, comment suivre demandes de chambres hôtel]
feature: waitlist
demoPath: /availability-watch
cover: /images/blog/demo/en/availability-queue-requests.webp
coverAlt: "Page File de disponibilité dans Hotelier Tools : le bouton Ajouter à la file, la carte Page publique de liste d'attente indiquée comme ouverte avec son lien, et la section Dans la file avec trois demandes actives : Tom Walker (e-mail et WhatsApp, 1 chambre de tout type, du 27 au 29 novembre), Lena Fischer (1 Doble Superior, du 18 au 21 décembre) et Viajes Ejemplo (agence), qui demande 3 Doble Estándar plus 1 Familiar 4 pax du 26 au 29 mars 2027"
featured: true
faq:
  - q: "Que faire lorsqu'un client demande des dates pour lesquelles mes tarifs ne sont pas encore fixés ?"
    a: "Notez la demande avec les nuits exactes, les chambres et les coordonnées, dites au client que vous lui écrirez dès l'ouverture des dates, et consultez votre liste chaque fois que vous chargez de nouveaux tarifs. Un outil comme la file de disponibilité d'Hotelier Tools s'occupe de la vérification à votre place, toutes les 3 heures par défaut, et écrit au client dès qu'il trouve les chambres libres. Attention : cette vérification compte les chambres, pas les prix. Tant que vous n'ouvrez pas les dates, marquez-les dans Little Hotelier comme fermées à l'arrivée (CTA) sur chaque tarif."
  - q: "Une demande de disponibilité bloque-t-elle une chambre pour le client ?"
    a: "Non. Rien n'est réservé ni bloqué. Quand les chambres se libèrent, le client reçoit un message avec un lien de réservation, et la chambre revient à celui qui réserve en premier. Précisez-le clairement dans chaque réponse."
  - q: "Comment la file sait-elle qu'un séjour est vraiment libre ?"
    a: "Elle lit l'inventaire de Little Hotelier pour chaque nuit du séjour et retient le nombre le plus bas. Un jour d'arrivée fermé à l'arrivée, un jour de départ fermé au départ ou une nuit absente de l'inventaire compte pour zéro, afin que « pas de données » ne soit jamais interprété comme « libre ». Le séjour minimum, le prix et la case Close Channels n'entrent pas en ligne de compte."
  - q: "Que se passe-t-il si seulement une partie des chambres demandées par une agence se libère ?"
    a: "C'est une disponibilité « partielle ». Par défaut, seul l'établissement est prévenu, une seule fois, afin que vous puissiez appeler l'agence et proposer ce qui est libre. La demande reste dans la file tant que toutes les chambres ne sont pas libres."
  - q: "Un client peut-il recevoir le même message deux fois ?"
    a: "Non. Une demande signale une seule fois que tout ce qui a été demandé est libre, puis se ferme. Hotelier Tools refuse aussi d'inscrire deux fois la même personne pour les mêmes dates, que la demande vienne du tableau de bord, d'un assistant, de l'API ou de la page publique."
  - q: "Hotelier Tools fait-il partie de Little Hotelier ?"
    a: "Non. Hotelier Tools est un outil indépendant, qui n'est ni affilié à SiteMinder ou Little Hotelier, ni approuvé par eux. Il lit les disponibilités avec les propres identifiants Little Hotelier de votre hôtel et ne crée ni ne modifie jamais de réservation depuis la file."
---

Si votre hôtel ou votre maison d'hôtes utilise Little Hotelier et qu'un client demande des dates que vous ne pouvez pas vendre aujourd'hui (complètes, fermées ou pas encore tarifées), notez la demande avec les nuits exactes, les chambres et les coordonnées, et consultez cette liste à chaque changement. Le plus rapide est une file qui vérifie Little Hotelier à votre place : la **File de disponibilité** d'Hotelier Tools passe en revue chaque demande toutes les 3 heures et envoie au client un seul message, avec un lien de réservation, dès qu'elle trouve toutes les nuits demandées libres.

## Pourquoi les demandes de disponibilité se perdent-elles ?

Parce que la question arrive à un endroit et que la réponse tombe ailleurs, des semaines plus tard. Les cas classiques :

- **L'e-mail ou le message WhatsApp est enfoui.** « Avez-vous une double pour la première semaine d'août ? » arrive en mars. Le jour où des chambres se libèrent, le message est 400 e-mails plus bas et plus personne ne se souvient de qui avait demandé.
- **Les dates n'ont pas encore de tarif.** Vous n'avez pas encore chargé les prix de l'été prochain, donc le moteur de réservation n'affiche rien et le client vous écrit. Vous répondez « nous vous tiendrons au courant », puis vous chargez les tarifs un après-midi de rush.
- **Les dates sont complètes.** Une annulation libère une chambre un mardi à 10 h 00. Le client qui avait demandé en janvier n'en entend jamais parler, et une OTA la revend.
- **Une agence veut plusieurs chambres.** Trois doubles et une familiale pour le week-end de Pâques. Vous avez deux doubles. Est-ce un non, ou un coup de fil ?
- **Une partie de la demande devient possible.** Deux des trois nuits se libèrent, ou une des deux chambres. Personne ne vérifie à la main chaque nuit de chaque demande.

Chacun de ces cas est une réservation directe que vous aviez déjà dans votre boîte de réception.

## Comment suivre les demandes de disponibilité à la main ?

Un simple registre fonctionne si quelqu'un le tient à jour. Une ligne par demande :

| Ce qu'il faut noter | Pourquoi |
|---|---|
| Date de la demande et canal (e-mail, WhatsApp, téléphone) | Pour retrouver le message d'origine |
| Nom, e-mail et téléphone avec indicatif pays | Pour répondre par le même canal |
| Première nuit et jour de départ | Un séjour a besoin de chaque nuit, pas seulement de la première |
| Chambres et types de chambres, par type pour les groupes | « 3 doubles + 1 familiale » n'est pas « 4 chambres » |
| Pourquoi vous ne pouviez pas vendre | Complet, fermé ou sans tarif : chaque motif vous indique quand revérifier |
| Statut et date | En attente, proposé, réservé, abandonné |

**Quand vérifier :**

- **Chaque fois que vous chargez ou ouvrez des tarifs.** Dans Little Hotelier, vous définissez les tarifs et fermez ou ouvrez les dates dans **Front Desk > Inventory**, une par une ou avec **Bulk Update** ([centre d'aide Little Hotelier](https://helpcentre.littlehotelier.com/en/articles/8673827-front-desk-manage-rates-availability-and-restrictions-in-the-inventory-grid), en novembre 2026). Filtrez votre registre sur les dates que vous venez d'ouvrir.
- **Chaque fois qu'une annulation arrive** pour des dates présentes dans le registre.
- **Une fois par semaine**, pour clôturer les demandes dont les dates sont passées.

**Comment répondre :** envoyez au client un lien de réservation directe pour ses dates exactes, précisez clairement que rien n'est bloqué, et fixez une date limite si vous faites la proposition à plusieurs personnes. Si vous travaillez dans Gmail, un libellé comme « Demandes de disponibilité » regroupe les e-mails d'origine ([Aide Gmail](https://support.google.com/mail/answer/118708)).

Le point faible reste humain : il faut que quelqu'un compare chaque nuit de chaque ligne avec l'inventaire, et pense à le faire.

## La méthode rapide : la file de disponibilité d'Hotelier Tools

La **File de disponibilité** (`/availability-watch`, bêta) garde la liste et fait la vérification. Vous ajoutez un séjour une fois. Une tâche planifiée lit Little Hotelier pour toute la file et, quand elle trouve les chambres libres sur chaque nuit, le client, vous ou les deux êtes prévenus par e-mail ou WhatsApp. Rien n'est réservé ni bloqué, et le message le dit.

1. Ouvrez **File de disponibilité** et remplissez **Ajouter un séjour à surveiller** : les nuits, **Chambres nécessaires** et **Types de chambre**. Pour une agence, cochez **Nombres différents par type de chambre**. Ces dates ne sont pas encore en vente ? Avant de les ajouter, fermez-les à l'arrivée (**CTA**) dans Little Hotelier : la raison est expliquée plus bas.
2. Sous **Prévenir le client** et **Prévenir l'établissement**, choisissez les canaux et les situations dans lesquelles chacun est prévenu.
3. Cliquez sur **Ajouter à la file**.
4. Regardez la carte **Vérifications de la file**. Sur les comptes dotés d'un accès Little Hotelier, la tâche est configurée automatiquement, toutes les 3 heures, jour et nuit. Si elle indique **Pas encore configurée**, cliquez sur **Vérifier toutes les 3 heures**. Pour une autre fréquence, cliquez sur **Modifier** (ou **Choisir**, s'il n'y a pas encore de tâche) ; le plus fréquent autorisé est toutes les 20 minutes. Si quelqu'un la met en pause ou la supprime, rien n'est vérifié.

Le pas-à-pas pour les dates complètes et les annulations se trouve dans le guide dédié, [comment gérer une liste d'attente pour les dates complètes](/blog/hotel-waitlist-sold-out-dates). Pour les grandes dates, avec des réponses prêtes à l'emploi, consultez [août, Pâques et les longs week-ends](/blog/hotel-waitlist-august-easter-long-weekends). Ce guide explique comment la file décide et comment les demandes y entrent.

::screenshot{src="/images/blog/demo/en/availability-queue-requests.webp" alt="Page File de disponibilité : le bouton Ajouter à la file, la carte Page publique de liste d'attente indiquée comme ouverte avec son adresse, et Dans la file avec trois entrées actives : Tom Walker par e-mail et WhatsApp pour 1 chambre de tout type, du 27 au 29 novembre 2026, et Lena Fischer pour 1 Doble Superior, du 18 au 21 décembre 2026, toutes deux marquées Pas encore vérifiée ; et Viajes Ejemplo (agence) pour 3 Doble Estándar plus 1 Familiar 4 pax, du 26 au 29 mars 2027" caption="Une seule liste pour toutes les demandes : un client seul, un message WhatsApp et un groupe d'agence des mois à l'avance." path="/availability-watch"}
::

### Comment la file décide-t-elle qu'un séjour est libre ?

- **La nuit avec le moins de chambres l'emporte.** Un type de chambre avec quatre chambres libres le vendredi et aucune le samedi ne permet pas de vendre un séjour du vendredi au dimanche. La file retient le chiffre le plus bas sur l'ensemble des nuits, soit ce que vous pouvez réellement vendre.
- **Fermé à l'arrivée et fermé au départ comptent comme complet.** Un jour d'arrivée fermé à l'arrivée, un jour de départ fermé au départ ou une nuit absente de l'inventaire compte pour zéro, même si le nombre de chambres dit le contraire. « Pas de données » n'est jamais lu comme « libre ».
- **Le séjour minimum ne compte pas.** Pour le séjour exact, la file regarde les chambres ainsi que les jours d'arrivée et de départ, pas le nombre minimum de nuits. Si quelqu'un demande une nuit et que votre tarif en exige deux, il risque de recevoir le message puis de ne pas pouvoir réserver sur votre site. Saisissez le séjour avec les nuits que vous vendez vraiment.
- **Le prix et Close Channels ne comptent pas non plus.** La file ne vérifie pas si la nuit a un tarif, ni la case **Close Channels** de Little Hotelier. Une nuit que vous avez fermée uniquement de cette façon, avec des chambres invendues, peut apparaître comme libre.
- **Pour les dates sans prix, utilisez CTA.** Marquez les nuits de la saison prochaine comme fermées à l'arrivée (**CTA**), sur tous les tarifs de chaque chambre, jusqu'à ce que vous ayez vos prix, et toute personne demandant à arriver en août attendra dans la file. La première vérification après le chargement des prix et le retrait de cette restriction trouve les chambres libres, et le client est prévenu sans que vous ayez à chercher quoi que ce soit.
- **Une seule vérification pour toute la file.** Chaque demande en attente est vérifiée à chaque passage, de sorte que deux clients qui attendent la même nuit sont prévenus de la même annulation en même temps. Little Hotelier est lu une fois par date d'arrivée, pas une fois par demande.
- **Elle prévient une seule fois.** Quand une demande est annoncée comme disponible, elle se ferme. Les disponibilités vont et viennent, et un client ne doit pas recevoir un message à chaque vérification pour la même chambre.
- **Un séjour déjà commencé est retiré de la file**, et rien n'est envoyé.

### Qui reçoit quoi : disponible, partiel ou sur le point d'expirer

Sous **Le prévenir quand** (le client) et **Nous prévenir quand** (vous), vous choisissez les situations pour lesquelles chacun souhaite être averti :

| Situation | Libellé dans le formulaire | Qui est prévenu par défaut |
|---|---|---|
| **Disponible** : toutes les chambres demandées peuvent être réservées sur chaque nuit | **Tout ce qui a été demandé est libre** | Le client et l'établissement. La demande se ferme. |
| **Partiel** : quelque chose s'est libéré, mais moins de chambres que demandé | **Certaines chambres se sont libérées, mais pas toutes** | L'établissement uniquement. Cela mérite un coup de fil, pas un e-mail automatique. |
| **Sur le point d'expirer** : le séjour commence dans moins de 48 heures et rien n'a été trouvé | **Sur le point d'expirer sans rien trouvé** | L'établissement uniquement. Votre dernière chance de proposer une alternative. |
| **Dates proches** : ce qui a été demandé reste complet, mais un autre séjour partageant au moins une nuit est libre | **Des dates proches sont libres** | L'établissement, et seulement si vous activez cette option. Le client, s'il l'a aussi demandé. |
| **Autre chambre** : le type demandé est complet, mais un autre est libre aux mêmes nuits | **Un autre type de chambre est libre** | Même règle que ci-dessus. |

Seule la première situation ferme la demande. Les deux dernières sont désactivées tant que vous ne les activez pas sous **Dates et chambres proches** (`/availability-watch/settings`), et chaque suggestion n'est envoyée qu'une seule fois.

Une disponibilité partielle qui n'évolue pas est signalée une seule fois, pas à chaque passage, et la demande reste en attente jusqu'à ce que toutes les chambres soient libres. C'est le cas typique des agences.

Un exemple avec des chiffres inventés : Viajes Ejemplo demande trois doubles à 90 € et une familiale à 140 €, du 26 au 29 mars 2027. Soit 410 € par nuit et 1 230 € pour les trois nuits. Un mardi, deux doubles se libèrent. L'agence ne reçoit pas un e-mail dont elle ne peut rien faire ; c'est vous qui recevez l'alerte : **Disponibilité partielle**. Vous appelez, vous proposez les deux doubles (540 € pour les trois nuits) et la demande reste dans la file au cas où le reste apparaîtrait. Pensez-y toutefois : si l'agence prend les deux doubles, modifiez l'entrée pour ne garder que ce qu'il manque encore. Sinon, vous continuerez à attendre quatre chambres pour quelqu'un qui n'en a plus besoin que de deux.

### E-mail ou WhatsApp, pour le client et pour vous

Le client peut être prévenu par e-mail, par WhatsApp ou par les deux, et l'établissement sur ses propres canaux. Les messages WhatsApp partent depuis votre numéro connecté ([WhatsApp avec Little Hotelier](/blog/whatsapp-little-hotelier)) ; le numéro de téléphone doit inclure son indicatif pays, et Hotelier Tools n'en invente jamais un. Laissez **E-mail de l'établissement** vide pour utiliser l'adresse de notification de votre compte. L'e-mail envoyé au client est rédigé dans la langue choisie sous **Langue du client** et, si tout ce qui a été demandé est libre, contient un lien de réservation directe avec les dates et le nombre de chambres déjà remplis (il vous faut une page de réservation). Il inclut aussi une phrase fixe indiquant que la vérification tourne toutes les 3 heures et que la liste est nouvelle : elle ne change pas même si vous vérifiez plus souvent. **Historique** (`/availability-watch/history`) conserve le message exact envoyé pour chaque demande.

::screenshot{src="/images/blog/demo/en/availability-queue-history.webp" alt="Page Historique de la liste d'attente : compteurs de 1 Satisfaite, 1 Expirée, 1 Annulée et 3 Avec un message, puis les entrées clôturées : Pierre Dubois, satisfaite, une chambre s'est libérée et a été annoncée (AVAILABLE Doble Superior ×3, client prévenu par e-mail, hôtel par e-mail) avec un bouton Ce qui a été envoyé ; Lucas Moreau, expirée car le séjour a commencé avant qu'une chambre ne se libère ; Sean Murphy, annulée par l'établissement car le client a réservé d'autres dates par téléphone" caption="Chaque demande clôturée reste archivée, avec le message exact reçu par le client." path="/availability-watch/history"}
::

### Les demandes qui arrivent dans la boîte de réception

Les assistants IA ([Chat IA](/blog/ai-assistant-hotel-front-desk), bêta, et l'assistant de boîte de réception, alpha) savent quand votre établissement utilise la file. Lorsqu'un client demande des dates et que le moteur de réservation ne trouve rien à vendre, l'assistant propose la liste d'attente dans la même réponse au lieu de s'arrêter à « pas de disponibilité ». Il vérifie d'abord si cette personne attend déjà, par e-mail ou téléphone, et ne l'ajoute jamais deux fois pour les mêmes dates. La demande apparaît sous forme de carte que vous confirmez, avec le client, le séjour, les chambres et qui sera prévenu. Si seulement certaines chambres peuvent être réservées, il les propose avec leur prix et suggère la file pour le reste. Plus de détails dans [réponses IA aux messages clients](/blog/ai-replies-guest-messages).

## Laissez les clients s'inscrire sur votre site : la page publique de liste d'attente

La **Page publique de liste d'attente** (`/availability-watch/public`) permet aux clients de s'inscrire eux-mêmes. Elle est désactivée tant que vous n'activez pas **Page ouverte**, et **Demander aux clients de confirmer leur e-mail (double opt-in)** est activé par défaut : une demande n'entre dans la file qu'une fois confirmée par le client depuis un e-mail. Vous pouvez l'ouvrir pour **Tout séjour futur** ou **Uniquement les séjours entre ces dates**.

**Réservable tout de suite : on réserve, on n'attend pas.** Quand un client choisit un séjour, le formulaire interroge votre page de réservation publique (il n'accède pas à votre compte Little Hotelier) pour ces dates et ce nombre de personnes. Si des chambres sont libres, il affiche les prix avec votre code promo direct appliqué et un bouton **Réserver maintenant**, sans mettre ce séjour sur liste d'attente. S'il ne reste que d'autres types de chambres ou moins de chambres, il les affiche et laisse le client s'inscrire pour le reste. S'il ne parvient pas à lire ces prix, il le signale et le client peut tout de même s'inscrire.

::screenshot{src="/images/blog/demo/en/availability-queue-bookable-now.webp" alt="Formulaire public de liste d'attente du 18 au 21 décembre 2026, 1 chambre pour 2 adultes : un encadré vert indiquant Bonne nouvelle : vous pouvez réserver ces dates dès maintenant, avec Dormitorio 6 camas mixto, Doble Estándar, Doble Superior et Familiar 4 pax, les chambres restantes, les prix barrés et les totaux remisés par tarif, la mention du code de réduction direct DEMOSOL et un bouton Réserver maintenant" caption="Si les dates peuvent être réservées, le client voit votre tarif direct et réserve au lieu d'attendre." path="/waitlist"}
::

Vous désactivez cette vérification sous **Quand une chambre est libre maintenant**. Sur la même carte, vous pouvez retirer le lien **Réserver sur notre site**. Les autres réglages déterminent ce que voient les clients :

- **Apparence de votre page de réservation :** collez votre adresse direct-book.com et cliquez sur **Importer**. C'est ici que vous choisissez d'afficher ou non les photos et descriptions des chambres.
- **Avertissements d'arrivée et de départ :** la page avertit, sans jamais refuser, quand un client choisit un jour que vous fermez habituellement aux arrivées ou aux départs, et suggère des dates qui fonctionnent.
- **Bannière publique et occupation :** par défaut, elle affiche uniquement un avis de statut pour les prochains jours, comme **Complet** ou **Disponibilité limitée**. Les chiffres et pourcentages sont désactivés. Réfléchissez avant de les activer : tout le monde peut les voir, vos concurrents compris.

Le thème, les couleurs, la bannière, le nom, l'adresse, les coordonnées et les liens de carte se trouvent ailleurs, sous **Paramètres du site public** (`/settings/guest-profile`), car ils sont communs à toutes vos pages clients. Chaque élément peut venir **De la fiche de l'établissement**, avoir une **Valeur propre à cette page**, ou être réglé sur **Ne pas afficher**. Les adresses de connexion ne sont jamais montrées aux clients.

::screenshot{src="/images/blog/demo/en/availability-queue-public-settings.webp" alt="Paramètres de la page publique de liste d'attente : la carte Quand une chambre est libre maintenant avec Vérifier la disponibilité sur le moteur de réservation et Afficher le lien « Réserver sur notre site » tous deux activés, et le code promo direct DEMOSOL avec son lien de réservation ; dessous, la carte Apparence de votre page de réservation avec un champ pour l'adresse direct-book.com et un bouton Importer, Rien n'a encore été importé" caption="Le moteur de réservation est vérifié en premier ; plus bas, la page reprend l'apparence de votre page de réservation." path="/availability-watch/public"}
::

### Partager un lien prérempli ou intégrer le formulaire

**Partager et intégrer** (`/availability-watch/embed`) prépare deux éléments à copier. Un **Lien** qui préremplit le formulaire, avec les mêmes noms de paramètres que votre page de réservation (`checkInDate`, `checkOutDate`, `items[0][adults]`, `promocode`, `locale`), afin que vous puissiez répondre à une demande avec un lien contenant déjà les dates du client. Et un **Cadre pour votre site** : un `<iframe>` en pleine largeur ou en 480, 640 ou 800 px, avec aperçu. Seule cette page publique peut être intégrée sur d'autres sites ; le reste du tableau de bord ne le peut pas.

::screenshot{src="/images/blog/demo/en/availability-queue-embed.webp" alt="Page Partager et intégrer : Ce que le lien remplit avec Vos nuits, Chambres, Adultes, Enfants, Type de chambre (facultatif), Langue réglée sur Celle du client et Code promo affichant DEMOSOL, et la carte Lien avec l'adresse de la liste d'attente, Copier le lien et Ouvrir" caption="Répondez à une demande avec un lien qui contient déjà les dates du client." path="/availability-watch/embed"}
::

## La file alimente votre tarification

Des personnes qui attendent une nuit, c'est de la demande. Dans la tarification dynamique d'Hotelier Tools (alpha), chaque demande en attente augmente la recommandation de prix de cette nuit de 3 %, jusqu'à 12 % par nuit, uniquement pour les types de chambres demandés, et un même client ne compte qu'une fois. Vous pouvez modifier ou désactiver ce réglage dans les règles tarifaires (`/pricing/settings/rules`) : **Hausse par client sur la liste d'attente** et **Ne jamais monter de plus de, pour la liste d'attente**. Voir [la tarification dynamique pour les petits hôtels](/blog/dynamic-pricing-little-hotelier).

## Pour les développeurs : MCP et REST

Les outils MCP (`availability_watch_list`, `_add`, `_update`, `_cancel`, `_check_now`, `_schedule`, `_set_schedule`, plus `list_room_types`) et l'API REST (`/api/v1/availability-watch`) font la même chose, avec le même contrôle de doublons. Lancer une vérification de la file envoie de vrais messages, c'est pourquoi le Chat IA vous demande confirmation. Voir [le guide de l'API Little Hotelier](/blog/little-hotelier-api) et [comment connecter Claude à Little Hotelier](/blog/connect-claude-to-little-hotelier).

## Ce que la file ne fait pas

- **Elle ne bloque ni ne réserve rien.** La chambre revient à celui qui réserve en premier, quel que soit le canal.
- **Elle ne crée aucune réservation** et ne modifie rien dans Little Hotelier.
- **Elle n'est jamais plus rapide que sa fréquence de vérification.** Avec la vérification standard, un message peut prendre plusieurs heures. En haute saison, descendez à toutes les 20 ou 30 minutes.
- **Ce n'est pas « premier arrivé, premier servi ».** Elle prévient toutes les personnes qui correspondent lors du même passage. Si vous voulez un ordre, faites-vous prévenir uniquement vous et passez les appels vous-même.
- **Elle voit ce que Little Hotelier affiche.** Si la lecture de l'inventaire renvoie les tarifs mais aucun nombre de chambres, la page affiche **Little Hotelier ne renvoie pas le nombre de chambres** au lieu de considérer les dates comme complètes.
- **Elle ne regarde ni les prix ni le séjour minimum.** Avant de mettre en file des dates que vous ne vendez pas encore, relisez l'astuce du **CTA** ci-dessus.

::demo-cta{path="/availability-watch"}
::

Tout ce que fait la file est présenté sur la [page liste d'attente](/tools/bot/waitlist). Vous pouvez commencer avec Hotelier Tools **gratuitement, sans carte bancaire** : [créez votre compte](https://dashboard.hotelier.tools/register), ou jetez d'abord un œil à la [démo ouverte](https://demo.hotelier.tools), accessible sans inscription.

::callout{type="info" title="Outil indépendant"}
Hotelier Tools n'est ni affilié à SiteMinder ou Little Hotelier, ni approuvé par eux. Il lit les disponibilités avec les propres identifiants Little Hotelier de votre hôtel et ne crée ni ne modifie jamais de réservation depuis la file.
::

Voir aussi : [que répondre en août, à Pâques et lors des longs week-ends](/blog/hotel-waitlist-august-easter-long-weekends), [CTA, CTD, séjour minimum et stop sell](/blog/little-hotelier-cta-ctd-stop-sell), [une adresse e-mail d'hôtel pour les factures fournisseurs](/blog/hotel-email-address), [les codes promo dans Little Hotelier](/blog/little-hotelier-promo-codes).

## En résumé

- Les demandes se perdent parce que la question arrive bien avant la réponse : messages enfouis, dates sans prix, nuits complètes, demandes de groupe, disponibilités partielles.
- À la main : notez les nuits, les chambres par type, les coordonnées et la raison pour laquelle vous ne pouviez pas vendre, puis vérifiez à chaque chargement de tarifs ou annulation.
- La **File de disponibilité** d'Hotelier Tools (bêta) vérifie chaque demande selon un même calendrier, toutes les 3 heures par défaut, considère les nuits sans données et les arrivées fermées comme complètes, et prévient le client une seule fois avec un lien de réservation.
- Par défaut, les disponibilités partielles et les demandes sur le point d'expirer ne sont envoyées qu'à l'établissement ; quand tout est libre, les deux sont prévenus.
- Les clients peuvent s'inscrire eux-mêmes depuis une page publique qui, si les dates peuvent déjà être réservées, leur propose d'abord de réserver. Rien n'est jamais bloqué.
