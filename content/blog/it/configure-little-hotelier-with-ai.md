---
title: "Configurare Little Hotelier con l’IA: cosa può cambiare e cosa fai tu"
seoTitle: "Configurare Little Hotelier con l’IA: cosa può cambiare"
description: "Quali impostazioni di Little Hotelier può cambiare un’IA come Claude o ChatGPT, quali non tocca mai e come fare richieste sicure, passo dopo passo."
date: 2026-12-28
category: ai
tags: [ia, little hotelier, configurazione, mcp, prezzi, canali]
keywords: [configurare little hotelier con ia, little hotelier chatgpt, little hotelier claude, cambiare prezzi little hotelier con ia, chiudere arrivi booking.com little hotelier, impostazioni little hotelier, automatizzare little hotelier]
feature: api-mcp
demoPath: /price-recommendations
cover: /images/blog/demo/en/price-recommendations-apply-dialog.webp
coverAlt: "La finestra Applica a Little Hotelier nella demo di Hotelier Tools: tre notti della camera Doble Estándar con il prezzo attuale e quello nuovo, e l’avviso che non esiste un annullamento automatico"
faq:
  - q: "ChatGPT può configurare Little Hotelier?"
    a: "In parte. Collegato tramite Hotelier Tools, può leggere i tuoi prezzi, le restrizioni e le descrizioni, e modificare alcuni di questi dati se gli dai l’Accesso completo. A seconda del tuo piano OpenAI, potrebbe consentirti solo la lettura. Creare camere, tariffe o tasse si fa comunque in Little Hotelier."
  - q: "L’IA può cambiare qualcosa senza chiedermelo?"
    a: "Dipende da dove la usi. Nella Chat IA di Hotelier Tools ogni modifica resta in attesa finché non premi “Conferma ed esegui”. Con la tua IA personale questa scheda non c’è: se chiama uno strumento che scrive, la modifica viene eseguita. Ecco perché conviene collegarla in Sola lettura."
  - q: "Può creare nuove tipologie di camera o tariffe?"
    a: "No. E non tocca neppure tasse, letti, foto, utenti o collegamenti ai canali. Tutto questo si fa in Little Hotelier."
  - q: "Si può annullare una modifica di prezzo?"
    a: "Non esiste un annullamento automatico. Annota il vecchio prezzo, oppure chiedi all’IA di mostrartelo prima, e reinseriscilo a mano se serve. Ogni prezzo applicato è elencato in Storico e risultati."
  - q: "Le descrizioni modificate dall’IA compaiono sulla mia pagina di prenotazione?"
    a: "Non in automatico. Vengono salvate in Hotelier Tools. Perché chi prenota possa leggerle, devi copiarle e incollarle in Little Hotelier."
  - q: "È una funzione ufficiale di Little Hotelier?"
    a: "No. Hotelier Tools è un prodotto indipendente che si collega usando l’accesso del tuo hotel. Non è affiliato a SiteMinder né a Little Hotelier."
---

Se il tuo hotel o affittacamere usa Little Hotelier, puoi modificare parte della sua configurazione da un’IA come Claude o ChatGPT, collegandola tramite Hotelier Tools. I prezzi e le chiusure di arrivi o partenze arrivano subito in Little Hotelier, le chiusure su un singolo canale vanno al suo channel manager e le descrizioni restano in Hotelier Tools finché non le incolli tu.

Il resto tocca a te: creare camere, tariffe e tasse, oppure collegare i canali. Questa guida separa i due ambiti, così non dai per fatta una modifica che non è mai uscita dal tuo schermo.

## La risposta breve

- **Arriva subito:** il prezzo per singole notti e l’apertura o chiusura di arrivi e partenze.
- **Va al channel manager (SiteMinder):** chiudere vendite, arrivi o partenze su un singolo canale, come Booking.com.
- **Resta in Hotelier Tools:** regole di prezzo, descrizioni, traduzioni e dettagli delle camere.
- **L’IA non lo fa:** camere, tariffe, tasse, foto, utenti e collegamenti ai canali.

## Il problema: tre decisioni e diversi menu

Arriva la festa patronale. Vuoi alzare il prezzo della doppia per venerdì e sabato, impedire di arrivare il sabato per una sola notte e chiudere gli arrivi della domenica solo su Booking.com. Sono tre decisioni che prendi in un minuto, con il caffè in mano.

