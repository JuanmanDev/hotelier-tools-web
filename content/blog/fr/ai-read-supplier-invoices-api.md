---
title: "L'IA lit vos factures fournisseurs : comment l'API des factures reçues les importe, les extrait et les exporte"
seoTitle: "Lecture IA des factures fournisseurs pour hôtels (API, 2026)"
description: "Comment Hotelier Tools lit les factures fournisseurs avec l'IA, ce que fait l'API des factures reçues, comment importer un PDF par code et quoi contrôler."
date: 2026-11-26
category: ai
tags: [ia, factures, factures fournisseurs, comptabilité, api, automatisation, exploitation hôtelière]
keywords: [ia factures fournisseurs hôtel, factures fournisseurs hôtel ia, api factures reçues, lire facture avec ia hôtel, automatisation comptable hôtel ia, export factures fournisseurs comptable hôtel, factures reçues hotelier tools]
feature: invoicing
demoPath: /developer/rest-api
cover: /images/blog/demo/en/supplier-invoices-review-iban-warning.webp
coverAlt: "Révision d'une facture fournisseur dans Hotelier Tools avec une carte d'alerte IBAN signalant un compte bancaire modifié par rapport aux factures précédentes du même fournisseur"
faq:
  - q: "Que lit réellement l'IA sur une facture fournisseur ?"
    a: "Le nom du fournisseur, le numéro de facture, les dates, les montants et les lignes de taxe, ainsi que les coordonnées bancaires, qui sont comparées aux factures précédentes du même fournisseur. Les champs extraits sont présentés pour révision. Rien n'est définitif tant qu'une personne ne l'a pas confirmé."
  - q: "Comment envoyer une facture au système par API ?"
    a: "Utilisez POST /received-invoices/upload en multipart form data avec un champ file. Il nécessite received_invoices.manage. Lisez ensuite le résultat par fichier et les champs extraits. L'import est une écriture : vérifiez donc d'abord les doublons."
  - q: "Puis-je exporter les factures fournisseurs pour mon comptable ?"
    a: "Oui. POST /received-invoices/export construit l'export pour une période. La spécification liste les champs de la requête : vérifiez-les avant d'écrire votre script."
  - q: "Que se passe-t-il si le compte bancaire d'une facture change ?"
    a: "Hotelier Tools le signale par une alerte IBAN. C'est le contrôle le plus important : un compte bancaire modifié sur une facture est un signe fréquent de fraude au paiement."
  - q: "L'IA remplace-t-elle le comptable ?"
    a: "Non. Elle évite la saisie et trie les documents. Le comptable ou le propriétaire décide toujours de ce qui est comptabilisé, et l'export vaut ce que vaut la révision."
---

Les factures fournisseurs sont la paperasse qui ne finit jamais : linge, ménage, énergie, commissions de réservation et logiciels, tout arrive par e-mail en PDF. Hotelier Tools peut prendre ces fichiers, les lire avec l'IA, vous montrer les champs trouvés, signaler tout ce qui est suspect et exporter un lot propre pour votre comptable. Cet article explique comment fonctionne ce flux, ce qu'ajoute l'API des factures reçues et les contrôles que vous devez continuer à faire vous-même.

Si vous voulez la partie e-mail de la configuration, lisez [les factures fournisseurs par e-mail](/blog/supplier-invoices-by-email) et [le guide de l'adresse e-mail de l'hôtel](/blog/hotel-email-address).

## Le flux en quatre étapes

1. **Les factures arrivent.** Les fournisseurs les envoient à l'adresse de factures de l'hôtel. Chaque e-mail est conservé afin que le fichier d'origine puisse être vérifié plus tard.
2. **L'IA lit le PDF.** Elle extrait le fournisseur, le numéro de facture, les dates, les montants hors taxe et les taxes, le total et les coordonnées bancaires.
3. **Vous révisez.** Les champs apparaissent à côté du document. Vous pouvez les corriger, et c'est la correction que le système conserve.
4. **Vous exportez.** Un export par période, par exemple un trimestre, remet au comptable les PDF et une liste avec les champs.

::screenshot{src="/images/blog/demo/en/supplier-invoices-review-iban-warning.webp" alt="Écran de révision d'une facture fournisseur avec une carte d'alerte IBAN indiquant que le compte bancaire diffère des factures précédentes de ce fournisseur" caption="Un compte bancaire modifié est signalé avant tout paiement. Ce contrôle est la raison de garder la révision dans la boucle." path="/invoices"}
::

