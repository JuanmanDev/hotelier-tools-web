---
title: "Révision IA des e-mails que reçoit votre hôtel : boîte mail de l'hôtel, API et ce qu'il faut vérifier soi-même"
seoTitle: "Révision IA des e-mails d'hôtel : boîte mail et API (2026)"
description: "La boîte mail de l'hôtel dans Hotelier Tools : tri du courrier par l'IA, lecture des messages via l'API et ce qu'une personne doit encore décider."
date: 2026-11-26
category: ai
tags: [ia, e-mail, boîte mail de l'hôtel, exploitation, api, automatisation, exploitation hôtelière]
keywords: [révision ia e-mails hôtel, api boîte mail hôtel, tri e-mails ia hôtel, automatisation boîte de réception hôtel, lister e-mails hôtel api, adresse e-mail hôtel factures ia, e-mails reçus hotelier tools]
feature: ai-assistant
demoPath: /developer/rest-api
cover: /images/blog/demo/en/hotel-email-address-list.webp
coverAlt: "Liste des adresses e-mail de l'hôtel dans Hotelier Tools montrant les adresses qui reçoivent le courrier des fournisseurs et de l'équipe, chacune avec un statut et un menu d'actions"
faq:
  - q: "Qu'est-ce que la boîte mail de l'hôtel dans Hotelier Tools ?"
    a: "Une adresse dédiée à votre établissement qui reçoit les factures fournisseurs et d'autres courriers. Hotelier Tools liste les messages via son API et son tableau de bord, et chaque message reçoit un résultat tel qu'importé, doublon ou retenu."
  - q: "Que fait la révision IA d'un e-mail ?"
    a: "Elle lit le message et fournit un résumé et une catégorie suggérée, pour que l'équipe voie d'abord les courriers importants. Une personne décide toujours de la suite à donner."
  - q: "Puis-je lire le courrier de l'hôtel depuis du code ?"
    a: "Oui. GET /received-invoices/hotel-mail/messages liste les messages reçus, avec pagination via nextCursor. La clé nécessite received_invoices.view."
  - q: "Puis-je changer l'adresse e-mail de l'hôtel ?"
    a: "Oui, avec POST /received-invoices/hotel-mail/rotate. C'est une écriture, et les fournisseurs qui utilisent encore l'ancienne adresse n'atteindront plus votre boîte mail : prévenez d'abord l'équipe et vos fournisseurs."
  - q: "L'IA répond-elle automatiquement à ces e-mails ?"
    a: "Non. La révision et les suggestions ne sont pas des réponses. Envoyer un e-mail à des fournisseurs ou à des clients est une action distincte qu'une personne valide."
---

Un hôtel reçoit plus de courrier que personne ne veut en lire : factures fournisseurs, avis de réservation, sollicitations d'entreprises qui veulent vous vendre quelque chose, et de temps en temps une vraie urgence. Hotelier Tools donne à chaque établissement sa propre adresse de réception, lit avec l'IA ce qui arrive et met la boîte mail à disposition via le tableau de bord et l'API. Ce guide explique comment les éléments s'articulent, comment lire le courrier depuis du code et où une personne doit encore décider.

Configuration associée : [le guide de l'adresse e-mail de l'hôtel](/blog/hotel-email-address) et [les factures fournisseurs par e-mail](/blog/supplier-invoices-by-email).

## Trois éléments

1. **L'adresse.** Une adresse propre à l'établissement que vous donnez aux fournisseurs et aux expéditeurs de factures. C'est une adresse de réception : vous l'utilisez pour le courrier entrant.
2. **La boîte mail.** Une liste des messages arrivés, avec leur statut et le fournisseur ou l'expéditeur dont ils proviennent.
3. **La révision IA.** Pour les e-mails de l'équipe, le système lit chaque message et fournit un court résumé et une catégorie suggérée. La catégorie vous aide à trier ; elle n'agit pas.

## Lire la boîte mail depuis du code

Les routes de la boîte mail de l'hôtel se trouvent sous `received-invoices/hotel-mail` dans la spécification et nécessitent `received_invoices.view`.

| Appel | Ce qu'il fait |
|---|---|
| `GET /received-invoices/hotel-mail` | Renvoie l'adresse de l'établissement, si elle est configurée et si une ancienne a été retirée |
| `POST /received-invoices/hotel-mail/address` | Crée l'adresse de l'établissement |
| `GET /received-invoices/hotel-mail/messages` | Liste les messages reçus, du plus récent au plus ancien, avec `limit` (jusqu'à 100), les filtres `before` et `held` et un `nextCursor` pour la pagination |
| `POST /received-invoices/hotel-mail/rotate` | Remplace l'adresse (voir ci-dessous) |

Chaque message comporte les champs `receivedAt`, `source`, `purpose` (`inv`, `lh`, `bk` ou `ex`), `fromAddress`, `fromName`, `subject`, `kind`, `outcome` (`imported`, `duplicate`, `held`, `failed`, `accepted`, `read` ou `forwarded`) et un `reason` lorsqu'il y en a un.

```bash [curl]
curl -s "https://dashboard.hotelier.tools/api/v1/received-invoices/hotel-mail/messages?limit=30"   -H "Authorization: Bearer $HT_API_KEY"
```

Le champ `fromAddress` est, selon les termes mêmes de la spécification, « une déclaration, jamais une preuve de l'expéditeur ». Un message peut afficher le nom d'un fournisseur et venir de n'importe qui. Utilisez l'expéditeur uniquement pour trier le courrier, jamais pour décider qu'un paiement ou un changement de coordonnées bancaires est authentique.

Un petit script de tri peut regrouper la dernière page de messages par expéditeur, pour que l'équipe voie d'abord les principales sources :

```js [triage.mjs]
const res = await fetch(
  "https://dashboard.hotelier.tools/api/v1/received-invoices/hotel-mail/messages?limit=100",
  { headers: { Authorization: `Bearer ${process.env.HT_API_KEY}` } }
);
const body = await res.json();
if (!res.ok) throw new Error(`${res.status} ${body.data?.code ?? ""}`);

const bySender = new Map();
for (const m of body.items) {
  const key = m.fromAddress ?? "unknown";
  bySender.set(key, (bySender.get(key) ?? 0) + 1);
}
console.log([...bySender].sort((a, b) => b[1] - a[1]).slice(0, 10));
if (body.nextCursor) console.log("More pages: pass before=" + body.nextCursor);
```

## À quoi sert la révision IA

- **Le tri.** Factures, avis de réservation et spam atterrissent dans des piles différentes.
- **Les résumés.** Un long e-mail de fournisseur devient deux lignes.
- **Repérer l'urgence.** Un message sur un paiement refusé ou une route fermée peut remonter en tête.

À quoi elle ne sert pas : décider à votre place. Un résumé peut être faux, et une catégorie suggérée est une supposition. Gardez le message d'origine à un clic.

::callout{type="note" title="Réviser n'est pas répondre"}
La révision IA n'envoie jamais de message. Répondre à un fournisseur ou à un client est une action distincte qu'une personne lance et vérifie.
::

## Changer l'adresse

L'endpoint de rotation génère une nouvelle adresse. Tout fournisseur qui utilise encore l'ancienne n'atteindra plus votre boîte mail : traitez cela comme un changement d'adresse postale :

1. Prévenez d'abord l'équipe.
2. Donnez la nouvelle adresse à vos principaux fournisseurs et expéditeurs de factures.
3. Ne lancez la rotation qu'une fois l'étape 2 en cours, et gardez l'ancienne adresse quelque temps si possible.

## Qui fait quoi

| Tâche | IA | Personne |
|---|---|---|
| Collecter le courrier entrant | Oui | Partager l'adresse |
| Résumer et catégoriser | Oui | Vérifier tout ce qui est important |
| Décider quoi faire | Non | Oui |
| Répondre à un fournisseur ou à un client | Non | Oui |
| Changer l'adresse | Non | Oui |

## En résumé

- Chaque établissement a une adresse de réception ; le courrier atterrit dans une seule boîte mail.
- L'API liste les adresses et les messages ; consultez la spécification pour les chemins et permissions exacts.
- L'IA fournit des résumés et des catégories à titre de suggestions uniquement.
- Les réponses et les changements d'adresse relèvent de décisions humaines.

Ensuite : [comment l'IA lit les factures fournisseurs](/blog/ai-read-supplier-invoices-api), ou [l'authentification à l'API](/blog/hotel-api-authentication-api-keys) pour configurer votre clé.
