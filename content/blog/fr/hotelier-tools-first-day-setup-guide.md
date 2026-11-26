---
title: "Configurer Hotelier Tools en un après-midi : guide pas à pas avec captures d'écran pour les hôtels Little Hotelier"
seoTitle: "Guide de prise en main Hotelier Tools : premier jour (2026)"
description: "Configurez Hotelier Tools pour Little Hotelier en un après-midi : compte, établissement, équipe, contrôles et relances, étape par étape."
date: 2026-11-26
category: tips
tags: [configuration, prise en main, little hotelier, guide, liste de contrôle, équipe, automatisation, ia]
keywords: [configuration hotelier tools, comment configurer hotelier tools, guide hotelier tools little hotelier, prise en main hotelier tools, configuration module little hotelier, guide configuration logiciel hôtel, hotelier tools premier jour, liste de contrôle automatisation hôtel]
feature: dashboard
demoPath: /
cover: /images/blog/demo/en/dashboard-overview.webp
coverAlt: "Vue d'ensemble du tableau de bord Hotelier Tools, premier écran après la connexion, avec les arrivées du jour, les points ouverts et les liens vers les principaux modules"
faq:
  - q: "Combien de temps dure la configuration ?"
    a: "Environ un après-midi pour un petit hôtel : connecter Little Hotelier, ajouter l'équipe, activer les contrôles et les relances souhaités, et configurer les sources de l'IA. Vous pourrez ajouter les clés API et les outils IA plus tard."
  - q: "Dois-je modifier quelque chose dans Little Hotelier ?"
    a: "Non. Hotelier Tools se connecte avec votre propre identifiant Little Hotelier et lit et écrit via les mêmes écrans Little Hotelier que votre personnel utilise déjà. Gardez votre connexion Little Hotelier telle quelle."
  - q: "Les relances de paiement automatiques sont-elles activées par défaut ?"
    a: "Non. Une règle de relance reste désactivée tant que vous ne l'activez pas dans la liste des règles. Utilisez d'abord Preview pour voir ce qu'elle ferait aujourd'hui."
  - q: "Mon équipe peut-elle utiliser ses propres connexions ?"
    a: "Oui. Invitez chaque personne avec sa propre connexion et attribuez-lui un rôle, pour que la réception, le service d'étage et le propriétaire ne voient que ce dont ils ont besoin."
  - q: "Ai-je besoin d'une clé API dès le premier jour ?"
    a: "Non. N'en créez une que lorsqu'un outil en a besoin, comme un assistant IA ou un workflow n8n. Nommez-la d'après cet outil, pour pouvoir la révoquer seule."
---

Hotelier Tools ajoute des contrôles, des relances, la facturation, des réponses IA et des rapports par-dessus Little Hotelier. Vous n'avez rien à déplacer, et vous pouvez activer chaque partie quand vous êtes prêt. Ce guide parcourt le premier après-midi, dans l'ordre qui réserve le moins de surprises. Chaque étape indique sur quoi cliquer, ce que vous devez voir et ce qu'il vaut mieux laisser désactivé pour l'instant.

Préparez : votre identifiant Little Hotelier, la liste de votre équipe, l'adresse de votre page FAQ (si vous en avez une) et votre règlement intérieur.

## Étape 1 : connectez-vous et vérifiez la vue d'ensemble

Connectez-vous à Hotelier Tools avec votre propre compte. Le premier écran est la vue d'ensemble du tableau de bord, avec les arrivées du jour, les points ouverts et des raccourcis vers chaque module.

::screenshot{src="/images/blog/demo/en/dashboard-overview.webp" alt="Tableau de bord de l'établissement dans Hotelier Tools affichant le nom de l'hôtel, des alertes de configuration pour un site web et une adresse de réponse manquants, deux canaux de messagerie qui demandent de l'attention, et des vignettes pour Little Hotelier, Booking.com, la connaissance IA et les tarifs" caption="La vue d'ensemble montre ce qui manque encore. Traitez ses alertes avant d'activer quoi que ce soit." path="/"}
::

