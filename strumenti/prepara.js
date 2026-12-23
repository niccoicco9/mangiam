/* Da lanciare prima di ogni pubblicazione: node strumenti/prepara.js [percorso di apparecchia.json]
   Col percorso rigenera anche dati.js. Poi scrive in sw.js l'elenco dei file e la versione,
   ricavata dal loro contenuto: è così che i telefoni si accorgono di un aggiornamento. */
const fs = require('fs'), path = require('path'), crypto = require('crypto'), qui = path.join(__dirname, '..');
if (process.argv[2]) {
  const dati = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
  fs.writeFileSync(path.join(qui, 'dati.js'), '/* Generato da apparecchia.json con strumenti/prepara.js: modificare quel file, non questo. */\nwindow.DATI = ' + JSON.stringify(dati, null, 1) + ';\n');
}
const FILE = ['index.html', 'stile.css', 'dati.js', 'logica.js', 'piatti.js', 'telefono.js', 'app.js', 'manifest.webmanifest', 'font/figtree.woff2', 'font/gabarito.woff2', 'icone/icona-180.png', 'icone/icona-192.png', 'icone/icona-512.png'];
const h = crypto.createHash('sha256'); for (const f of FILE) h.update(f).update(fs.readFileSync(path.join(qui, f)));
const sw = path.join(qui, 'sw.js'), versione = h.digest('hex').slice(0, 10);
fs.writeFileSync(sw, fs.readFileSync(sw, 'utf8')
  .replace(/^const VERSIONE = .*$/m, `const VERSIONE = '${versione}';`)
  .replace(/^const FILE = .*$/m, `const FILE = ${JSON.stringify(['./', ...FILE])};`));
console.log('versione ' + versione);
