# Mangiam

Il menù della settimana per due, con ricette, valori nutrizionali e lista della spesa. È una web app: si aggiunge alla schermata Home dell'iPhone e funziona anche senza rete. Nessuna libreria, nessun server: i dati restano sul telefono.

- `logica.js`: regole di menù, prezzi e spesa, senza interfaccia. Tutti i prezzi passano da `prezzo()`.
- `dati.js`: ricette, ingredienti, listino. È generato, non si modifica a mano.
- `app.js` e `stile.css`: le schermate. `icone.js`: le icone.
  Dopo ogni tocco `disegna()` riscrive l'HTML e `allinea()` cambia solo le parti diverse, così foto e animazioni non ripartono: agli elenchi che cambiano ordine serve un `data-c`.
- `foto/` e `foto.js`: una foto per ricetta, quadrata, 880 px, webp. Senza foto si vede il piatto illustrato di `piatti.js`.
- `telefono.js` e `sw.js`: installazione, uso senza rete, aggiornamenti, settimana da mandare all'altro telefono.

## Pubblicare una modifica
1. `node strumenti/prepara.js` (oppure `node strumenti/prepara.js <apparecchia.json>` se sono cambiati ricette o prezzi). Senza questo passaggio i telefoni non vedono l'aggiornamento.
2. `node prove/prove.js`
3. Commit e push su `main`: GitHub Pages pubblica da lì.

Per provarla sul computer: `npx http-server` in questa cartella.

Font Figtree e Gabarito, licenza OFL; icone Phosphor, licenza MIT (testi in `font/`). Foto da Unsplash, licenza Unsplash: gli autori sono in `foto.js`.
