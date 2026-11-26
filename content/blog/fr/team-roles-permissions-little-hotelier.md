---
title: "Rôles et permissions d'équipe pour Little Hotelier : qui peut inviter, modifier les prix et retirer un accès"
seoTitle: "Rôles et permissions d'équipe Little Hotelier (guide 2026)"
description: "Le bon accès pour chaque utilisateur Little Hotelier : invitation par e-mail, rôles prédéfinis ou personnalisés, suspension ou retrait, journal d'audit."
date: 2026-11-25
category: operations
tags: [équipe, rôles, permissions, little hotelier, accès du personnel, journal d'audit]
keywords: [rôles utilisateurs little hotelier, permissions little hotelier, rôles personnel logiciel hôtel, contrôle des accès utilisateurs hôtel, inviter personnel little hotelier, retirer accès personnel hôtel, journal d'audit logiciel hôtelier, rôles personnalisés logiciel hôtel]
feature: dashboard
demoPath: /team
cover: /images/blog/demo/en/team-hotelier-tools-logins.webp
coverAlt: "Page Équipe de Hotelier Tools listant les comptes de l'établissement avec leurs rôles et leur statut"
faq:
  - q: "Quelle est la différence entre un rôle et une permission ?"
    a: "Une permission est une action qu'une personne peut faire, comme consulter les réservations ou émettre des factures. Un rôle est un ensemble nommé de permissions. Les rôles prédéfinis sont fournis avec l'application, et un rôle personnalisé est un rôle que vous créez pour votre propre personnel."
  - q: "Un membre du personnel peut-il modifier son propre rôle ?"
    a: "Non. Le rôle du propriétaire ne peut pas être modifié, et vous ne pouvez pas modifier le vôtre. Une personne ne peut attribuer qu'un rôle qu'elle pourrait s'attribuer elle-même, et jamais un rôle contenant une permission qu'elle n'a pas."
  - q: "Combien de temps une invitation reste-t-elle valable ?"
    a: "Le lien envoyé par e-mail est valable 7 jours. Un renvoi donne un nouveau lien, valable 7 jours de plus, et l'ancien cesse de fonctionner. Vous pouvez renvoyer trois fois, à au moins dix minutes d'intervalle. La personne doit se connecter avec l'adresse invitée pour accepter."
  - q: "Que se passe-t-il quand je retire quelqu'un ?"
    a: "Son accès à l'établissement s'arrête immédiatement, et ses clés API et codes OAuth pour cet établissement sont supprimés dans la même opération."
  - q: "Où puis-je voir qui a modifié quoi ?"
    a: "Dans le journal d'activité de l'équipe, du plus récent au plus ancien : invitations, arrivées, changements de rôle, suspensions, retraits, modifications de rôles et actions sur les liens clients. Il n'affiche jamais de jeton, de mot de passe ni de donnée fiscale."
---

Un logiciel hôtelier n'est sûr qu'à la mesure des personnes qui l'utilisent. La réception doit enregistrer les clients, un responsable doit modifier les prix et un comptable a besoin des factures, mais personne n'a besoin de tout. Little Hotelier vous permet de partager le compte, et Hotelier Tools ajoute par-dessus des rôles, des invitations et un journal d'activité. Ce guide explique comment inviter du personnel, choisir le bon rôle, suspendre ou retirer un accès et lire la piste d'audit.

## Rôles et permissions

Chaque personne de l'équipe détient un rôle. Un rôle est un ensemble de permissions, et chaque permission couvre un type d'action : consulter les réservations, émettre une facture, modifier un prix, gérer l'équipe.

- Le **propriétaire** est le titulaire du compte. Personne d'autre ne peut modifier le rôle du propriétaire.
- Les **rôles prédéfinis** sont fournis avec l'application. Ils sont enregistrés pour votre établissement sous forme de copie complète, de sorte qu'une modification ultérieure des valeurs par défaut n'élargit pas discrètement ce que votre personnel peut faire.
- Les **rôles personnalisés** correspondent à votre propre répartition des tâches, comme une réception de nuit qui enregistre les arrivées mais ne peut pas émettre de factures. Vous pouvez en avoir jusqu'à 20 par établissement, et chaque nom est unique.

Certaines permissions sont bloquées par votre forfait. Elles sont affichées sur la page des rôles, pour que vous sachiez ce qu'un changement de forfait débloquerait.

::callout{type="note" title="Ne donnez que ce que le poste exige"}
Attribuez à chaque personne le plus petit rôle qui couvre son travail. Il est plus facile d'ajouter une permission plus tard que d'expliquer pourquoi un ancien employé pouvait encore émettre des factures.
::

## Inviter quelqu'un

Invitez l'adresse avec un rôle que vous avez le droit d'attribuer. L'invitation est un e-mail, rédigé dans la langue de la personne invitée, et elle contient la seule copie du lien. Le lien est valable 7 jours. Pour accepter, la personne invitée a besoin de ce lien et doit être connectée avec l'adresse invitée.

Chaque invitation occupe une place de votre forfait, et un établissement peut envoyer au maximum 20 invitations par jour. Une invitation expirée au cours des 30 derniers jours reste dans la liste, pour que vous puissiez la renvoyer. Un renvoi crée un nouveau lien, et le précédent cesse de fonctionner.

## Modifier un rôle ou suspendre quelqu'un

Un changement de rôle prend effet immédiatement. Suspendre une personne conserve sa fiche mais arrête son accès ; la réintégrer occupe à nouveau une place, vérifiez donc d'abord le nombre de places.

Certains changements sont refusés, et le message en indique la raison. Vous ne pouvez modifier ni le propriétaire ni vous-même, et vous ne pouvez pas attribuer à quelqu'un un rôle contenant une permission que vous n'avez pas. La même règle s'applique à la modification d'un rôle : vous ne pouvez pas modifier le rôle que vous détenez.

## Retirer quelqu'un

Retirer une personne lui enlève son accès immédiatement. L'adhésion reste sous forme de fiche retirée, l'historique est donc conservé, mais plus rien de ce qui lui appartient ne fonctionne. Ses clés API et codes OAuth pour cet établissement sont supprimés dans la même opération.

Ce dernier point compte pour les intégrations. Une clé créée par un ancien employé pour un assistant ou un script cesse de fonctionner quand l'employé est retiré : le script tombe en panne au lieu de continuer discrètement avec son accès. Créez une nouvelle clé au nom d'un membre actuel de l'équipe, et mettez le script à jour.

## Lire le journal d'activité de l'équipe

Le journal d'activité liste les événements qui changent qui peut faire quoi, du plus récent au plus ancien :

- invitations envoyées et révoquées,
- arrivées de personnes,
- changements de rôle et suspensions,
- retraits,
- modifications de rôles,
- actions sur les liens clients, comme un lien révoqué ou prolongé.

Le journal n'affiche jamais de jeton, de mot de passe ni de donnée fiscale : vous pouvez donc le partager avec un comptable ou un responsable sans exposer de secrets.

## Bonnes pratiques

- Passez l'équipe en revue une fois par trimestre, et retirez le jour même les personnes qui sont parties.
- Donnez les droits de facturation à une ou deux personnes, pas à toute la réception.
- Consultez le journal d'audit après un changement important dans le personnel, pour voir ce que la personne qui part a fait en dernier.
- Réservez le compte propriétaire à l'entreprise, pas à un identifiant personnel.

## Résumé

- Les rôles sont des ensembles de permissions : les rôles prédéfinis sont fournis avec l'application, et les rôles personnalisés s'adaptent à vos propres tâches.
- Les invitations sont des e-mails valables 7 jours, et la personne invitée doit se connecter avec l'adresse invitée.
- Les changements prennent effet immédiatement, et vous ne pouvez modifier ni le rôle du propriétaire ni le vôtre.
- Retirer quelqu'un supprime ses clés et codes pour l'établissement dans la même opération.
- Le journal d'activité montre chaque changement de qui peut faire quoi, sans jetons ni données fiscales.
