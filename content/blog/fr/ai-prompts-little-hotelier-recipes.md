---
title: "Une journée à la réception avec l'IA et Little Hotelier : 25 prompts prêts à copier"
seoTitle: "25 prompts IA pour la réception Little Hotelier (2027)"
description: "Des prompts IA prêts à copier pour Little Hotelier : arrivées, paiements, factures et tarifs avec Claude ou ChatGPT, et ce que l'IA peut ou non modifier."
date: 2026-11-26
updated: 2026-12-28
category: ai
tags: [ia, prompts, mcp, claude, chatgpt, little hotelier, réception, exploitation, revenue]
keywords: [prompts little hotelier, prompts ia réception hôtel, prompts claude gestion hôtelière, prompts chatgpt hôtel, exemples prompts ia hôtel, questions assistant ia little hotelier, prompts opérations hôtel mcp, gérer little hotelier avec ia, prompts tarification hôtel ia]
feature: ai-assistant
demoPath: /chat
cover: /images/blog/demo/en/ai-chat-start.webp
coverAlt: "Écran d'accueil de l'assistant IA dans Hotelier Tools avec des questions suggérées : tarifs actuels, réservations du jour, réservations de la semaine, trouver une réservation et conversations en attente de réponse"
faq:
  - q: "Ces prompts modifient-ils quoi que ce soit dans Little Hotelier ?"
    a: "Non. Les 25 demandent uniquement une information, un brouillon ou une proposition. En revanche, si vous accordez l'Accès complet à votre IA et lui demandez une modification, l'outil s'exécute dès que l'IA l'appelle : en dehors du tableau de bord Hotelier Tools, nous n'affichons aucune carte de confirmation. Connectez-la en Lecture seule et elle ne pourra rien modifier."
  - q: "De quelle application d'IA ai-je besoin ?"
    a: "De n'importe quelle application permettant d'ajouter votre propre serveur MCP et de le connecter à Hotelier Tools. Nous proposons des guides pas à pas pour Claude et ChatGPT, ainsi qu'un autre pour Codex, Grok et Antigravity d'après leur documentation officielle. Les possibilités de chaque outil dépendent de votre formule chez ce fournisseur."
  - q: "Pourquoi la réponse ne correspond-elle pas au tableau de bord ?"
    a: "Presque toujours à cause des dates ou des filtres. Demandez à l'IA de vous indiquer quelles dates et quels filtres elle a utilisés, puis comparez exactement la même chose dans le tableau de bord avant de vous fier au chiffre."
  - q: "L'IA peut-elle envoyer une facture ou rembourser un client ?"
    a: "Pas depuis une IA externe comme Claude ou ChatGPT. Émettre ou renvoyer une facture, rembourser un paiement, créer un lien de paiement, répondre à un client depuis la boîte de réception et transmettre le rapport d'occupation INE (pour les hôtels en Espagne) sont bloqués par défaut. C'est une personne qui s'en charge, dans le tableau de bord ou dans Little Hotelier."
  - q: "Mon réceptionniste peut-il utiliser ces prompts ?"
    a: "Par défaut, seuls le Propriétaire, l'Administrateur et le Responsable peuvent connecter une IA externe. Le rôle Réception n'a pas accès à l'API. L'IA ne voit et ne fait jamais plus que la personne qui l'a connectée."
---

Si votre hôtel, maison d'hôtes ou chambre d'hôtes fonctionne avec Little Hotelier, vous pouvez demander à Claude, ChatGPT ou une autre IA qui arrive aujourd'hui, qui doit encore payer et quelle facture est bloquée : elle vous répondra à partir de vos propres données Little Hotelier. Pour cela, vous connectez l'IA à Hotelier Tools, un tableau de bord indépendant pour les établissements utilisant Little Hotelier, et vous tapez des phrases comme celles de cette page.

Voici une journée complète à la réception, 25 prompts prêts à copier et la liste claire de ce que l'IA peut ou ne peut pas modifier. Un « prompt », c'est simplement la phrase que vous lui écrivez. Pas plus compliqué que ça.

## Le problème : la réponse existe, mais il faut aller la chercher

Il est huit heures, deux personnes attendent au comptoir et quelqu'un au téléphone veut savoir si sa chambre est prête. Tout est dans Little Hotelier. À la main, vous ouvrez les arrivées du jour, vous entrez dans chaque réservation et vous vérifiez la chambre, le solde et les coordonnées de facturation. Avec trois arrivées, ça passe. Avec quatorze, on court.

