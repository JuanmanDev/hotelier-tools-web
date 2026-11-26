---
title: "L'AI legge le fatture dei tuoi fornitori: come l'API delle fatture ricevute le carica, le estrae e le esporta"
seoTitle: "Lettura AI delle fatture fornitori per hotel (API, 2026)"
description: "Come Hotelier Tools usa l'AI per leggere le fatture dei fornitori, cosa fa l'API delle fatture ricevute, come caricare un PDF da codice e cosa resta a te."
date: 2026-11-26
category: ai
tags: [ai, fatture, fatture fornitori, contabilità, api, automazione, gestione hotel]
keywords: [ai fatture fornitori hotel, fatture fornitori hotel ai, api fatture ricevute, leggere fattura con ai hotel, automazione contabilità hotel ai, esportare fatture fornitori commercialista hotel, fatture ricevute hotelier tools]
feature: invoicing
demoPath: /developer/rest-api
cover: /images/blog/demo/en/supplier-invoices-review-iban-warning.webp
coverAlt: "Revisione di una fattura fornitore in Hotelier Tools con una scheda di avviso IBAN che segnala un conto bancario cambiato rispetto alle fatture precedenti dello stesso fornitore"
faq:
  - q: "Cosa legge davvero l'AI di una fattura fornitore?"
    a: "Il nome del fornitore, il numero di fattura, le date, gli importi e le righe fiscali, e le coordinate bancarie, che vengono confrontate con le fatture precedenti dello stesso fornitore. I campi estratti vengono mostrati per la revisione. Nulla è definitivo finché una persona non lo conferma."
  - q: "Come invio una fattura al sistema tramite API?"
    a: "Usa POST /received-invoices/upload come dati multipart con un campo file. Richiede received_invoices.manage. Poi leggi il risultato per ogni file e i campi estratti. Il caricamento è una scrittura, quindi controlla prima i duplicati."
  - q: "Posso esportare le fatture fornitori per il mio commercialista?"
    a: "Sì. POST /received-invoices/export crea l'esportazione per un periodo. La specifica elenca i campi della richiesta, quindi controllali prima di scrivere lo script."
  - q: "Cosa succede se cambia il conto bancario su una fattura?"
    a: "Hotelier Tools lo segnala con un avviso IBAN. È il controllo più importante: un conto bancario cambiato su una fattura è un segnale frequente di frode sui pagamenti."
  - q: "L'AI sostituisce il commercialista?"
    a: "No. Fa risparmiare digitazione e ordina i documenti. Il commercialista o il titolare decidono comunque cosa viene registrato, e l'esportazione vale quanto vale la revisione."
---

Le fatture dei fornitori sono la burocrazia che non finisce mai: biancheria dell'hotel, pulizie, utenze, commissioni di prenotazione e software, tutto in arrivo via email come PDF. Hotelier Tools può prendere quei file, leggerli con l'AI, mostrarti i campi trovati, segnalare qualsiasi anomalia ed esportare un insieme ordinato per il tuo commercialista. Questo articolo spiega come funziona il flusso, cosa aggiunge l'API delle fatture ricevute e i controlli che devi continuare a fare tu.

Se ti interessa il lato email della configurazione, leggi [fatture fornitori via email](/blog/supplier-invoices-by-email) e [la guida all'indirizzo email dell'hotel](/blog/hotel-email-address).

## Il flusso in quattro passi

1. **Le fatture arrivano.** I fornitori le inviano all'indirizzo fatture dell'hotel. Ogni email viene conservata, così il file originale si può controllare in seguito.
2. **L'AI legge il PDF.** Estrae il fornitore, il numero di fattura, le date, gli importi netti e le imposte, il totale e le coordinate bancarie.
3. **Tu controlli.** I campi compaiono accanto al documento. Puoi correggerli, e la correzione è ciò che il sistema conserva.
4. **Tu esporti.** Un'esportazione per periodo, per esempio un trimestre, dà al commercialista i PDF e un elenco con i campi.

::screenshot{src="/images/blog/demo/en/supplier-invoices-review-iban-warning.webp" alt="Schermata di revisione di una fattura fornitore con una scheda di avviso IBAN che indica che il conto bancario è diverso dalle fatture precedenti di questo fornitore" caption="Un conto bancario cambiato viene segnalato prima che si paghi qualsiasi cosa. Quel controllo è il motivo per cui la revisione deve restare nel processo." path="/invoices"}
::

