---
title: "Des prompts qui fonctionnent avec les assistants IA de Little Hotelier : 25 recettes pour la réception, le ménage, le revenue management et la comptabilité"
seoTitle: "25 prompts IA pour l'exploitation Little Hotelier (2026)"
description: "25 prompts prêts à copier pour Claude ou ChatGPT avec Hotelier Tools : arrivées, paiements, disponibilités, prix, factures et courrier, et quoi vérifier."
date: 2026-11-26
category: ai
tags: [ia, prompts, mcp, claude, chatgpt, little hotelier, réception, exploitation, revenue management]
keywords: [prompts little hotelier, prompts ia réception hôtel, prompts claude gestion hôtelière, prompts chatgpt hôtel, exemples de prompts ia hôtel, questions assistant ia little hotelier, prompts exploitation hôtel mcp, prompts ia revenue management hôtel]
feature: ai-assistant
demoPath: /chat
cover: /images/blog/demo/en/ai-chat-start.webp
coverAlt: "Écran de démarrage du chat de l'assistant IA de Hotelier Tools avec des questions suggérées sur les arrivées, les paiements et les disponibilités"
faq:
  - q: "Ces prompts modifient-ils quelque chose dans Little Hotelier ?"
    a: "La plupart non. Ils demandent des informations. Les prompts marqués comme propositions demandent à l'assistant de montrer d'abord une modification. Tout prompt qui applique une modification nécessite votre confirmation, et certains outils s'exécutent sans carte de validation hors du tableau de bord."
  - q: "Quelle application IA fonctionne le mieux avec ces prompts ?"
    a: "Tout client MCP qui liste les outils Hotelier Tools : Claude, ChatGPT, Cursor ou VS Code. Les résultats dépendent des outils que votre clé autorise : vérifiez donc d'abord les permissions."
  - q: "Pourquoi mes réponses diffèrent-elles du tableau de bord ?"
    a: "L'assistant lit via des outils avec des fenêtres de dates et des filtres. Demandez-lui d'indiquer les dates et les filtres utilisés, puis comparez la même fenêtre dans le tableau de bord avant de vous fier au chiffre."
  - q: "Puis-je enregistrer ces prompts ?"
    a: "Oui. Enregistrez dans votre application IA ceux que vous utilisez souvent, et conservez la formulation qui vous a donné une réponse claire. Ajoutez la fenêtre de dates au prompt, car « cette semaine » peut signifier des choses différentes selon les outils."
  - q: "Un client doit-il jamais voir ces prompts ?"
    a: "Non. Ils sont destinés au personnel. Un assistant destiné aux clients demande sa propre conception, avec moins d'outils et des limites claires. Voir pour cela les guides WebMCP et REST."
---

Un bon prompt pour un assistant d'hôtel fait trois choses : il nomme la fenêtre de dates, il nomme le résultat attendu et il indique quoi faire si la réponse n'est pas claire. Les recettes ci-dessous suivent ce schéma. Chacune indique quel type d'outil elle utilise et ce qu'il faut vérifier avant d'agir sur la réponse.

Connectez d'abord votre assistant avec [le guide de configuration MCP](/blog/little-hotelier-mcp-claude-code-cursor-vscode). Lisez [la liste des outils](/blog/hotelier-tools-mcp-tools-list) pour voir ce que peut faire chaque type d'outil.

## Réception

1. **Arrivées à problèmes.** « Liste les arrivées de demain. Pour chacune, indique si une chambre est attribuée et si un paiement est encore en attente. Mets les problèmes en premier. »
   *Outils : lecture. À vérifier : la fenêtre de dates de la réponse correspond au tableau de bord.*

2. **Préparation de l'enregistrement.** « Quelles arrivées des 3 prochains jours n'ont pas de chambre attribuée ou n'ont pas de pièce d'identité ? Donne le nom du client et la date. »
   *Outils : lecture. À vérifier : le contrôle des pièces d'identité dépend de ce que contient le registre des clients.*

3. **Arrivées tardives.** « Qui s'enregistre aujourd'hui après 20:00, d'après les données de réservation ? Résume leurs types de chambre en une ligne chacun. »
   *Outils : lecture. À vérifier : les heures d'arrivée valent ce que contient la réservation.*

4. **Clients qui doivent encore de l'argent.** « Quelles réservations qui partent dans les 7 prochains jours ont un solde impayé ? Fais le total du montant. »
   *Outils : lecture. À vérifier : le total utilise les montants que l'assistant voit, pas votre banque.*

5. **Rédiger une relance, ne pas l'envoyer.** « Pour les trois réservations avec un solde impayé, rédige une relance polie en français. N'envoie rien. »
   *Outils : aucun hormis la lecture. À vérifier : vous l'envoyez vous-même.*

## Disponibilités et ventes

6. **Dates libres.** « Vérifie la disponibilité de chaque type de chambre du 3 au 7 mars. Montre un tableau avec les types de chambre en lignes et les nuits en colonnes. »
   *Outils : lecture (`check_availability`). À vérifier : le tableau correspond au calendrier.*

7. **Nuits creuses.** « Quelles nuits isolées des 30 prochains jours sont libres pour tous les types de chambre ? Ce sont les trous à combler avec une promotion. »
   *Outils : lecture. À vérifier : les offres de remplissage demandent qu'une personne fixe les prix.*

8. **Vérification des canaux.** « Quels canaux sont actuellement arrêtés pour un type de chambre ? Liste le canal et les dates. »
   *Outils : lecture. À vérifier : les arrêts de vente ne se modifient que dans le tableau de bord ou via une écriture validée.*