Vous pourriez aussi copier la liste des arrivées dans ChatGPT chaque matin, mais alors, c'est vous le stagiaire. Connectez-la, et l'IA lit directement les données pendant que vous posez simplement vos questions.

## Commencez en Lecture seule

Avant le premier prompt, vous devez connecter votre IA. Suivez le guide qui correspond à la vôtre :

- [Connecter Claude à Little Hotelier](/blog/connect-claude-to-little-hotelier)
- [Connecter ChatGPT à Little Hotelier](/blog/connect-chatgpt-to-little-hotelier)
- [Connecter Gemini, Grok ou Codex à Little Hotelier](/blog/connect-gemini-grok-codex-to-little-hotelier)
- [Claude Code, Cursor et VS Code](/blog/little-hotelier-mcp-claude-code-cursor-vscode), si vous êtes à l'aise dans un terminal

Lors de la connexion, toutes vous amènent sur la même page d'Hotelier Tools, **Autoriser l'accès MCP**. C'est là que vous choisissez (avec une clé API, vous faites les mêmes choix au moment de la générer) :

1. Sous **Ce qu'elle peut faire**, cochez **Lecture seule**. Par défaut, c'est **Accès complet** qui est coché.
2. Sous **Expire après**, choisissez 30, 90, 180 ou 365 jours.
3. Cliquez sur **Autoriser l'accès**.

En Lecture seule, l'IA voit ce que votre rôle voit et ne modifie rien. Les 25 prompts ci-dessous sont pensés pour cet usage. Après avoir vérifié ses réponses pendant quelque temps, vous déciderez si vous avez besoin de plus. Ce choix ne peut pas être modifié après coup : pour passer en Accès complet, vous créez une nouvelle connexion, puis vous coupez l'ancienne sous **API et MCP → Clés API** (`/developer/api-keys`) en cliquant sur **Révoquer**.

La connexion d'une IA externe est en bêta.

## Une journée à la réception avec votre IA

Les noms et les montants des exemples sont inventés.

### Le matin : les arrivées

::prompt{label="8:00"}
Avec Hotelier Tools, passe en revue les arrivées d'aujourd'hui. Dis-moi d'abord qui n'a pas de chambre attribuée, qui doit de l'argent et à qui il manque une information pour la facture. Termine en indiquant combien d'arrivées sont entièrement en ordre.
::

Une réponse utile ressemble à ceci, pour une maison d'hôtes fictive qui attend huit arrivées :

| Ce qui manque | Qui | Ce que vous faites |
|---|---|---|
| Chambre | Chloé Martin, 2 nuits | L'attribuer dans Little Hotelier |
| Paiement de 94 € | Andrés Molina, 1 nuit | L'encaisser à l'arrivée |
| Numéro fiscal d'entreprise (NIF, en Espagne) | Lucía Ferrer, 3 nuits | Le demander au check-in |
| Rien | Les 5 autres arrivées | Prendre votre petit-déjeuner |

Trois points à régler au lieu de huit réservations à ouvrir. Les premières fois, comparez avec **Listes du jour** (`/daily`).

### À midi : départs et factures

::prompt{label="12:00"}
Parmi les départs d'aujourd'hui, lesquels ont encore un solde à régler ? Et lesquels ne peuvent pas encore être facturés ? Pour chacun, indique-moi exactement ce qui manque.
::

L'IA vous dit ce qui manque. Elle ne peut pas émettre la facture : vous le faites dans Little Hotelier ou dans **Téléchargement de factures** (`/invoices`).

Si Lucía vous donne les coordonnées de sa société, demandez à l'IA de les comparer avec ce qui figure déjà au dossier :

::prompt{label="Coordonnées de facturation"}
Pour la réservation BDC-1234567890, compare les coordonnées de facturation actuelles avec celles-ci : Reformas Arce, S. L., NIF B00000000, calle del Ejemplo 5, 28000 Madrid. Écris ici la valeur actuelle et la nouvelle pour chaque champ. Ne modifie rien.
::

En Lecture seule, l'IA affiche le comparatif dans le chat et vous saisissez les coordonnées dans la réservation. En Accès complet, elle peut les enregistrer si vous le lui demandez.

### L'après-midi : messages et tarifs

::prompt{label="17:00"}
Quelles conversations avec des clients sont non lues ? Mets en premier celles des personnes qui arrivent aujourd'hui ou demain. Résume chacune en une ligne et rédige une courte proposition de réponse dans leur langue. N'envoie rien.
::

