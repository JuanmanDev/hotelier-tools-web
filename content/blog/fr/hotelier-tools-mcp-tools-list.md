---
title: "Les outils MCP de Hotelier Tools : ce qu'un assistant IA peut lire et ce qu'il peut modifier (lecture ou écriture)"
seoTitle: "Liste des outils MCP Hotelier Tools : lecture et écriture"
description: "Les types d'outils du serveur MCP Hotelier Tools pour Claude, ChatGPT et Cursor : lecture, écriture, actions réservées au tableau de bord et liste en direct."
date: 2026-11-26
category: ai
tags: [mcp, outils, assistant ia, claude, chatgpt, cursor, little hotelier, permissions]
keywords: [outils mcp hotelier tools, liste outils serveur mcp hôtel, outils mcp little hotelier, claude outils little hotelier, chatgpt little hotelier mcp, outils mcp lecture écriture hôtel, check_availability mcp, outil mcp list_arrivals]
feature: api-mcp
demoPath: /developer/mcp-setup
cover: /images/blog/demo/en/mcp-setup.webp
coverAlt: "Page de configuration MCP dans Hotelier Tools montrant l'adresse du serveur, l'emplacement de la clé et les onglets de configuration client"
faq:
  - q: "Combien d'outils compte le serveur MCP de Hotelier Tools ?"
    a: "Plus de 100 outils hôteliers, à fin novembre 2026. La liste en direct évolue avec les versions : demandez à votre client de lister les outils, ou consultez la page de configuration MCP."
  - q: "Quels outils ne font que lire des données ?"
    a: "Par exemple list_arrivals, check_availability, list_room_types, list_hotel_mail_messages, list_hotel_mail_addresses, list_expedia_payment_requests et get_cancellation_policy. Leurs noms disent ce qu'ils font, et ils ne modifient rien."
  - q: "Quels outils modifient des données ?"
    a: "Par exemple apply_reservation_changes, apply_price_recommendations, set_channel_stop_sell, create_payment_link, request_expedia_payments et rotate_hotel_mail_address. Une écriture s'exécute dès que l'outil est appelé."
  - q: "Un assistant IA peut-il envoyer une facture à un client ?"
    a: "Pas via MCP. L'envoi de factures aux clients par e-mail, les remboursements, le dépôt de l'enquête INE, les invitations d'équipe, l'envoi de liens aux clients par e-mail, les réponses aux questions Booking.com et la vérification de la liste d'attente qui envoie des messages aux clients sont réservés au tableau de bord."
  - q: "Comment empêcher un agent de faire des modifications ?"
    a: "Utilisez une clé avec des permissions de lecture uniquement, et demandez à l'agent dans ses instructions d'utiliser les outils de lecture. Une clé ne peut pas faire plus que ce que la personne derrière elle est autorisée à faire : les permissions sont donc le vrai contrôle."
---

Lorsque vous connectez Claude, ChatGPT ou Cursor à Hotelier Tools, l'assistant reçoit une liste d'outils. Chaque outil a un nom, une description simple et les entrées qu'il accepte. Cet article explique les types d'outils du serveur, donne des exemples d'outils de lecture et d'écriture, liste les actions réservées au tableau de bord et montre comment vérifier vous-même la liste en direct.

Si vous n'êtes pas encore connecté, suivez [le guide de configuration MCP](/blog/little-hotelier-mcp-claude-code-cursor-vscode). Pour la différence entre le serveur et un simple appel REST, lisez [ce qu'est un serveur MCP](/blog/what-is-mcp-server-hotels).

## Combien y a-t-il d'outils ?

Le serveur MCP de Hotelier Tools propose plus de 100 outils hôteliers. Ce nombre change au fil des nouvelles fonctionnalités : ne vous y fiez donc pas pour un plan à long terme. Demandez à votre client de lister les outils, ou ouvrez la page de configuration MCP dans le tableau de bord, qui montre ce que votre clé peut utiliser.

## Outils de lecture : à utiliser sans crainte

Les outils de lecture renvoient des informations et ne modifient rien. Utilisez-les pour les questions, les rapports et les vérifications. Exemples :

| Outil | Ce que l'assistant peut obtenir |
|---|---|
| `list_arrivals` | Les clients attendus à l'arrivée sur une période, avec le statut et l'état du paiement |
| `check_availability` | Si des types de chambre sont libres sur une période |
| `list_room_types` | Les types de chambre et leurs noms |
| `list_hotel_mail_messages` | Les messages parvenus à l'adresse de factures de l'établissement |
| `list_hotel_mail_addresses` | Les adresses qui reçoivent le courrier de l'hôtel |
| `list_expedia_payment_requests` | Les demandes de paiement Expedia Collect et leur état |
| `get_cancellation_policy` | La politique d'annulation applicable à une réservation |