**Vérifiez :** le nom de l'établissement et les vignettes d'état correspondent à ce que vous voyez dans Little Hotelier. Lisez les alertes en haut : elles listent ce qui manque encore à l'établissement.

## Étape 2 : connectez Little Hotelier

Ouvrez **Credentials** (`/credentials`) et connectez votre compte Little Hotelier. Hotelier Tools stocke l'identifiant chiffré et ne l'utilise que pour ce que l'application web Little Hotelier permet.

**Vérifiez :** une réservation que vous connaissez bien apparaît avec le même nom de client, les mêmes dates et la même chambre. Si la connexion échoue avec une erreur d'identifiant, vérifiez d'abord le mot de passe sur Little Hotelier. Des échecs de connexion répétés peuvent suspendre l'accès un moment, alors ne réessayez pas sans cesse.

## Étape 3 : renseignez les informations de l'établissement

La vue d'ensemble signale les lacunes qui empêchent les clients d'obtenir des réponses. Ouvrez **Settings, Your property** et renseignez :

- l'adresse du site web (ou votre page de réservation directe)
- un numéro de téléphone et une adresse e-mail de réponse, pour que les messages des clients aient un moyen d'obtenir une réponse

La vue d'ensemble vous indique quand une information manque, ce qui vous permet de la cocher là.

## Étape 4 : ajoutez votre équipe avec ses propres connexions

Ouvrez **Settings, Team** et invitez chaque personne. Donnez à chacune un rôle qui correspond à son poste, comme réception, service d'étage ou propriétaire.

::screenshot{src="/images/blog/demo/en/team-hotelier-tools-logins.webp" alt="Page Team sous Settings dans Hotelier Tools avec un avis indiquant que ces connexions sont réservées à Hotelier Tools, un nombre de postes, et la liste de l'équipe avec le rôle et le statut de chaque personne" caption="Une connexion par personne. L'avis explique que Little Hotelier voit toujours les modifications comme faites par l'utilisateur connecté, et que retirer quelqu'un ici met fin immédiatement à son accès." path="/settings/team"}
::

**Vérifiez :** chaque personne se connecte avec son propre compte. Les connexions partagées rendent la piste d'audit inutile, évitez-les.

Les connexions Hotelier Tools sont distinctes des utilisateurs Little Hotelier. Votre unique connexion Little Hotelier est celle qu'utilise l'établissement ; les membres de l'équipe ne voient jamais son mot de passe. Les rôles et les autorisations sont expliqués dans [le guide des rôles de l'équipe](/blog/team-roles-permissions-little-hotelier).

## Étape 5 : activez les contrôles dont vous avez besoin

Ouvrez **Automated checks** et activez les contrôles qui correspondent à vos problèmes : chambres manquantes, pièces d'identité manquantes, soldes impayés, et réservations qui demandent un examen plus attentif à chaque étape du séjour. Commencez par deux ou trois, pour que la première liste soit assez courte pour être traitée.

**Vérifiez :** ouvrez la liste des problèmes et réglez les premiers éléments. Si un contrôle signale quelque chose que vous savez correct, ajustez-le avant d'en ajouter d'autres.

Plus de détails dans [le guide des contrôles automatiques](/blog/automated-checks-little-hotelier-reservations).

## Étape 6 : configurez les relances de paiement, mais laissez-les désactivées pour l'instant

Ouvrez **Payment reminders**. Une nouvelle règle est **désactivée** : rien n'est envoyé tant que vous ne l'activez pas dans la liste des règles.

::screenshot{src="/images/blog/demo/en/payment-reminders-rule-editor.webp" alt="Éditeur de règle de relance de paiement avec la règle désactivée, le montant minimum dû, le choix des canaux et les réglages du calendrier des relances" caption="Définissez la règle, puis utilisez Preview pour voir ce qu'elle enverrait aujourd'hui. Activez-la seulement après avoir lu l'aperçu." path="/payment-reminders"}
::

1. Définissez le montant minimum dû, pour que les petits soldes d'arrondi soient ignorés.
2. Choisissez les canaux auxquels la règle s'applique.
3. Définissez les jours de relance.
4. Cliquez sur **Preview** et lisez la liste des clients qu'elle contacterait.
5. Seulement alors, activez la règle.