Pour cela, votre boîte mail doit être connectée à la **Boîte de réception** (`/messaging`), qui est en alpha. Vous relisez la réponse et vous l'envoyez vous-même depuis cette page.

::prompt{label="Au téléphone"}
Combien coûte une chambre double pour 2 personnes sur notre site web du 12 au 14 février 2027 ?
::

C'est le tarif qu'un client paierait sur votre page de réservation directe Little Hotelier ; celle-ci doit donc être activée. Si l'IA n'arrive pas à le lire, elle doit vous le dire : n'acceptez jamais un « environ ».

### Le soir : la passation

::prompt{label="22:00"}
Fais-moi la passation en moins de 150 mots : qui était attendu aujourd'hui et n'a toujours pas fait son check-in, quelles chambres se libèrent demain et qui arrive demain avec quelque chose en suspens. Indique-moi les dates vérifiées.
::

La première partie est la plus précieuse. Un client qui dort déjà dans la chambre 12, mais qui n'est pas arrivé selon Little Hotelier, crée des problèmes le lendemain. Nous expliquons pourquoi dans [ce qui se passe quand on oublie le check-in d'un client](/blog/forgotten-check-in-little-hotelier).

::screenshot{src="/images/blog/demo/en/ai-chat-arrivals-this-week.webp" alt="Assistant IA dans le tableau de bord Hotelier Tools avec la question Quelles réservations arrivent cette semaine ? et une liste de réservations affichant le nom du client, les dates, le statut et si chacune est payée ou en attente" caption="Voici le Chat IA du tableau de bord, avec une réponse préparée et des données de démonstration inventées. Votre IA externe l'affichera dans son propre style." path="/chat"}
::

## Ce qu'elle peut modifier et ce qu'elle ne peut pas

Ceci vaut pour une IA externe : Claude, ChatGPT, Codex, Grok ou celle que vous utilisez.

| | En Lecture seule | En Accès complet |
|---|---|---|
| Lire les réservations, soldes, factures, tarifs et problèmes | Oui | Oui |
| Écrire dans le chat ce qu'elle modifierait dans une réservation, avec la valeur actuelle et la nouvelle | Oui, sous forme de texte | Oui |
| Ajouter des notes internes à une réservation | Non | Oui |
| Confirmer, faire le check-in ou le check-out | Non | Oui |
| Ajouter une société, un numéro fiscal ou une adresse à une réservation | Non | Oui |
| Créer une réservation | Non | Oui |
| Écrire des tarifs dans Little Hotelier | Non | Oui |
| Fermer les ventes sur un canal, si le channel manager est connecté | Non | Oui |

**Bloqué par défaut pour toute IA externe :** rembourser un paiement, émettre ou renvoyer une facture, créer un lien de paiement, répondre à un client depuis la boîte de réception, déposer le rapport INE (l'enquête officielle d'occupation, pour les hôtels en Espagne) et inviter quelqu'un dans l'équipe.

**À toujours faire dans Little Hotelier, car aucun outil n'est prévu pour cela :** annuler, marquer un no-show, modifier les dates, attribuer une chambre à une réservation existante et changer l'e-mail ou le téléphone du client. Ne prenez pas cela pour un verrou : en Accès complet, votre IA voit aussi des outils techniques qui ne vérifient pas ce que vous leur envoyez. Le vrai verrou, c'est le mode Lecture seule.

::callout{type="warning" title="En Accès complet, nous ne demandons pas confirmation une deuxième fois"}
Dans le **Chat IA** du tableau de bord (bêta), chaque modification apparaît sur une carte **Confirmation requise** et attend que vous cliquiez sur **Confirmer et exécuter**. En dehors du tableau de bord, cette carte n'existe pas : si votre IA appelle un outil d'écriture, il s'exécute. Laissez l'approbation de votre propre application activée. Et gardez en tête que certaines modifications déclenchent plus tard un e-mail au client, comme l'inscription sur liste d'attente ou à la [facture au check-out](/blog/send-invoice-to-guest-at-checkout).
::

Vous voulez qu'elle modifie des réglages, des tarifs ou des textes ? Cela mérite son propre guide : [configurer Little Hotelier avec votre IA](/blog/configure-little-hotelier-with-ai).

## Les 25 prompts, par thème

Un bon prompt précise trois choses : les dates, ce que vous voulez voir et ce que l'IA ne doit pas faire. Sous chacun figure ce qu'il vaut mieux vérifier. Certains ne répondent que si vous utilisez cette partie d'Hotelier Tools : tarifs concurrents, factures reçues, contrôles automatiques, reporting, liens de paiement ou fermetures de canaux.

