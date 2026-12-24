/* Interfaccia: disegna le schermate a partire dallo stato S e gestisce i tocchi. */
{
  const L = window.Logica, P = window.Piatti, T = window.Telefono, I = window.Insieme, N = window.Nostre, C = window.Timer, FOTO = window.FOTO || {}, { D, ING, RIC, STILI } = L;
  const $ = s => document.querySelector(s);
  const CHIAVE = 'mangiam-v1';
  const esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const EURO = new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' }), DATE = {}; // tenuti pronti: crearli a ogni scritta è lento
  const euro = n => EURO.format(n);
  const diff = n => Math.abs(n) < 0.05 ? 'stessa spesa' : (n > 0 ? '+' : '−') + ' ' + euro(Math.abs(n));
  const giornoLungo = d => L.data(d).toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' });
  const maiusc = t => t[0].toUpperCase() + t.slice(1);
  const giorno = (d, o) => (DATE[JSON.stringify(o)] ||= new Intl.DateTimeFormat('it-IT', o)).format(L.data(W().inizio, d));
  const peso = g => g >= 1000 ? (g / 1000).toLocaleString('it-IT', { maximumFractionDigits: 2 }) + '\u00a0kg' : Math.round(g) + '\u00a0g';
  const mezzi = n => { const v = Math.max(0.5, Math.round(n * 2) / 2), i = Math.floor(v); return (i || '') + (v > i ? '½' : ''); };
  const quanto = (id, g) => { const x = ING[id]; return x.q || (x.pz ? mezzi(g / x.pz) : peso(g < 20 ? g : Math.round(g / 5) * 5)); };
  const ico = (n, c = '') => `<svg class="ico ${c}" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">${window.ICONE[n]}</svg>`;
  // il marchio: una “m” che è anche una forchetta
  const marchio = '<svg class="marchio" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" aria-hidden="true"><path d="M4 21v-6.500a8 8 0 0 1 16 0V21M12 3v18"/></svg>';
  const TAB = { settimana: 'calendar-dots', ricette: 'cooking-pot', spesa: 'basket', noi: 'users-three' };
  // tessera colorata con icona: [icona, tinta]
  const REPARTI = [['carrot', 'verde'], ['cow', 'rosso'], ['fish-simple', 'blu'], ['cheese', 'giallo'], ['grains', 'arancio'], ['jar-label', 'mattone'], ['snowflake', 'cielo'], ['package', 'viola'], ['coffee', 'mattone']];
  const GUSTI = { Tutte: ['squares-four', 'verde'], Preferite: ['heart', 'rosso'], Vostre: ['chef-hat', 'viola'], Carne: ['cow', 'mattone'], Pesce: ['fish-simple', 'blu'], Vegetariani: ['plant', 'verde'], veloci: ['lightning', 'giallo'], proteici: ['barbell', 'viola'], leggeri: ['feather', 'cielo'], classici: ['pizza', 'arancio'], economici: ['piggy-bank', 'rosso'], asporto: ['hamburger', 'mattone'], Estivi: ['sun', 'giallo'] };
  const tes = ([i, t]) => `<i class="tes ${t}">${ico(i + ':d')}</i>`;
  const foto = (r, c = '', come = '') => { const f = FOTO[r.id], u = r.mia && N.url(r.foto); if (u) return `<img class="foto ${c}" src="${u}" alt="" ${come}>`; return f ? `<img class="foto ${c}" src="foto/${f.f}.webp" alt="" ${come}>` : `<span class="foto disegno ${c}">${P.svg(r)}</span>`; };

  // la settimana che si sta guardando: W() è dove stanno il suo menù e le sue spunte, V() la stessa con gusti, prezzi, dispensa e piatti recenti
  const W = () => U.sett && S.prossima || S, V = () => W() === S ? S : L.dopo(S);
  let S = L.nuovo(), prima = null, timer = 0;
  try {
    const testo = localStorage.getItem(CHIAVE), letto = testo && L.ripulito(JSON.parse(testo));
    if (letto) S = L.conta(letto); else if (testo) localStorage.setItem(CHIAVE + '-vecchio', testo); // non si legge più: si mette da parte, non si perde
    if (letto) localStorage.setItem(CHIAVE, JSON.stringify(S)); // le sigle date adesso alle voci aggiunte devono restare le stesse
    if (S.slot.length) S.pronto = true; // un “Rivedi il primo avvio” lasciato a metà non nasconde la settimana
  } catch { }
  // stato della sola interfaccia
  let U = { tab: 'settimana', sett: 0, parte: null, passo: 0, g: 0, ric: null, slot: null, foglio: null, fatti: [], porz: 2, nuova: '', cerca: '', filtro: 'Tutte', scegli: null, scroll: {}, mazzo: null, oltre: null, rivedi: false, vista: 'tutto', appena: null, gelo: null };
  try { U.vista = localStorage.getItem('mangiam-vista') || 'tutto'; U.gelo = localStorage.getItem('mangiam-gelo'); } catch { }
  const scriviStato = () => { try { localStorage.setItem(CHIAVE, JSON.stringify(S)); } catch { } };
  const salva = () => { if (prima) { prima = null; mostra($('#avviso'), false); } scriviStato(); I.salvato(); };

  const chip = (a, v, t, on, extra = '') => `<button class="chip" data-a="${a}" data-v="${esc(v)}" aria-pressed="${!!on}" ${extra}>${t}</button>`;
  const inter = (a, t, sotto, on) => `<button class="riga inter" role="switch" aria-checked="${!!on}" data-a="${a}"><span><b>${t}</b><small>${sotto}</small></span><i></i></button>`;
  // con ingredienti che Mangiam non conosce il conto è “almeno”: lo dice il +
  const kcal = r => Math.round(r.n.kcal) + (r.parziale ? '+' : ''), costa = r => euro(L.costo(S, r)) + (Object.keys(r.ing).some(i => ING[i].mio && L.prezzo(S, i).origine === 'manca') ? '+' : '');
  const pillole = (r, m) => `<span class="pillole"><i>${ico('clock:f')}${m || r.min + ' min'}</i><i>${ico('fire:f')}${kcal(r)} kcal</i><i class="lime">${costa(r)}</i></span>`;
  const anello = (q, dentro, c = '') => `<div class="anello ${c}"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="42"/><circle cx="50" cy="50" r="42" pathLength="100" stroke-dasharray="${Math.max(.01, Math.min(1, q) * 100)} 100"/></svg><div>${dentro}</div></div>`;
  const nomi = i => S.persone.filter((_, k) => W().slot[i].chi[k]).map(p => esc(p.nome)).join(' e ');
  const ospiti = s => s.osp ? s.osp > 1 ? s.osp + ' ospiti' : 'un ospite' : '';
  const cuori = r => S.persone.filter(p => p.pref.includes(r.id)).map(p => esc(p.nome)).join(' e ');
  const nomePasto = i => `${giorno(W().slot[i].d, { weekday: 'long' })} a ${W().slot[i].m}`;
  const quali = () => `<div class="seg quali">${['Questa settimana', 'La prossima'].map((n, k) => `<button data-a="sett" data-v="${k}" aria-pressed="${U.sett === k}">${n}</button>`).join('')}</div>`;
  const delGiorno = d => L.data(d).toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric' });
  // quello che resta da mettere nel carrello
  const daPrendere = sp => sp.voci.filter(v => !v.casa && !v.coperta && !v.inutile && !v.preso);

  /* ---------- Colazione, frutta e contorni ---------- */
  const NEGLI_ALTRI = new Set([...Object.keys(D.frutta), ...[...D.contorni, ...Object.values(L.CIBO)].flatMap(x => Object.keys(x.ing))]);
  // le fette senza glutine si propongono solo a chi ne ha bisogno, o se le ha già scelte
  const proponibile = (c, p, scelta) => !L.motivo(c, p) && (c.id !== 'fettesg' || scelta || p.no.includes('glutine'));
  const frutti = l => l.map(f => ING[f].nome.toLowerCase()).join(', ').replace(/, ([^,]*)$/, ' e $1');
  // le scelte in corso, salvate solo alla fine: in U.oltre = { p: [{ b, m, frutta }, …], contorni, budget }
  const bozzaOltre = () => ({ contorni: S.contorni, budget: S.budget, p: S.persone.map(p => {
    const va = (tutti, id) => !L.motivo(tutti[id], p);
    return p.col ? { b: L.beve(p)?.id || '', m: L.cibi(p), frutta: p.frutta ?? 2 } : { b: va(L.BERE, 'caffellatte') ? 'caffellatte' : 'caffe', m: ['biscotti', 'fette', 'fettesg'].filter(x => va(L.CIBO, x)).slice(0, 1), frutta: 2 };
  }) });
  // applica le scelte a uno stato: cambia solo i giorni ancora da venire
  function conOltre(Z, b) {
    const nuovi = [0, 1].filter(k => !L.haColazione(Z.persone[k])), prima = Z.persone.map(p => [JSON.stringify(p.col?.m), p.frutta, L.haColazione(p)].join());
    b.p.forEach((x, k) => { Z.persone[k].col = { b: x.b, m: [...x.m] }; Z.persone[k].frutta = x.frutta; }); Z.contorni = b.contorni;
    const dopo = Z.persone.map(p => [JSON.stringify(p.col.m), p.frutta, L.haColazione(p)].join()), altra = dopo.some((x, k) => x !== prima[k]);
    for (const w of Z.slot.length ? [Z, ...(Z.prossima ? [L.dopo(Z)] : [])] : []) {
      if (altra) { L.rifornisci(w, 'col', nuovi); L.rifornisci(w, 'fr'); }
      w.slot.forEach((s, i) => { if (L.passato(w, i) || L.ceduto(w, i)) return; if (!b.contorni) delete s.con; else if (!('con' in s)) L.abbina(w, i); });
    }
    return Z;
  }
  function sceltaOltre() {
    const b = U.oltre;
    return S.persone.map((p, k) => { const x = b.p[k], va = id => proponibile(L.CIBO[id], p, x.m.includes(id)); return `<section class="abitudini" data-c="ab${k}"><h3>${iniz(p, k)}${esc(p.nome)}</h3>
        <h4>A colazione beve</h4><div class="chips">${Object.values(L.BERE).filter(c => !L.motivo(c, p)).map(c => chip('obere', k + ':' + c.id, c.nome, x.b === c.id)).join('')}</div>
        <h4>E mangia${x.m.length > 1 ? ', a turno' : ''}</h4><div class="chips">${Object.values(L.CIBO).filter(c => va(c.id)).map(c => chip('omangia', k + ':' + c.id, c.nome, x.m.includes(c.id))).join('')}</div>
        ${x.b || x.m.length ? '' : '<p class="meta">Non fa colazione a casa: niente da comprare.</p>'}
        <h4>Frutti al giorno</h4><div class="seg">${[0, 1, 2, 3].map(n => `<button data-a="ofrutta" data-v="${k}:${n}" aria-pressed="${x.frutta === n}">${n || 'Nessuno'}</button>`).join('')}</div></section>`; }).join('')
      + inter('ocontorni', 'Contorni', 'Accanto ai piatti con poca verdura', b.contorni);
  }
  // come cambia il conto con le scelte in corso
  function contoOltre() {
    const Z = structuredClone(S), w = U.sett && Z.prossima ? () => L.dopo(Z) : () => Z, prima = L.spesa(w()).totale; conOltre(Z, U.oltre); const poi = L.spesa(w()).totale;
    return `<p class="meta" aria-live="polite">${Math.abs(poi - prima) < .05 ? `La spesa di questa settimana resta ${euro(poi)}.` : `La spesa di ${U.sett && Z.prossima ? 'quella settimana' : 'questa settimana'} passa da ${euro(prima)} a <b>${euro(poi)}</b>.`} ${poi > U.oltre.budget ? `Sono ${euro(poi - U.oltre.budget)} oltre il budget: poi tocca “Rimescola” e cerco piatti che ci stiano.` : 'Dentro il budget.'}</p>`;
  }
  const abitudini = p => { const cibo = L.cibi(p).map(x => L.CIBO[x].nome.toLowerCase()).join(' o '), beve = L.beve(p)?.nome.toLowerCase();
    return maiusc([beve, cibo].filter(Boolean).join(' con ') || 'niente colazione a casa') + ', ' + (p.frutta ? p.frutta > 1 ? p.frutta + ' frutti al giorno' : 'un frutto al giorno' : 'niente frutta'); };
  // la riga in cima a ogni giorno
  function mattina(w, i) {
    const s = w.slot[i], c = s.col || [], fr = s.fr || [], dice = k => c[k] === 'niente' ? L.beve(S.persone[k])?.nome : L.CIBO[c[k]]?.nome;
    if (!s.col && !s.fr) return ''; if (!S.persone.some(p => L.haColazione(p) || p.frutta)) return '';
    const l = [0, 1].map(k => c[k] ? dice(k) : 0).filter(Boolean), testo = !l.length ? '' : l.length > 1 && l[0] !== l[1] ? l.join(' · ') : l[0] + (l.length < 2 && S.persone.every(L.haColazione) ? ', solo ' + esc(S.persone[c[0] ? 0 : 1].nome) : '');
    return `<button class="mattina" data-a="giornata" data-v="${i}">${tes(testo || !fr.length ? ['coffee', 'mattone'] : ['orange', 'arancio'])}<span><small>${testo || !fr.length ? 'Colazione' : 'Frutta'}</small><b>${testo || (fr.length ? maiusc(frutti(fr)) : 'Fuori casa')}</b>${testo && fr.length ? `<em>${ico('orange:d')}${maiusc(frutti(fr))}</em>` : ''}</span>${ico('caret-right:b')}</button>`;
  }
  const lato = (w, i) => { const c = L.contornoDi(w, i); return c && L.attivo(w.slot[i]) ? `<button class="lato" data-c="lato${i}" data-a="ricetta" data-v="${c.id}:${i}">${foto(c)}<span><small>Contorno</small><b>${c.nome}</b></span><i>${c.min} min</i>${ico('caret-right:b')}</button>` : ''; };

  /* ---------- Primo avvio ---------- */
  const persona = (p, k) => `<fieldset class="persona"><legend class="sr">${esc(p.nome)}</legend>
      <label class="campo" for="nome${k}">Nome<input id="nome${k}" data-i="nome" enterkeyhint="done" data-v="${k}" value="${/^Persona \d$/.test(p.nome) ? '' : esc(p.nome)}" placeholder="${k ? 'E il secondo?' : 'Come ti chiami?'}" maxlength="18" autocomplete="off"></label>
      <h4>Mangia</h4><div class="chips">${['tutto', 'pescetariano', 'vegetariano', 'vegano'].map(d => chip('dieta', k + ':' + d, { tutto: 'Di tutto', pescetariano: 'Pesce, no carne', vegetariano: 'Vegetariano', vegano: 'Vegano' }[d], p.dieta === d)).join('')}</div>
      <h4>Allergie e intolleranze</h4><div class="chips">${Object.entries(D.allergeni).map(([a, n]) => chip('no', k + ':' + a, n, p.no.includes(a))).join('')}</div>
      <h4>Non vuole nel piatto</h4><div class="chips">${p.odia.map(o => chip('odia', k + ':' + o, esc(ING[o].nome) + ico('x:b'), true, `aria-label="Togli ${esc(ING[o].nome)}"`)).join('')}
        <select id="odia${k}" data-i="odia" data-v="${k}" aria-label="Aggiungi un ingrediente che ${esc(p.nome)} non vuole"><option value="">Aggiungi ingrediente</option>${Object.entries(ING).filter(([i, x]) => (!x.base || i === 'capperi') && (NEGLI_ALTRI.has(i) || D.ricette.some(r => i in r.ing)) && !p.odia.includes(i)).sort((a, b) => a[1].nome.localeCompare(b[1].nome, 'it')).map(([i, x]) => `<option value="${i}">${x.nome}</option>`).join('')}</select></div>
      <h4>Porzione</h4><div class="seg">${[[.8, 'Leggera'], [1, 'Normale'], [1.25, 'Abbondante']].map(([v, n]) => `<button data-a="app" data-v="${k}:${v}" aria-pressed="${p.app === v}">${n}</button>`).join('')}</div></fieldset>`;
  const negozi = () => `<div class="negozi">${D.negozi.map(n => `<button data-a="negozio" data-v="${n.id}" aria-pressed="${S.negozio === n.id}"><span><b>${n.nome}</b><small>${n.discount ? 'prezzi bassi' : 'prezzi medi'}</small></span><i>${ico('check:b')}</i></button>`).join('')}</div>`;
  const pieno = b => `--q:${(b - 30) / 120 * 100}%`;
  const budget = (b = S.budget) => `<div class="budget"><output id="valbudget" for="budget">${b} €</output><small>a settimana, per tutti e due</small><input type="range" id="budget" data-i="budget" min="30" max="150" step="5" value="${b}" style="${pieno(b)}" aria-label="Budget settimanale in euro"></div>`;
  const pasti = () => `<div class="seg">${[[1, 'Pranzi e cene'], [0, 'Solo cene']].map(([v, n]) => `<button data-a="pranzi" data-v="${v}" aria-pressed="${S.pranzi === !!v}">${n}</button>`).join('')}</div>${S.pranzi ? inter('avanzi', 'Pranzo con gli avanzi', 'Nei giorni feriali: cucinate la sera e il pranzo del giorno dopo è pronto', S.avanzi) : ''}`;
  const stili = () => `<div class="stili">${Object.entries(STILI).map(([k, n]) => `<button data-a="stile" data-v="${k}" aria-pressed="${S.stili.includes(k)}">${tes(GUSTI[k])}<b>${n}</b></button>`).join('')}</div>`;

  function avvio() {
    if (!U.passo) return `<div class="benvenuto"><div class="piatti" aria-hidden="true">${['pennepomodorini', 'salmonefinocchi', 'risozucca'].map(x => foto(RIC[x])).join('')}</div><div class="testo"><p class="logo">${marchio}mangiam</p><h1>Stasera si mangia <mark>bene</mark></h1><p>Dite dove fate la spesa e quanto volete spendere. Al resto della settimana penso io.</p>${T.daInstallare && !U.rivedi ? '<button class="primo lime" data-a="installa">Mettila sulla schermata Home</button><button class="testuale" data-a="passo" data-v="1">Usala qui nel browser</button>' : `<button class="primo lime" data-a="passo" data-v="1">Cominciamo${ico('arrow-right:b')}</button>${U.rivedi ? '<button class="testuale" data-a="tab" data-v="settimana">Torna alla settimana</button>' : '<button class="testuale" data-a="incolla">Ho ricevuto un invito</button>'}`}</div></div>`;
    const c = [null,
      ['Dove fate la spesa?', 'Serve a stimare il conto finale.', negozi(), ['storefront', 'arancio']],
      ['Quanto volete spendere?', 'Il menù cerca di stare sotto questa cifra.', '<div class="scatola">' + budget() + '</div><h3>Quali pasti?</h3><div class="scatola">' + pasti() + '</div>', ['wallet', 'verde']],
      ['Chi mangia?', 'Potete avere gusti diversi: ogni piatto deve andare bene a chi lo mangia.', S.persone.map(persona).join(''), ['users-three', 'viola']],
      ['Che settimana vi va?', 'Scegliete anche più di uno stile, oppure nessuno.', stili(), ['calendar-heart', 'rosso']],
      ['E oltre ai piatti?', 'Anche colazione, frutta e contorni finiscono nella spesa e nel budget.', U.passo === 5 ? sceltaOltre() : '', ['coffee', 'mattone']]][U.passo];
    return `<div class="passi" data-c="${U.passo}"><header><button class="tondo" data-a="passo" data-v="${U.passo - 1}" aria-label="Indietro">${ico('caret-left:b')}</button><div class="avanza" role="img" aria-label="Passo ${U.passo} di 5">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= U.passo ? 'on' : ''}"></i>`).join('')}</div></header>${tes(c[3])}<h1>${c[0]}</h1><p>${c[1]}</p>${c[2]}</div><footer class="piede"><button class="primo" ${U.passo < 5 ? `data-a="passo" data-v="${U.passo + 1}">Avanti` : 'data-a="crea">Prepara la settimana'}${ico('arrow-right:b')}</button></footer>`;
  }

  /* ---------- Settimana ---------- */
  function carta(w, i) {
    const s = w.slot[i]; if (s.spento) return '';
    const m = maiusc(s.m), r = L.ricettaDi(w, i);
    if (!L.attivo(s)) return `<article class="fuori"><p><small>${m}</small><b>Niente da cucinare</b></p><button class="chip" data-a="torna" data-v="${i}">Mangiamo a casa</button></article>`;
    if (!r) return `<article class="fuori"><p><small>${m}</small><b>${L.passato(w, i) ? 'La ricetta è stata eliminata' : 'Nessuna ricetta va bene per entrambi'}</b></p><button class="chip" data-a="opz" data-v="${i}">Scegli</button></article>`;
    const pr = L.problemi(w, i), av = s.da != null, cena = av && L.attivo(w.slot[s.da]), extra = !av && L.avanziDi(w, i).length;
    const uno = s.chi.filter(Boolean).length === 1, chi = `${uno ? ', solo ' + nomi(i) : ''}${s.osp ? (uno ? ' e ' : ', con ') + ospiti(s) : ''}`, male = pr.length ? `<em class="male">${ico('warning:f')}${pr.map(([p, t]) => `${esc(p.nome)}: ${t}`).join(', ')}</em>` : '';
    const opz = `<button class="tondo" data-a="opz" data-v="${i}" aria-label="Cambia o blocca ${nomePasto(i)}">${ico(s.fisso ? 'lock-simple:f' : 'arrows-left-right:b')}</button>`;
    if (av) return `<article class="avanzo"><button class="apri" data-a="ricetta" data-v="${r.id}:${i}">${foto(r)}<span><small>${m}${chi}</small><b>${r.nome}</b>${male || `<em>${ico('bowl-food:f')}${cena ? 'Avanzi di ieri sera' : 'Da preparare la sera prima'}</em>`}</span></button>${opz}</article>`;
    return `<article class="piattone"><button class="apri" data-a="ricetta" data-v="${r.id}:${i}">${foto(r)}<span class="etich">${m}${chi}</span><span class="sotto"><b>${r.nome}</b>${male || pillole(r)}${extra ? '<small>Doppia dose: domani a pranzo è pronto</small>' : ''}</span></button>${opz}</article>`;
  }
  // la settimana prossima non c'è ancora: si sceglie da che giorno parte
  function preparare() {
    const giorni = [1, 2, 3, 4, 5, 6, 7].map(d => L.iso(L.data(L.oggi(), d))), appena = L.iso(L.data(S.inizio, 7));
    if (!giorni.includes(U.parte)) U.parte = giorni.includes(appena) ? appena : giorni.find(d => L.data(d).getDay() === 1);
    const buco = L.giorni(appena, U.parte), nota = U.parte < appena ? `Da ${delGiorno(U.parte)} vale il menù nuovo: i pasti di questa settimana da quel giorno escono anche dalla spesa.` : buco > 0 && L.oggi() < appena ? `Questa settimana finisce prima: ${buco > 1 ? `per ${buco} giorni` : 'per un giorno'} restate senza menù.` : L.oggi() < appena ? 'Comincia appena finisce questa.' : '';
    return `<header class="cima"><h1 class="logo">${marchio}mangiam</h1></header>${quali()}
      <section class="blocco prepara"><h2>${tes(['calendar-dots', 'verde'])}Preparate la prossima</h2><p>Così fate la spesa con calma, prima che cominci. Quello che avanza da questa settimana non lo ricomprate, e i piatti cambiano.</p>
      <h3>Da che giorno?</h3><div class="chips">${giorni.map(d => chip('parte', d, L.data(d).toLocaleDateString('it-IT', { weekday: 'short', day: 'numeric' }), U.parte === d)).join('')}</div>${nota ? `<p>${nota}</p>` : ''}
      <button class="primo" data-a="prepara">Prepara il menù${ico('arrow-right:b')}</button></section>`;
  }
  // quello che va tolto dal freezer per tempo: la mattina per la cena, la sera prima per il pranzo
  const GELATI = { gamberi: 'i gamberi', merluzzo: 'il merluzzo' };
  function daScongelare() {
    const ora = new Date().getHours(), d = L.giorni(S.inizio, L.oggi()), i = ora < 18 ? d * 2 + 1 : d * 2 + 2, s = S.slot[i], r = d >= 0 && s && s.da == null && L.vale(S, i) && L.ricettaDi(S, i), g = r && Object.keys(GELATI).find(g => g in r.ing), k = g && `${S.inizio}:${i}:${g}`;
    return g && U.gelo !== k ? `<section class="nota"><p>Per ${ora < 18 ? 'stasera' : 'domani a pranzo'}: sposta ${GELATI[g]} dal freezer al frigorifero.</p><button class="chip" data-a="gelo" data-v="${k}">Fatto</button></section>` : '';
  }
  // quante volte si mangiano pesce, legumi, carne e uova, contando anche gli avanzi
  function equilibrio(w) {
    const p = w.slot.map((_, i) => L.vale(w, i) && L.ricettaDi(w, i)).filter(Boolean); if (p.length < 3) return '';
    const con = (...ids) => p.filter(r => ids.some(i => i in r.ing)).length, note = p.filter(r => !r.parziale), l = [['fish-simple', 'blu', 'Pesce', p.filter(r => r.gruppo === 'Pesce').length], ['plant', 'verde', 'Legumi', con(...L.LEGUMI)], ['cow', 'mattone', 'Carne', p.filter(r => r.gruppo === 'Carne').length], ['egg', 'giallo', 'Uova', con('uova')]];
    const media = k => Math.round(note.reduce((t, r) => t + r.n[k], 0) / note.length);
    return `<section class="blocco com_e"><h2>Che cosa si mangia</h2><ul>${l.map(([i, t, n, q]) => `<li>${tes([i, t])}<b>${q}</b><small>${n}</small></li>`).join('')}</ul><p>Volte su ${p.length} pasti.${note.length ? ` In media ${media('kcal')} kcal e ${media('p')}&nbsp;g di proteine a porzione.` : ''}</p></section>`;
  }
  function settimana() {
    if (U.sett && !S.prossima) return preparare();
    const w = V(), dopo = w !== S, sp = L.spesa(w), oltre = sp.totale - S.budget, fine = L.iso(L.data(w.inizio, 6)), scaduta = L.oggi() > fine;
    const passati = Math.round((L.data(L.oggi()) - L.data(w.inizio)) / 864e5), oggi = passati >= 0 && passati < 7 ? passati : 0;
    const ora = new Date().getHours(), cand = w.slot.map((_, i) => i).filter(i => w.slot[i].d >= oggi && !(w.slot[i].d === passati && w.slot[i].m === 'pranzo' && ora >= 15) && L.vale(w, i) && L.ricettaDi(w, i)), e = cand[0], re = e != null && L.ricettaDi(w, e);
    const rotti = daSostituire(w).length;
    const quando = e == null ? '' : w.slot[e].d === passati ? (w.slot[e].m === 'cena' ? 'Stasera' : 'Oggi a pranzo') : maiusc(nomePasto(e));
    const mancano = daPrendere(sp).length + S.extra.filter(x => !x.ok).length;
    const g0 = giorno(0, { month: 'long' }), g6 = giorno(6, { month: 'long' });
    return `<header class="cima"><h1 class="logo">${marchio}mangiam</h1><button class="chip" data-a="rimescola" aria-label="Rimescola">${ico('shuffle:b')}Rimescola</button></header>${quali()}
      ${re ? `<button class="eroe" data-a="ricetta" data-v="${re.id}:${e}">${foto(re, '', 'decoding="sync"')}<span class="etich lime">${quando}</span><span class="sotto"><strong>${re.nome}</strong>${pillole(re, w.slot[e].da != null && 'già pronto')}</span></button>` : '<h1 class="vuoto">Nessun pasto in casa</h1>'}
      ${scaduta ? '<section class="nota"><p>Questa settimana è finita.' + (S.prossima ? ' La prossima comincia ' + delGiorno(S.prossima.inizio) + '.' : '') + '</p><button class="chip" data-a="nuovasett">Preparane una da oggi</button></section>' : ''}
      ${dopo ? '' : daScongelare()}
      ${L.chiesto(S) ? '' : '<section class="nota"><p>Novità: colazione, frutta e contorni, contati nella spesa.</p><button class="chip" data-a="oltre">Scegliete</button></section>'}
      ${rotti ? '<section class="nota"><p>Qualche piatto non va più bene per voi.</p><button class="chip" data-a="sostituisci">Sostituisci</button></section>' : ''}
      <section class="bento"><div class="conto ${oltre > 0 ? 'oltre' : ''}">${anello(sp.totale / S.budget, ico('wallet:d'))}<p><b>${euro(sp.totale)}</b><small>${oltre > 0 ? `${euro(oltre)} oltre i ${S.budget} €` : `restano ${euro(-oltre)} su ${S.budget}\u00a0€`}</small></p></div>
        <button data-a="tab" data-v="spesa">${tes(['basket', 'arancio'])}<span><b>${mancano ? mancano + (mancano > 1 ? ' cose' : ' cosa') : 'Tutto preso'}</b><small>${mancano ? 'da comprare' : 'Spesa finita'}</small></span></button>
        <button data-a="tab" data-v="noi">${tes(['storefront', 'blu'])}<span><b>${esc(S.negozio === 'altro' ? 'Altro' : L.negozio(S).nome)}</b><small>Supermercato</small></span></button></section>
      ${oltre > 0 ? '<button class="chip pieno risp" data-a="risparmia">Trova una settimana più economica</button>' : ''}
      <h2 class="tit">La settimana<small>${giorno(0, { day: 'numeric' })}${g0 === g6 ? '' : ' ' + g0} – ${giorno(6, { day: 'numeric' })} ${g6}</small></h2>
      <nav class="giorni" aria-label="Giorni"><div>${[0, 1, 2, 3, 4, 5, 6].map(d => `<button data-a="giorno" data-v="${d}" aria-current="${U.g === d}"><small>${giorno(d, { weekday: 'short' })}</small><b>${giorno(d, { day: 'numeric' })}</b></button>`).join('')}</div></nav>
      <div class="lista">${[0, 1, 2, 3, 4, 5, 6].map(d => `<section class="di" id="g${d}"><h3>${maiusc(giorno(d, { weekday: 'long' }))}${d === passati ? ' <span>oggi</span>' : ''}</h3>${L.ceduto(w, d * 2) ? `<article class="fuori"><p><small>Da qui in poi</small><b>Vale la prossima settimana</b></p><button class="chip" data-a="sett" data-v="1">Aprila</button></article>` : mattina(w, d * 2) + carta(w, d * 2) + lato(w, d * 2) + carta(w, d * 2 + 1) + lato(w, d * 2 + 1)}</section>`).join('')}</div>
      ${equilibrio(w)}<p class="fine">Il conto è indicativo, a confezioni intere.</p>${dopo ? '<button class="testuale" data-a="togliprossima">Togli questa settimana</button>' : ''}`;
  }

  /* ---------- Ricette ---------- */
  const FILTRI = ['Tutte', 'Preferite', 'Vostre', 'Carne', 'Pesce', 'Vegetariani', ...Object.values(STILI), 'Estivi'];
  const chiaveStile = f => Object.keys(STILI).find(k => STILI[k] === f);
  // nome e ingredienti di una ricetta, senza accenti: “ragu” trova il ragù, “ceci zucca” i piatti con tutti e due
  const cercabile = r => semplice(r.nome + ' ' + Object.keys(r.ing).map(i => ING[i].nome).join(' '));
  function elenco() {
    const t = semplice(U.cerca), parole = t.split(/\s+/), chiave = chiaveStile(U.filtro);
    const l = D.ricette.filter(r => (U.filtro === 'Tutte' || r.gruppo === U.filtro || r.stili.includes(chiave) || (U.filtro === 'Preferite' && cuori(r)) || (U.filtro === 'Vostre' && r.mia) || (U.filtro === 'Estivi' && r.stag === 'estate')) && (!t || parole.every(p => cercabile(r).includes(p))));
    return l.length ? l.map(r => { const no = S.persone.map(p => [p, L.motivo(r, p)]).filter(x => x[1]); return `<button class="ric" data-c="${r.id}" data-a="ricetta" data-v="${r.id}"><span class="cornice">${foto(r, '', 'loading="lazy" decoding="async"')}<i class="min">${r.min} min</i>${cuori(r) ? `<i class="cuore" title="Piace a ${cuori(r)}">${ico('heart:f')}</i>` : ''}</span><b>${r.nome}</b><small>${no.length ? `<span class="male">${no.map(([p, m]) => `${esc(p.nome)}: ${m}`).join(', ')}</span>` : `${costa(r)} a testa`}</small></button>`; }).join('') : `<p class="niente">${U.filtro === 'Preferite' && !t ? 'Ancora nessuna. Apri una ricetta e tocca il cuore.' : U.filtro === 'Vostre' && !t ? 'Ancora nessuna ricetta vostra. Tocca “Aggiungi” qui sopra.' : 'Nessuna ricetta trovata. Prova con un ingrediente, per esempio “zucca”.'}</p>`;
  }
  const ricette = () => `<header class="titolo"><h1>${U.scegli != null ? 'Scegli per ' + nomePasto(U.scegli) : 'Ricette'}</h1>${U.scegli != null ? '<button class="chip" data-a="annullascelta">Annulla</button>' : `<button class="chip" data-a="scrivi">${ico('plus:b')}Aggiungi</button>`}</header>
    <label class="cerca" for="cerca">${ico('magnifying-glass:b')}<input id="cerca" data-i="cerca" type="search" enterkeyhint="search" placeholder="Piatto o ingrediente" value="${esc(U.cerca)}" aria-label="Cerca un piatto o un ingrediente" autocomplete="off"></label>
    ${U.scegli != null ? '' : `<button class="invito" data-a="mazzo" data-v="0"><span class="ventaglio" aria-hidden="true">${['gnocchisorr', 'shakshuka', 'pestopatate'].map(x => foto(RIC[x])).join('')}</span><span><b>Scegliete i piatti che amate</b><small>Scorri a destra se ti piace: finirà più spesso nel menù.</small></span></button>`}
    <div class="gusti scorri">${FILTRI.map(f => `<button data-a="filtro" data-v="${esc(f)}" aria-pressed="${U.filtro === f}">${tes(GUSTI[f] || GUSTI[chiaveStile(f)])}<small>${f}</small></button>`).join('')}</div><div class="griglia" id="elenco">${elenco()}</div>`;

  /* ---------- Piatti da scorrere ---------- */
  const apriMazzo = k => { const p = S.persone[k]; U.mazzo = { k, n: 0, via: [], torna: null, l: D.ricette.filter(r => !L.motivo(r, p) && !p.pref.includes(r.id)).map(r => [Math.random(), r.id]).sort((a, b) => a[0] - b[0]).map(x => x[1]) }; disegna(); $('#mazzo').focus({ preventScroll: true }); };
  function mazzo() {
    const z = U.mazzo; if (!z) return '';
    const l = z.l.slice(z.n, z.n + 3), p = S.persone[z.k];
    // le carte già decise restano sopra le altre finché non sono uscite
    const una = (id, stile, resto) => { const r = RIC[id]; return `<article data-c="${id}" ${resto} style="${stile}">${foto(r)}<span class="timbro si">Mi piace</span><span class="timbro no">No</span><span class="sotto"><strong>${r.nome}</strong>${pillole(r)}</span></article>`; };
    const carte = [...z.via.map(({ id, si }) => una(id, `--j:0;--x:${si ? 130 : -130}%;--giro:${si ? 18 : -18}deg;${si ? '--si' : '--no'}:1`, 'class="scorri-carta via" aria-hidden="true"')),
      ...l.map((id, j) => una(id, `--j:${j}`, `class="scorri-carta${!j && z.torna === id ? ' torna' : ''}" ${j ? 'aria-hidden="true"' : 'id="attuale"'}`))].reverse().join('');
    return `<header><button class="tondo" data-a="chiudimazzo" aria-label="Chiudi">${ico('x:b')}</button><div class="seg">${S.persone.map((q, k) => `<button data-a="mazzo" data-v="${k}" aria-pressed="${z.k === k}">${esc(q.nome)}</button>`).join('')}</div><span class="quanti">${ico('heart:f')}${p.pref.length}</span></header>
      <div class="pila">${l.length ? '' : `<div class="finito">${tes(['heart', 'rosso'])}<h2>Finiti!</h2><p>${esc(p.nome)}: ${p.pref.length} ${p.pref.length === 1 ? 'piatto preferito' : 'piatti preferiti'}. Tornano più spesso dal prossimo “Rimescola”.</p><button class="primo" data-a="chiudimazzo">Fatto</button></div>`}${carte}</div>
      ${l.length ? `<footer><button class="no" data-a="nope" aria-label="Non mi piace">${ico('x:b')}</button><button class="si" data-a="si" aria-label="Mi piace">${ico('heart:f')}</button><button data-a="indietromazzo" aria-label="Torna al piatto prima" ${z.n ? '' : 'disabled'}>${ico('arrow-counter-clockwise:b')}</button></footer>` : ''}`;
  }
  function decidi(si) {
    const z = U.mazzo, id = z?.l[z.n]; if (!id) return;
    const l = S.persone[z.k].pref, esce = { id, si }; if (si && !l.includes(id)) { l.push(id); salva(); }
    z.via.push(esce); z.n++; z.torna = null; disegna();
    setTimeout(() => { const n = z.via.indexOf(esce); if (n >= 0) { z.via.splice(n, 1); if (U.mazzo === z) disegna(); } }, 260);
  }

  /* ---------- Spesa ---------- */
  const COME = { diretta: ['In diretta sui due telefoni', 'Quello che spunti qui si vede subito anche sull\'altro.'], fuori: ['Senza collegamento', 'Usala pure: le modifiche passano all\'altro telefono appena torna la rete.'], vecchia: ['Da aggiornare', 'L\'altro telefono ha una versione più nuova: chiudi Mangiam e riaprila.'] };
  const insieme = () => I.codice ? `<p class="insieme ${I.come}" role="status"><i></i>${COME[I.come][0]}</p>` : '';
  const comprare = v => v.conf ? (v.formato ? (v.conf > 1 ? v.conf + ' × ' : '') + v.formato : `${v.conf} × ${peso(v.taglia)}`) : v.pezzi ? `${v.pezzi} pz` : peso(v.compra);
  const resta = (id, g) => ING[id].pz ? mezzi(g * (ING[id].ed || 1) / ING[id].pz) + ' pz' : peso(Math.round(g / 10) * 10);
  function spesa() {
    const vista = V(), dopo = vista !== S, sp = L.spesa(vista), da = sp.voci.filter(v => !v.casa && !v.coperta && !v.inutile), casa = sp.voci.filter(v => v.casa && !v.inutile), inutili = sp.voci.filter(v => v.inutile), certi = da.filter(v => !v.stima && !v.manca).length, presi = da.filter(v => v.preso).length + S.extra.filter(x => x.ok).length, tot = da.length + S.extra.length;
    const scorte = Object.keys(vista.dispensa).filter(id => L.inDispensa(vista, id)).sort((a, b) => ING[a].nome.localeCompare(ING[b].nome, 'it'));
    const solo = U.vista === 'da', resta1 = v => !solo || !v.preso || U.appena === v.id;
    const riga = v => { return `<li data-c="${v.id}" class="${v.preso ? 'preso' : ''}"><button class="spunta" role="checkbox" aria-checked="${v.preso}" data-a="preso" data-v="${v.id}"><i>${ico('check:b')}</i><span><b>${v.nome}</b><small>${v.gia ? 'ancora ' : ''}${comprare(v)}${v.nota ? ', ' + v.nota : ''}${v.gia ? ` · ${resta(v.id, v.gia)} già presi` : ''}${v.disp ? ` · più ${resta(v.id, v.disp)} in dispensa` : ''}${v.conf && v.avanza > v.compra * .15 ? ` · avanzano ${peso(Math.round(v.avanza / 5) * 5)}` : ''}</small></span></button><button class="prezzo" data-a="prezzo" data-v="${v.id}" aria-label="${v.nome}, ${v.manca ? 'manca il prezzo: scrivilo' : `${v.stima ? 'circa ' : ''}${euro(v.eur)}: da dove viene il prezzo`}">${v.manca ? 'prezzo?' : (v.stima ? '~ ' : '') + euro(v.eur)}</button><button class="incasa" data-a="casa" data-v="${v.id}" title="Ce l'abbiamo già" aria-label="${v.nome}: ce l'abbiamo già in casa">${ico('house-line:b')}</button></li>`; };
    const capo = (t, n, a, b) => `<h2>${tes(t)}${n}${b ? `<small>${a}/${b}</small>` : ''}</h2>`;
    return `<header class="titolo"><h1>Spesa</h1><button class="chip" data-a="mandalista">${ico('export:b')}Manda</button></header>${S.prossima ? quali() : ''}
      <section class="carrello">${anello(tot ? presi / tot : 0, `<b>${presi}</b><small>di ${tot}</small>`)}<div><small>${S.negozio === 'altro' ? 'Totale stimato' : 'Al ' + esc(L.negozio(S).nome) + ', circa'}</small><b>${euro(sp.totale)}</b><span>${sp.totale > S.budget ? euro(sp.totale - S.budget) + ' oltre il budget' : 'Dentro i ' + S.budget + ' €'}</span></div></section>
      ${insieme()}
      <div class="seg vista">${[['tutto', 'Tutta la lista'], ['da', 'Da prendere']].map(([v, n]) => `<button data-a="vista" data-v="${v}" aria-pressed="${solo === (v === 'da')}">${n}</button>`).join('')}</div>
      ${solo ? '' : `<p class="guida">${certi ? `${certi === da.length ? 'Tutti i prezzi sono' : certi === 1 ? 'Un prezzo su ' + da.length + ' è' : certi + ' prezzi su ' + da.length + ' sono'} quelli del supermercato${certi < da.length ? ', ~ vuol dire stimato' : ''}. Tocca un prezzo per correggerlo.` : 'Tocca un prezzo per correggerlo: ~ vuol dire stimato.'} Tocca ${ico('house-line:b')} se ce l'avete già.</p>`}
      ${solo ? '' : `<button class="chip cercaprezzo" data-a="listino">${ico('magnifying-glass:b')}Cerca un prezzo</button>`}
      ${solo && tot && presi === tot && !U.appena ? `<p class="tuttopreso">${ico('check-circle:f')}Avete preso tutto.</p>` : ''}${D.reparti.map((n, k) => { const l = da.filter(v => v.rep === k); return l.some(resta1) ? `<section class="reparto" data-c="${k}">${capo(REPARTI[k], n, l.filter(v => v.preso).length, l.length)}<ul>${l.filter(resta1).map(riga).join('')}</ul></section>` : ''; }).join('')}
      <section class="reparto" data-c="extra">${capo(['plus-square', 'verde'], 'Aggiunte da voi')}<ul>${S.extra.map((x, i) => solo && x.ok && U.appena !== x.id ? '' : `<li data-c="x${x.id}" class="${x.ok ? 'preso' : ''}"><button class="spunta" role="checkbox" aria-checked="${!!x.ok}" data-a="extraok" data-v="${i}"><i>${ico('check:b')}</i><span><b>${esc(x.t)}</b></span></button><button class="incasa" data-a="extravia" data-v="${i}" aria-label="Togli ${esc(x.t)}">${ico('x:b')}</button></li>`).join('')}
      <li data-c="aggiungi"><form id="aggiungi"><input id="nuova" data-i="nuova" value="${esc(U.nuova)}" enterkeyhint="done" placeholder="Detersivo, tovaglioli…" aria-label="Aggiungi alla lista" maxlength="60" autocomplete="off"><button class="tondo pieno" aria-label="Aggiungi">${ico('plus:b')}</button></form></li></ul></section>
      ${solo ? '' : `${inutili.length ? `<section class="reparto" data-c="inutili">${capo(['basket', 'rosso'], 'Già comprati, non più nel menù')}<p>${inutili.map(v => `${v.nome} (${resta(v.id, v.compra)})`).join(', ')}. ${inutili.every(v => v.id in L.DURA) ? 'Si conservano: li ritrovate in dispensa la prossima volta.' : 'Quelli freschi usateli presto, oppure cambia un piatto per finirli.'}</p></section>` : ''}
      <section class="reparto" data-c="dispensa">${capo(['jar-label', 'arancio'], 'In dispensa')}<p>${!scorte.length ? 'Quello che avanza dalle cose che spuntate lo ritrovate qui la settimana dopo, già tolto dalla lista. Se in casa avete già qualcosa, aggiungilo.' : dopo ? 'Quello che dovrebbe restare da questa settimana, contando le cose che avete spuntato. Tocca per correggere.' : 'Avanzati dalle spese di prima, già tolti dalla lista. Tocca per correggere.'}</p><div class="chips">${scorte.map(id => chip('scorta', id, `${ING[id].nome} ${resta(id, L.inDispensa(vista, id))}`, false)).join('')}
        <select id="nuovascorta" data-i="scorta" aria-label="Aggiungi qualcosa che avete in dispensa"><option value="">Aggiungi</option>${Object.keys(L.DURA).filter(id => ING[id] && !scorte.includes(id)).sort((a, b) => ING[a].nome.localeCompare(ING[b].nome, 'it')).map(id => `<option value="${id}">${ING[id].nome}</option>`).join('')}</select></div></section>
      ${casa.length ? `<section class="reparto">${capo(['house-line', 'blu'], "Ce l'avete già")}<div class="chips">${casa.map(v => chip('casa', v.id, v.nome + ico('x:b'), true, `aria-label="Rimetti ${v.nome} in lista"`)).join('')}</div></section>` : ''}`}
      ${sp.base.length ? `<section class="reparto">${capo(['cooking-pot', 'giallo'], 'Controllate di avere')}<p>${sp.base.map(b => b.nome.toLowerCase()).join(', ').replace(/^./, c => c.toUpperCase())}. Non sono nel conto.</p></section>` : ''}`;
  }

  /* ---------- Noi due ---------- */
  const iniz = (p, k) => `<span class="iniz n${k}">${esc((p.nome.trim()[0] || '?').toUpperCase())}</span>`;
  const blocco = (t, n, c) => `<section class="blocco"><h2>${tes(t)}${n}</h2>${c}</section>`;
  const noi = () => `<header class="titolo"><h1>Noi due</h1></header>
    ${S.persone.map((p, k) => `<details class="scheda" data-k="${k}" ${U['p' + k] ? 'open' : ''}><summary>${iniz(p, k)}<span><b>${esc(p.nome)}</b><small>${[{ tutto: 'mangia di tutto', pescetariano: 'pesce, no carne', vegetariano: 'dieta vegetariana', vegano: 'dieta vegana' }[p.dieta], ...p.no.map(a => 'no ' + D.allergeni[a].toLowerCase()), ...p.odia.map(o => 'no ' + ING[o].nome.toLowerCase()), p.pref.length && `${p.pref.length} ${p.pref.length > 1 ? 'piatti preferiti' : 'piatto preferito'}`].filter(Boolean).join(', ')}</small></span>${ico('caret-right:b')}</summary>${persona(p, k)}</details>`).join('')}
    ${I.possibile ? blocco(['device-mobile', 'viola'], "L'altro telefono", I.codice
      ? `${insieme()}<p>${COME[I.come][1]}</p><div class="due"><button class="chip" data-a="invito">${ico('export:b')}Manda l'invito</button><button class="chip" data-a="scollega">${ico('x:b')}Scollega</button></div>`
      : `<p>Collegate i telefoni e menù, spesa e preferenze restano uguali da soli: se uno spunta il latte, l'altro lo vede subito.</p><div class="due"><button class="chip pieno" data-a="collega">${ico('device-mobile:d')}Collega i telefoni</button><button class="chip" data-a="incolla">${ico('clipboard-text:b')}Ho un invito</button></div>`) : ''}
    ${blocco(['coffee', 'mattone'], 'Colazione, frutta e contorni', `${L.chiesto(S) ? S.persone.map(p => `<p><b>${esc(p.nome)}</b>: ${abitudini(p).replace(/^./, x => x.toLowerCase())}.</p>`).join('') + `<p>Contorni ${S.contorni ? 'accanto ai piatti con poca verdura' : 'esclusi'}.</p>` : '<p>Dite che cosa mangiate a colazione e quanta frutta: entrano nella spesa e nel budget.</p>'}<div class="due"><button class="chip${L.chiesto(S) ? '' : ' pieno'}" data-a="oltre">${L.chiesto(S) ? 'Cambia' : 'Scegliete'}</button></div>`)}${blocco(['storefront', 'arancio'], 'Supermercato', negozi())}${blocco(['wallet', 'verde'], 'Budget', budget())}${blocco(['cooking-pot', 'blu'], 'Pasti', pasti())}
    ${blocco(['calendar-heart', 'rosso'], 'Stile', stili() + '<p>Vale dal prossimo “Rimescola”.</p>')}
    ${T.daInstallare ? blocco(['house-line', 'cielo'], 'Schermata Home', `<p>Dalla schermata Home si apre a tutto schermo e funziona anche senza rete. Quello che avete scelto qui non passa da solo: prima di spostarti tocca “Collega i telefoni” e copia l'invito, poi nell'app tocca “Ho un invito”.</p><div class="due"><button class="chip" data-a="installa">${ico('plus-square:b')}Come si fa</button></div>`) : ''}
    <section class="coda"><button class="testuale" data-a="inizio">Rivedi il primo avvio</button><p>Allergeni ricavati dagli ingredienti delle ricette. Arachidi, sesamo, lupini e molluschi non sono in nessuna ricetta di Mangiam: nelle vostre controllateli voi. Controllate sempre l'etichetta di quello che comprate.</p>${Object.values(FOTO).some(f => f.a) ? `<details><summary>Autori delle foto${ico('caret-right:b')}</summary><p>${[...new Set(Object.values(FOTO).map(f => f.a))].filter(Boolean).map(esc).join(', ')}.</p></details>` : ''}</section>`;

  /* ---------- Ricetta ---------- */
  const verifiche = r => { const v = Object.keys(r.ing).filter(i => ING[i].verifica); return v.length ? `<section><h2>Da controllare in etichetta</h2><ul class="ingr">${v.map(i => `<li>${tes(REPARTI[ING[i].rep] || REPARTI[7])}<span><b>${ING[i].nome}</b><small>${ING[i].verifica}</small></span></li>`).join('')}</ul></section>` : ''; };
  // in quale passaggio si nomina per la prima volta ogni ingrediente: lì se ne scrive la dose, così cucinando non si torna in cima
  const ALTRI_NOMI = { penne: 'penn|past', pennesg: 'penn|past', spaghetti: 'spaghett|past', orecchiette: 'orecchiett|past', tagliatelle: 'tagliatell|past', basmati: 'riso', spaghettiriso: 'spaghett', borlotti: 'borlott|fagiol', cannellini: 'cannellin|fagiol', macinato: 'macinat|carne', crudo: 'prosciutt', polenta: 'farina|polent', farinaceci: 'farina', salsasoia: 'soia', tamari: 'tamari', cime: 'cime', cavolonero: 'cavolo', pollo: 'pollo', lonza: 'lonza', cocco: 'cocco', uova: 'uov', pelati: 'pelat', salmone: 'salmon', salmoneaff: 'salmon', merluzzo: 'merluzz', gamberi: 'gamber', fagiolini: 'fagiolin' };
  const nomina = (testo, id) => { const n = ALTRI_NOMI[id] || semplice(ING[id].nome).split(/[^a-z]/).find(x => x.length > 2)?.replace(/^(.{5,})[aeio]$/, '$1'); return !!n && new RegExp('(^|[^a-z])(' + n + ')').test(testo); };
  function dosiNeiPassi(r) {
    const passi = r.passi.map(p => semplice(p).replace(/: (il|la) \w+ e gia .*| (per|sulla) la pasta|sulla pasta/g, '')), l = r.passi.map(() => []);
    for (const id in r.ing) if (!ING[id].q) { let k = passi.findIndex(p => nomina(p, id)); if (k < 0 && !ING[id].rep) k = passi.findIndex(p => /verdur/.test(p)); if (k >= 0) l[k].push(id); }
    return l;
  }
  // “350 ml d'acqua a persona” dice anche quanta in tutto, per le porzioni che si stanno cucinando
  const inTutto = (p, q) => (q === 1 ? p : p.replace(/(\d+) ml(?: d[^.,:;]*?)? a persona/g, (x, ml) => { const n = Math.round(ml * q / 50) * 50; return `${x} (${n < 1000 ? n + ' ml' : String(n / 1000).replace('.', ',') + ' l'} in tutto)`; })).replace(/\d+[-–]\d+ \w+/g, '<span class="unito">$&</span>');
  const orologi = (r, p, k) => { const l = C.minuti(p); return l.length ? `<div class="orologi">${l.map(m => { const t = C.di(r.id, k, m); return `<button class="chip${t ? ' va' : ''}" data-c="o${m}" data-a="${t ? 'timervia' : 'timer'}" data-v="${t ? t.id : `${r.id}:${k}:${m}`}" aria-label="${t ? 'Ferma il timer' : `Avvia un timer di ${m} minuti`}">${ico('clock:b')}${t ? `<b>${t.scaduto ? '+' : ''}<i data-timer="${t.id}">${C.scritto(t)}</i></b>${ico('x:b')}` : m + ' min'}</button>`; }).join('')}</div>` : ''; };
  // i timer accesi, sopra la barra in basso, da qualunque schermata
  const accesi = () => C.attivi.map(t => `<button data-c="${t.id}" class="${t.scaduto ? 'suona' : t.ric === U.ric ? 'qui' : ''}" data-a="${t.scaduto ? 'timervia' : 'timerapri'}" data-v="${t.id}">${ico('clock:f')}<span><b>${esc(t.nome)}</b><small>${t.scaduto ? 'Pronto! Tocca per fermare' : 'Passaggio ' + (t.passo + 1)}</small></span><em>${t.scaduto ? '+' : ''}<i data-timer="${t.id}">${C.scritto(t)}</i></em></button>`).join('');
  function ricetta() {
    const r = RIC[U.ric]; if (!r) return '';
    const i = U.slot, w = V(), s = i != null ? w.slot[i] : null, src = s && s.da != null && !r.contorno ? s.da : i;
    const quote = s ? L.quote(S, w.slot[src]) + (r.contorno ? [] : L.avanziDi(w, src)).reduce((t, j) => t + L.quote(S, w.slot[j]), 0) : U.porz;
    const av = s && !r.contorno ? L.avanziDi(w, src).length : 0;
    const tot = r.n.p * 4 + r.n.c * 4 + r.n.f * 9, macro = [['Proteine', r.n.p, 4, 'p'], ['Carboidrati', r.n.c, 4, 'c'], ['Grassi', r.n.f, 9, 'f']];
    const senza = Object.keys(r.ing).filter(x => ING[x].mio).map(x => ING[x].nome.toLowerCase());
    const dosi = dosiNeiPassi(r); let giro = 0; const archi = macro.map(([, g, k, c]) => { const q = g * k / tot * 100, a = `<circle class="${c}" cx="50" cy="50" r="42" pathLength="100" stroke-dasharray="${Math.max(1, q - 3.5)} 100" stroke-dashoffset="${-giro - 1.75}"/>`; giro += q; return a; }).join('');
    return `<div class="comandi"><b aria-hidden="true">${r.nome}</b><button class="tondo" data-a="chiudiric" aria-label="Indietro">${ico('caret-left:b')}</button>${r.mia ? `<button class="tondo destra" data-a="modifica" data-v="${r.id}" aria-label="Modifica la ricetta">${ico('pencil-simple:b')}</button>` : ''}</div><div class="copertina" data-c="${r.id}">${foto(r, '', 'decoding="sync"')}</div><div class="corpo" data-c="corpo-${r.id}">
      <h1>${r.nome}</h1>
      <div class="numeri"><p>${tes(['clock', 'blu'])}<b>${r.min}</b><small>minuti</small></p><p>${tes(['fire', 'arancio'])}<b>${kcal(r)}</b><small>kcal</small></p><p>${tes(['coins', 'giallo'])}<b>${costa(r).replace(/\s*€/, '')}</b><small>€ a testa</small></p>${r.box ? `<p>${tes(['bowl-food', 'verde'])}<b>Sì</b><small>anche domani</small></p>` : ''}</div>
      ${r.contorno ? '' : `<div class="cuori">${S.persone.map((p, k) => `<button data-a="pref" data-v="${k}:${r.id}" aria-pressed="${p.pref.includes(r.id)}">${iniz(p, k)}<span>Piace a ${esc(p.nome)}</span>${ico(p.pref.includes(r.id) ? 'heart:f' : 'heart:b')}</button>`).join('')}</div>`}
      ${S.persone.map(p => [p, L.motivo(r, p)]).filter(x => x[1]).map(([p, m]) => `<p class="male">${ico('warning:f')}Non adatta a ${esc(p.nome)}: ${m}.</p>`).join('')}
      <section><div class="fila"><h2>Ingredienti</h2>${s ? '' : `<div class="conta"><button class="tondo" data-a="porz" data-v="-1" aria-label="Meno porzioni" ${U.porz < 2 ? 'disabled' : ''}>${ico('minus:b')}</button><b>${U.porz}</b><button class="tondo" data-a="porz" data-v="1" aria-label="Più porzioni" ${U.porz > 7 ? 'disabled' : ''}>${ico('plus:b')}</button></div>`}</div>
        <p class="meta">${s ? `Dosi per ${av ? `${nomePasto(src)}${w.slot[src].osp ? ` con ${ospiti(w.slot[src])}` : ''} più il pranzo del giorno dopo` : nomePasto(i) + ', ' + nomi(i)}${s.osp ? ` e ${ospiti(s)}` : ''}` : `${U.porz} ${U.porz > 1 ? 'porzioni normali' : 'porzione normale'}`}</p>
        <ul class="ingr">${Object.entries(r.ing).map(([id, g]) => `<li>${tes(REPARTI[ING[id].rep] || REPARTI[7])}<span>${ING[id].nome}</span><b>${quanto(id, g * quote)}</b></li>`).join('')}</ul><small>Frutta e verdura si pesano già pulite: la lista della spesa aggiunge gli scarti.</small></section>
      <section ${r.passi.length ? '' : 'hidden'}><h2>Preparazione</h2><ol class="prep">${r.passi.map((p, k) => `<li><button data-a="fatto" data-v="${k}" aria-pressed="${U.fatti.includes(k)}"><i>${U.fatti.includes(k) ? ico('check:b') : k + 1}</i><span>${inTutto(p, quote)}${dosi[k].length ? `<small>${dosi[k].map(id => `${ING[id].nome} ${quanto(id, r.ing[id] * quote)}`).join(' · ')}</small>` : ''}</span></button>${orologi(r, p, k)}</li>`).join('')}</ol>${r.box ? `<small>${D.note.avanzi}</small>` : ''}</section>
      <section><h2>Valori per porzione</h2><div class="valori"><div class="anello macro"><svg viewBox="0 0 100 100" aria-hidden="true">${archi}</svg><div><b>${kcal(r)}</b><small>kcal</small></div></div>
        <ul>${macro.map(([n, g, , c]) => `<li><i class="${c}"></i><span>${n}</span><b>${Math.round(g)} g</b></li>`).join('')}</ul></div>${senza.length ? `<p class="meta">Senza contare ${senza.join(', ')}: non ne conosco i valori.</p>` : ''}${S.persone.some(p => p.app !== 1) ? `<p class="meta">${S.persone.map(p => `${esc(p.nome)}, porzione ${{ .8: 'leggera', 1: 'normale', 1.25: 'abbondante' }[p.app]}: ${Math.round(r.n.kcal * p.app)} kcal`).join('. ')}.</p>` : ''}</section>${verifiche(r)}</div>
      <footer class="piede" ${r.contorno && !s ? 'hidden' : ''}>${r.contorno ? `<button class="primo" data-a="contorno" data-v="${i}">${ico('arrows-left-right:b')}Cambia contorno</button>` : U.scegli != null ? `<button class="primo" data-a="usa" data-v="${U.scegli}:${r.id}">Metti ${nomePasto(U.scegli)}</button>` : s ? `<button class="primo" data-a="opz" data-v="${i}">${ico('arrows-left-right:b')}Cambia piatto</button>` : `<button class="primo" data-a="quando" data-v="${r.id}">Metti in settimana</button>`}</footer>`;
  }

  /* ---------- Fogli dal basso ---------- */
  const ATTREZZI = { esc, ico, tes, chip, inter, costa, kcal, REPARTI };
  function foglio() {
    const f = U.foglio; if (!f) return '';
    if (f.t === 'quando') return `<h2>Quando?</h2><p>${RIC[f.r].nome} prende il posto del piatto previsto.</p><div class="posti">${W().slot.map((s, i) => { const q = L.ricettaDi(W(), i); return s.spento || L.ceduto(W(), i) ? '' : `<button data-a="usa" data-v="${i}:${f.r}">${q && L.attivo(s) ? foto(q) : tes(['house-line', 'blu'])}<span><b>${maiusc(nomePasto(i))}</b><small>${L.attivo(s) ? q?.nome || 'Vuoto' : 'Fuori casa'}</small></span></button>`; }).join('')}</div>`;
    if (f.t === 'scambia') { const w = W(), r = L.ricettaDi(w, f.i); return `<h2>Scambia con</h2><p>${r.nome} va nel giorno che scegli, e quel piatto viene ${nomePasto(f.i)}.</p><div class="posti">${scambi(f.i).map(k => { const q = L.ricettaDi(w, k); return `<button data-a="scambia" data-v="${f.i}:${k}">${foto(q)}<span><b>${maiusc(nomePasto(k))}</b><small>${q.nome}</small></span></button>`; }).join('')}</div><button class="testuale" data-a="opz" data-v="${f.i}">Indietro</button>`; }
    if (f.t === 'prezzo') return foglioPrezzo(f);
    if (f.t === 'oltre') return `<h2>Oltre ai piatti</h2><p>Quello che scegliete entra nella lista della spesa. I giorni già passati restano fuori.</p>${sceltaOltre()}<h3>Budget</h3><div class="scatola">${budget(U.oltre.budget)}</div>${contoOltre()}<button class="primo" data-a="osalva">Salva</button><button class="testuale" data-a="chiudi">Annulla</button>`;
    if (f.t === 'giornata') { const w = W(), s = w.slot[f.i], visti = f.visti ||= [...(s.col || [])], ora = L.mese(w, f.i), l = Object.keys(D.frutta).filter(x => s.fr?.includes(x) || (L.stagione({ ing: { [x]: 1 } }, ora) && S.persone.some(p => p.frutta && L.buonaPer(x, p))));
      return `<h2>${maiusc(giorno(s.d, { weekday: 'long' }))}</h2>${S.persone.map((p, k) => { if (!L.haColazione(p)) return ''; const c = s.col?.[k] || 0, va = Object.values(L.CIBO).filter(x => proponibile(x, p, p.col.m.includes(x.id) || x.id === c || x.id === visti[k])), sue = va.filter(x => p.col.m.includes(x.id)), mostra = f.tutte ? va : va.filter(x => sue.includes(x) || x.id === c || x.id === visti[k]);
        return `<h3>${iniz(p, k)}Colazione di ${esc(p.nome)}</h3><div class="chips">${mostra.map(x => chip('gcol', `${k}:${x.id}`, x.nome, c === x.id)).join('')}${p.col.b ? chip('gcol', k + ':niente', 'Solo ' + L.beve(p).nome.toLowerCase(), c === 'niente') : ''}${chip('gcol', k + ':', 'Fuori casa', !c)}</div>`; }).join('')}
        ${f.tutte || !S.persone.some(L.haColazione) ? '' : `<button class="chip" data-a="gtutte">${ico('plus:b')}Altre colazioni</button>`}
        ${S.persone.some(p => p.frutta) ? `<h3>${tes(['orange', 'arancio'])}Frutta</h3><div class="chips">${l.map(x => chip('gfrutta', x, ING[x].nome, s.fr?.includes(x))).join('')}</div>` : ''}
        <button class="testuale" data-a="oltre">Cambia le abitudini di tutti i giorni</button><button class="primo" data-a="chiudi">Fatto</button>`; }
    if (f.t === 'contorno') { const w = V(), i = f.i, c = L.contornoDi(w, i), ora = L.spesa(w).totale, m = L.mese(w, i), piatto = L.ricettaDi(w, i), l = L.contorni(w, i).filter(x => x !== c && L.stagione(x, m)).map(x => [L.seContorno(w, i, x.id) - ora, x]).sort((a, b) => a[0] - b[0]);
      return `<h2>Contorno</h2><p>${maiusc(nomePasto(i))}${piatto ? ', con ' + piatto.nome.replace(/^./, x => x.toLowerCase()) : ''}. ${c ? 'Adesso: ' + c.nome.toLowerCase() + '.' : 'Adesso non c\'è.'}</p>${c ? `<button class="chip" data-a="metticontorno" data-v="${i}:">${ico('x:b')}Senza contorno</button>` : ''}<div class="alt">${l.map(([d, x]) => `<button data-c="${x.id}" data-a="metticontorno" data-v="${i}:${x.id}">${foto(x)}<span><b>${x.nome}</b><small>${x.min} min · ${kcal(x)} kcal</small></span><em class="${d < -.05 ? 'meno' : ''}">${diff(d)}</em></button>`).join('')}</div><button class="testuale" data-a="chiudi">Annulla</button>`; }
    if (f.t === 'listino') return `<h2>Cerca un prezzo</h2><label class="cerca" for="cercaprezzo">${ico('magnifying-glass:b')}<input id="cercaprezzo" data-i="cercaprezzo" type="search" enterkeyhint="done" value="${esc(f.testo || '')}" placeholder="Pollo, zucchine…" autocomplete="off" aria-label="Cerca il prezzo di un ingrediente"></label><div id="listino">${listino(f.testo)}</div>`;
    if (f.t === 'scorta') return `<h2 class="contes">${tes(REPARTI[ING[f.id].rep] || REPARTI[7])}${ING[f.id].nome}</h2><p>${W() === S ? 'Quanto ne avevate in casa all\'inizio di questa settimana?' : `Quanto ne resterà ${delGiorno(S.prossima.inizio)}, quando comincia la prossima?`} Basta a occhio.</p><div class="conta grande"><button class="tondo" data-a="scortapiu" data-v="-1" aria-label="Di meno" ${f.g <= passo(f.id) ? 'disabled' : ''}>${ico('minus:b')}</button><b aria-live="polite">${resta(f.id, f.g)}</b><button class="tondo" data-a="scortapiu" data-v="1" aria-label="Di più">${ico('plus:b')}</button></div><button class="primo" data-a="scortasalva">Salva</button>${f.cera ? '<button class="testuale" data-a="scortasalva" data-v="0">È finito</button>' : '<button class="testuale" data-a="chiudi">Annulla</button>'}`;
    if (f.t === 'nostra') return N.bozza ? N.scheda(N.bozza, ATTREZZI) : '';
    if (f.t === 'installa') return `<h2>Sulla schermata Home</h2><ol class="passaggi"><li><span>Tocca <b>Condividi</b> ${ico('export:b')} in Safari. Se non lo vedi, è dentro il menu della pagina, accanto all'indirizzo.</span></li><li><span>Scorri e scegli <b>Aggiungi alla schermata Home</b> ${ico('plus-square:b')}</span></li><li><span>Lascia attivo <b>Apri come app web</b> e tocca <b>Aggiungi</b>.</span></li><li><span>D'ora in poi aprila dalla sua icona: le scelte fatte qui in Safari restano qui.</span></li></ol><button class="primo" data-a="chiudi">Ho capito</button>`;
    if (f.t === 'incolla') return `<h2>Incolla l'invito</h2><p>${f.male ? '<span class="male">Qui non trovo un invito di Mangiam.</span> ' : ''}Copia tutto il messaggio che hai ricevuto e incollalo qui sotto.</p><textarea id="ricevuta" data-i="ricevuta" rows="3" aria-label="Messaggio ricevuto" autocomplete="off" autocapitalize="off" spellcheck="false">${esc(f.testo || '')}</textarea><button class="testuale" data-a="chiudi">Annulla</button>`;
    if (f.t === 'invito') return `<h2>Invita l'altro telefono</h2><ol class="passaggi"><li><span>Manda l'invito con un messaggio.</span></li><li><span>Sull'altro telefono copia il messaggio, apri Mangiam e in “Noi due” tocca <b>Ho un invito</b>.</span></li></ol><p>Chi ha l'invito vede e cambia la vostra lista: mandalo solo all'altro telefono.</p><button class="primo" data-a="mandainvito">${ico('export:b')}Manda l'invito</button><button class="testuale" data-a="chiudi">Dopo</button>`;
    if (f.t === 'scollega') return `<h2>Scollegare questo telefono?</h2><p>Menù e spesa restano qui, ma non si aggiornano più con l'altro telefono. Con l'invito si può ricollegare.</p><button class="primo" data-a="scollegato">Scollega</button><button class="testuale" data-a="chiudi">Annulla</button>`;
    if (f.t === 'arrivata') { const [titolo, cosa, copia] = f.entra ? ['È arrivato un invito', "Menù, spesa e preferenze diventano quelli dell'altro telefono e da qui in poi restano uguali.", "Copia l'invito"] : ['È arrivata una settimana', I.codice ? 'Prende il posto di menù, spesa e preferenze su tutti e due i telefoni.' : 'Prende il posto di menù, spesa e preferenze su questo telefono.', 'Copia la settimana'];
      return `<h2>${titolo}</h2>${T.daInstallare ? `<p>Se avete già Mangiam sulla schermata Home, copialo, apri l'app e in “Noi due” tocca “Ho un invito”.</p><button class="primo" data-a="ricopia">${copia}</button><button class="testuale" data-a="accetta">Usa Mangiam qui nel browser</button>` : `<p>${cosa}</p><button class="primo" data-a="accetta">${f.entra ? 'Collega' : 'Usa questa'}</button><button class="testuale" data-a="chiudi">Annulla</button>`}`; }
    const i = f.i, w = V(), s = w.slot[i], ora = L.spesa(w).totale, visti = L.recenti(w);
    return `<h2>${maiusc(nomePasto(i))}</h2><div class="cuori">${S.persone.map((p, k) => `<button data-a="chi" data-v="${i}:${k}" aria-pressed="${!!s.chi[k]}">${iniz(p, k)}<span>${esc(p.nome)}</span>${ico(s.chi[k] ? 'check-circle:f' : 'plus:b')}</button>`).join('')}</div>
      ${L.attivo(s) ? `<div class="gruppo"><div class="riga"><span><b>Ospiti</b><small>${s.osp ? 'Contati in dosi e spesa' : 'Dosi e spesa si adeguano'}</small></span><div class="conta"><button class="tondo" data-a="osp" data-v="${i}:-1" aria-label="Un ospite in meno" ${s.osp ? '' : 'disabled'}>${ico('minus:b')}</button><b aria-live="polite">${s.osp || 0}</b><button class="tondo" data-a="osp" data-v="${i}:1" aria-label="Un ospite in più" ${s.osp >= L.OSPITI ? 'disabled' : ''}>${ico('plus:b')}</button></div></div>
      ${s.r || s.da != null ? inter('fissa', 'Tieni questo piatto', 'Resta al suo posto quando rimescoli', s.fisso) : ''}${`<button class="riga" data-a="contorno" data-v="${i}"><span><b>Contorno</b><small>${L.contornoDi(w, i)?.nome || 'Nessuno'}</small></span>${ico('caret-right:b')}</button>`}${scambi(i).length ? `<button class="riga" data-a="scambi" data-v="${i}"><span><b>Scambia giorno</b><small>Con un altro pasto della settimana</small></span>${ico('caret-right:b')}</button>` : ''}</div>
      <h3>Oppure cambia con</h3><div class="alt">${f.alt.map(id => { const r = RIC[id], d = L.seCambio(w, i, id) - ora; return `<button data-c="${id}" data-a="usa" data-v="${i}:${id}">${foto(r)}<span><b>${r.nome}</b><small>${r.min} min · ${Math.round(r.n.kcal)} kcal${visti[id] === 1 ? ' · mangiato da poco' : ''}</small></span><em class="${d < -.05 ? 'meno' : ''}">${diff(d)}</em></button>`; }).join('') || '<p>Nessun’altra ricetta va bene per chi mangia.</p>'}</div>
      <div class="due"><button class="chip" data-a="altre">${ico('shuffle:b')}Altre idee</button><button class="chip" data-a="tutte" data-v="${i}">${ico('magnifying-glass:b')}Cerca tra tutte</button></div>` : '<p>Nessuno: pasto fuori casa, tolto anche dalla spesa.</p>'}
      <button class="primo" data-a="chiudi">Fatto</button>`;
  }
  const euroScritti = t => { const n = Number(String(t || '').trim().replace(',', '.')); return n > 0 && n < 1000 ? Math.round(n * 100) / 100 : null; };
  const alKg = p => euro(L.alKg(p)).replace('€', '€/kg');
  const nelMese = d => L.data(d.slice(0, 7) + '-01').toLocaleDateString('it-IT', { month: 'long', year: 'numeric' });
  // quello che si vede sotto la ricerca: i prodotti trovati, o il confronto della spesa se non si è ancora scritto niente
  const semplice = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  function listino(testo) {
    const t = semplice(testo || '');
    if (t) {
      // prima i nomi che cominciano così, poi quelli con una parola che comincia così; in mezzo a una parola solo da tre lettere in su
      const posto = i => { const n = semplice(ING[i].nome); return n.startsWith(t) ? 0 : n.includes(' ' + t) ? 1 : t.length > 2 && n.includes(t) ? 2 : 9; };
      const l = Object.keys(ING).filter(i => !ING[i].base && posto(i) < 9).sort((a, b) => posto(a) - posto(b) || ING[a].nome.localeCompare(ING[b].nome, 'it')).slice(0, 12);
      return l.map(i => { const p = L.prezzo(S, i); return `<button class="riga" data-c="${i}" data-a="prezzo" data-v="${i}">${tes(REPARTI[ING[i].rep] || REPARTI[7])}<span><b>${ING[i].nome}</b><small>${p.conf ? p.formato || peso(p.conf) : 'al chilo'}</small></span><em>${p.origine === 'manca' ? 'prezzo?' : (p.circa ? '~ ' : '') + euro(p.eur)}</em></button>`; }).join('') || '<p>Non c\'è tra gli ingredienti di Mangiam.</p>';
    }
    const l = L.confronto(V()), qui = l.find(n => n.id === S.negozio); if (!qui.su) return '';
    return `<h3>Questa spesa, altrove</h3><ul class="altrove">${l.map(n => { const d = n.eur - qui.eur; return `<li data-c="${n.id}" class="${n === qui ? 'qui' : ''}"><span><b>${n.nome}</b><small>${n.visti ? n.visti === n.su ? 'tutti prezzi noti' : `${n.visti} prezzi noti su ${n.su}` : 'tutto stimato'}</small></span><em>${n === qui ? 'il vostro' : Math.abs(d) < qui.eur * .04 ? 'quasi uguale' : 'circa ' + diff(d)}</em></li>`; }).join('')}</ul><small>A parità di quantità, senza contare quello che avanza nelle confezioni.</small>`;
  }
  function foglioPrezzo(f) {
    const p = L.prezzo(S, f.id), unita = p.conf ? 'per ' + (p.formato || peso(p.conf)) : 'al chilo', v = L.spesa(V()).voci.find(x => x.id === f.id), nome = S.negozio === 'altro' ? 'questo supermercato' : esc(L.negozio(S).nome), mio = ING[f.id].mio;
    const da = p.origine === 'manca' ? "L'avete aggiunto voi: il prezzo non c'è ancora." : p.origine === 'vostro' ? `Scritto da voi il ${giornoLungo(p.data)}.` : p.origine === 'scontrino' ? `Dai vostri scontrini, ${nelMese(p.data)}.`
      : p.origine === 'rilevato' ? `Prezzo pieno di ${nome}, visto online a ${nelMese(p.data)}.` : p.origine === 'letto' ? `Letto sul sito di Conad${p.data ? ' il ' + giornoLungo(p.data) : ''}${p.prodotto ? ': ' + esc(p.prodotto) : ''}.`
      : `Stimato${p.visti ? ` da ${p.visti === 1 ? 'un prezzo visto' : p.visti + ' prezzi visti'}${S.negozio === 'altro' ? '' : ' anche in altri supermercati'}` : ' a occhio: non l\'ho trovato da nessuna parte'}. Di solito sta tra ${euro(p.da)} e ${euro(p.a)}.`;
    const altri = mio ? [] : L.paragoni(S).map(n => [n, L.prezzo({ ...S, negozio: n.id }, f.id)]).sort((a, b) => L.alKg(a[1]) - L.alKg(b[1]));
    return `<h2 class="contes">${tes(REPARTI[ING[f.id].rep] || REPARTI[7])}${ING[f.id].nome}</h2>${p.origine === 'manca' ? '' : `<p class="costo"><b>${p.circa ? '~ ' : ''}${euro(p.eur)}</b> ${unita}</p>`}<p>${da}</p>${p.url ? `<a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">Apri la pagina</a>` : ''}
      ${v?.per.length ? `<p>Serve per: ${v.per.join(', ')}.</p>` : ''}<form id="correggi"><label for="pagato">Quanto l'avete pagato?</label><div class="euro"><input id="pagato" data-i="pagato" inputmode="decimal" enterkeyhint="done" placeholder="0,00" value="${esc(f.testo || '')}" autocomplete="off"><span>€ ${unita}</span></div><small>Vale solo per ${nome} e resta anche nelle prossime settimane.${mio ? '' : ' Aiuta anche a stimare gli altri prezzi.'}</small><button class="primo" ${euroScritti(f.testo) ? '' : 'disabled'}>Salva il prezzo</button></form>
      ${altri.length ? `<h3>A confronto</h3><ul class="altrove">${altri.map(([n, q]) => `<li data-c="${n.id}" class="${n.id === S.negozio ? 'qui' : ''}"><span><b>${n.nome}</b></span><em>${q.circa ? '~ ' : ''}${alKg(q)}</em></li>`).join('')}</ul>` : ''}
      ${S.prezzi[S.negozio]?.[f.id] && p.origine === 'vostro' ? '<button class="testuale" data-a="prezzoiniziale">Torna al prezzo di partenza</button>' : ''}`;
  }
  // quattro piatti per il pasto i: a caso tra quelli adatti, ma prima di stagione, non mangiati da poco, dello stile scelto e che non fanno salire il conto
  // quattro idee per cambiare un piatto; `mostrati`: quelle appena viste, che tornano solo se non ce n'è altre
  const idee = (i, mostrati = []) => {
    const w = V(), visti = L.recenti(w), attuale = L.ricettaDi(w, i), usate = new Set(w.slot.map((_, j) => L.ricettaDi(w, j)?.id)), ora = L.spesa(w).totale;
    const l = L.adatte(w, i).filter(r => r !== attuale).map(r => [Math.random() + (usate.has(r.id) ? 2 : 0) + (mostrati.includes(r.id) ? 4 : 0) + ([0, 1, .4][visti[r.id]] || 0) + (L.stagione(r, L.mese(w, i)) ? 0 : 1) - .25 * r.stili.filter(x => S.stili.includes(x)).length, r.id]).sort((a, b) => a[0] - b[0]);
    return l.slice(0, 16).map(([v, id]) => [v + Math.max(-.5, Math.min(.8, (L.seCambio(w, i, id) - ora) / 8)), id]).sort((a, b) => a[0] - b[0]).slice(0, 4).map(x => x[1]);
  };

  // i pasti con cui si può scambiare il piatto di i: ancora da venire, cucinati apposta, e i due piatti vanno bene a chi li mangerebbe, anche il giorno dopo se restano avanzi
  const scambi = i => { const w = V(), libero = k => { const s = w.slot[k]; return s.da == null && s.r && L.vale(w, k) && !L.passato(w, k); }, va = (r, k) => (r.box ? L.mangia(w, k) : S.persone.filter((_, n) => w.slot[k].chi[n])).every(p => !L.motivo(r, p));
    return !libero(i) ? [] : w.slot.map((_, k) => k).filter(k => k !== i && w.slot[k].r !== w.slot[i].r && libero(k) && va(L.ricettaDi(w, k), i) && va(L.ricettaDi(w, i), k)); };

  // i pasti ancora da venire che non vanno più bene a chi li mangia
  const daSostituire = w => w.slot.map((_, i) => i).filter(i => L.problemi(w, i).length && !L.passato(w, i) && !L.ceduto(w, i));
  // di quanto cambia la dispensa a ogni tocco: una confezione chiusa, un pezzo, o qualche etto
  const passo = id => L.DURA[id][1] || (ING[id].pz ? ING[id].pz / (ING[id].ed || 1) : ING[id].conf ? 50 : 100);

  /* ---------- Disegno ---------- */
  /* Porta `da` a somigliare ad `a` cambiando solo quello che è diverso: le foto non si ricaricano, le transizioni
     partono, tastiera e scorrimento restano dove sono. `data-c` riconosce un pezzo anche se cambia posto. */
  const chiave = n => n.nodeType !== 1 ? n.nodeName : n.nodeName + ' ' + (n.dataset.c || n.id || (n.getAttribute('class') || '').split(' ')[0]);
  function allinea(da, a) {
    const vecchi = {}, nuovi = [...a.childNodes].map(n => [n, chiave(n)]), servono = {};
    for (const [, k] of nuovi) servono[k] = (servono[k] || 0) + 1;
    for (const n of [...da.childNodes]) { const k = chiave(n); if (servono[k]) { servono[k]--; (vecchi[k] ||= []).push(n); } else n.remove(); }
    let qui = da.firstChild;
    for (const [n, k] of nuovi) {
      const v = vecchi[k]?.shift();
      if (!v) { da.insertBefore(n, qui); continue; }
      if (v === qui) qui = qui.nextSibling; else da.insertBefore(v, qui);
      if (v.nodeType !== 1) { if (v.data !== n.data) v.data = n.data; continue; }
      for (const { name } of [...v.attributes]) if (!n.hasAttribute(name)) v.removeAttribute(name);
      for (const { name, value } of n.attributes) if (v.getAttribute(name) !== value) v.setAttribute(name, value);
      const scritto = /^(INPUT|TEXTAREA|SELECT)$/.test(n.nodeName) ? n.value : null; // va letto prima: allinea() sposta i figli di n
      allinea(v, n);
      if (scritto != null && v.value !== scritto) v.value = scritto;
    }
  }
  const scrivi = (el, html) => { const t = document.createElement('template'); t.innerHTML = html; allinea(el, t.content); };
  function mostra(el, si, html) { // l'avviso in basso: entra ed esce con la sua animazione
    if (si) { clearTimeout(el.esce); el.esce = 0; el.classList.remove('esce'); el.hidden = false; if (html != null) scrivi(el, html); }
    else if (!el.hidden && !el.esce) { el.classList.add('esce'); el.esce = setTimeout(() => { el.esce = 0; el.hidden = true; el.classList.remove('esce'); el.textContent = ''; }, 200); }
  }

  /* ---------- Pannelli ---------- */
  /* Ricetta, piatti da scorrere e fogli dal basso si muovono tutti così: `q` è quanto sono chiusi, da 0 (aperti) a 1.
     La stessa misura segue il dito, quindi un pannello si può afferrare anche mentre si sta muovendo. */
  const CURVA = 'cubic-bezier(.32,.72,0,1)', fermi = matchMedia('(prefers-reduced-motion:reduce)'), cornice = matchMedia('(min-width:600px) and (min-height:600px)'); // cornice: al computer l'app sta in un riquadro
  const PANNELLI = { ricetta: { asse: 'X', ms: 440 }, mazzo: { asse: 'Y', ms: 460 }, foglio: { asse: 'Y', ms: 420, dentro: '#dentro' } };
  let fretta = 0, presa = null, inCima = 0; // fretta: durata della prossima chiusura, quando la decide la velocità del dito
  // velocità del dito in punti al ms, sugli ultimi 100 ms: un colpo corto conta anche se il telefono manda pochi campioni
  const segna = (g, d) => { const t = performance.now(); g.orme = [...g.orme.filter(o => t - o[0] < 100), [t, d]]; };
  const lancio = g => { const t = performance.now(), l = g.orme.filter(o => t - o[0] < 100); return l.length > 1 ? (l.at(-1)[1] - l[0][1]) / Math.max(8, t - l[0][0]) : 0; };
  function posa(n, q, ms = 0) {
    const sposta = (el, prop, v) => { el.style.transition = ms && !fermi.matches ? `${prop === 'backgroundColor' ? 'background-color' : prop} ${ms}ms ${CURVA}${prop === 'transform' ? `,max-height 300ms ${CURVA}` : ''}` : 'none'; el.style[prop] = v; };
    sposta($('#' + n), 'transform', `translate${PANNELLI[n].asse}(${q * 100}%)`);
    const c = Math.max(0, Math.min(1, 1 - q)); // quanto copre
    if (n === 'foglio') {
      sposta($('#velo'), 'opacity', c);
      // con i giorni agganciati in alto Safari prende da lì il colore della fascia dell'ora: con un foglio aperto glielo dà questa striscia
      if (q === 1) { clearTimeout(inCima); $('#cima').hidden = true; } else if (!q) { clearTimeout(inCima); inCima = setTimeout(() => { $('#cima').hidden = $('#foglio').hidden; }, Math.min(ms, 100)); }
    }
    // la fascia dell'ora è lo sfondo della pagina: prende il colore di quello che copre lo schermo
    if (n !== 'ricetta' && !cornice.matches) sposta(document.body, 'backgroundColor', c ? `color-mix(in srgb,${n === 'mazzo' ? `var(--bosco) ${c * 100}%` : `#04140c ${c * 66}%`},var(--bg))` : 'var(--bg)');
    if (n === 'ricetta') sposta($('#app'), 'transform', `translateX(${(q - 1) * 28}%)`); // la pagina sotto si scosta, come in un'app
  }
  // scorrendo la ricetta, uscita la foto compare una barra dietro i pulsanti, e il nome del piatto quando il titolo è passato sotto
  function oltre() {
    const r = $('#ricetta'), corpo = r.querySelector('.corpo'); if (!corpo) return; const cima = r.getBoundingClientRect().top + 64;
    r.classList.toggle('oltre', corpo.getBoundingClientRect().top < cima); r.classList.toggle('passato', corpo.querySelector('h1').getBoundingClientRect().bottom < cima);
  }
  function pannello(n, si, html) {
    const el = $('#' + n), p = PANNELLI[n], dove = p.dentro ? $(p.dentro) : el;
    if (si) {
      const chiuso = el.hidden, alto = n === 'foglio' && !chiuso && !el.chiude ? el.offsetHeight : 0;
      el.hidden = false; if (n === 'foglio') $('#velo').hidden = false;
      scrivi(dove, html); if (chiuso || el.chiude) { dove.scrollTop = 0; if (n === 'ricetta') oltre(); } // da nascosto non avrebbe effetto
      if (chiuso || el.chiude) { cancelAnimationFrame(el.entra); el.entra = 0; clearTimeout(el.chiude); el.chiude = 0; el.style.pointerEvents = ''; if (chiuso) { posa(n, 1); el.offsetHeight; el.entra = requestAnimationFrame(() => { el.entra = requestAnimationFrame(() => { el.entra = 0; posa(n, 0, p.ms); }); }); } else posa(n, 0, p.ms); } // due fotogrammi per dipingere il contenuto prima di muoverlo
      else if (alto && !presa && !el.entra && el.offsetHeight !== alto) { posa(n, 1 - alto / el.offsetHeight); el.offsetHeight; posa(n, 0, 300); } // cambia altezza senza saltare
    } else if (!el.hidden && !el.chiude) {
      const lanciato = !!fretta, ms = fermi.matches ? 0 : fretta || p.ms * .8; fretta = 0; cancelAnimationFrame(el.entra); el.entra = 0; el.style.pointerEvents = 'none'; el.chiude = -1;
      const via = () => { el.entra = 0; posa(n, 1, ms); el.chiude = setTimeout(() => { el.chiude = 0; el.hidden = true; el.style.pointerEvents = ''; dove.textContent = ''; if (n === 'foglio') $('#velo').hidden = true; if (n !== 'ricetta') document.body.style.backgroundColor = ''; if (n === 'ricetta') $('#app').style.transform = ''; }, ms); };
      // anche in uscita si aspettano due fotogrammi: partendo mentre la pagina si ridisegna, l'inizio del movimento non si vedrebbe. Un lancio col dito prosegue subito
      if (lanciato || !ms) via(); else el.entra = requestAnimationFrame(() => { el.entra = requestAnimationFrame(via); });
    }
  }
  // il pannello segue il dito: i fogli verso il basso, la ricetta verso destra
  function prende(x, y, su) {
    const n = U.foglio ? 'foglio' : U.ric ? 'ricetta' : null, el = n && $('#' + n); if (presa || !el || el.entra || !el.contains(su) || su.closest('input,textarea,select')) return;
    const m = new DOMMatrix(getComputedStyle(el).transform), X = PANNELLI[n].asse === 'X', lungo = X ? el.offsetWidth : el.offsetHeight, da = X ? m.m41 : m.m42;
    presa = { n, X, lungo, da, d: 0, x, y, orme: [], tira: false, cima: X || ($('#dentro').scrollTop <= 0 && !(su.closest('#trovati')?.scrollTop > 0)) || !!su.closest('.maniglia') };
    if (Math.abs(da) > 1) { presa.tira = true; posa(n, da / lungo); } // era ancora in movimento: si ferma sotto il dito
  }
  function muove(x, y) { // true se il gesto è del pannello e non dello scorrimento
    const z = presa, d = z.X ? x - z.x : y - z.y, altro = Math.abs(z.X ? y - z.y : x - z.x);
    if (!z.tira) {
      if (d <= 0 || altro > d || !z.cima) { if (altro > 6 || d < 0 || !z.cima) presa = null; return false; }
      if (d < 7) return true;
      z.tira = true; z.x = x; z.y = y; segna(z, 0); return true;
    }
    segna(z, z.d = d);
    const p = z.da + d; posa(z.n, (p >= 0 ? p : z.X ? 0 : -Math.sqrt(-p) * 1.5) / z.lungo); return true;
  }
  function lascia(annullato) { // true se si stava trascinando
    const z = presa; presa = null; if (!z?.tira) return false;
    const p = Math.max(0, z.da + z.d), v = lancio(z);
    if (!annullato && (v > .4 || (p > z.lungo * .4 && v > -.2))) { fretta = Math.max(160, Math.min(360, (z.lungo - p) / Math.max(v, 1) * 1.4)); z.n === 'foglio' ? A.chiudi() : A.chiudiric(); }
    else posa(z.n, 0, 360);
    return true;
  }
  document.addEventListener('touchstart', e => { if (e.touches.length > 1) lascia(true); else prende(e.touches[0].clientX, e.touches[0].clientY, e.target); }, { passive: true });
  document.addEventListener('touchmove', e => { if (presa && muove(e.touches[0].clientX, e.touches[0].clientY) && e.cancelable) e.preventDefault(); }, { passive: false });
  document.addEventListener('touchend', e => { if (lascia() && e.cancelable) e.preventDefault(); }, { passive: false });
  document.addEventListener('touchcancel', () => lascia(true));
  /* Tastiera: iPhone, per mostrare il campo toccato, sposta tutta la pagina e porta il pannello sotto l'ora. Qui il campo si
     attiva mentre è fuori schermo, così la pagina resta ferma, e poi si alza solo il pannello (o scorre la lista).
     Il pannello continua anche dietro la tastiera: se finisse lì sopra, le frecce “campo successivo” non andrebbero sui campi tagliati fuori. */
  const vv = window.visualViewport, scrivibile = e => e?.matches?.('input:not([type=range],[type=file]),textarea') ? e : null;
  let tocco = null, tastiera = 0, ricontrolla = 0;
  const alto = () => Math.max(innerHeight, $('#tel').offsetTop + $('#tel').offsetHeight); // innerHeight si riduce mentre iPhone tiene spostata la pagina
  document.addEventListener('touchstart', e => { const t = e.touches[0]; tocco = e.touches.length === 1 && [t.clientX, t.clientY]; }, { passive: true });
  document.addEventListener('touchend', e => {
    const c = scrivibile(e.target) || scrivibile(e.target.closest('label')?.control), t = e.changedTouches[0];
    if (!T.iPhone || !c || c === document.activeElement || !tocco || Math.hypot(t.clientX - tocco[0], t.clientY - tocco[1]) > 10 || !e.cancelable) return;
    e.preventDefault(); c.style.transform = 'translateY(-2000px)'; c.focus({ preventScroll: true }); requestAnimationFrame(() => { c.style.transform = ''; if (tastiera) mostraCampo(); });
  }, { passive: false });
  // il riquadro sopra i filtri torna poco dopo l'uscita dalla ricerca: se tornasse subito, sposterebbe quello che il dito sta toccando
  let uscita = 0;
  document.addEventListener('focusin', e => { if (e.target.id === 'cerca') { clearTimeout(uscita); $('#tel').classList.add('cercando'); } });
  document.addEventListener('focusout', e => { if (e.target.id === 'cerca') uscita = setTimeout(() => $('#tel').classList.remove('cercando'), 350); });
  // le frecce sopra la tastiera saltano i campi tagliati fuori dal pannello: il precedente e il successivo devono starci già quando il campo si attiva
  document.addEventListener('focusin', e => {
    const c = scrivibile(e.target), s = T.iPhone && c?.closest('#dentro'); if (!s || c.id === 'cercaprezzo') return;
    const l = [...s.querySelectorAll('input:not([type=range],[type=file]),textarea,select')], i = l.indexOf(c), r = x => x.getBoundingClientRect(), a = r(s), mezzo = x => (r(x).top + r(x).bottom) / 2, t = c.style.transform; c.style.transform = '';
    const b = r(c), cima = b.top - 8 - a.top; c.style.transform = t;
    const min = Math.max(b.bottom + 32 - alto() + tastiera, l[i + 1] ? mezzo(l[i + 1]) + 8 - a.bottom : -1e4), max = Math.min(cima, l[i - 1] ? mezzo(l[i - 1]) - 8 - a.top : 1e4);
    const d = min > 0 ? Math.min(min, cima) : max < 0 ? Math.max(min, max) : 0; if (d) s.scrollTop += d;
    // con una freccia iPhone sposterebbe la pagina per portare il campo a metà della parte visibile: finché guarda (circa 0,1 s) glielo si fa trovare lì
    const su = tastiera && !t ? (alto() - tastiera) / 2 - mezzo(c) - 12 : 0;
    if (su < 0) { c.style.cssText = `transform:translateY(${su}px);opacity:0;pointer-events:none`; setTimeout(() => { c.style.cssText = ''; }, 120); }
    clearTimeout(ricontrolla); ricontrolla = setTimeout(() => { if (tastiera) mostraCampo(); }, 350); // iPhone, dopo, può averlo spostato di nuovo
  });
  function mostraCampo() {
    const c = scrivibile(document.activeElement), s = c?.closest('#dentro,#schermo'); if (!s || c.id === 'cercaprezzo') return; // la ricerca sta già in cima: i risultati scorrono e non vanno riportati su
    // se il campo ha il suo pulsante, si devono vedere tutti e due
    const b = c.getBoundingClientRect(), fine = (c.form?.querySelector('.primo') || c).getBoundingClientRect().bottom + (c.id === 'ncerca' ? 150 : 0), a = s.getBoundingClientRect(), sotto = Math.min(a.bottom, alto() - tastiera) - 16, su = a.top + Math.max(8, Math.min(60, (sotto - a.top - b.height) / 3)); // col telefono coricato lo spazio è poco: il margine sopra si riduce
    // sotto la ricerca degli ingredienti ci vogliono anche i risultati, ma senza spingere fuori i minuti: la freccia “campo precedente” li salterebbe
    const m = c.id === 'ncerca' && $('#nmin')?.getBoundingClientRect(), lim = m ? Math.max(0, (m.top + m.bottom) / 2 - 8 - a.top) : 1e4;
    const d = fine > sotto ? Math.min(fine - sotto, b.top - su, lim) : b.top < su - 40 ? b.top - su : 0;
    if (Math.abs(d) > 1) s.scrollBy({ top: d, behavior: fermi.matches ? 'auto' : 'smooth' });
  }
  vv?.addEventListener('resize', () => {
    const h = alto() - vv.height, ora = scrivibile(document.activeElement) && h > 120 && vv.scale === 1 ? Math.round(h) : 0; if (ora === tastiera) return;
    tastiera = ora; $('#tel').style.setProperty('--tastiera', ora + 'px'); $('#tel').classList.toggle('scrive', !!ora);
    if (ora) { if (vv.offsetTop > 0 || scrollY > 0) scrollTo(0, 0); setTimeout(mostraCampo, 320); }
  });
  // le frecce sopra la tastiera, o una tastiera esterna, spostano la pagina lo stesso: la si rimette al suo posto
  vv?.addEventListener('scroll', () => { if (vv.offsetTop > 0 && vv.scale === 1 && scrivibile(document.activeElement)) { scrollTo(0, 0); mostraCampo(); } });
  // al computer, col mouse
  document.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' && !e.button) prende(e.clientX, e.clientY, e.target); });
  document.addEventListener('pointermove', e => { if (e.pointerType === 'mouse' && presa) muove(e.clientX, e.clientY); });
  document.addEventListener('pointerup', e => { if (e.pointerType === 'mouse' && lascia()) { const no = c => { c.stopPropagation(); c.preventDefault(); }; addEventListener('click', no, { capture: true, once: true }); setTimeout(() => removeEventListener('click', no, true)); } });

  function fuoco(fn) { // ridisegna senza perdere il fuoco della tastiera
    const e = document.activeElement, k = e && (e.id ? '#' + e.id : e.dataset?.a ? `[data-a="${e.dataset.a}"]${e.dataset.v != null ? `[data-v="${CSS.escape(e.dataset.v)}"]` : ''}` : null), box = e?.closest?.('#foglio,#ricetta,#app');
    fn(); if (k && box && !document.contains(e)) box.querySelector(k)?.focus({ preventScroll: true });
  }
  const tenute = {};
  function disegna(su) {
    L.registra(S.ricette); L.varianti(S.persone);
    fuoco(() => {
      const m = $('#schermo');
      const inizio = !S.pronto || U.rivedi, c = inizio ? 'avvio' : U.tab, html = inizio ? avvio() : { settimana, ricette, spesa, noi }[U.tab]();
      if (m.className !== c) { // le altre sezioni restano pronte da parte: tornandoci le foto sono già lì
        const via = document.createDocumentFragment(); via.append(...m.childNodes); tenute[m.className] = via;
        m.className = c; if (tenute[c]) m.append(tenute[c]);
      }
      // quello che si sta guardando resta fermo anche se sopra compare o sparisce qualcosa: Safari da solo lo fa solo a metà
      const tetto = m.getBoundingClientRect().top, fermo = !su && c === 'settimana' && m.scrollTop > 0 && [...m.querySelectorAll('.di')].find(x => x.getBoundingClientRect().bottom > tetto), prima = fermo && fermo.getBoundingClientRect().top;
      scrivi(m, html);
      if (su) m.scrollTop = 0;
      else if (fermo?.isConnected) { const d = fermo.getBoundingClientRect().top - prima; if (d) m.scrollTop += d; }
      $('#barra').hidden = inizio;
      scrivi($('#barra'), [['settimana', 'Settimana'], ['ricette', 'Ricette'], ['spesa', 'Spesa'], ['noi', 'Noi due']].map(([k, n]) => `<button data-a="tab" data-v="${k}" ${U.tab === k ? 'aria-current="page"' : ''}>${ico(TAB[k] + (U.tab === k ? ':f' : ''))}<span>${n}</span></button>`).join(''));
      pannello('ricetta', U.ric, ricetta()); pannello('mazzo', U.mazzo, mazzo()); pannello('foglio', U.foglio, foglio());
      $('#timer').hidden = !C.attivi.length; scrivi($('#timer'), accesi()); $('#tel').classList.toggle('contimer', C.attivi.length > 0);
      $('#app').inert = !!(U.ric || U.foglio || U.mazzo); $('#ricetta').inert = !!U.foglio;
    });
    if (!su) segui();
    if (tastiera) requestAnimationFrame(mostraCampo);
  }
  function avviso(t, bottone) { // bottone: true = Annulla, oppure [azione, testo] per un avviso che resta, [azione, testo, valore] per uno che passa
    const a = $('#avviso'), [az, nome, val] = bottone === true ? ['annulla', 'Annulla'] : bottone || []; mostra(a, true, `<span>${esc(t)}</span>${az ? `<button data-a="${az}"${val ? ` data-v="${esc(val)}"` : ''}>${nome}</button>` : ''}`);
    clearTimeout(timer); if (!Array.isArray(bottone) || val) timer = setTimeout(() => mostra(a, false), 6000);
  }
  const apriFoglio = f => { U.foglio = f; $('#dentro').scrollTop = 0; disegna(); $('#foglio').focus({ preventScroll: true }); };
  const correggi = (id, eur) => muta(eur ? 'Prezzo aggiornato' : 'Tornato al prezzo di partenza', () => { const l = S.prezzi[S.negozio] ||= {}; if (eur) l[id] = { eur, conf: L.prezzo(S, id).conf, data: L.oggi() }; else delete l[id]; U.foglio = null; });

  /* ---------- Da un telefono all'altro ---------- */
  // cerca un invito, o una settimana mandata con le versioni di prima, in un testo e chiede conferma
  async function ricevi(testo) {
    const c = I.possibile && I.codiceIn(testo);
    if (c) {
      if (c === I.codice) { U.foglio = null; disegna(); avviso('Questo telefono è già collegato'); return true; }
      avviso("Cerco l'altro telefono…"); const x = await I.invito(c); mostra($('#avviso'), false);
      if (x.s) apriFoglio({ t: 'arrivata', s: x.s, entra: x.entra, testo }); else { U.foglio = null; disegna(); avviso(x === 'rete' ? 'Per collegare i telefoni serve la rete. Riprova tra poco.' : 'Questo invito non vale più. Fattene mandare uno nuovo.'); }
      return true;
    }
    const s = L.ripulito(await T.leggi(testo)); if (!s || !s.pronto) return false;
    apriFoglio({ t: 'arrivata', s, testo }); return true;
  }
  const dalLink = async () => { const h = location.hash; if (!/^#(s|casa)=/.test(h)) return false; history.replaceState(null, '', location.pathname); if (!await ricevi(h)) avviso('Il collegamento è incompleto. Fattelo rimandare.'); return true; };
  const muta = (t, fn) => { const p = JSON.stringify(S); fn(); salva(); prima = p; disegna(); if (t) avviso(t, true); };
  const cambiaPersona = (v, campo) => { const [k, x] = v.split(':'), l = S.persone[k][campo], n = l.indexOf(x); n < 0 ? l.push(x) : l.splice(n, 1); };
  // il pasto appena cambiato si deve vedere, non coperto dai giorni in alto o dall'avviso in basso
  const inVista = i => {
    const m = $('#schermo'), e = $(`#schermo [data-a=opz][data-v="${i}"]`)?.closest('article'); if (!e) return;
    const r = e.getBoundingClientRect(), a = m.getBoundingClientRect(); if (r.top < a.top + 84 || r.bottom > a.bottom - 170) m.scrollTop += r.top - a.top - 100;
  };
  // passaggi già fatti: restano uscendo dalla ricetta e riaprendo l'app, fino a fine giornata
  let spuntati = {}; try { const x = JSON.parse(localStorage.getItem('mangiam-passi')); if (x?.giorno === L.oggi()) spuntati = x.fatti; } catch { }
  const ricordaPassi = () => { try { localStorage.setItem('mangiam-passi', JSON.stringify({ giorno: L.oggi(), fatti: spuntati })); } catch { } };
  const vai = t => { U.scroll[U.tab] = $('#schermo').scrollTop; U.tab = t; U.rivedi = false; U.ric = U.foglio = null; veglia(); if (t !== 'ricette') U.scegli = null; $('#tel').classList.add('intero'); disegna(true); $('#schermo').scrollTop = U.scroll[t] || 0;
    requestAnimationFrame(() => requestAnimationFrame(() => $('#tel').classList.remove('intero'))); /* le schede prendono la misura vera, così si torna nello stesso punto */ try { history.replaceState(null, '', '#' + t); } catch { } };

  function metti(i, id) {
    const w = V(), s = w.slot[i];
    // se il nuovo piatto non si conserva, il pranzo del giorno dopo va cucinato a parte
    const soli = L.avanziDi(w, i).filter(() => !RIC[id].box);
    Object.assign(s, { r: id, da: null, chi: L.attivo(s) ? s.chi : [1, 1] });
    for (const j of soli) { w.slot[j].da = null; const l = L.adatte(w, j).filter(r => r.min <= 25 && r.id !== id && L.stagione(r, L.mese(w, j))), gia = new Set(w.slot.map((_, k) => k === j ? '' : L.ricettaDi(w, k)?.id)), n = l.filter(r => !gia.has(r.id)), x = (n.length ? n : l)[Math.random() * (n.length || l.length) | 0] || L.adatte(w, j)[0]; w.slot[j].r = x ? x.id : null; }
    for (const j of [i, ...soli]) L.abbina(V(), j);
    return soli.length > 0;
  }
  // dopo un cambio di gusti: contorni, colazioni e frutta non adatti si sostituiscono; i piatti si cambiano con “Sostituisci”
  const sistema = () => { if (!S.slot.length) return; L.sistema(S); if (S.prossima) L.sistema(L.dopo(S)); };
  const rifai = () => { W().slot = L.genera(V()); };
  const rifaiTutte = () => { S.slot = L.genera(S); if (S.prossima) S.prossima.slot = L.genera(L.dopo(S)); };
  // settimana che parte da oggi: quella di prima si chiude qui
  const daOggi = () => { const o = L.oggi(); if (S.slot.length) L.chiudi(S, o); S.inizio = o; S.slot = []; if (S.prossima?.inizio <= o) S.prossima = null; S.slot = L.genera(S); U.sett = 0; };
  // arrivato il suo giorno, la settimana preparata prende il posto di quella in corso
  const giro = () => { const prima = S.inizio; if (!L.avanza(S)) return false; U.sett = 0; U.foglio = U.ric = U.scegli = null; salva(); return S.inizio !== prima; };
  const cominciata = () => { const n = Object.keys(S.dispensa).length; avviso('È cominciata la settimana nuova' + (n ? `. In dispensa ${n > 1 ? `restano ${n} cose` : 'resta una cosa'}.` : '')); };

  const dopoInvio = (esito, copiata) => { if (esito === 'copiato') avviso(copiata); if (esito === 'no') avviso('Il browser non permette di copiare qui'); };

  /* ---------- Le vostre ricette ---------- */
  const portaFoto = () => N.allinea(S.ricette, () => ridisegna());
  // cambia la bozza e ridisegna la scheda; con `solo` si riscrive un pezzo solo, mentre si scrive
  const bozza = (fn, solo) => { const b = N.bozza; if (!b) return; fn(b); b.manca = ''; N.ricorda(b); if (solo) { scrivi($('#riepilogo'), N.riepilogo(b, ATTREZZI)); if (solo === 'cerca') scrivi($('#trovati'), N.elencoTrovati(b, ATTREZZI)); } else disegna(); };
  const vaiA = s => { const e = $(s); e?.focus(); e?.scrollIntoView({ block: 'center' }); };
  // la stessa cosa nella settimana in corso e in quella già preparata: idee() e metti() lavorano su quella che si guarda
  const inOgni = fn => { const qui = U.sett; for (const k of S.prossima ? [0, 1] : [0]) { U.sett = k; fn(W()); } U.sett = qui; };
  function togliRicetta(id) {
    const { [id]: _, ...altre } = S.ricette; S.ricette = altre; L.registra(altre);
    S.persone.forEach(p => { p.pref = p.pref.filter(x => x !== id); });
    inOgni(w => w.slot.forEach((s, i) => { if (s.r !== id) return; s.fisso = false; const x = (!L.passato(w, i) || L.avanziDi(w, i).some(j => !L.passato(w, j))) && idee(i)[0]; if (x) metti(i, x); else s.r = null; }));
  }

  // con “Da prendere” una cosa spuntata resta un attimo barrata, poi esce dalla lista
  const richiudi = async id => {
    const li = $(`#schermo li[data-c="${id}"],#schermo li[data-c="x${id}"]`);
    if (li && !fermi.matches) { li.style.overflow = 'hidden'; await li.animate([{ height: li.offsetHeight + 'px', minHeight: 0, opacity: 1 }, { height: 0, minHeight: 0, opacity: 0 }], { duration: 220, easing: CURVA }).finished.catch(() => { }); li.style.overflow = ''; }
    if (U.appena === id) { U.appena = null; ridisegna(); }
  };
  let andra = 0; let disfa = null; const sparisce = (id, nome, fn) => { if (U.vista !== 'da') return; const sett = U.sett; disfa = () => { if (U.sett === sett) fn(); }; clearTimeout(andra); U.appena = id; andra = setTimeout(() => richiudi(id), 450); avviso(nome + ': preso', ['rimetti', 'Rimetti', id]); };
  let fermato = null;
  // lo schermo resta acceso con una ricetta aperta o un timer che va
  const veglia = () => T.sveglio(!!U.ric || C.attivi.some(t => !t.scaduto));
  const A = {
    scrivi: () => { if (!N.bozza || N.bozza.id) N.ricorda(N.vuota()); apriFoglio({ t: 'nostra' }); },
    modifica: v => { if (N.bozza?.id !== v) N.ricorda(N.daRicetta(v, S.ricette[v])); apriFoglio({ t: 'nostra' }); },
    ntipo: v => bozza(b => { b.tipo = v; }), nper: v => bozza(b => { b.per = Math.min(12, Math.max(1, b.per + +v)); }), nbox: () => bozza(b => { b.box = !b.box; }),
    nmetti: v => { bozza(b => { b.righe.push({ i: v, q: '' }); b.cerca = ''; }); vaiA(N.unita(v) ? '#q' + v : '#ncerca'); },
    nvia: v => bozza(b => { b.righe = b.righe.filter(r => r.i !== v); }),
    nnuovo: () => { bozza(b => { b.nuovo = { nome: maiusc(b.cerca.trim()), tipo: '', all: [], rep: 7, eur: '', conf: '' }; }); $('.nuovoing')?.scrollIntoView({ block: 'nearest' }); },
    ngenere: v => bozza(b => { b.nuovo.tipo = v; b.nuovo.rep = { v: 0, l: 3, c: 3, f: 2, m: 1 }[v]; if (v === 'f' && !b.nuovo.all.includes('pesce')) b.nuovo.all.push('pesce'); if (v === 'c' && !b.nuovo.all.includes('latte')) b.nuovo.all.push('latte'); }),
    nall: v => bozza(b => { const l = b.nuovo.all, n = l.indexOf(v); n < 0 ? l.push(v) : l.splice(n, 1); }),
    nannulla: () => bozza(b => { b.nuovo = null; }),
    ncrea: () => { const i = 'i' + L.sigla(); bozza(b => { const n = b.nuovo, eur = euroScritti(n.eur); b.altri[i] = { nome: n.nome.trim(), tipo: n.tipo, all: n.all, rep: n.rep, ...(eur ? { eur, conf: Math.round(N.numero(n.conf)) || 1000, data: L.oggi() } : {}) }; L.aggiungiIngredienti(b.altri); if (!ING[i]) { delete b.altri[i]; return; } b.righe.push({ i, q: '' }); b.nuovo = null; b.cerca = ''; }); vaiA('#q' + i); },
    nbutta: () => { N.ricorda(null); A.chiudi(); },
    nelimina: () => { const { id } = N.bozza; N.ricorda(null); muta('Ricetta eliminata', () => { U.foglio = U.ric = null; togliRicetta(id); }); veglia(); portaFoto(); },
    nsalva: () => {
      const b = N.bozza, { r, errore, campo } = N.daBozza(b), id = b.id || 'm' + L.sigla();
      if (errore) { b.manca = errore; b.dove = campo; disegna(); return campo ? vaiA('#' + (/^q/.test(campo) ? campo : 'n' + campo)) : undefined; }
      N.ricorda(null);
      muta(b.id ? 'Ricetta aggiornata' : 'Ricetta aggiunta', () => {
        S.ricette = { ...S.ricette, [id]: r }; L.registra(S.ricette);
        if (!r.box) inOgni(w => w.slot.forEach((s, i) => { if (s.r === id && s.da == null && L.avanziDi(w, i).length) metti(i, id); }));
        U.foglio = null; if (!b.id) { U.ric = id; U.slot = null; U.fatti = []; $('#ricetta').scrollTop = 0; }
      });
      portaFoto();
    },
    tab: v => { if (!S.pronto) { if (!S.slot.length) daOggi(); S.pronto = true; salva(); }
      // come nelle app di iPhone: un tocco sulla sezione già aperta riporta in cima
      if (v === U.tab && !U.rivedi && !U.ric && !U.foglio && $('#schermo').scrollTop > 0) return $('#schermo').scrollTo({ top: 0, behavior: fermi.matches ? 'auto' : 'smooth' });
      vai(v); },
    inizio: () => { U.rivedi = true; U.passo = 0; U.oltre = null; U.ric = U.foglio = null; disegna(true); },
    passo: v => { U.passo = +v; if (U.passo === 5) U.oltre ||= bozzaOltre(); disegna(true); },
    crea: () => { const c = S.pronto; muta('', () => { if (U.oltre) { conOltre({ ...S, slot: [], prossima: null }, U.oltre); S.contorni = U.oltre.contorni; } daOggi(); S.pronto = true; }); vai('settimana'); U.scroll = {}; $('#schermo').scrollTop = 0; U.oltre = null; if (c) avviso('Nuova settimana pronta', true); },
    negozio: v => { S.negozio = v; salva(); disegna(); },
    dieta: v => { const [k, d] = v.split(':'); S.persone[k].dieta = d; sistema(); salva(); disegna(); },
    no: v => { cambiaPersona(v, 'no'); sistema(); salva(); disegna(); }, odia: v => { cambiaPersona(v, 'odia'); sistema(); salva(); disegna(); },
    app: v => { const [k, n] = v.split(':'); S.persone[k].app = +n; salva(); disegna(); },
    pref: v => { cambiaPersona(v, 'pref'); salva(); disegna(); },
    stile: v => { const n = S.stili.indexOf(v); n < 0 ? S.stili.push(v) : S.stili.splice(n, 1); salva(); disegna(); },
    pranzi: v => { if (S.pranzi === !!+v) return; const f = () => { S.pranzi = !!+v; if (S.pronto) rifaiTutte(); }; S.pronto ? muta('Menù rifatto con i nuovi pasti', f) : (f(), disegna()); },
    avanzi: () => { const f = () => { S.avanzi = !S.avanzi; if (S.pronto) rifaiTutte(); }; S.pronto ? muta('Menù rifatto con i nuovi pasti', f) : (f(), disegna()); },
    sett: v => { U.sett = +v; U.g = 0; disegna(true); },
    parte: v => { U.parte = v; disegna(); },
    prepara: () => { muta('', () => { S.prossima = { inizio: U.parte, slot: [], presi: {}, casa: {}, resti: {} }; S.prossima.slot = L.genera(L.dopo(S)); }); disegna(true); avviso('Pronta. La sua spesa è già nella lista.', true); },
    togliprossima: () => { muta('', () => { S.prossima = null; }); disegna(true); avviso('Settimana tolta', true); },
    rimescola: () => { const w = V(), via = w.slot.some((_, i) => L.passato(w, i)), presi = Object.keys(w.presi).length; muta(via && presi ? 'Rimescolata da adesso in poi. Le spunte restano.' : via ? 'Rimescolata da adesso in poi' : presi ? 'Rimescolata. Le spunte restano.' : 'Settimana rimescolata', rifai); },
    risparmia: () => { const w = V(), t = L.spesa(w).totale; let meglio = null, m = t; for (let k = 0; k < 3; k++) { const sl = L.genera({ ...w, budget: 0, stili: [] }, 220), x = L.spesa({ ...w, slot: sl }).totale; if (x < m) { m = x; meglio = sl; } } meglio ? muta(`Risparmiate ${euro(t - m)}`, () => { W().slot = meglio; }) : avviso('Con questi gusti non trovo di meglio. Prova ad alzare il budget.'); },
    nuovasett: () => muta('Nuova settimana pronta', () => { daOggi(); S.casa = {}; S.extra = S.extra.filter(x => !x.ok); }),
    sostituisci: () => muta('Piatti sostituiti', () => { for (const i of daSostituire(V())) { const s = W().slot[i]; if (!L.problemi(V(), i).length) continue; const id = idee(s.da != null ? s.da : i)[0]; if (id) metti(s.da != null ? s.da : i, id); else { s.r = null; s.da = null; delete s.con; } } }),
    giorno: v => { const g = $('#g' + v), m = $('#schermo'); m.scrollTo({ top: g.getBoundingClientRect().top - m.getBoundingClientRect().top + m.scrollTop - 84, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); },
    ricetta: v => { const [id, i] = v.split(':'); U.ric = id; U.slot = i ? +i : null; U.fatti = spuntati[V().inizio + ':' + v] ||= []; disegna(); $('#ricetta').focus({ preventScroll: true }); veglia(); },
    chiudiric: () => { U.ric = null; veglia(); disegna(); $('#schermo').focus({ preventScroll: true }); },
    fatto: v => { const n = U.fatti.indexOf(+v); n < 0 ? U.fatti.push(+v) : U.fatti.splice(n, 1); ricordaPassi(); disegna(); },
    porz: v => { U.porz = Math.min(8, Math.max(1, U.porz + +v)); disegna(); },
    opz: v => apriFoglio({ t: 'opz', i: +v, alt: idee(+v) }),
    altre: () => { U.foglio.visti = [...(U.foglio.visti || []), ...U.foglio.alt].slice(-12); U.foglio.alt = idee(U.foglio.i, U.foglio.visti); disegna(); },
    quando: v => apriFoglio({ t: 'quando', r: v }),
    listino: () => apriFoglio({ t: 'listino', testo: '' }), prezzo: v => apriFoglio({ t: 'prezzo', id: v }), prezzoiniziale: () => correggi(U.foglio.id, null),
    installa: () => apriFoglio({ t: 'installa' }),
    chiudi: () => { U.foglio = null; disegna(); (U.ric ? $('#ricetta') : $('#schermo')).focus({ preventScroll: true }); },
    chi: v => { const [i, k] = v.split(':'), s = W().slot[i]; s.chi[k] = s.chi[k] ? 0 : 1; L.sistema(V()); if (L.attivo(s) && U.foglio) U.foglio.alt = idee(+i); salva(); disegna(); },
    torna: v => { const w = V(), s = w.slot[v]; s.chi = [1, 1]; if (!L.ricettaDi(w, +v) || L.problemi(w, +v).length) s.da = null, s.r = idee(+v)[0] || null; L.abbina(V(), +v); L.sistema(V()); salva(); disegna(); },
    osp: v => { const [i, n] = v.split(':').map(Number), s = W().slot[i], o = Math.max(0, Math.min(L.OSPITI, (s.osp || 0) + n)); if (o) s.osp = o; else delete s.osp; salva(); disegna(); },
    scambi: v => apriFoglio({ t: 'scambia', i: +v }),
    scambia: v => { const [i, k] = v.split(':').map(Number); let soli; muta('', () => { const a = W().slot[i], b = W().slot[k], ra = a.r, rb = b.r, fa = a.fisso; a.fisso = b.fisso; b.fisso = fa; soli = metti(i, rb); soli = metti(k, ra) || soli; U.foglio = null; }); avviso(soli ? 'Scambiati. Uno non si conserva: per il pranzo dopo ho messo un altro piatto.' : 'Scambiati', true); },
    timer: v => { const [id, k, m] = v.split(':'); C.avvia(id, +k, +m, RIC[id].nome, U.slot != null ? { sett: V().inizio, slot: U.slot } : { porz: U.porz }); veglia(); disegna(); },
    timervia: v => { const t = C.togli(v); veglia(); disegna(); if (t && !t.scaduto) { fermato = t; avviso('Timer fermato', ['timerdinuovo', 'Riprendi', t.id]); } },
    timerdinuovo: () => { if (fermato) C.rimetti(fermato); fermato = null; veglia(); disegna(); },
    timerapri: v => { const t = C.attivi.find(t => t.id === v); if (!t || !RIC[t.ric]) return;
      if (U.ric === t.ric) { $(`#ricetta [data-timer="${v}"]`)?.closest('li').scrollIntoView({ block: 'center', behavior: fermi.matches ? 'auto' : 'smooth' }); return; }
      const k = [S, S.prossima].findIndex(w => w && w.inizio === t.sett && [L.ricettaDi(w, t.slot)?.id, w.slot[t.slot]?.con].includes(t.ric)); // il pasto può essere cambiato nel frattempo
      if (k >= 0) U.sett = k; if (t.porz) U.porz = t.porz; U.foglio = U.mazzo = null; U.scegli = null; A.ricetta(k < 0 ? t.ric : t.ric + ':' + t.slot); },
    contorno: v => apriFoglio({ t: 'contorno', i: +v }),
    metticontorno: v => { const [i, id] = v.split(':'); muta('', () => { W().slot[i].con = id; U.foglio = null; if (RIC[U.ric]?.contorno) { U.ric = id || null; U.fatti = id ? spuntati[`${V().inizio}:${id}:${i}`] ||= [] : []; $('#ricetta').scrollTop = 0; } }); veglia(); avviso(id ? `${RIC[id].nome}: ${nomePasto(+i)}` : 'Contorno tolto', true); },
    giornata: v => apriFoglio({ t: 'giornata', i: +v }), gtutte: () => { U.foglio.tutte = true; disegna(); },
    gcol: v => { const [k, x] = v.split(':'), s = W().slot[U.foglio.i], c = [...(s.col || [0, 0])]; c[k] = x || 0; s.col = c; salva(); disegna(); },
    gfrutta: v => { const s = W().slot[U.foglio.i], l = [...(s.fr || [])], n = l.indexOf(v); n < 0 ? l.push(v) : l.splice(n, 1); s.fr = l.slice(-3); salva(); disegna(); },
    oltre: () => { U.oltre = bozzaOltre(); apriFoglio({ t: 'oltre' }); },
    obere: v => { const [k, x] = v.split(':'), p = U.oltre.p[k]; p.b = p.b === x ? '' : x; disegna(); },
    omangia: v => { const [k, x] = v.split(':'), l = U.oltre.p[k].m, n = l.indexOf(x); n < 0 ? l.push(x) : l.splice(n, 1); disegna(); },
    ofrutta: v => { const [k, n] = v.split(':'); U.oltre.p[k].frutta = +n; disegna(); },
    ocontorni: () => { U.oltre.contorni = !U.oltre.contorni; disegna(); },
    osalva: () => { const b = U.oltre; muta('Fatto: è già tutto nella spesa', () => { conOltre(S, b); S.budget = b.budget; U.foglio = null; }); },
    fissa: () => { const s = W().slot[U.foglio.i]; s.fisso = !s.fisso; salva(); disegna(); },
    tutte: v => { U.foglio = null; vai('ricette'); U.scegli = +v; U.filtro = 'Tutte'; U.cerca = ''; disegna(true); },
    annullascelta: () => vai('settimana'),
    usa: v => { const [i, id] = v.split(':'); let solo; muta('', () => { solo = metti(+i, id); U.foglio = U.ric = U.scegli = null; }); vai('settimana'); inVista(+i); avviso(solo ? 'Fatto. Non si conserva: per il pranzo dopo ho messo un altro piatto.' : `${RIC[id].nome}: ${nomePasto(+i)}`, true); },
    filtro: v => { U.filtro = v; disegna(); },
    mazzo: v => apriMazzo(+v), chiudimazzo: () => { U.mazzo = null; disegna(); $('#schermo').focus({ preventScroll: true }); },
    si: () => decidi(true), nope: () => decidi(false),
    indietromazzo: () => { const z = U.mazzo; if (!z?.n) return; z.n--; const id = z.torna = z.l[z.n]; z.via = z.via.filter(x => x.id !== id); const l = S.persone[z.k].pref, x = l.indexOf(id); if (x >= 0) { l.splice(x, 1); salva(); } disegna(); },
    preso: v => { const w = W(), x = L.spesa(V()).voci.find(x => x.id === v); if (x?.preso) delete w.presi[v]; else if (x) { const era = w.presi[v]; w.presi[v] = Math.round(x.gia + x.compra); sparisce(v, ING[v].nome, () => { if (era) W().presi[v] = era; else delete W().presi[v]; }); } salva(); disegna(); },
    rimetti: () => { if (disfa) { disfa(); disfa = null; salva(); disegna(); } },
    gelo: v => { U.gelo = v; try { localStorage.setItem('mangiam-gelo', v); } catch { } disegna(); },
    vista: v => { U.vista = v; try { localStorage.setItem('mangiam-vista', v); } catch { } disegna(); },
    casa: v => {
      if (!W().casa[v] && !(v in L.DURA)) return muta(`${ING[v].nome}: ce l'avete`, () => { W().casa[v] = true; });
      const w = W(), si = w.casa[v] = !w.casa[v]; salva(); disegna(); if (si && v in L.DURA) avviso(`${ING[v].nome}: ce l'avete`, ['scorta', 'Quanto?', v]); },
    scorta: v => { const c = L.inDispensa(V(), v); apriFoglio({ t: 'scorta', id: v, g: c || ING[v].conf || 500, cera: !!c }); },
    scortapiu: v => { const f = U.foglio, p = passo(f.id); f.g = Math.max(1, Math.round(f.g / p + +v)) * p; disegna(); },
    scortasalva: v => muta('Dispensa aggiornata', () => { const { id, g } = U.foglio, w = W(), n = v === '0' ? 0 : Math.round(g); if (w !== S) w.resti[id] = n; else if (n) S.dispensa[id] = { g: n, data: S.inizio }; else delete S.dispensa[id]; delete w.casa[id]; U.foglio = null; }),
    extraok: v => { const x = S.extra[v]; x.ok = !x.ok; if (x.ok) sparisce(x.id, x.t, () => { const y = S.extra.find(y => y.id === x.id); if (y) y.ok = false; }); salva(); disegna(); }, extravia: v => muta('Tolto dalla lista', () => S.extra.splice(+v, 1)),
    mandalista: async () => {
      const da = daPrendere(L.spesa(V()));
      const t = D.reparti.map((n, k) => [n, da.filter(v => v.rep === k)]).filter(x => x[1].length).map(([n, l]) => `${n}\n${l.map(v => `- ${v.nome}: ${comprare(v)}`).join('\n')}`).concat(S.extra.some(x => !x.ok) ? ['Aggiunte da noi\n' + S.extra.filter(x => !x.ok).map(x => '- ' + x.t).join('\n')] : []).join('\n\n');
      dopoInvio(await T.manda(t), 'Lista copiata: incollala in un messaggio o nelle Note');
    },
    collega: async () => { avviso('Preparo il collegamento…'); const ok = await I.crea(); mostra($('#avviso'), false); ok ? apriFoglio({ t: 'invito' }) : avviso('Per collegare i telefoni serve la rete. Riprova tra poco.'); },
    invito: () => apriFoglio({ t: 'invito' }), scollega: () => apriFoglio({ t: 'scollega' }),
    mandainvito: async () => { const e = await T.manda('Collega Mangiam al mio telefono. Copia questo messaggio, apri l\'app e tocca “Ho un invito” in “Noi due”.\n' + I.link()); if (e !== 'annullato' && e !== 'no') A.chiudi(); dopoInvio(e, 'Invito copiato: incollalo in un messaggio'); },
    scollegato: () => { I.scollega(); A.chiudi(); avviso('Telefono scollegato'); },
    incolla: async () => { const t = await T.appunti(); if (!t || !await ricevi(t)) apriFoglio({ t: 'incolla' }); },
    ricopia: async () => dopoInvio(await T.copia(U.foglio.testo), 'Copiata. Ora apri Mangiam dalla schermata Home'),
    accetta: () => { const { s, entra } = U.foglio;
      if (entra) { S = L.conta(s); prima = null; U.foglio = U.ric = U.scegli = U.mazzo = null; scriviStato(); entra(); vai('settimana'); avviso('Telefoni collegati'); return; }
      muta('', () => { S = L.conta({ ...s, ricette: { ...S.ricette, ...s.ricette }, dispensa: S.dispensa, storico: S.storico, prossima: S.prossima }); L.avanza(S); U.sett = 0; U.foglio = U.ric = U.scegli = null; }); vai('settimana'); avviso('Settimana ricevuta', true); },
    aggiorna: () => T.aggiorna(),
    annulla: () => { if (prima) { S = JSON.parse(prima); salva(); if (U.ric && !S.ricette?.[U.ric] && /^m/.test(U.ric) && RIC[U.ric]?.mia) U.ric = null; disegna(); portaFoto(); } mostra($('#avviso'), false); }
  };

  // il secondo di due tocchi veloci nello stesso punto finirebbe su quello che c'è sotto il pannello appena chiuso
  let chiuso = null;
  document.addEventListener('click', e => {
    if (chiuso && e.timeStamp - chiuso.t < 450 && Math.hypot(e.clientX - chiuso.x, e.clientY - chiuso.y) < 30) { e.stopPropagation(); e.preventDefault(); return; }
    const aperti = () => +!!U.foglio + +!!U.ric + +!!U.mazzo, n = aperti(); chiuso = null;
    if (n && e.detail) setTimeout(() => { if (aperti() < n) chiuso = { t: e.timeStamp, x: e.clientX, y: e.clientY }; });
  }, true);
  document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && ((!U.foglio && b.closest('#foglio')) || (!U.ric && b.closest('#ricetta')))) return; /* un secondo tocco mentre si sta chiudendo */ if (b && !['annulla', 'aggiorna'].includes(b.dataset.a)) mostra($('#avviso'), false); if (b) A[b.dataset.a]?.(b.dataset.v); });
  document.addEventListener('input', e => {
    const { i, v } = e.target.dataset || {};
    if (i === 'nome') { S.persone[v].nome = e.target.value.trim() || 'Persona ' + (+v + 1); salva(); }
    if (i === 'budget') { const b = +e.target.value, bozza = U.foglio?.t === 'oltre'; (bozza ? U.oltre : S).budget = b; e.target.closest('.budget').querySelector('output').textContent = b + ' €'; e.target.style = pieno(b); if (!bozza) salva(); }
    if (i === 'nuova') U.nuova = e.target.value;
    if (i === 'pagato') { U.foglio.testo = e.target.value; $('#correggi .primo').disabled = !euroScritti(U.foglio.testo); }
    if (i === 'ricevuta') { const f = U.foglio; f.testo = e.target.value; if (f.testo.trim()) ricevi(f.testo).then(ok => { if (!ok && U.foglio === f && !f.male) { f.male = true; disegna(); } }); }
    const campo = { nnome: 'nome', nmin: 'min', npassi: 'passi', ncerca: 'cerca' }[i], nuovo = { ninome: 'nome', neur: 'eur', nconf: 'conf' }[i];
    if (campo || i === 'ndose') $('.male[role=alert]')?.remove();
    if (campo) bozza(b => { b[campo] = e.target.value; }, i === 'ncerca' ? 'cerca' : 'riepilogo');
    if (nuovo) { bozza(b => { b.nuovo[nuovo] = e.target.value; }, 'riepilogo'); $('[data-a=ncrea]').disabled = !(N.bozza.nuovo.nome.trim() && N.bozza.nuovo.tipo); }
    if (i === 'ndose') bozza(b => { b.righe.find(r => r.i === v).q = e.target.value; }, 'riepilogo');
    if (i === 'cercaprezzo') { U.foglio.testo = e.target.value; scrivi($('#listino'), listino(U.foglio.testo)); }
    if (i === 'cerca') { U.cerca = e.target.value; scrivi($('#elenco'), elenco()); }
  });
  document.addEventListener('change', e => { const { i, v } = e.target.dataset || {}; 
    if (i === 'nome') { // senza ridisegnare: si perderebbe il tocco sul campo successivo
      const t = $(`.scheda[data-k="${v}"] summary`), n = S.persone[v].nome; if (t) { t.querySelector('b').textContent = n; t.querySelector('.iniz').textContent = n[0].toUpperCase(); }
    }
    if (i === 'nrep') bozza(b => { b.nuovo.rep = +e.target.value; });
    if (i === 'nfoto' && e.target.files[0]) { const f = e.target.files[0]; e.target.value = ''; N.prepara(f).then(n => bozza(b => { b.foto = n; }), () => avviso('Questa foto non si apre. Prova con un\'altra.')); }
    if (i === 'odia' && e.target.value) A.odia(v + ':' + e.target.value);
    if (i === 'scorta' && e.target.value) A.scorta(e.target.value);
  });
  // cambiando tema con Safari aperto, la zona sotto la sua barra riprende il colore solo se la striscia sparisce e torna
  matchMedia('(prefers-color-scheme:dark)').addEventListener('change', () => { const f = $('#fondo'); f.style.display = 'none'; setTimeout(() => { f.style.display = ''; }, 120); });
  // un pulsante si abbassa solo se il dito resta fermo: chi scorre la pagina non deve vedere le card muoversi
  let preme = 0, premuto = null;
  const alza = () => { clearTimeout(preme); premuto?.classList.remove('premuto'); premuto = null; };
  document.addEventListener('pointerdown', e => { alza(); const b = e.target.closest('button,summary'); if (b && !b.disabled) preme = setTimeout(() => { premuto = b.matches('.apri') ? b.parentElement : b; premuto.classList.add('premuto'); }, 70); });
  for (const t of ['pointerup', 'pointercancel']) document.addEventListener(t, alza);
  // trascinare la carta del mazzo
  let tira = null;
  document.addEventListener('pointerdown', e => { const c = e.target.closest('#attuale'); if (c && !tira) { tira = { c, x: e.clientX, d: 0, orme: [[performance.now(), 0]] }; c.setPointerCapture(e.pointerId); c.classList.add('presa'); } });
  document.addEventListener('pointermove', e => { if (!tira) return; const d = e.clientX - tira.x, s = tira.c.style; segna(tira, tira.d = d); s.setProperty('--x', d + 'px'); s.setProperty('--giro', d / 18 + 'deg'); s.setProperty('--si', Math.max(0, Math.min(1, d / 90))); s.setProperty('--no', Math.max(0, Math.min(1, -d / 90))); });
  for (const t of ['pointerup', 'pointercancel']) document.addEventListener(t, () => { if (!tira) return; const { c, d } = tira, v = lancio(tira), colpo = Math.abs(v) > .35 && Math.abs(d) > 24 && v * d > 0; tira = null; c.classList.remove('presa', 'torna'); if (t === 'pointerup' && (Math.abs(d) > 90 || colpo)) decidi(d > 0); else for (const v of ['--x', '--giro', '--si', '--no']) c.style.removeProperty(v); });
  document.addEventListener('submit', e => { e.preventDefault(); if (e.target.id === 'correggi') { const eur = euroScritti(U.foglio.testo); if (eur) correggi(U.foglio.id, eur); return; } const t = U.nuova.trim(); if (t) { S.extra.push({ id: L.sigla(), t, ok: false }); salva(); U.nuova = ''; disegna(); $('#nuova').focus({ preventScroll: true }); } });
  document.addEventListener('toggle', e => { if (e.target.dataset?.k) U['p' + e.target.dataset.k] = e.target.open; }, true);
  document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input') && !e.target.form && e.target.id !== 'ncerca') e.target.blur(); if (e.key === 'Enter' && e.target.id === 'ncerca') { e.preventDefault(); const x = N.trova(N.bozza)[0]; if (x) A.nmetti(x); return; } if (e.key === 'Escape') U.foglio ? A.chiudi() : U.mazzo ? A.chiudimazzo() : U.ric && A.chiudiric(); if (U.mazzo && e.key === 'ArrowRight') A.si(); if (U.mazzo && e.key === 'ArrowLeft') A.nope(); });
  function segui() { // evidenzia il giorno che si sta guardando
    if (U.tab !== 'settimana' || !S.pronto || U.rivedi) return;
    const m = $('#schermo'), y = m.getBoundingClientRect().top + 130; let g = 0;
    m.querySelectorAll('.di').forEach((s, d) => { if (s.getBoundingClientRect().top <= y) g = d; });
    if (m.scrollTop + m.clientHeight >= m.scrollHeight - 4) g = 6;
    if (g !== U.g) { U.g = g; m.querySelectorAll('.giorni button').forEach((b, d) => b.setAttribute('aria-current', d === g)); }
  }
  $('#schermo').addEventListener('scroll', segui, { passive: true }); $('#ricetta').addEventListener('scroll', oltre, { passive: true });
  addEventListener('hashchange', async () => { if (await dalLink()) return; const h = location.hash.slice(1); if (S.pronto && h !== U.tab && ['settimana', 'ricette', 'spesa', 'noi'].includes(h)) vai(h); });

  // tornando nell'app dopo ore: “oggi” e “stasera” vanno ricalcolati
  const adesso = () => L.oggi() + new Date().getHours(); let visto = adesso();
  document.addEventListener('visibilitychange', () => { if (document.visibilityState !== 'visible') return; if (visto !== adesso()) { visto = adesso(); const nuova = giro(); disegna(); if (nuova) cominciata(); } });

  const h = location.hash.slice(1); if (S.pronto && ['ricette', 'spesa', 'noi'].includes(h)) U.tab = h;
  const nuova = giro(); disegna(true); if (nuova) cominciata(); dalLink();
  // novità dall'altro telefono: aspettano se qui si sta scrivendo un nome o trascinando qualcosa
  let tiene = false, daDisegnare = 0;
  for (const [t, v] of [['pointerdown', true], ['pointerup', false], ['pointercancel', false]]) document.addEventListener(t, () => { tiene = v; }, true);
  const ridisegna = () => { clearTimeout(daDisegnare); if (tiene || document.activeElement?.matches('[data-i=nome]')) daDisegnare = setTimeout(ridisegna, 300); else disegna(); };
  I.avvia({
    leggi: () => S,
    cambia: (s, nuove, perso) => {
      if (prima) { const p = I.stato(I.con(I.voci(JSON.parse(prima)), nuove)); if (p) prima = JSON.stringify(p); } // “Annulla” toglie solo quello che si è fatto qui
      S = L.conta(s); if (L.avanza(S)) { U.sett = 0; U.foglio = U.ric = null; } scriviStato(); ridisegna(); I.salvato(); if (Object.keys(nuove).some(k => k.startsWith('ricette/'))) portaFoto();
      if (perso) avviso("Il menù era già cambiato sull'altro telefono: ho tenuto quello.");
    },
    segnala: s => { ridisegna(); if (s === 'diretta') portaFoto(); }
  });
  portaFoto(); C.comincia(() => { veglia(); ridisegna(); }); veglia();
  T.avvia(() => avviso("C'è una versione nuova", ['aggiorna', 'Aggiorna']));
}
