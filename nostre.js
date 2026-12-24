/* Le ricette scritte da voi: la scheda per aggiungerle e le loro foto.
   Le ricette stanno nello stato (S.ricette) e passano da un telefono all'altro come tutto il resto; logica.js le controlla
   e le mette tra le altre. Le foto pesano troppo per stare lì: ogni telefono ne tiene una copia in una cache sua, e se i
   telefoni sono collegati passano da foto/{codice}/{nome}, scaricate una volta sola. */
window.Nostre = (() => {
  const L = window.Logica, I = window.Insieme, P = window.Piatti, { ING, D } = L;
  const TIPI = { corta: 'Pasta', riso: 'Riso e cereali', zuppa: 'Zuppa', fetta: 'Secondo', insalata: 'Insalata', tondo: 'Torta o piadina' };
  const GENERI = { v: 'Vegetale', l: 'Uova o latticini', c: 'Formaggio', f: 'Pesce', m: 'Carne' };
  const CUCCHIAI = { olio: 10 };

  /* ---------- Bozza <-> ricetta ---------- */
  const vuota = () => ({ id: null, nome: '', min: '', per: 2, tipo: 'corta', box: false, passi: '', righe: [], altri: {}, foto: null, cerca: '', nuovo: null, manca: '' });
  const numero = t => { const n = Number(String(t ?? '').trim().replace(',', '.')); return n > 0 && n < 100000 ? n : 0; };
  // unità in cui si scrive un ingrediente: [grammi, nome]; null se basta “quanto basta”
  const unita = i => { const x = ING[i]; return !x || x.q ? null : CUCCHIAI[i] ? [CUCCHIAI[i], 'cucchiai'] : x.pz ? [x.pz, 'pezzi'] : [1, 'g']; };
  const tondo = n => String(Math.round(n * 100) / 100).replace('.', ',');
  function daRicetta(id, r) {
    return { ...vuota(), id, nome: r.nome, min: String(r.min), per: r.per, tipo: r.tipo, box: r.box, passi: r.passi.join('\n'), altri: structuredClone(r.altri || {}), foto: r.foto || null,
      righe: Object.entries(r.ing).filter(([i]) => ING[i]).map(([i, g]) => ({ i, q: unita(i) ? tondo(g * r.per / unita(i)[0]) : '' })) };
  }
  // la ricetta come va nello stato: grammi a persona. { errore } se manca qualcosa di indispensabile
  function daBozza(b) {
    if (!b.nome.trim()) return { errore: 'Manca il nome.', campo: 'nome' };
    if (!Math.round(numero(b.min))) return { errore: 'Mancano i minuti.', campo: 'min' };
    if (!b.righe.length) return { errore: 'Aggiungi almeno un ingrediente.', campo: 'cerca' };
    const r = { nome: b.nome.trim(), min: Math.round(numero(b.min)), per: b.per, tipo: b.tipo, box: b.box, ing: {}, passi: b.passi.split('\n').map(t => t.replace(/^\s*(\d+[.)]|[-•*])\s+/, '').trim()).filter(Boolean) };
    for (const { i, q } of b.righe) {
      const u = unita(i), n = numero(q); if (u && !n) return { errore: `Quanto serve di ${ING[i].nome.toLowerCase()}?`, campo: 'q' + i };
      r.ing[i] = u ? Math.round(n * u[0] / b.per * 100) / 100 : 1;
      if (ING[i].mio) (r.altri ||= {})[i] = ING[i].come;
    }
    if (b.foto) r.foto = b.foto;
    const pulita = L.valida(r);
    return pulita ? { r: pulita } : { errore: 'Controlla nome, minuti e dosi: qualcosa è troppo lungo o troppo grande.' };
  }
  const senzaAccenti = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  function trova(b) {
    const t = senzaAccenti(b.cerca.trim()); if (t.length < 2) return [];
    const giusto = n => { const k = senzaAccenti(n); return k.startsWith(t) ? 0 : k.includes(' ' + t) ? 1 : k.includes(t) ? 2 : 9; };
    return Object.keys(ING).filter(i => !b.righe.some(r => r.i === i)).map(i => [giusto(ING[i].nome), ING[i].nome, i]).filter(x => x[0] < 9).sort((x, y) => x[0] - y[0] || x[1].localeCompare(y[1], 'it')).slice(0, 6).map(x => x[2]);
  }

  /* ---------- Scheda ---------- */
  const elencoTrovati = (b, { esc, ico }) => { const l = trova(b), t = b.cerca.trim(); return l.map(i => `<button data-c="${i}" data-a="nmetti" data-v="${i}">${ico('plus:b')}${ING[i].nome}</button>`).join('') + (t.length > 1 && !l.some(i => senzaAccenti(ING[i].nome) === senzaAccenti(t)) ? `<button data-c="nuovo" class="altro" data-a="nnuovo">${ico('plus:b')}Non c'è: aggiungi “${esc(t)}”</button>` : ''); };
  function riepilogo(b, { esc, costa, kcal }) {
    const x = daBozza({ ...b, nome: b.nome || 'x', min: b.min || '1' }); if (x.errore) return b.righe.length ? '<p>Scrivi le dosi e qui compaiono calorie, costo e allergeni.</p>' : '';
    const r = L.completa({ id: 'bozza', ...L.piatto(x.r) }), ignoti = b.righe.filter(q => ING[q.i].mio).map(q => esc(ING[q.i].nome.toLowerCase()));
    return `<p><b>${kcal(r)} kcal e ${costa(r)} a testa</b>${ignoti.length ? `, senza le calorie di ${ignoti.join(', ')}` : ''}.</p><p>${r.all.length ? 'Contiene: ' + r.all.map(a => D.allergeni[a].toLowerCase()).join(', ') + '.' : 'Nessuno degli allergeni che Mangiam conosce.'}</p>`;
  }
  function scheda(b, k) {
    const { esc, ico, tes, chip, inter, REPARTI } = k, f = url(b.foto), n = b.nuovo;
    // quello che manca si dice accanto al suo campo
    const avviso = dove => b.manca && b.dove === dove ? `<p class="male" role="alert">${ico('warning:f')}${esc(b.manca)}</p>` : '';
    const riga = ({ i, q }) => { const u = unita(i), x = ING[i]; return `<li data-c="r${i}">${tes(REPARTI[x.rep] || REPARTI[7])}<label for="q${i}">${x.nome}</label>${u ? `<input id="q${i}" data-i="ndose" data-v="${i}" inputmode="decimal" enterkeyhint="done" value="${esc(q)}" placeholder="0" autocomplete="off"><small>${u[1]}</small>` : '<small class="qb">q.b.</small>'}<button class="tondo" data-a="nvia" data-v="${i}" aria-label="Togli ${x.nome}">${ico('x:b')}</button></li>`; };
    return `<h2>${b.id ? 'Modifica ricetta' : 'Una vostra ricetta'}</h2>
      <label class="fotina" for="nfoto">${f ? `<img class="foto" src="${f}" alt="">` : `<span class="foto disegno">${P.svg({ id: b.id || 'bozza', img: L.disegno(b.tipo, b.righe.map(r => r.i)) })}</span>`}<span>${ico('camera:b')}${f ? 'Cambia foto' : 'Aggiungi una foto'}</span><input id="nfoto" data-i="nfoto" type="file" accept="image/*" class="sr"></label>
      <div class="modulo"><label class="campo" for="nnome">Nome<input id="nnome" data-i="nnome" enterkeyhint="done" value="${esc(b.nome)}" maxlength="60" placeholder="Per esempio: lasagne della nonna" autocomplete="off"></label>${avviso('nome')}
      <h4>Che piatto è?</h4><div class="chips">${Object.entries(TIPI).map(([t, nome]) => chip('ntipo', t, nome, b.tipo === t)).join('')}</div>
      <div class="coppia"><label class="campo" for="nmin">Minuti<input id="nmin" data-i="nmin" inputmode="numeric" maxlength="3" value="${esc(b.min)}" placeholder="30" autocomplete="off"></label>
        <div class="campo"><span id="nperche">Dosi per</span><div class="conta" role="group" aria-labelledby="nperche"><button class="tondo" data-a="nper" data-v="-1" aria-label="Meno persone" ${b.per < 2 ? 'disabled' : ''}>${ico('minus:b')}</button><b>${b.per}</b><button class="tondo" data-a="nper" data-v="1" aria-label="Più persone" ${b.per > 11 ? 'disabled' : ''}>${ico('plus:b')}</button></div></div></div>${avviso('min')}</div>
      <div class="modulo"><h3>Ingredienti</h3><p>Quantità per ${b.per === 1 ? 'una persona' : b.per + ' persone'}, frutta e verdura già pulite.</p>${b.righe.length ? `<ul class="dosi">${b.righe.map(riga).join('')}</ul>` : ''}
      ${n ? `<div class="nuovoing" data-c="nuovo"><label class="campo" for="ninome">Ingrediente nuovo<input id="ninome" data-i="ninome" value="${esc(n.nome)}" maxlength="40" autocomplete="off"></label>
        <h4>Che cos'è?</h4><div class="chips">${Object.entries(GENERI).map(([g, nome]) => chip('ngenere', g, nome, n.tipo === g)).join('')}</div>
        <h4>Che allergeni contiene?</h4><div class="chips">${Object.entries(D.allergeni).map(([a, nome]) => chip('nall', a, nome, n.all.includes(a))).join('')}</div>
        <label class="campo" for="nrep">Reparto<select id="nrep" data-i="nrep">${D.reparti.map((nome, r) => `<option value="${r}" ${n.rep === r ? 'selected' : ''}>${nome}</option>`).join('')}</select></label>
        <div class="coppia"><label class="campo" for="neur">Prezzo in €<input id="neur" data-i="neur" inputmode="decimal" value="${esc(n.eur)}" placeholder="se lo sai" autocomplete="off"></label><label class="campo" for="nconf">Per quanti grammi<input id="nconf" data-i="nconf" inputmode="numeric" value="${esc(n.conf)}" placeholder="1000" autocomplete="off"></label></div>
        <div class="due"><button class="chip" data-a="nannulla">Annulla</button><button class="chip pieno" data-a="ncrea" ${n.nome.trim() && n.tipo ? '' : 'disabled'}>Aggiungi</button></div></div>`
      : `<label class="cerca" for="ncerca">${ico('magnifying-glass:b')}<input id="ncerca" data-i="ncerca" type="search" enterkeyhint="done" value="${esc(b.cerca)}" placeholder="Aggiungi un ingrediente" autocomplete="off" aria-label="Cerca un ingrediente da aggiungere"></label>${avviso('cerca')}<div id="trovati">${elencoTrovati(b, k)}</div>`}
      </div>
      <div class="modulo"><label class="campo" for="npassi">Come si fa<textarea id="npassi" data-i="npassi" rows="5" maxlength="5000" placeholder="Un passaggio per riga">${esc(b.passi)}</textarea></label></div>
      ${inter('nbox', 'Buona anche il giorno dopo', 'Può diventare il pranzo con gli avanzi', b.box)}
      <div class="riepilogo" id="riepilogo">${riepilogo(b, k)}</div>
      ${/^(nome|min|cerca)$/.test(b.dove) ? '' : avviso(b.dove)}
      <button class="primo" data-a="nsalva">Salva la ricetta</button>
      ${b.id ? '<button class="testuale rosso" data-a="nelimina">Elimina la ricetta</button>' : b.nome || b.righe.length || b.foto || b.passi ? '<button class="testuale" data-a="nbutta">Butta la bozza</button>' : ''}`;
  }

  /* ---------- Bozza in corso: resta anche se si chiude la scheda o l'app ---------- */
  const CHIAVE = 'mangiam-bozza';
  let bozza = null; try { const b = JSON.parse(localStorage.getItem(CHIAVE)); if (b?.righe && b.altri) { L.aggiungiIngredienti(b.altri); bozza = { ...vuota(), ...b, righe: b.righe.filter(r => ING[r.i]) }; } } catch { }
  const ricorda = b => { bozza = b; try { b ? localStorage.setItem(CHIAVE, JSON.stringify(b)) : localStorage.removeItem(CHIAVE); } catch { } };

  /* ---------- Foto ---------- */
  const CACHE = 'nostre-foto', MANDATE = 'mangiam-foto-mandate', indirizzi = {}, via = n => new URL('foto/nostre/' + n, location.href).href;
  const url = n => n && indirizzi[n] || null;
  async function tieni(n, blob) { indirizzi[n] = URL.createObjectURL(blob); try { await (await caches.open(CACHE)).put(via(n), new Response(blob, { headers: { 'content-type': 'image/jpeg' } })); } catch { } }
  // quadrata, 720 punti: circa 100 KB
  async function prepara(file) {
    const im = await createImageBitmap(file), l = Math.min(im.width, im.height), c = document.createElement('canvas'); c.width = c.height = 720;
    c.getContext('2d').drawImage(im, (im.width - l) / 2, (im.height - l) / 2, l, l, 0, 0, 720, 720);
    let b; for (const q of [.82, .7, .5]) { b = await new Promise(ok => c.toBlob(ok, 'image/jpeg', q)); if (b && b.size < 250000) break; }
    if (!b) throw new Error('foto'); const n = 'f' + L.sigla(); await tieni(n, b); return n;
  }
  const testo = blob => new Promise((ok, no) => { const f = new FileReader(); f.onload = () => ok(f.result); f.onerror = no; f.readAsDataURL(blob); });
  let mandate = { codice: null, l: [] }; try { mandate = JSON.parse(localStorage.getItem(MANDATE)) || mandate; } catch { }
  const segna = () => { try { localStorage.setItem(MANDATE, JSON.stringify(mandate)); } catch { } };
  let lavora = false, ancora = false, orologio = 0, attese = 0;
  /* Porta le foto dove mancano: carica quelle nate qui, scarica quelle dell'altro telefono. `novita` ridisegna. */
  async function allinea(ricette, novita) {
    if (lavora) { ancora = true; return; } lavora = true; clearTimeout(orologio); let manca = false;
    try {
      const nomi = Object.values(ricette).map(r => r.foto).filter(Boolean), cache = await caches.open(CACHE); let nuove = false;
      for (const n of nomi) if (!indirizzi[n]) { const r = await cache.match(via(n)); if (r) { indirizzi[n] = URL.createObjectURL(await r.blob()); nuove = true; } }
      if (nuove) novita();
      if (I.codice) {
        if (mandate.codice !== I.codice) mandate = { codice: I.codice, l: [] };
        for (const n of nomi) {
          if (indirizzi[n] && !mandate.l.includes(n)) { const r = await cache.match(via(n)); if (r && await I.foto.manda(n, await testo(await r.blob()))) { mandate.l.push(n); segna(); } else manca = true; }
          if (!indirizzi[n]) { const t = await I.foto.prendi(n); if (t?.startsWith('data:image/jpeg;base64,')) { await tieni(n, await (await fetch(t)).blob()); mandate.l.push(n); segna(); novita(); } else manca = true; }
        }
        for (const n of mandate.l.filter(x => !nomi.includes(x))) if (await I.foto.togli(n)) { mandate.l = mandate.l.filter(x => x !== n); segna(); }
      }
    } catch { manca = true; }
    lavora = false; attese = manca ? attese + 1 : 0;
    if (ancora) { ancora = false; allinea(ricette, novita); } else if (manca && attese < 6) orologio = setTimeout(() => allinea(ricette, novita), 3000 * 2 ** attese);
  }

  return { vuota, daRicetta, daBozza, trova, unita, numero, scheda, elencoTrovati, riepilogo, ricorda, get bozza() { return bozza; }, url, prepara, allinea };
})();