Les outils de lecture sont le bon choix par défaut pour un assistant. Posez-lui des questions comme « quelles arrivées de cette semaine n'ont pas encore de chambre attribuée ? » et vérifiez la réponse avec le tableau de bord les premières fois.

## Outils d'écriture : ils s'exécutent à l'appel

Les outils d'écriture modifient des données dans Little Hotelier ou envoient quelque chose à un client. Exemples :

| Outil | Ce qu'il modifie |
|---|---|
| `propose_reservation_changes` | Montre un avant et un après pour une réservation. Il ne modifie rien par lui-même. |
| `apply_reservation_changes` | Applique la modification proposée. Il nécessite `confirmed: true`. |
| `apply_price_recommendations` | Écrit les prix recommandés dans Little Hotelier |
| `set_channel_stop_sell` | Arrête ou rouvre les ventes sur un canal |
| `create_payment_link` | Crée un lien de paiement qu'un client peut utiliser |
| `request_expedia_payments` | Demande à Expedia d'encaisser le paiement |
| `rotate_hotel_mail_address` | Remplace l'adresse de factures de l'établissement |

Le parcours d'une réservation se fait volontairement en deux étapes. Demandez une proposition, lisez l'avant et l'après, puis appliquez avec confirmation. Prenez cette habitude avec tout outil qui écrit.

::callout{type="warning" title="Pas de carte de validation hors du tableau de bord"}
Dans le tableau de bord, une modification attend qu'une personne la valide. Lorsque Claude, ChatGPT ou Cursor appelle un outil d'écriture, il s'exécute immédiatement. La confirmation dans votre application IA est le seul contrôle : gardez-la activée et n'utilisez pas de modes d'exécution automatique avec ce serveur.
::

## Actions réservées au tableau de bord

Certaines actions sont volontairement tenues à l'écart du serveur MCP, car elles atteignent des clients ou des autorités et exigent qu'une personne appuie sur le bouton. À la date de rédaction, ce sont :

- l'envoi de factures aux clients par e-mail
- les remboursements
- le dépôt de l'enquête INE
- les invitations d'équipe
- l'envoi de liens aux clients par e-mail
- les réponses aux questions Booking.com
- la vérification de la liste d'attente qui envoie des messages aux clients

Si vous avez besoin de l'une d'elles depuis du code, la REST API a ses propres règles. Lisez [le guide de l'API des factures](/blog/hotel-api-invoices-pdf-download) avant d'automatiser quoi que ce soit qui envoie un message à un client.

## Les permissions déterminent ce qu'un outil peut faire

Un outil n'est pas une permission. Une clé porte les permissions de la personne qui l'a créée, sur un seul établissement. Une clé de réception peut lister les arrivées, mais elle ne peut pas appliquer des prix si son rôle ne l'autorise pas. La configuration la plus sûre est donc :

1. Créez une clé pour l'assistant, nommée d'après l'application, comme `claude-desk`.
2. Donnez à la personne derrière elle uniquement le rôle dont la tâche de l'assistant a besoin.
3. Vérifiez que l'assistant reçoit une erreur de permission claire lorsqu'il tente quelque chose hors de ce rôle.

## Comment voir la liste en direct

- Dans votre client IA, demandez-lui de lister les outils disponibles depuis le serveur Hotelier Tools. Tous les clients MCP les affichent.
- Ouvrez la page de configuration MCP dans le tableau de bord pour l'adresse actuelle et les emplacements de clé.
- Lisez la description de chaque outil avant de l'utiliser pour la première fois.

## En résumé

- Plus de 100 outils ; consultez la liste en direct plutôt que de vous fier à un nombre.
- Les outils de lecture conviennent aux questions. Les outils d'écriture s'exécutent dès qu'ils sont appelés.
- Les modifications de réservation se font en deux étapes : proposer, puis appliquer avec `confirmed: true`.
- Certaines actions restent volontairement dans le tableau de bord.
- Les permissions de la clé sont la vraie limite : délimitez-les.

Ensuite : [des exemples de prompts pour assistants IA](/blog/ai-prompts-little-hotelier-recipes) et [le comparatif MCP et REST](/blog/webmcp-vs-mcp-vs-rest-api-which-to-use).