Poi devi trovarle nei menu. Prezzi e arrivi per tutti i canali stanno in un posto; la chiusura su Booking.com in un altro.

Per una sola notte, farlo a mano va benissimo. L’IA inizia a convenire quando la modifica riguarda più notti, più camere e un canale gestito in modo diverso.

## Dove cambiare ogni impostazione a mano in Little Hotelier

Ecco la mappa, insieme ad altre impostazioni su cui potresti fare domande a un’IA:

| Cosa vuoi cambiare | Dov’è in Little Hotelier |
|---|---|
| Prezzi, soggiorno minimo, arrivi e partenze | **Front Desk > Inventory**, notte per notte o con **Bulk Update** ([guida](https://helpcentre.littlehotelier.com/en/articles/8673827-front-desk-manage-rates-availability-and-restrictions-in-the-inventory-grid)) |
| Chiudere le vendite su un solo canale | **Channel Manager > Inventory**, pulsante **Channels** della tariffa e **Stop Sell** ([guida](https://helpcentre.littlehotelier.com/en/articles/8673615-add-or-remove-stop-sells-for-specific-channels)) |
| Chiudere gli arrivi su un solo canale | **Channel Manager > Inventory**, se il tuo account permette di modificarli. La guida nella riga sopra copre solo le vendite |
| Camere e relativi dettagli | **Front Desk > Setup > Property & Room Settings > Rooms & Rates** ([guida](https://helpcentre.littlehotelier.com/en/articles/8851270-create-edit-or-delete-room-types-in-front-desk)) |
| Testi e lingue della pagina di prenotazione | **Direct Booking > Setup > Property** ([guida](https://helpcentre.littlehotelier.com/en/articles/9427844-add-languages-and-translations)) |
| Codici promozionali | **Direct Booking > Setup > Promotion Codes** ([guida](https://helpcentre.littlehotelier.com/en/articles/8673900-set-up-and-manage-promotion-codes)) |

**Channel Manager** e **Direct Booking** si aprono da **My Apps**. Le guide sono quelle ufficiali, e i menu possono variare leggermente in base al tuo account.

## Cosa può cambiare la tua IA e fino a dove arriva

Questa è la tabella da tenere a portata di mano:

| Cosa chiedi | Arriva in Little Hotelier? | Cosa devi sapere |
|---|---|---|
| Scrivere il prezzo per alcune notti | **Sì, subito** | Fino a 200 singole notti per richiesta. Non cambia il prezzo di una tariffa derivata, come una non rimborsabile calcolata da un’altra |
| Aprire o chiudere arrivi e partenze | **Sì, subito** | Le tariffe derivate si aprono o si chiudono insieme alla camera. Se prima non è riuscito a leggere quella notte, rifiuta di modificarla |
| Cambiare il soggiorno minimo | **Sì, se lo gestisci da qui** | Devi attivare **Gestisci il soggiorno minimo** in **Arrivi, partenze e soggiorni** |
| Chiudere o riaprire le vendite su un canale | **Va a SiteMinder** | Fino a 180 giorni per richiesta. Serve l’accesso al channel manager |
| Chiudere arrivi o partenze su un canale | **Va a SiteMinder** | Hostelworld non lo supporta. Subito dopo ogni notte viene riletta per verificare se è cambiata |
| Salvare un prezzo fisso per una notte | **Non ancora** | È una regola. Arriva lì quando ricalcoli e applichi i prezzi |
| Modificare regole di prezzo o concorrenti | **No** | Cambia i calcoli futuri, non i prezzi di oggi |
| Descrizioni, traduzioni, dettagli delle camere | **No** | Vengono salvati in Hotelier Tools. Li porti di là con copia e incolla |
| Creare o mettere in pausa codici promozionali | **Non contarci** | Non lo abbiamo testato sul campo. Fallo a mano, in **Promotion Codes** |

SiteMinder è l’azienda dietro Little Hotelier, e il suo channel manager è il **Channel Manager** che apri dal tuo account. Se CTA, CTD e Stop Sell ti sembrano tutti uguali, trovi la spiegazione in [come chiudere arrivi, partenze e vendite](/blog/little-hotelier-cta-ctd-stop-sell).

### Calcolare un prezzo non significa applicarlo

Qui è facile confondersi, perché ci sono tre passaggi distinti:

1. **La regola** dice cosa vuoi. Per esempio: “la Doppia a 95 € il 4 giugno”.
2. **Il calcolo** trasforma le tue regole in un prezzo consigliato per ogni notte.
3. **Applicare** significa scrivere quel prezzo in Little Hotelier.

L’IA può fare tutti e tre i passaggi, ma uno non si trascina dietro il successivo. Se ti risponde “salvato”, chiedi dove.

::screenshot{src="/images/blog/demo/en/pricing-settings-arrivals-departures-stays.webp" alt="La pagina Arrivi, partenze e soggiorni nella demo di Hotelier Tools, con la regola Nessun arrivo, i giorni della settimana, un campo per date specifiche e il testo che avvisa che nulla qui scrive in Little Hotelier" caption="Una pagina di regole. Ciò che salvi qui cambia le proposte future, e nulla viene scritto in Little Hotelier finché non applichi." path="/pricing/settings/restrictions"}
::

### Le descrizioni non arrivano da sole sulla pagina di prenotazione

La tua IA può correggere o tradurre una descrizione e salvarla in Hotelier Tools. Da quel momento l’IA che prepara le bozze di risposta agli ospiti la usa, ma la tua pagina di prenotazione resta com’era. La pubblicazione diretta su Little Hotelier è spenta per impostazione predefinita e non l’abbiamo testata sul campo. Tutti i passaggi sono in [come tradurre la descrizione del tuo hotel](/blog/translate-property-description-little-hotelier).

## Cosa non può cambiare

**Si fa in Little Hotelier:**

- creare tipologie di camera, tariffe o extra
- tasse, letti, foto, utenti e collegamenti ai canali
- cancellare una prenotazione, cambiarne le date o segnare un no-show

Non esistono strumenti pensati per fare nulla di tutto questo. Però con **Accesso completo** la tua IA vede anche alcuni strumenti tecnici che non controllano ciò che invii. Se vuoi la certezza che non tocchi una prenotazione, usa **Sola lettura**.

**Non si può scrivere canale per canale:** prezzo e soggiorno minimo. Il prezzo di ogni canale nasce dalla tua tariffa in Little Hotelier più la regola di quel canale. Se vuoi spostare Booking.com, sposti la tariffa o la regola.

**Lo decide una persona in Hotelier Tools:** attivare il **Pilota automatico** dei prezzi o aprire il **Portale ospiti**.

**Bloccato per impostazione predefinita per un’IA esterna:** rimborsare denaro, emettere o reinviare una fattura, creare un link di pagamento, presentare l’indagine INE (la rilevazione ufficiale sull’occupazione, per gli hotel in Spagna), invitare qualcuno nel team e rispondere a un ospite dalla posta in arrivo.

## La tua IA personale o la Chat IA di Hotelier Tools?

Ci sono due strade, e si comportano in modo diverso proprio dove conta di più:

| | La tua IA (Claude, ChatGPT…) | **Chat IA** (`/chat`), in beta |
|---|---|---|
| Prima di una modifica | Dipende dalla tua app. Se chiama uno strumento che scrive, lo esegue | Compare una scheda **Conferma necessaria** e non succede nulla finché non premi **Conferma ed esegui** |
| Rimborsare denaro o emettere fatture | Bloccato per impostazione predefinita | Con una scheda di conferma |
| Chi fornisce l’IA | Il tuo account Claude o ChatGPT | Hotelier Tools, se l’IA è attiva nel pannello. Consuma il tuo credito IA |

Se l’idea che una macchina tocchi i tuoi prezzi ti mette a disagio, usa la Chat IA per fare le modifiche e la tua IA personale per fare domande.

## Permessi: Sola lettura o Accesso completo

Quando colleghi la tua IA, si apre **Autorizza l'accesso MCP**. Lì devi prendere due decisioni:

- **Cosa può fare.** All’inizio è selezionato **Accesso completo**. Cambialo in **Sola lettura** per cominciare: vede ciò che vede il tuo ruolo e non modifica nulla.
- **Scade dopo.** 30, 90, 180 o 365 giorni. Non si rinnova da solo.

Il permesso non si può cambiare in seguito. Per passare dall’uno all’altro devi rifare il collegamento.

::callout{type="warning" title="Cosa significa Accesso completo"}
Con questo livello, la tua IA può creare prenotazioni, cambiare prezzi, chiudere vendite, fermare attività pianificate o cambiare la password di Little Hotelier salvata, sempre entro i limiti del tuo ruolo. Chiedere una proposta in chat è una buona abitudine, non un blocco. Il blocco è **Sola lettura**.
::

Per impostazione predefinita, Proprietario, Amministratore e Manager possono collegare un’IA. La Reception no, a meno che tu non le dia quel permesso. I ruoli sono spiegati in [chi può fare cosa nel tuo team](/blog/team-roles-permissions-little-hotelier).

Un’altra cosa: **Sola lettura** limita il collegamento con Hotelier Tools. Il tuo accesso a Little Hotelier può comunque modificare tutto dentro Little Hotelier.

## Come fare, passo dopo passo

### 1. Collega la tua IA in Sola lettura

Devi avere Little Hotelier collegato in **Credenziali** (`/credentials`). L’indirizzo del server si trova in **API e MCP > Configurazione MCP** (`/developer/mcp-setup`):

`https://dashboard.hotelier.tools/api/mcp`

I passaggi per ogni app sono nella sua guida: [Claude](/blog/connect-claude-to-little-hotelier), [ChatGPT](/blog/connect-chatgpt-to-little-hotelier) o [Gemini, Grok e Codex](/blog/connect-gemini-grok-codex-to-little-hotelier).

### 2. Chiedi prima una proposta

Indica la camera, le date con l’anno, il canale e ciò che non vuoi venga toccato. “Alza il weekend” può voler dire tante cose; “la Doppia, notti del 4 e 5 giugno 2027, a 95 €” può volerne dire una sola.

### 3. Scegli chi applica la modifica

- **Tu**, in **Configurazione prezzi** (`/price-recommendations`), con la proposta davanti.
- **La Chat IA**, con la sua scheda di conferma.
- **La tua IA**, con un nuovo collegamento in **Accesso completo** che scade dopo 30 giorni. In Claude, apri il connettore, vai su **Permissions** e imposta gli strumenti che scrivono su **Always ask**. Questa opzione viene rilasciata gradualmente sui piani a pagamento, quindi potresti non averla ancora ([guida di Claude](https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork)).

### 4. Fai una prova su una notte molto lontana

Una camera, una notte, tra diversi mesi. Se qualcosa va storto, hai tutto il tempo di sistemarlo prima che qualcuno prenoti.

### 5. Controlla e chiudi

Guarda il risultato in Little Hotelier. Se hai creato un collegamento in **Accesso completo**, scollegalo quando hai finito, da **API e MCP > Chiavi API** (`/developer/api-keys`), con **Revoca**. Quello in **Sola lettura** può restare.

## Esempio: il weekend della festa all’Hostal Las Tinajas

Hostal Las Tinajas è inventato, come le sue dodici camere e la proprietaria, Marta. La festa va da venerdì 4 a domenica 6 giugno 2027. Con la sua IA in **Sola lettura**, scrive:

::prompt{label="La tua IA, in Sola lettura"}
Usando Hotelier Tools, controlla la Doppia per le notti del 4, 5 e 6 giugno 2027. Voglio 95 € venerdì e sabato, nessun arrivo di sabato, e nessun arrivo di domenica solo su Booking.com. Fammi una tabella con cosa c’è ora, cosa cambierebbe e dove viene scritto ciascun dato. Non modificare nulla.
::

La tabella che riceve:

| Notte | Ora | Proposta | Dove viene scritto |
|---|---|---|---|
| Venerdì 4 | 78 €, arrivi aperti | 95 € | Little Hotelier |
| Sabato 5 | 82 €, arrivi aperti | 95 €, nessun arrivo | Little Hotelier |
| Domenica 6 | 70 €, arrivi aperti | 70 €, nessun arrivo su Booking.com | SiteMinder |

Marta nota due cose. Primo, chiudere gli arrivi di sabato in Little Hotelier non vale solo per Booking.com: si applica anche al suo sito e agli altri canali che supportano quella chiusura. Le sta bene: chi arriva venerdì può fermarsi entrambe le notti. Secondo, la sua tariffa non rimborsabile non compare in tabella. È derivata: il suo prezzo si calcola da quello della Doppia, e la chiusura del sabato vale anche per questa tariffa.

Conserva la tabella con i vecchi prezzi, nel caso voglia tornare indietro. Poi applica prezzi e arrivi nella Chat IA, controlla la scheda e conferma. Chiede la chiusura su Booking.com a parte, così da verificare ogni modifica al posto giusto.

::callout{type="tip" title="Hai il pilota automatico attivo?"}
Un prezzo scritto a mano può cambiare al calcolo successivo. Se vuoi che resti fermo, chiedi anche di salvarlo come prezzo fisso per quelle notti, e di mantenere le chiusure così come le hai impostate. Troverai il prezzo fisso in **Impostazioni prezzi > Regole per data** (`/pricing/settings/dates`).
::

## Cinque prompt da copiare

Sostituisci ciò che è tra parentesi quadre. I primi quattro leggono soltanto. Il quinto modifica davvero qualcosa: richiede **Accesso completo** oppure la Chat IA.

::prompt{label="1. Notti non vendibili"}
Usando Hotelier Tools, dimmi quali notti nei prossimi 30 giorni non sono prenotabili per ogni camera e perché: senza prezzo, nessun arrivo, nessuna partenza o non lette.
::

::prompt{label="2. Le regole in parole semplici"}
Spiegami le mie regole di prezzo come se avessi appena iniziato a lavorare in hotel, e dimmi perché [camera] ha quel prezzo consigliato per la notte del [data con anno].
::

::prompt{label="3. Descrizioni che si contraddicono"}
Leggi la descrizione della struttura, quelle delle camere e le mie condizioni. C’è qualcosa che si contraddice su orari, parcheggio, colazione, letti o animali? Fammi un elenco e non modificare nulla.
::

::prompt{label="4. Cosa è cambiato"}
Mostrami i prezzi scritti in Little Hotelier negli ultimi 7 giorni, con il valore vecchio, quello nuovo e il motivo.
::

::prompt{label="5. Un solo canale"}
Voglio chiudere gli arrivi su Booking.com per la notte del [data con anno] per [camera]. Prima mostrami com’è impostata ora e aspetta il mio sì. Non toccare altri canali né altre date. Quando hai finito, dimmi cosa è cambiato davvero e cosa no.
::

Trovi altre idee per tutti i giorni in [prompt per usare Little Hotelier con l’IA](/blog/ai-prompts-little-hotelier-recipes).

## Come verificare che la modifica sia arrivata in Little Hotelier

Un “Fatto” dall’IA non basta. Controlla qui:

| Cosa hai modificato | Dove guardare |
|---|---|
| Prezzo, arrivi, partenze, soggiorno minimo | **Front Desk > Inventory** in Little Hotelier |
| Vendite o arrivi di un canale | **Channel Manager > Inventory** in Little Hotelier |
| Ogni prezzo applicato, con data e motivo | **Storico e risultati** (`/pricing-log`) in Hotelier Tools |
| Descrizioni | La tua pagina di prenotazione, dopo averle incollate |

Quando l’IA applica dei prezzi, viene inviata anche un’email con le modifiche ai destinatari dei tuoi report, a meno che tu non le chieda di non inviarla. Se li applichi tu dalla pagina, spunta prima **Inviami un'email con queste modifiche**.

## Limiti

- Il collegamento con la tua IA e la Chat IA sono in **beta**. La parte prezzi è in **alpha**.
- Un’IA può leggere male una data o una camera. Leggi la tabella prima di dire sì.
- Non esiste un annullamento automatico.
- Ciò che la tua IA legge passa all’azienda che la fornisce. Per configurare la struttura non le servono i nomi degli ospiti, quindi non chiederli.

::callout{type="info" title="Strumento indipendente"}
Hotelier Tools non è affiliato a SiteMinder, Little Hotelier, Anthropic o OpenAI, né è approvato da loro. Si collega usando l’accesso a Little Hotelier del tuo hotel.
::

::demo-cta{path="/price-recommendations"}
::

Puoi iniziare con Hotelier Tools **gratis, senza carta**: [crea il tuo account](https://dashboard.hotelier.tools/register), oppure dai prima un’occhiata alla [demo aperta](https://demo.hotelier.tools), che non richiede registrazione.

## Riepilogo

- Un’IA può modificare i prezzi di singole notti, arrivi e partenze in Little Hotelier. Le chiusure sui canali vanno a SiteMinder.
- Regole di prezzo e descrizioni restano in Hotelier Tools finché non le applichi o non le incolli.
- Camere, tariffe, tasse, foto e collegamenti restano a carico tuo.
- Inizia in **Sola lettura**, chiedi una tabella prima-e-dopo e fai una prova su una notte lontana.
- Controlla sempre in **Inventory**. Se non è lì, non è arrivata.
