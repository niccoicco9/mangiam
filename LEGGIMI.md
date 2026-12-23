# Mangiam

Il menù della settimana per due, con ricette, valori nutrizionali e lista della spesa. È una web app: si aggiunge alla schermata Home dell'iPhone e funziona anche senza rete. Nessuna libreria, nessun server: i dati restano sul telefono.

- `logica.js`: regole di menù, prezzi e spesa, senza interfaccia. Tutti i prezzi passano da `prezzo()`.
- `dati.js`: ricette, ingredienti, listino. È generato, non si modifica a mano.
- `piatti.js`: i piatti illustrati. `app.js` e `stile.css`: le schermate.
- `telefono.js` e `sw.js`: installazione, uso senza rete, aggiornamenti, settimana da mandare all'altro telefono.

## Pubblicare una modifica
1. `node strumenti/prepara.js` (oppure `node strumenti/prepara.js <apparecchia.json>` se sono cambiati ricette o prezzi). Senza questo passaggio i telefoni non vedono l'aggiornamento.
2. `node prove/prove.js`
3. Commit e push su `main`: GitHub Pages pubblica da lì.

Per provarla sul computer: `npx http-server` in questa cartella.

Font Figtree e Gabarito, licenza OFL (in `font/`).
