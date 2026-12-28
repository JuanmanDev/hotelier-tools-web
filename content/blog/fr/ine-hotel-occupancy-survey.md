---
title: "Enquête d'occupation hôtelière INE en Espagne : comment la remplir depuis Little Hotelier"
seoTitle: "Enquête d'occupation INE depuis Little Hotelier (Espagne)"
description: "Enquête hôtelière INE en Espagne avec Little Hotelier : données demandées, province des clients, rejet d'une semaine seule et moment d'envoi."
date: 2026-10-03
updated: 2026-12-28
category: compliance
tags: [ine, espagne, conformité, rapports, little hotelier]
keywords: [enquête occupation hôtelière ine, enquête ine hôtel espagne, encuesta ocupacion hotelera ine, enquête ine iria, enquête ine obligatoire, amende enquête ine, iria rejette fichier xml, province client little hotelier]
feature: ine-reports
demoPath: /reports/guest-origins
cover: /images/blog/demo/en/ine-guest-origins-report.webp
coverAlt: "Statistiques d'origine des clients (le rapport INE) dans Hotelier Tools du 27 septembre au 3 octobre 2026 : 8 arrivées, 24 nuitées, 3,4 clients par jour et 3 avec données manquantes, au-dessus des onglets Résumé quotidien, Par origine, Chambres, ADR par client et Qualité des données"
faq:
  - q: "L'enquête d'occupation de l'INE est-elle obligatoire pour un petit hostal (maison d'hôtes espagnole) ou un B&B ?"
    a: "Oui, si l'INE, l'institut national espagnol de la statistique, a sélectionné votre établissement. L'enquête couvre tous les établissements de type hôtelier en Espagne, y compris les hostales et les pensiones, et le questionnaire de l'INE précise que la réponse est obligatoire. Si vous avez reçu un courrier ou un e-mail de l'INE contenant un numéro d'ordre et un mot de passe, vous devez y répondre."
  - q: "Quel est le montant de l'amende si l'on ne répond pas à l'enquête de l'INE ?"
    a: "La loi espagnole sur la statistique publique prévoit de 60,11 € à 300,51 € pour les infractions légères, de 300,52 € à 3 005,06 € pour les infractions graves et de 3 005,07 € à 30 050,61 € pour les infractions très graves. Répondre en retard ou ne pas répondre du tout constitue une infraction légère si cela ne nuit pas gravement à la statistique. Envoyer de fausses données ou refuser de manière répétée est une infraction très grave."
  - q: "L'enquête de l'INE utilise-t-elle la nationalité du client ou son lieu de résidence ?"
    a: "Son lieu de résidence. Vous avez besoin du pays de résidence de chaque client et, pour ceux qui vivent en Espagne, de leur province également. Un citoyen allemand qui vit à Valence compte comme résident de Valence."
  - q: "Puis-je envoyer à l'INE uniquement la semaine qu'il demande ?"
    a: "Sur le formulaire web IRIA, oui : vous saisissez uniquement ces jours-là. Dans un fichier XML, non : l'INE précise que le fichier XML contient les jours du mois, et une semaine isolée est rejetée. Hotelier Tools le prépare du 1er du mois jusqu'au dernier jour demandé dans l'e-mail. Nous ne disposons pas encore d'un justificatif de l'INE pour un fichier XML de ce type ; pour le formulaire web, si."
  - q: "Que faire d'une réservation pour quelqu'un qui n'est jamais venu ?"
    a: "Ne faites pas son check-in. Annulez la réservation dans Little Hotelier si cela convient ou, dans le rapport d'Hotelier Tools, cliquez sur « Pas venu » à côté de celle-ci. Elle n'ajoute ni voyageurs ni nuitées, et cesse de bloquer le rapport."
  - q: "Est-ce que cela fonctionne pour les appartements touristiques ou les gîtes ruraux ?"
    a: "Les appartements, campings, gîtes ruraux et auberges de jeunesse répondent à leurs propres questionnaires de l'INE. Hotelier Tools génère l'enquête d'occupation hôtelière (EOH) pour les établissements de type hôtelier : hôtels, hostales et pensiones."
---

