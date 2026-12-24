/* Da lanciare prima di ogni pubblicazione: node strumenti/prepara.js [percorso di apparecchia.json]
   Col percorso rigenera anche dati.js. Poi scrive in sw.js gli elenchi di file e foto con la loro versione,
   ricavata dal contenuto: è così che i telefoni si accorgono di un aggiornamento. */
const fs = require('fs'), path = require('path'), crypto = require('crypto'), qui = path.join(__dirname, '..');
if (process.argv[2]) {
  const dati = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
  fs.writeFileSync(path.join(qui, 'dati.js'), '/* Generato da apparecchia.json con strumenti/prepara.js: modificare quel file, non questo. */\nwindow.DATI = ' + JSON.stringify(dati, null, 1) + ';\n');
}
const FILE = ['index.html', 'stile.css', 'dati.js', 'logica.js', 'piatti.js', 'icone.js', 'foto.js', 'telefono.js', 'insieme.js', 'nostre.js', 'timer.js', 'app.js', 'manifest.webmanifest', 'font/figtree.woff2', 'font/gabarito.woff2', 'icone/icona-180.png', 'icone/icona-192.png', 'icone/icona-512.png'];
const FOTO = fs.readdirSync(path.join(qui, 'foto')).filter(f => f.endsWith('.webp')).sort().map(f => 'foto/' + f);
const impronta = l => { const h = crypto.createHash('sha256'); for (const f of l) h.update(f).update(fs.readFileSync(path.join(qui, f))); return h.digest('hex').slice(0, 10); };
const sw = path.join(qui, 'sw.js'), righe = { VERSIONE: impronta(FILE), FILE: ['./', ...FILE], VERSIONE_FOTO: impronta(FOTO), FOTO };
let testo = fs.readFileSync(sw, 'utf8');
for (const [k, v] of Object.entries(righe)) testo = testo.replace(new RegExp(`^const ${k} = .*$`, 'm'), `const ${k} = ${JSON.stringify(v)};`);
try { new (require('vm').Script)(testo); } catch (e) { console.error('sw.js non è valido (segni di un\'unione a metà?): così i telefoni non si aggiornano. ' + e.message); process.exit(1); }
fs.writeFileSync(sw, testo);
console.log(`versione ${righe.VERSIONE}, foto ${righe.VERSIONE_FOTO} (${FOTO.length})`);