## Ce qu'ajoute l'API

Le groupe des factures reçues de la [REST API](/blog/hotelier-tools-openapi-rest-api-reference) couvre les mêmes étapes pour le code :

- **Import.** `POST /received-invoices/upload` accepte jusqu'à 10 fichiers par requête (PDF, PNG, JPEG, WebP ou XML), nécessite `received_invoices.manage` et renvoie un résultat par fichier. Chaque résultat indique si le fichier a été créé, déjà ajouté, ignoré auparavant ou refusé, avec un code de raison.
- **Lecture.** Le statut et les champs extraits sont renvoyés, pour que vous voyiez ce que l'IA a trouvé.
- **Export.** `POST /received-invoices/export` construit le paquet pour un comptable à partir de la période choisie.

Le groupe compte 19 opérations au total, dont les changements de statut, un appel de statut en masse et les routes de la boîte mail. Vérifiez le JSON OpenAPI pour les noms de champs exacts avant d'écrire un analyseur.

## Importer un PDF depuis du code

```bash [curl]
curl -s -X POST "https://dashboard.hotelier.tools/api/v1/received-invoices/upload" \
  -H "Authorization: Bearer $HT_API_KEY" \
  -F "file=@./supplier-invoice-march.pdf"
```

Utilisez `-F` ici car vous envoyez un vrai fichier local. Lisez la réponse, enregistrez l'identifiant et vérifiez le statut avant de supposer que le traitement est terminé. La lecture d'une facture prend un moment : n'interrogez donc pas plus souvent qu'une fois toutes les quelques secondes.

::callout{type="warning" title="Vérifiez avant d'importer à nouveau"}
Un import est une écriture. Si le même PDF est envoyé deux fois, vous obtenez deux enregistrements. Avant qu'un script n'importe, comparez l'empreinte du fichier ou le numéro de facture avec ce que vous avez déjà, et utilisez l'endpoint de liste pour confirmer.
::

## Ce que l'IA peut se tromper

Considérez les champs extraits comme un premier brouillon :

- **Montants avec plusieurs taux de taxe.** Les lignes avec des taux de TVA différents concentrent les erreurs. Vérifiez les totaux avec le PDF.
- **Dates et numéros de facture dans des formats inhabituels.** Une date lue au mauvais jour dans le format d'un fournisseur passe facilement inaperçue.
- **Pages manuscrites ou numérisées.** Les numérisations de mauvaise qualité réduisent la précision. Numérisez à nouveau ou demandez une copie numérique au fournisseur.
- **Factures de plusieurs pages.** Confirmez que le nombre de pages correspond à ce que vous voyez.

## Coordonnées bancaires et fraude

Le contrôle le plus précieux n'est pas le montant. C'est le compte bancaire. Les escrocs envoient des factures qui ont l'air authentiques mais utilisent un nouvel IBAN, et le personnel les paie. Hotelier Tools compare le compte de chaque facture avec les factures précédentes du même fournisseur et affiche une alerte IBAN lorsqu'il change.

Lorsque cette alerte apparaît :

1. Ne payez pas encore.
2. Appelez le fournisseur à un numéro que vous aviez déjà, pas à celui imprimé sur la nouvelle facture.
3. Ne mettez à jour le compte bancaire enregistré qu'après cet appel.

Lisez [le guide des messages d'arnaque](/blog/hotel-scam-messages) pour d'autres schémas à surveiller.

## Qui fait quoi

| Tâche | IA | Personne |
|---|---|---|
| Trier les factures de la boîte mail | Oui | Confirmer le fournisseur lorsqu'il est nouveau |
| Extraire les champs | Oui | Vérifier les totaux et les taxes |
| Signaler les changements bancaires | Oui | Vérifier par téléphone |
| Décider de ce qui est comptabilisé | Non | Oui |
| Approuver le paiement | Non | Oui |

## En résumé

- L'IA lit les PDF fournisseurs et présente les champs pour révision ; elle ne comptabilise ni ne paie rien.
- L'API des factures reçues importe, lit et exporte ; les imports sont des écritures, donc vérifiez les doublons.
- Révisez toujours les totaux, les lignes de taxe et surtout toute alerte IBAN.
- Exportez une période à la fois pour le comptable.

Ensuite : [comment l'IA examine les e-mails que reçoit votre hôtel](/blog/ai-review-hotel-emails-api) et [le guide d'authentification à l'API](/blog/hotel-api-authentication-api-keys).