## Prix et revenue management

9. **Comparaison des prix.** « Compare nos prix des 14 prochaines nuits avec les prix de la concurrence dont tu disposes. Dis-moi où nous sommes les moins chers et où nous sommes les plus chers, nuit par nuit. »
   *Outils : lecture. À vérifier : les données de la concurrence portent leur propre date de fraîcheur.*

10. **Recommandations à examiner.** « Montre les recommandations de prix pour les 14 prochaines nuits, avec la raison et la variation attendue. N'applique rien. »
    *Outils : lecture. À vérifier : appliquez dans le tableau de bord après avoir lu les raisons.*

11. **Synthèse hebdomadaire du revenu.** « Résume les réservations de la semaine dernière par type de chambre : nombre de nuits, montant total et moyenne par nuit. Signale tout ce qui est inhabituel. »
    *Outils : lecture. À vérifier : confirmez le total avec votre comptabilité pour un type de chambre.*

## Réservations

12. **Modification proposée.** « Pour la réservation 1234, propose de décaler le départ au 9. Montre l'avant et l'après, et ne l'applique pas encore. »
    *Outils : lecture et proposition (`propose_reservation_changes`). À vérifier : lisez la proposition ligne par ligne.*

13. **Retrouver une réservation.** « Retrouve la réservation d'une cliente nommée Ana Pérez qui arrive en février. S'il y en a plusieurs, liste-les avec les dates. »
    *Outils : lecture. À vérifier : recoupez avec les dates, pas seulement avec les noms.*

14. **Règles d'annulation.** « Quelle est la politique d'annulation de la réservation 1234, et quand se termine la période d'annulation gratuite ? »
    *Outils : lecture (`get_cancellation_policy`). À vérifier : ne citez la politique au client qu'après l'avoir lue.*

## Factures et comptabilité

15. **Factures manquantes.** « Quels séjours terminés la semaine dernière n'ont toujours pas de facture ? Pourquoi chacun ne peut-il pas encore être facturé ? »
    *Outils : lecture. À vérifier : la raison affichée est la première chose à corriger.*

16. **Synthèse du trimestre pour le comptable.** « Liste les factures émises au dernier trimestre, mois par mois, avec le nombre et le total. N'inclus pas les brouillons. »
    *Outils : lecture. À vérifier : comparez le total avec votre registre de factures.*

17. **Factures fournisseurs à réviser.** « Quelles factures fournisseurs reçues ce mois-ci attendent une révision ? Montre le fournisseur, le montant et la date. »
    *Outils : lecture (factures reçues). À vérifier : toute alerte IBAN passe en premier.*

## Courrier et administration

18. **Tri du courrier.** « Liste les messages reçus à l'adresse de factures au cours des 3 derniers jours, regroupés par expéditeur. Marque comme urgent tout ce qui mentionne un changement de coordonnées bancaires ou un paiement. »
    *Outils : lecture (courrier de l'hôtel). À vérifier : l'expéditeur est une déclaration, pas une preuve ; vérifiez par téléphone.*

19. **Demandes de paiement Expedia.** « Quelles demandes de paiement Expedia Collect sont encore ouvertes ? Montre la réservation et le montant. »
    *Outils : lecture. À vérifier : confirmez dans l'écran Expedia avant de relancer un client.*

20. **Liens de paiement.** « Quelles réservations avec un solde n'ont pas encore de lien de paiement ? N'en crée aucun. »
    *Outils : lecture. À vérifier : créer des liens est une étape distincte qu'une personne valide.*

## Équipes et planification

21. **Passation de service.** « Prépare-moi une passation pour ce soir : arrivées, départs, problèmes ouverts et tout ce qui a un problème de paiement. Reste sous 150 mots. »
    *Outils : lecture. À vérifier : un rapide coup d'œil au tableau de bord avant le début du service.*

22. **Liste pour le ménage.** « Liste les chambres libérées aujourd'hui et les chambres occupées demain, en deux colonnes, pour que le service des étages puisse planifier la rotation. »
    *Outils : lecture. À vérifier : les attributions de chambres changent au cours de la journée.*

23. **Lits supplémentaires.** « Quelles arrivées des 7 prochains jours ont besoin d'un lit supplémentaire ou d'un lit bébé ? Montre le type de chambre et le nombre de clients. »
    *Outils : lecture. À vérifier : confirmez avec le client avant de préparer la chambre.*

## Travailler avec les réponses

24. **Demander la méthode.** « Dis-moi quels outils tu as utilisés, la fenêtre de dates et les filtres. Donne ensuite la réponse. »
    *À utiliser chaque fois que la réponse compte, par exemple pour un paiement ou une facture.*

25. **Demander l'incertitude.** « Qu'y a-t-il d'incertain ou de manquant dans cette réponse ? Quel champ n'as-tu pas trouvé ? »
    *À utiliser lorsqu'un chiffre semble trop net.*

## Règles pour chaque prompt

- Donnez les dates en toutes lettres, comme du 3 au 7 mars 2027.
- Demandez les outils et filtres utilisés lorsqu'un chiffre va guider une décision.
- Demandez une proposition avant toute modification, et lisez-la.
- Gardez l'assistant sur des outils de lecture, sauf si une personne surveille chaque étape.

Ensuite : [les six façons de piloter Little Hotelier](/blog/ways-to-control-little-hotelier-with-ai-and-code), ou [le guide de décision WebMCP, MCP et REST](/blog/webmcp-vs-mcp-vs-rest-api-which-to-use).