Si votre petit hôtel ou votre maison d'hôtes en Espagne utilise Little Hotelier et que l'INE (l'Institut national espagnol de la statistique) vous a sélectionné pour son enquête d'occupation, vous devez y répondre, et la quasi-totalité des chiffres se trouve déjà dans vos réservations. Vous pouvez les saisir à la main dans **IRIA**, le portail web de l'INE, ou envoyer un fichier XML qu'Hotelier Tools prépare et vérifie à partir de ces réservations.

Ce guide, destiné aux hôtels en Espagne, explique ce que l'INE demande et s'attarde surtout sur les trois points où il est facile de bloquer : la province que personne n'a notée, le fichier qui ne contient que la semaine demandée, et la réservation d'une personne qui n'est jamais venue.

::callout{type="info" title="Dernière vérification"}
Nous avons vérifié les données juridiques, le questionnaire et le comportement du fichier XML en décembre 2026 d'après le BOE (le Journal officiel espagnol), la [méthodologie 2025 de l'enquête hôtelière de l'INE](https://www.ine.es/daco/daco42/ocuphotel/meto_eoh.pdf) et son [questionnaire hôtelier](https://www.ine.es/daco/daco42/ocuphotel/eohxml_20.pdf) (tous deux en espagnol). Le courrier ou l'e-mail que vous envoie l'INE fait toujours foi pour les dates et les délais.
::

## Qu'est-ce que l'enquête d'occupation hôtelière de l'INE ?

Son nom officiel est **Encuesta de Ocupación en Alojamientos Turísticos** (enquête d'occupation dans les hébergements touristiques). Le volet hôtelier est l'**Encuesta de Ocupación Hotelera (EOH)**. L'INE l'utilise pour publier des chiffres mensuels sur les voyageurs, les nuitées, l'occupation et l'emploi hôtelier en Espagne.

Elle couvre tout *establecimiento hotelero* (établissement de type hôtelier) : hôtel, apparthôtel, motel, **hostal**, **pensión**, fonda et casa de huéspedes. Les appartements touristiques, les campings, le tourisme rural et les auberges de jeunesse (*albergues*) disposent de leurs propres questionnaires ([INE : statistiques d'hôtellerie et de tourisme](https://www.ine.es/dyngs/INEbase/en/categoria.htm?c=Estadistica_P&cid=1254735576863)).

### Qui doit y répondre ?

Pas tous les hôtels. L'INE tire un échantillon aléatoire par province, catégorie et taille. Les hôtels cinq étoiles et les plus grands de chaque groupe en font toujours partie. Un hôtel sélectionné reste généralement dans l'échantillon pendant quatre ans ([méthodologie, section 6](https://www.ine.es/daco/daco42/ocuphotel/meto_eoh.pdf)).

Si vous êtes sélectionné, l'INE vous écrit pour vous communiquer un **numéro d'ordre** (le « NOrden ») et un mot de passe pour son portail. Ce message vous indique que l'enquête s'applique désormais à vous.

## L'enquête de l'INE est-elle obligatoire ? Quelle est l'amende ?

Oui, dès lors que vous êtes sélectionné. La loi espagnole sur la statistique publique (Ley 12/1989, LFEP) impose aux répondants de fournir des données « véridiques, exactes, complètes et dans les délais » (article 10.4 ; le questionnaire de l'INE cite encore le 10.2, son ancien numéro). Voici les amendes prévues à l'article 51 :

| Infraction | Exemple dans la loi | Amende |
|---|---|---|
| Légère | Données en retard, manquantes ou incomplètes, sans préjudice grave | De 60,11 € à 300,51 € |
| Grave | Même situation, avec préjudice grave pour la statistique | De 300,52 € à 3 005,06 € |
| Très grave | Fausses données ou refus répété | De 3 005,07 € à 30 050,61 € |

Les exemples proviennent de l'article 50. Vous pouvez les consulter dans la [Ley 12/1989 (BOE, en espagnol)](https://www.boe.es/buscar/act.php?id=BOE-A-1989-10767). Vos réponses sont protégées par le secret statistique (article 13).

## Quelles données demande l'enquête de l'INE ?

| Ce que demande l'INE (terme espagnol) | Ce que vous déclarez | Où le trouver |
|---|---|---|
| *Viajeros entrados* | Clients qui arrivent, par lieu de résidence | Réservations et adresses des clients |
| *Pernoctaciones* | Nuitées effectuées, par lieu de résidence | Dates de séjour et nombre de clients |
| *Habitaciones ocupadas* | Chambres occupées (usage double ou individuel) | Attribution des chambres |
| *Camas supletorias* | Lits d'appoint et lits bébé utilisés | Vos propres relevés |
| *Personal ocupado* | Personnel non rémunéré, permanent rémunéré et temporaire rémunéré | Paie, pas Little Hotelier |
| *ADR por tipo de cliente* | Tarif journalier moyen et part de chambres par type de client | Tarifs et canal de réservation |

Deux détails sur lesquels il est facile de se tromper :

- **L'ADR (tarif journalier moyen) obéit à des règles strictes.** L'INE demande le tarif d'une chambre double, hébergement seul, commissions incluses et hors IVA (TVA espagnole).
- **Les lits bébé sont des lits d'appoint.** Déclarez-les, sinon vos nuitées risquent de dépasser votre nombre de lits.

L'enquête ne demande ni noms ni numéros de pièce d'identité. Les fiches de police que vous envoyez aux autorités relèvent d'une autre obligation en Espagne : voir [SES.Hospedajes avec Little Hotelier](/blog/ses-hospedajes-little-hotelier) (SES.Hospedajes est le registre des voyageurs du ministère de l'Intérieur).

## Quelles dates couvre-t-elle et comment l'envoyer ?

Le questionnaire de base couvre **sept jours consécutifs de chaque mois, choisis au hasard**. Les hôtels trois, quatre et cinq étoiles doivent en plus fournir les totaux pour le mois entier ([méthodologie, sections 7 et 8](https://www.ine.es/daco/daco42/ocuphotel/meto_eoh.pdf)). Votre date limite est celle indiquée dans votre demande. Pour le personnel et l'ADR, le [formulaire de l'INE](https://www.ine.es/daco/daco42/ocuphotel/eohxml_20.pdf) accorde les cinq jours calendaires suivant la fin du mois.

Il existe deux façons de répondre, et elles n'utilisent pas les dates de la même manière :

1. **Formulaire web IRIA.** Connectez-vous sur [iria.ine.es](https://iria.ine.es/iriaPortal/contents/index.jsf) avec le numéro d'ordre et le mot de passe du message, puis saisissez les chiffres pour **les seuls jours demandés**. Une fois envoyé, IRIA délivre un justificatif portant un numéro unique ([aide IRIA](https://iria.ine.es/iriaPortal/contents/static/varios/ayuda.jsf), en espagnol).
2. **Fichier XML.** Un logiciel de gestion le génère et personne ne ressaisit de chiffres. Le fichier contient **les jours du mois à partir du 1er**, même si l'e-mail ne demande qu'une semaine.

À la main, cela suppose de passer en revue chaque réservation et de compter les voyageurs et les nuitées par pays et par province.

## Pays et province : d'où vient l'origine de chaque client

L'INE regroupe les voyageurs selon leur lieu de résidence, et non selon leur nationalité. Il vous faut deux informations :

- **Le pays, pour chaque client.**
- **La province, uniquement pour ceux qui vivent en Espagne.**

Pour un client de Lyon, le pays suffit : la France. Pour un client de Gijón, il faut l'Espagne et les Asturies. Un citoyen français qui vit à Malaga compte comme résident de Malaga.

### Dans Little Hotelier

Ouvrez la réservation, allez dans l'onglet **Guests** et remplissez **Country** et **Province/Region**. La liste des pays est en anglais (« Spain », « France »). Les réservations provenant de Booking.com et d'autres canaux arrivent généralement sans adresse, si bien que ces champs sont vides. Le meilleur moment pour les remplir reste le check-in, quand le client est devant vous. Deux semaines plus tard, il faudrait l'appeler pour lui demander où il habite, ce qui paraît étrange.

Indiquez la province, pas la ville. Une ville ou une province mal orthographiée finit dans **Manquant/Inconnu**. Les noms dans les deux langues sont reconnus : Vizcaya ou Bizkaia, Gerona ou Girona.

Le script gratuit [Easy Save Province and Country](/tools/ui/easy-save-province-country) ajoute la liste des provinces à ce champ. Quand vous en choisissez une, il sélectionne « Spain » comme pays. Il s'installe dans le navigateur de votre ordinateur, et vous devez toujours cliquer vous-même sur **Save**.

::screenshot{src="/images/scripts/easy-save-province-country/to.webp" alt="Onglet Guests d'une réservation Little Hotelier, affiché en espagnol, avec la liste des provinces espagnoles du script utilisateur Easy Save Province and Country ouverte sous le champ Provincia/Región" caption="Le script gratuit transforme le champ de la province en liste déroulante et renseigne le pays (Little Hotelier en espagnol ici)."}
::

### Dans Chekin, si vous l'utilisez déjà

Si vos clients s'enregistrent avec Chekin, ils ont peut-être déjà saisi leur lieu de résidence. Connectez votre propre compte dans `/credentials/chekin`. Ensuite, dans l'onglet **Qualité des données** du rapport :

1. Cliquez sur **Chercher dans Chekin**.
2. Vérifiez chaque suggestion. « À vérifier : vient d'un autre client de la réservation » vous invite à contrôler avant d'accepter.
3. Cliquez sur **Enregistrer dans Little Hotelier**, ou sur **Enregistrer** sur une seule ligne.

Seuls les champs vides sont remplis. Si Chekin indique une chose et Little Hotelier une autre, l'outil vous le signale et ne modifie rien.

### Ce qu'Hotelier Tools remplit et ce qui reste à votre charge

| Élément | Qui le fournit |
|---|---|
| Arrivées et nuitées par origine | Hotelier Tools, à partir de vos réservations |
| Chambres occupées | Hotelier Tools, à partir des chambres attribuées |
| Lits d'appoint | Hotelier Tools compte les personnes au-delà du nombre inclus dans le tarif. À vérifier |
| ADR par type de client | Hotelier Tools, à partir des tarifs et du canal |
| Pays et province | Vous, dans Little Hotelier. Par défaut, ils ne sont pas remplis à votre place |
| Personnel pour la période | Vous, dans le rapport |
| Accès IRIA et coordonnées de l'établissement | Vous |

Une limite à connaître : tous les voyageurs d'une même réservation sont comptabilisés sous l'origine du client principal. Si une personne de Bordeaux et une personne de Bilbao voyagent ensemble, le rapport les place au même endroit.

Les [contrôles automatiques](/tools/bot/automated-checks) (bêta) repèrent aussi les clients sans pays ni province. Vous devez les activer sous **À l'arrivée**, **Pendant le séjour** ou **Au départ**, et ils ne contrôlent que les réservations dont le check-in ou le check-out a déjà été effectué.

## Comment remplir l'enquête de l'INE avec Hotelier Tools, étape par étape

En décembre 2026, nous n'avons trouvé aucun export pour cette enquête dans le centre d'aide de Little Hotelier. Hotelier Tools lit vos réservations avec vos propres identifiants et prépare le rapport. Cette fonctionnalité est indiquée comme stable.

### 1. Configurer votre établissement

Ouvrez **Configuration INE** (`/ine-setup`). Saisissez le **NOrden** et le mot de passe, cliquez sur **Tester la connexion IRIA** et renseignez l'adresse, la capacité, le type et la catégorie. Vous ne saisissez les informations de l'établissement qu'une seule fois. Le mot de passe change : utilisez celui du dernier message de l'INE. Il est stocké de manière chiffrée.

::screenshot{src="/images/blog/demo/en/ine-establishment-setup.webp" alt="Page Établissement de la Configuration INE dans Hotelier Tools : mention Lecture seule dans la démo, carte d'accès IRIA avec le champ NOrden, le mot de passe IRIA masqué stocké chiffré et le bouton Tester la connexion IRIA, puis les détails de l'établissement avec la raison sociale et l'adresse" caption="Accès IRIA et coordonnées de l'établissement." path="/ine-setup"}
::

### 2. Générer le rapport à partir du 1er du mois

Ouvrez **Origine des clients** (`/reports/guest-origins`). Sélectionnez du **1er du mois jusqu'au dernier jour demandé par l'INE** et cliquez sur **Générer le rapport**. Si l'e-mail demande du 18 au 24 janvier, le rapport va du 1er au 24. **Semaine de référence (de l'e-mail INE)** reprend les dates de l'e-mail, du 18 au 24.

Si la boîte mail qui reçoit les messages de l'INE est connectée à la boîte de réception d'Hotelier Tools (alpha), vous verrez la demande accompagnée d'un bouton **Générer le rapport** qui règle déjà les bonnes dates.

::screenshot{src="/images/blog/demo/en/ine-guest-origins-by-origin.webp" alt="Onglet Par origine du rapport Origine des clients : arrivées et nuitées pour chaque nuit du 27/9 au 3/10, regroupées sous Autres pays (Irlanda, Países Bajos et Reino Unido, nommés en espagnol) et Manquant/Inconnu pour les clients sans province espagnole, au-dessus du début de la carte d'envoi à l'INE" caption="Arrivées et nuitées par origine dans la démo, avec les clients sans province listés à part. Il s'agit d'une semaine d'exemple : pour répondre à l'INE, le rapport démarre le 1er." path="/reports/guest-origins"}
::

### 3. Corriger les clients sans origine

L'onglet **Qualité des données** liste les réservations sans pays ou sans province. Corrigez-les dans Little Hotelier puis cliquez sur **Actualiser** sur la ligne concernée. Vous n'avez pas besoin de refaire tout le rapport.

### 4. Valider, prévisualiser et envoyer

Sous **Personnel employé pendant la période**, remplissez **Non rémunéré (propriétaires)**, **Rémunéré, permanent (équivalent temps plein)** et **Rémunéré, temporaire**. Cliquez sur **Valider pour l'INE**, puis sur **Aperçu du XML** pour voir ce qui sera envoyé. **Envoyer à l'INE** le transmet à IRIA. Aucun retour en arrière n'est possible : un rapport envoyé est verrouillé.

### 5. Conserver le justificatif

Le justificatif de l'INE (*justificante*) est enregistré avec le rapport. **Rapports enregistrés** (`/reports/list`) affiche chaque rapport avec sa période et son statut.

::demo-cta{path="/reports/guest-origins"}
::

La démo correspond à un hôtel fictif et rien n'est envoyé à l'INE depuis celle-ci. N'y saisissez pas votre mot de passe IRIA.

## Pourquoi l'INE rejette-t-il un fichier XML contenant une seule semaine ?

Parce qu'il attend le mois depuis son début. L'INE indique que le questionnaire recueille sept jours, et ajoute : « Le fichier XML recueille des informations sur chaque jour du mois ». Il précise aussi que le fichier XML est validé au moment de l'envoi et que, s'il échoue, il n'est pas chargé ([rapport méthodologique de l'INE, section 18](https://www.ine.es/dynt3/metadatos/en/RespuestaPrint.htm?oper=238)).

L'un de ces contrôles relève de l'arithmétique de réception : les nuitées de ce soir correspondent à celles d'hier soir, plus les arrivées, moins les départs. Prenons l'exemple fictif de l'Hostal Mirador :

| Jour | Arrivées | Départs | Présents la nuit |
|---|---|---|---|
| 17 janvier | 2 | 1 | 10 |
| 18 janvier | 4 | 3 | 11 |
| 19 janvier | 1 | 5 | 7 |

Le 18 tombe juste : 10 + 4 − 3 = 11. Si le fichier commence le 18, le 17 n'apparaît pas et compte pour zéro : 0 + 4 − 3 = 1, alors que vous déclarez 11. Rejeté, même si vos chiffres sont justes.

C'est pour cela qu'Hotelier Tools prépare le fichier du 1er jusqu'au dernier jour demandé. Tout ce qui suit ce jour est laissé de côté. Si votre rapport est plus court, il vous propose **Générer le rapport du 1er du mois jusqu'à la fin de ces dates**.

Un point à savoir : l'INE a déjà accepté un questionnaire hebdomadaire envoyé avec Hotelier Tools via le formulaire web IRIA. Pour un fichier XML qui s'arrête au dernier jour demandé, nous n'avons pas encore de justificatif. Ce fichier passe le calcul ci-dessus, mais si IRIA le rejette, saisissez les chiffres des jours demandés dans le formulaire web.

Autres causes de rejet, recensées par les développeurs d'un logiciel hôtelier open source ([commitsun/pms, pull request 233](https://github.com/commitsun/pms/pull/233)) : utiliser le questionnaire hôtelier pour des appartements, des dates qui chevauchent deux mois, des lits d'appoint ou des lits bébé non déclarés, et un client venant d'un pays sans code standard.

## Quand le rapport est-il prêt à être envoyé ?

Lorsque la période est terminée et que chaque réservation est en ordre. En haut du rapport s'affiche **Prêt à être envoyé à l'INE** ou **Pas encore prêt à être envoyé**, avec les raisons. Toutes les conditions suivantes doivent être remplies :

- Le dernier jour demandé est passé. Pour une demande du 18 au 24 janvier, c'est donc à partir du 25.
- Les données ont été lues après ce jour. Si ce n'est pas le cas, cliquez sur **Actualiser le rapport**.
- Aucune arrivée passée ne reste sans check-in, et aucun départ passé sans check-out.
- Aucune réservation n'est encore provisoire (non confirmée).
- Chaque séjour a une chambre, un pays et, le cas échéant, une province.

Tant qu'il manque un élément, **Envoyer à l'INE** reste bloqué. **Envoyer quand même** n'apparaît que lorsque la date limite approche ou n'est pas connue. Ne l'utilisez que si vous êtes certain de vos chiffres, car ce qui est envoyé ne peut plus être corrigé.

### Et le client qui n'est jamais venu ?

Sa réservation reste « Confirmed » dans Little Hotelier, exactement comme celle d'une personne qui est venue mais dont le check-in n'a jamais été enregistré. Le rapport ne peut pas les distinguer, il vous pose donc la question.

- **Il n'est pas venu :** cliquez sur **Pas venu** à côté de la réservation et confirmez avec **Le client n'est pas venu**. Les chiffres ne changent pas, puisqu'il n'était pas compté. L'action est enregistrée à votre nom et peut être annulée. Vous pouvez aussi annuler la réservation dans Little Hotelier, si cela convient.
- **Il est bien venu :** marquez le check-in et le check-out dans Little Hotelier puis actualisez le rapport. Il est comptabilisé à sa date d'arrivée, même si vous l'enregistrez en retard.

Pour éviter que ces cas ne s'accumulent, passez en revue les arrivées chaque soir : [ce qui se passe si vous oubliez de marquer le check-in](/blog/forgotten-check-in-little-hotelier).

Vous pouvez commencer avec Hotelier Tools **gratuitement, sans carte bancaire** : [créez votre compte](https://dashboard.hotelier.tools/register), ou consultez d'abord la [démo ouverte](https://demo.hotelier.tools), sans inscription.

## En résumé

- L'enquête de l'INE est obligatoire dès que l'INE sélectionne votre établissement, et les amendes vont jusqu'à 30 050,61 € en cas de fausses données.
- Le pays pour chaque client ; la province pour ceux qui vivent en Espagne. Enregistrez-les dans Little Hotelier, idéalement au check-in, avec le [script gratuit des provinces](/tools/ui/easy-save-province-country).
- Sur le formulaire IRIA, vous saisissez les jours demandés. Le fichier XML couvre le mois à partir du 1er.
- Envoyez le rapport une fois la période terminée et toutes les réservations en ordre, y compris celle de la personne qui n'est jamais venue.
- Les [rapports INE d'Hotelier Tools](/tools/bot/ine-reports) génèrent et valident le rapport, l'envoient via IRIA quand vous le demandez et conservent les justificatifs. Hotelier Tools est indépendant : il n'est ni affilié à SiteMinder, Little Hotelier ou l'INE, ni approuvé par eux.

Pour les fiches de police et les règles des autres pays, lisez [les règles d'enregistrement des clients par pays](/blog/guest-registration-rules-by-country).
