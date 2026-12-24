# Mangiam

Il menù della settimana per due, con ricette, valori nutrizionali e lista della spesa. È una web app: si aggiunge alla schermata Home dell'iPhone e funziona anche senza rete. Nessuna libreria. I dati stanno sul telefono; se si collegano due telefoni passano anche da un database Firebase, per restare uguali.

- `logica.js`: regole di menù, prezzi e spesa, senza interfaccia. Tutti i prezzi passano da `prezzo()`: prima quelli scritti da voi e degli scontrini, poi quelli visti in quel supermercato (`rilevati`), infine `stima()`, che ragiona sugli altri supermercati. `node prove/errore.js` misura quanto sbaglia: da rilanciare quando cambiano i prezzi.
  Una settimana è `{ inizio, slot, presi, casa }`: quella in corso sta nello stato, quella preparata in anticipo in `prossima`, e `dopo()` la fa vedere al resto del codice come se fosse già cominciata. `avanza()` fa il passaggio quando arriva il giorno.
  La dispensa conta da sola: c'era + comprato (le spunte tengono i grammi) - usato dal menù. Un ingrediente nuovo che si conserva va aggiunto a `DURA`, altrimenti a fine settimana si considera finito.
  `genera()` parte da un menù a caso e lo ritocca con `voto()`: budget, fresco che si butterebbe, equilibrio (pesce, legumi, carne), un po' di fortuna (`ESTRO`) per non proporre sempre gli stessi piatti. `varianti()` mette pasta e salsa senza glutine solo se qualcuno lo evita.
  Gli ospiti (`osp`) stanno dentro il pasto, in `slot`: contano nelle dosi e nella spesa.
  Anche il contorno (`con`) sta nel pasto. Lo si propone se il piatto ha al massimo 150 g di verdura (`daContornare()`); `''` vuol dire che non lo volete. I contorni sono fatti come le ricette e stanno in `RIC` e `CON`, ma non in `D.ricette`: il menù non li sceglie come piatti.
  Colazione e frutta di un giorno stanno nel suo pranzo: `col` (che cosa mangia ciascuno, `0` se fuori) e `fr`. Le abitudini sono in ogni persona, `col` e `frutta`; finché mancano non si contano. `oltre()` dice quanto serve, `rifornisci()` riscrive i giorni ancora da venire, `sistema()` toglie quello che non va più bene dopo un cambio di dieta.
- `nostre.js`: le ricette scritte da chi usa l'app: la scheda, la bozza che resta anche chiudendo, le foto. Le regole (`valida()`, `registra()`) stanno in `logica.js`. Nello stato sono `ricette`, e gli ingredienti che Mangiam non conosce stanno dentro la ricetta, in `altri`.
  Le foto non stanno nello stato: ogni telefono le tiene in una copia sua ('nostre-foto') e passano dal ramo `foto` del database. Una foto non cambia mai: se la si sostituisce prende un altro nome.
- `dati.js`: ricette, ingredienti, listino. È generato, non si modifica a mano.
- `app.js` e `stile.css`: le schermate. `icone.js`: le icone.
  Dopo ogni tocco `disegna()` riscrive l'HTML e `allinea()` cambia solo le parti diverse, così foto e animazioni non ripartono: agli elenchi che cambiano ordine serve un `data-c`.
- `foto/` e `foto.js`: una foto per ricetta e per contorno, quadrata, 880 px, webp. In Settimana la foto grande si vede intera, con il titolo quasi tutto sotto. Senza foto si vede il piatto illustrato di `piatti.js`. Per cambiare una foto le si dà un nome nuovo: i telefoni non riscaricano quelle che hanno già.
- `timer.js`: i timer trovati nel testo dei passaggi. Restano sul telefono che li ha avviati e suonano solo con l'app aperta.
- `telefono.js` e `sw.js`: installazione, uso senza rete, aggiornamenti.
- `insieme.js`: i due telefoni collegati. Come si uniscono le modifiche è spiegato in cima al file.
- `regole-database.json`: le regole di accesso del database (progetto Firebase `mangiam-4b312`, Realtime Database, piano gratuito). Una copia: valgono quelle pubblicate nella console, scheda Regole. Una voce nuova nello stato va aggiunta anche lì, altrimenti il database la rifiuta. L'indirizzo del database è pubblico; il codice che apre la lista sta solo sui telefoni e nell'invito.

## Pubblicare una modifica
1. `node strumenti/prepara.js` (oppure `node strumenti/prepara.js <apparecchia.json>` se sono cambiati ricette o prezzi). Senza questo passaggio i telefoni non vedono l'aggiornamento.
2. `node prove/prove.js`
3. Commit e push su `main`: GitHub Pages pubblica da lì.

Per provarla sul computer: `npx http-server` in questa cartella.

Font Figtree e Gabarito, licenza OFL; icone Phosphor, licenza MIT (testi in `font/`). Foto da Unsplash, licenza Unsplash: gli autori sono in `foto.js`.