### Réception

1. **Arrivées à problème.** « Liste les arrivées de demain. Pour chacune, dis-moi si une chambre est attribuée et s'il reste quelque chose à payer. Mets les problèmes en premier. »
   *À vérifier : que la date dans la réponse soit bien celle de demain.*

2. **Préparer les check-in.** « Quelles arrivées des 3 prochains jours n'ont pas de chambre ou n'ont pas de pièce d'identité enregistrée ? Nom et date. »
   *À vérifier : l'IA ne connaît que ce qui est saisi dans la réservation.*

3. **Arrivées tardives.** « Qui arrive après 20:00 aujourd'hui, d'après l'heure indiquée ? Une ligne par réservation. »
   *À vérifier : si le client n'a indiqué aucune heure, il ne figurera pas dans la liste.*

4. **Qui doit de l'argent.** « Parmi les réservations dont le départ a lieu dans les 7 prochains jours, lesquelles ont un solde à payer ? Fais le total. »
   *À vérifier : c'est le solde dans Little Hotelier, pas celui sur votre compte bancaire.*

5. **Une relance, sans l'envoyer.** « Pour les trois réservations avec le solde le plus élevé, rédige une relance courtoise dans la langue de chaque client. N'envoie rien. »
   *À vérifier : le montant et le nom avant de copier le message.*

### Disponibilités et ventes

6. **Dates libres.** « Montre-moi combien de chambres de chaque type il reste du 3 au 7 mars 2027. Types de chambres en lignes, nuits en colonnes. »
   *À vérifier : comparez avec le calendrier Little Hotelier.*

7. **Nuits orphelines.** « Quelles nuits isolées sont libres entre deux nuits complètes dans les 30 prochains jours ? Par type de chambre. »
   *À vérifier : regardez le séjour minimum avant de les ouvrir.*

8. **Canaux fermés.** « Quels canaux ont les ventes fermées dans les 14 prochains jours ? Type de chambre, canal et nuits. »
   *À vérifier : l'accès au channel manager doit être connecté.*

### Tarifs et revenue

9. **Comparer avec les concurrents.** « Compare nos tarifs des 14 prochaines nuits avec les tarifs concurrents que tu as enregistrés. Indique-moi aussi quand chacun a été relevé. »
   *À vérifier : ce ne sont pas des tarifs en direct, mais ceux du dernier relevé.*

10. **Recommandations à passer en revue.** « Montre-moi les tarifs recommandés pour les 14 prochaines nuits avec la raison de chaque changement. N'applique rien. »
    *À vérifier : ils doivent d'abord avoir été calculés dans le tableau de bord.*

11. **La semaine en bref.** « Résume les séjours de la semaine dernière par type de chambre : nuits, chiffre d'affaires hébergement et prix moyen par nuit. »
    *À vérifier : vous devez d'abord cliquer sur **Commencer** dans **Reporting** (`/reporting`). Les chiffres n'ont pas encore été vérifiés face aux rapports Little Hotelier : comparez donc un type de chambre avec votre comptabilité.*

### Réservations

12. **Préparer une modification.** « Lis les notes de la réservation BDC-1234567890 et écris à quoi elles ressembleraient si j'ajoute : arrive avec un petit chien. Montre-moi avant et après, et ne modifie rien. »
    *À vérifier : qu'il s'agit bien de la bonne réservation.*

13. **Retrouver quelqu'un.** « Trouve la réservation d'Ana Pérez qui arrive en février. S'il y en a plusieurs, montre-les-moi toutes avec les dates. »
    *À vérifier : identifiez-la par les dates, pas seulement par le nom.*

14. **Conditions d'annulation.** « D'après les informations enregistrées pour notre établissement, quelles sont nos conditions d'annulation ? Cite-les mot pour mot et dis-moi si le champ est vide. »
    *À vérifier : ce sont les conditions générales ; un tarif particulier peut en avoir d'autres.*

### Factures et comptabilité

15. **Séjours sans facture.** « Quels séjours terminés la semaine dernière n'ont pas de facture ? Que manque-t-il à chacun pour pouvoir l'émettre ? »
    *À vérifier : les réservations d'OTA apparaissent dans la liste même si elles ont déjà une facture, tout comme celles facturées à la main dans Little Hotelier. Contrôlez chacune avant d'émettre quoi que ce soit.*