**Vérifiez :** la liste d'aperçu ne contient que des clients que vous voulez réellement contacter. Les réservations annulées et les no-shows n'y figurent jamais.

## Étape 7 : apprenez votre FAQ et vos notes internes à l'IA

Ouvrez **Inbox**, puis l'onglet **FAQ & knowledge**. Ajoutez votre page FAQ publique par son adresse, collez votre règlement intérieur en texte brut et rédigez les notes internes. L'IA répond à partir de ces sources et de rien d'autre.

::screenshot{src="/images/blog/demo/en/guest-messaging-faq-knowledge.webp" alt="Écran FAQ & knowledge avec une source FAQ enregistrée et la zone de texte des notes internes" caption="Les sources sont ce que l'IA peut citer. Gardez-les courtes, factuelles et à jour." path="/messaging/faq"}
::

**Vérifiez :** posez-vous trois questions que les clients posent souvent et lisez les réponses. Posez ensuite une question dont vous savez qu'elle n'est pas dans vos sources. Une bonne réponse dit qu'elle ne sait pas. La méthode complète est dans [le guide FAQ et notes internes](/blog/teach-hotel-ai-your-faq-and-house-notes).

## Étape 8 : connectez vos outils IA, seulement si vous en avez besoin

Si vous voulez qu'un assistant IA lise vos données, créez une clé API et connectez l'outil. Ouvrez **Developer, API and MCP, API Keys**, nommez la clé d'après l'outil (par exemple `claude-desk`), copiez-la une seule fois et stockez-la dans les réglages de votre outil, jamais dans un fichier partagé.

::screenshot{src="/images/blog/demo/en/api-keys.webp" alt="Page des clés API avec le formulaire Generate a new key et une clé active avec un bouton Revoke" caption="Une clé par outil. Révoquez la clé de tout outil que vous cessez d'utiliser." path="/developer/api-keys"}
::

Donnez à la première clé des droits de lecture seule. N'ajoutez les droits d'écriture que lorsque vous avez une étape d'approbation. La configuration de chaque outil est dans [le guide de configuration MCP](/blog/little-hotelier-mcp-claude-code-cursor-vscode) et [le guide d'authentification API](/blog/hotel-api-authentication-api-keys).

## Étape 9 : notez ce que vous avez configuré

Gardez une courte note : quels contrôles sont activés, quelles règles de relance sont activées et leurs jours, qui a quel rôle, quelles clés existent et à quel outil chacune est destinée. Relisez cette note une fois par mois. C'est le moyen le plus rapide d'expliquer votre configuration à un nouveau membre de l'équipe ou à un comptable.

## Ce qu'il vaut mieux laisser pour plus tard

- L'automatisation de la facturation, tant que vous n'avez pas vérifié une facture à la main.
- La tarification dynamique, tant que vous ne savez pas quels prix vous voulez protéger.
- Les liens d'enregistrement en ligne et le registre de police, tant que le personnel n'a pas décidé qui les envoie.
- Les outils IA avec droits d'écriture, tant que vous n'avez pas utilisé des outils en lecture seule pendant quelques semaines.

## Résumé

1. Connectez-vous et vérifiez la vue d'ensemble.
2. Connectez Little Hotelier et confirmez une réservation connue.
3. Renseignez les informations de l'établissement que demande la vue d'ensemble.
4. Invitez l'équipe avec ses propres connexions et rôles.
5. Activez deux ou trois contrôles et traitez la première liste.
6. Faites un aperçu des relances de paiement, puis activez-les.
7. Ajoutez votre FAQ et vos notes internes, puis testez-les.
8. Ne créez des clés API que pour les outils que vous utilisez.
9. Notez la configuration et relisez-la chaque mois.

Ensuite : [apprenez votre FAQ à votre assistant IA](/blog/teach-hotel-ai-your-faq-and-house-notes), ou [ce que Hotelier Tools peut faire pour vous](/what-hotelier-tools-can-do).