## Cosa aggiunge l'API

Il gruppo delle fatture ricevute della [REST API](/blog/hotelier-tools-openapi-rest-api-reference) copre gli stessi passi per il codice:

- **Caricamento.** `POST /received-invoices/upload` accetta fino a 10 file per richiesta (PDF, PNG, JPEG, WebP o XML), richiede `received_invoices.manage` e restituisce un risultato per ogni file. Ogni risultato indica se il file è stato creato, già aggiunto, ignorato in precedenza o rifiutato, con un codice motivo.
- **Lettura.** Tornano lo stato e i campi estratti, così puoi vedere cosa ha trovato l'AI.
- **Esportazione.** `POST /received-invoices/export` crea il pacchetto per un commercialista a partire dal periodo che scegli.

Il gruppo ha 19 operazioni in totale, tra cui cambi di stato, una chiamata di stato in blocco e le rotte della casella di posta. Controlla il JSON OpenAPI per i nomi esatti dei campi prima di scrivere un parser.

## Caricare un PDF da codice

```bash [curl]
curl -s -X POST "https://dashboard.hotelier.tools/api/v1/received-invoices/upload" \
  -H "Authorization: Bearer $HT_API_KEY" \
  -F "file=@./supplier-invoice-march.pdf"
```

Qui si usa `-F` perché stai inviando un vero file locale. Leggi la risposta, salva l'ID e controlla lo stato prima di dare per scontato che sia elaborato. La lettura di una fattura richiede un momento, quindi non interrogare più spesso di una volta ogni pochi secondi.

::callout{type="warning" title="Controlla prima di caricare di nuovo"}
Un caricamento è una scrittura. Se lo stesso PDF entra due volte, ottieni due record. Prima che uno script carichi, confronta l'hash del file o il numero di fattura con ciò che hai già e usa l'endpoint dell'elenco per confermare.
::

## Cosa può sbagliare l'AI

Tratta i campi estratti come una prima bozza:

- **Importi con più aliquote.** Le righe con aliquote IVA diverse sono il punto in cui si concentrano gli errori. Controlla i totali con il PDF.
- **Date e numeri di fattura in formati insoliti.** Una data letta come giorno sbagliato nel formato di un fornitore è facile da non vedere.
- **Pagine scritte a mano o scansionate.** Le scansioni di bassa qualità riducono la precisione. Scansiona di nuovo o chiedi al fornitore una copia digitale.
- **Fatture di più pagine.** Conferma che il numero di pagine corrisponda a ciò che vedi.

## Coordinate bancarie e frodi

Il controllo più prezioso non è l'importo. È il conto bancario. I truffatori inviano fatture che sembrano autentiche ma usano un nuovo IBAN, e il personale le paga. Hotelier Tools confronta il conto di ogni fattura con le fatture precedenti dello stesso fornitore e mostra un avviso IBAN quando cambia.

Quando compare quell'avviso:

1. Non pagare ancora.
2. Chiama il fornitore a un numero che già avevi, non a quello stampato sulla nuova fattura.
3. Aggiorna il conto bancario registrato solo dopo quella telefonata.

Leggi [la guida ai messaggi truffa](/blog/hotel-scam-messages) per altri schemi da tenere d'occhio.

## Chi fa cosa

| Compito | AI | Persona |
|---|---|---|
| Smistare le fatture dalla casella di posta | Sì | Conferma il fornitore quando è nuovo |
| Estrarre i campi | Sì | Controlla totali e imposte |
| Segnalare cambi di conto bancario | Sì | Verifica per telefono |
| Decidere cosa viene registrato | No | Sì |
| Approvare il pagamento | No | Sì |

## Riepilogo

- L'AI legge i PDF dei fornitori e mostra i campi per la revisione; non registra né paga nulla.
- L'API delle fatture ricevute carica, legge ed esporta; i caricamenti sono scritture, quindi controlla i duplicati.
- Rivedi sempre totali, righe fiscali e soprattutto qualsiasi avviso IBAN.
- Esporta un periodo alla volta per il commercialista.

Prossimo passo: [come l'AI rivede le email che riceve il tuo hotel](/blog/ai-review-hotel-emails-api) e [la guida all'autenticazione API](/blog/hotel-api-authentication-api-keys).