16. **Récapitulatif pour le comptable.** « Donne-moi le nombre et le montant total des factures du trimestre dernier, mois par mois. »
    *À vérifier : cela compte celles générées avec Hotelier Tools, par date de départ. Pour l'archive ZIP, voir [comment télécharger toutes les factures d'un trimestre](/blog/download-all-little-hotelier-invoices).*

17. **Factures fournisseurs.** « Quelles factures fournisseurs de ce mois attendent d'être vérifiées ? Fournisseur, montant et date. »
    *À vérifier : en priorité, toute facture accompagnée d'un avertissement sur un changement d'IBAN.*

### Courrier et gestion

18. **Courrier de l'hôtel.** « Montre-moi les messages arrivés ces 3 derniers jours sur notre adresse de facturation Hotelier Tools, par expéditeur. Préviens-moi si un objet mentionne un changement de compte bancaire. »
    *À vérifier : appelez le fournisseur au numéro que vous avez toujours utilisé.*

19. **Problèmes ouverts.** « Quels problèmes issus des contrôles automatiques sont encore ouverts ? Commence par les plus récents et dis-moi ce qui manque sur chacun. »
    *À vérifier : seuls les contrôles que vous avez activés apparaissent.*

20. **Liens de paiement.** « Parmi les arrivées de demain ayant un solde à payer, lesquelles ont déjà un lien de paiement et lesquelles n'en ont pas ? »
    *À vérifier : l'IA regarde réservation par réservation, ne demandez donc que quelques jours à la fois. Vous créez le lien vous-même ; une IA externe ne peut pas le faire.*

### Équipe et planning

21. **Passation d'équipe.** « Rédige-moi une passation pour ce soir : arrivées, départs, problèmes ouverts et soldes impayés. 150 mots maximum. »
    *À vérifier : un coup d'œil au tableau de bord avant de partir.*

22. **Liste ménage.** « Deux colonnes : les chambres en départ aujourd'hui et les chambres en arrivée demain. »
    *À vérifier : les attributions de chambres changent parfois en cours de journée.*

23. **Lits d'appoint.** « Quelles arrivées des 7 prochains jours ont besoin d'un lit d'appoint ou d'un lit bébé ? »
    *À vérifier : confirmez avec le client avant de l'installer.*

### Pour pouvoir vous fier à la réponse

24. **Demander la méthode.** « Dis-moi quels outils tu as utilisés, quelles dates et quels filtres. Ensuite, donne-moi la réponse. »
    *À utiliser dès qu'il est question d'argent.*

25. **Demander les doutes.** « Quelle partie de cette réponse n'est pas certaine ? Quelle information n'as-tu pas pu trouver ? »
    *À utiliser quand un chiffre paraît trop propre.*

## Les limites à connaître

- **L'IA peut se tromper.** Vérifiez tout ce que vous vous apprêtez à encaisser, facturer ou envoyer comme réponse.
- **Elle lit ce qui s'y trouve.** Si une information manque dans Little Hotelier, l'IA ne la connaît pas.
- **Les données sortent vers votre IA.** Les noms, dates et montants transitent vers l'entreprise derrière l'IA que vous utilisez, et votre hôtel en reste responsable. Ne demandez que ce dont vous avez besoin.
- **Votre abonnement IA compte.** Dans ChatGPT, par exemple, ce que vous pouvez faire dépend de votre formule.

::callout{type="info" title="Outil indépendant"}
Hotelier Tools n'est ni affilié à ni approuvé par Little Hotelier, SiteMinder ou l'une des entreprises d'IA mentionnées. Il se connecte avec les identifiants Little Hotelier propres à votre établissement.
::

Vous pouvez commencer avec Hotelier Tools **gratuitement, sans carte bancaire** : [créez votre compte](https://dashboard.hotelier.tools/register), ou jetez d'abord un œil à la [démo ouverte](https://demo.hotelier.tools), sans inscription.

## En résumé

- Connectez votre IA à Hotelier Tools et cochez **Lecture seule**. Les 25 prompts sont conçus pour cela.
- Commencez avec quatre questions par jour : arrivées, départs, messages et passation.
- Écrivez toujours les dates et demandez-lui d'indiquer celles qu'elle a utilisées.
- En **Accès complet**, une modification s'applique dès que l'IA la demande. L'argent, les factures et les messages aux clients restent de votre ressort.
- Vous hésitez entre MCP, l'API ou le tableau de bord ? Consultez [les façons de piloter Little Hotelier](/blog/ways-to-control-little-hotelier-with-ai-and-code).
