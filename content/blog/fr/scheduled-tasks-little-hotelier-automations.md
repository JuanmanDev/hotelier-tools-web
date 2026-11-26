---
title: "Tâches planifiées pour Little Hotelier : quand chaque automatisation s'exécute, comment la modifier et pourquoi elle ne fait parfois rien"
seoTitle: "Tâches planifiées et automatisations Little Hotelier (2026)"
description: "Voyez quand s'exécute chaque automatisation Little Hotelier, réglez son cron, lancez-la, mettez-la en pause, lisez le journal et corrigez la cause habituelle."
date: 2026-11-25
category: operations
tags: [tâches planifiées, automatisations, cron, little hotelier, journal, opérations]
keywords: [automatisation little hotelier, tâches planifiées hôtel, cron logiciel hôtelier, automatisation hôtel ne s'exécute pas, rapports planifiés little hotelier, tâches en arrière-plan logiciel hôtel, planification factures automatiques hôtel, journal automatisations hôtel]
feature: automations
demoPath: /automations
cover: /images/blog/demo/en/automated-checks-lifecycle.webp
coverAlt: "Cycle des vérifications automatiques dans Hotelier Tools : les moments planifiés d'un séjour, de la réservation au départ, chacun avec sa propre tâche"
faq:
  - q: "Pourquoi une automatisation ne fait-elle rien ?"
    a: "La raison la plus fréquente est qu'aucune tâche planifiée n'existe pour elle. La fonctionnalité peut être correctement configurée et ne jamais s'exécuter, parce que rien ne l'appelle selon un planning. Vérifiez d'abord la tâche, puis la fonctionnalité."
  - q: "Comment régler le planning ?"
    a: "Utilisez une expression cron à cinq champs. Par exemple, 0 1 * * * signifie chaque nuit à 01:00. Chaque fonction a un intervalle minimal, et un planning plus court est refusé plutôt que modifié discrètement."
  - q: "Puis-je lancer une automatisation maintenant ?"
    a: "Oui. Run now utilise la tâche telle qu'elle est configurée, avec tous ses effets. Elle peut émettre des factures, envoyer des e-mails aux clients ou écrire des tarifs : vérifiez donc d'abord sa configuration et assurez-vous d'avoir la permission de l'exécuter."
  - q: "Puis-je mettre une tâche en pause sans la supprimer ?"
    a: "Oui. Vous pouvez mettre une tâche en pause et la reprendre. Le planning est conservé, vous pouvez donc la reprendre au même horaire."
  - q: "Où puis-je voir ce qui s'est exécuté ?"
    a: "Dans le journal des exécutions. Chaque exécution est enregistrée, et un échec vous est signalé par e-mail."
---

Les automatisations sont les tâches qui tournent sans vous : les vérifications automatiques, les factures au départ, l'actualisation des prix des concurrents et la consultation de la boîte de réception. Chacune est une tâche planifiée. Ce guide explique où les voir, comment définir ou modifier un planning, comment en lancer une à la main, et pourquoi une automatisation semble parfois ne rien faire.

## Pourquoi une automatisation semble ne rien faire

La plupart des signalements « la fonctionnalité ne fait rien » ont une seule cause : la fonctionnalité est correctement configurée, mais aucune tâche planifiée ne l'exécute. Hotelier Tools vérifie cela en premier. Pour chaque fonction pouvant s'exécuter selon un planning, la page des tâches indique si une tâche existe et quand elle s'exécute. Regardez là avant de modifier le moindre réglage de la fonctionnalité.

Parmi les fonctions planifiées figurent par exemple la surveillance des disponibilités, les factures au départ, la consultation de la messagerie et la collecte des prix des concurrents.

## Voir les tâches

Chaque fonctionnalité crée sa propre tâche quand vous l'enregistrez. Par exemple :

- **Vérifications automatiques** : enregistrer et activer un moment définit le planning recommandé, comme chaque nuit à 23:30 pour les nouvelles réservations.
- **Facture au départ** : la tâche quotidienne est créée pour 16:00, après le départ.
- **Départ automatique** : la tâche quotidienne est créée pour 15:05.

La page **Automations** (`/automations`) liste les tâches, leurs plannings, si elles sont en pause, et les dernières exécutions.

## Définir ou modifier un planning

Un planning est une expression cron à cinq champs, lus dans l'ordre minute, heure, jour du mois, mois et jour de la semaine. Par exemple :

- `0 1 * * *` s'exécute chaque nuit à 01:00.
- `30 23 * * *` s'exécute chaque nuit à 23:30.

Chaque fonction a son propre plancher. Une tâche qui se connecte à Little Hotelier ne peut pas s'exécuter toutes les minutes, donc un planning plus court que le plancher est refusé. Il n'est pas modifié discrètement : vous savez toujours ce qui va s'exécuter.

## Mettre en pause et reprendre

Vous pouvez mettre une tâche en pause et la reprendre plus tard. Le planning reste le même : reprendre ne signifie pas choisir à nouveau l'horaire.

Mettez une tâche en pause quand vous modifiez un réglage dont elle dépend, comme les tarifs ou les informations de facturation. Reprenez-la quand la modification est enregistrée et vérifiée.

## Run now

**Run now** lance une tâche telle qu'elle est configurée, avec toute sa portée. Soyez sûr de ce qu'elle fait avant d'appuyer. Une tâche peut émettre des factures, envoyer des e-mails aux clients ou écrire des tarifs dans Little Hotelier. Pour l'exécuter, il faut la permission de cette fonction, et le forfait doit inclure sa fonctionnalité.

Pour un test, regardez d'abord ce que la tâche va faire sur la page de la fonctionnalité, puis lancez-la sur une seule réservation, ou sur une courte période, si la fonctionnalité le permet.

## Lire le journal

Chaque exécution est enregistrée dans le journal avec son début, son résultat et toute erreur. Quand une exécution échoue, vous recevez un e-mail : une automatisation en panne ne reste donc pas silencieuse pendant une semaine.

Consultez le journal après une modification de planning, et après la première exécution d'une nouvelle fonctionnalité. Si une exécution manque dans le journal, la tâche ne s'est pas exécutée du tout, ce qui renvoie au planning.

## Bonnes pratiques

- Vérifiez qu'une tâche existe avant de modifier quoi que ce soit d'autre.
- Utilisez le planning recommandé par la fonctionnalité, et ne le changez que si vous savez pourquoi.
- Mettez en pause, ne supprimez pas, pendant que vous testez une modification.
- Lisez le journal après chaque modification, pas seulement quand quelque chose tombe en panne.

## Résumé

- La plupart des signalements « ne fait rien » viennent d'une tâche planifiée manquante. Vérifiez d'abord la tâche.
- Les plannings sont des expressions cron à cinq champs, et chaque fonction a un intervalle minimal.
- La pause et la reprise conservent le planning. Run now utilise la tâche telle qu'elle est configurée, avec tous ses effets.
- Le journal enregistre chaque exécution, et un échec vous envoie un e-mail.
