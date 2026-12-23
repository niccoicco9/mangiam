/* Interfaccia: disegna le schermate a partire dallo stato S e gestisce i tocchi. */
{
  const L = window.Logica, P = window.Piatti, T = window.Telefono, { D, ING, RIC, STILI } = L;
  const $ = s => document.querySelector(s);
  const CHIAVE = 'mangiam-v1';
  const esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const euro = n => n.toLocaleString('it-IT', { style: 'currency', currency: 'EUR' });
  const diff = n => Math.abs(n) < 0.05 ? 'stessa spesa' : (n > 0 ? '+' : '−') + ' ' + euro(Math.abs(n));
  const giornoLungo = d => L.data(d).toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' });
  const maiusc = t => t[0].toUpperCase() + t.slice(1);
  const giorno = (d, o) => L.data(S.inizio, d).toLocaleDateString('it-IT', o);
  const peso = g => g >= 1000 ? (g / 1000).toLocaleString('it-IT', { maximumFractionDigits: 2 }) + '\u00a0kg' : Math.round(g) + '\u00a0g';
  const mezzi = n => { const v = Math.max(0.5, Math.round(n * 2) / 2), i = Math.floor(v); return (i || '') + (v > i ? '½' : ''); };
  const quanto = (id, g) => { const x = ING[id]; return x.q || (x.pz ? mezzi(g / x.pz) : peso(g < 20 ? g : Math.round(g / 5) * 5)); };
  const icone = {
    settimana: '<rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    ricette: '<path d="M12 6.5C10 5 7 4.5 4 5v13.500c3-.5 6 0 8 1.500 2-1.500 5-2 8-1.500V5c-3-.5-6 0-8 1.500zM12 6.500V20"/>',
    spesa: '<path d="M4 9h16l-1.600 9.500a2 2 0 0 1-2 1.500H7.600a2 2 0 0 1-2-1.500zM8.500 9l2-5M15.500 9l-2-5M10 13v3.500M14 13v3.500"/>',
    noi: '<circle cx="8.500" cy="8.500" r="3.500"/><circle cx="16.500" cy="9.500" r="2.800"/><path d="M2.500 19.500c0-3.500 2.500-5.500 6-5.500s6 2 6 5.500M16.500 14.500c3 0 5 1.700 5 5"/>',
    cambia: '<path d="M4 9h14l-3.500-3.500M20 15H6l3.500 3.500"/>', orologio: '<circle cx="12" cy="12" r="8.500"/><path d="M12 7.500V12l3 2"/>',
    chiuso: '<rect x="5" y="10.500" width="14" height="9.500" rx="2.500"/><path d="M8 10.500V8a4 4 0 0 1 8 0v2.500"/>', aperto: '<rect x="5" y="10.500" width="14" height="9.500" rx="2.500"/><path d="M8 10.500V8a4 4 0 0 1 7.500-2"/>',
    cuore: '<path d="M12 20S4 15 4 9.300A4.300 4.300 0 0 1 12 7a4.300 4.300 0 0 1 8 2.300C20 15 12 20 12 20z"/>', ok: '<path d="M5 12.500l4.500 4.500L19 7.500"/>', piu: '<path d="M12 5v14M5 12h14"/>', meno: '<path d="M5 12h14"/>',
    indietro: '<path d="M15 5l-7 7 7 7"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', altro: '<circle cx="5.500" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="18.500" cy="12" r="1"/>', cerca: '<circle cx="10.500" cy="10.500" r="6"/><path d="M15 15l5 5"/>', manda: '<path d="M12 15V4M8 7.500L12 3.500l4 4M7 11H6a2 2 0 0 0-2 2v5.500a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V13a2 2 0 0 0-2-2h-1"/>', incolla: '<rect x="5" y="5" width="14" height="16" rx="2.500"/><path d="M9 5a3 3 0 0 1 6 0v1.500H9zM12 10.500v6M9.500 14l2.500 2.500 2.500-2.500"/>', casa: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8.500v7M8.500 12h7"/>', box: '<path d="M4 10h16v7a2.500 2.500 0 0 1-2.500 2.500h-11A2.500 2.500 0 0 1 4 17zM3 7h18v3H3zM10 7V5h4v2"/>'
  };
  const ico = n => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${icone[n]}</svg>`;

  let S = L.nuovo(), prima = null, timer = 0;
  try {
    const testo = localStorage.getItem(CHIAVE), letto = testo && L.ripulito(JSON.parse(testo));
    if (letto) S = letto; else if (testo) localStorage.setItem(CHIAVE + '-vecchio', testo); // non si legge più: si mette da parte, non si perde
  } catch { }
  // stato della sola interfaccia
  let U = { tab: 'settimana', passo: 0, g: 0, ric: null, slot: null, foglio: null, fatti: [], porz: 2, nuova: '', cerca: '', filtro: 'Tutte', scegli: null, scroll: {} };
  const salva = () => { try { localStorage.setItem(CHIAVE, JSON.stringify(S)); } catch { } };

  const chip = (a, v, t, on, extra = '') => `<button class="chip" data-a="${a}" data-v="${esc(v)}" aria-pressed="${!!on}" ${extra}>${t}</button>`;
  const inter = (a, t, sotto, on) => `<button class="riga inter" role="switch" aria-checked="${!!on}" data-a="${a}"><span><b>${t}</b><small>${sotto}</small></span><i></i></button>`;
  const nomi = i => S.persone.filter((_, k) => S.slot[i].chi[k]).map(p => esc(p.nome)).join(' e ');
  const cuori = r => S.persone.filter(p => p.pref.includes(r.id)).map(p => esc(p.nome)).join(' e ');
  const nomePasto = i => `${giorno(S.slot[i].d, { weekday: 'long' })} a ${S.slot[i].m}`;

  /* ---------- Primo avvio ---------- */
  const persona = (p, k) => `<fieldset class="persona"><legend class="sr">${esc(p.nome)}</legend>
      <label class="campo" for="nome${k}">Nome<input id="nome${k}" data-i="nome" data-v="${k}" value="${/^Persona \d$/.test(p.nome) ? '' : esc(p.nome)}" placeholder="${k ? 'E il secondo?' : 'Come ti chiami?'}" maxlength="18" autocomplete="off"></label>
      <h4>Mangia</h4><div class="chips">${['tutto', 'pescetariano', 'vegetariano', 'vegano'].map(d => chip('dieta', k + ':' + d, { tutto: 'Di tutto', pescetariano: 'Pesce, no carne', vegetariano: 'Vegetariano', vegano: 'Vegano' }[d], p.dieta === d)).join('')}</div>
      <h4>Allergie e intolleranze</h4><div class="chips">${Object.entries(D.allergeni).map(([a, n]) => chip('no', k + ':' + a, n, p.no.includes(a))).join('')}</div>
      <h4>Non vuole nel piatto</h4><div class="chips">${p.odia.map(o => chip('odia', k + ':' + o, esc(ING[o].nome) + ico('x'), true, `aria-label="Togli ${esc(ING[o].nome)}"`)).join('')}
        <select id="odia${k}" data-i="odia" data-v="${k}" aria-label="Aggiungi un ingrediente che ${esc(p.nome)} non vuole"><option value="">Aggiungi ingrediente</option>${Object.entries(ING).filter(([i, x]) => (!x.base || i === 'capperi') && !p.odia.includes(i)).sort((a, b) => a[1].nome.localeCompare(b[1].nome, 'it')).map(([i, x]) => `<option value="${i}">${x.nome}</option>`).join('')}</select></div>
      <h4>Porzione</h4><div class="seg">${[[.8, 'Leggera'], [1, 'Normale'], [1.25, 'Abbondante']].map(([v, n]) => `<button data-a="app" data-v="${k}:${v}" aria-pressed="${p.app === v}">${n}</button>`).join('')}</div></fieldset>`;
  const negozi = () => `<div class="negozi">${D.negozi.map(n => `<button data-a="negozio" data-v="${n.id}" aria-pressed="${S.negozio === n.id}"><b>${n.nome}</b><small>${n.indice < .85 ? 'prezzi bassi' : 'prezzi medi'}</small></button>`).join('')}</div>`;
  const budget = () => `<div class="budget"><output id="valbudget" for="budget">${S.budget} €</output><small>a settimana, per tutti e due</small><input type="range" id="budget" data-i="budget" min="30" max="150" step="5" value="${S.budget}" aria-label="Budget settimanale in euro"></div>`;
  const pasti = () => `<div class="seg">${[[1, 'Pranzi e cene'], [0, 'Solo cene']].map(([v, n]) => `<button data-a="pranzi" data-v="${v}" aria-pressed="${S.pranzi === !!v}">${n}</button>`).join('')}</div>${S.pranzi ? inter('avanzi', 'Pranzo con gli avanzi', 'Nei giorni feriali: cucinate la sera e il pranzo del giorno dopo è pronto', S.avanzi) : ''}`;
  const stili = () => `<div class="chips">${Object.entries(STILI).map(([k, n]) => chip('stile', k, n, S.stili.includes(k))).join('')}</div>`;

  function avvio() {
    if (!U.passo) return `<div class="benvenuto">${P.tavola(RIC.pomodoro, RIC.pestopatate)}<div class="testo"><h1>Mangiam</h1><p>Dite dove fate la spesa e quanto volete spendere. Al resto della settimana penso io.</p>${T.daInstallare ? '<button class="primo" data-a="installa">Mettila sulla schermata Home</button><button class="testuale" data-a="passo" data-v="1">Usala qui nel browser</button>' : '<button class="primo" data-a="passo" data-v="1">Cominciamo</button><button class="testuale" data-a="incolla">Ho ricevuto una settimana</button>'}</div></div>`;
    const c = [null,
      ['Dove fate la spesa?', 'Serve a stimare il conto finale.', negozi()],
      ['Quanto volete spendere?', 'Il menù cerca di stare sotto questa cifra.', budget() + '<h3>Quali pasti?</h3>' + pasti()],
      ['Chi mangia?', 'Potete avere gusti diversi: ogni piatto deve andare bene a chi lo mangia.', S.persone.map(persona).join('')],
      ['Che settimana vi va?', 'Scegliete anche più di uno stile, oppure nessuno.', stili()]][U.passo];
    return `<div class="passi"><header><button class="tondo" data-a="passo" data-v="${U.passo - 1}" aria-label="Indietro">${ico('indietro')}</button><div class="avanza" role="img" aria-label="Passo ${U.passo} di 4">${[1, 2, 3, 4].map(i => `<i class="${i <= U.passo ? 'on' : ''}"></i>`).join('')}</div></header><h2>${c[0]}</h2><p>${c[1]}</p>${c[2]}</div><footer class="piede"><button class="primo" ${U.passo < 4 ? `data-a="passo" data-v="${U.passo + 1}">Avanti` : 'data-a="crea">Prepara la settimana'}</button></footer>`;
  }

  /* ---------- Settimana ---------- */
  function carta(i) {
    const s = S.slot[i]; if (s.spento) return '';
    const m = maiusc(s.m), r = L.ricettaDi(S, i);
    if (!L.attivo(s)) return `<article class="pasto fuori"><p><small>${m}</small><b>Niente da cucinare</b></p><button class="chip" data-a="torna" data-v="${i}">Mangiamo a casa</button></article>`;
    if (!r) return `<article class="pasto fuori"><p><small>${m}</small><b>Nessuna ricetta va bene per entrambi</b></p><button class="chip" data-a="opz" data-v="${i}">Scegli</button></article>`;
    const pr = L.problemi(S, i), av = s.da != null, cena = av && L.attivo(S.slot[s.da]), extra = !av && L.avanziDi(S, i).length;
    const uno = s.chi.filter(Boolean).length === 1;
    return `<article class="pasto"><button class="apri" data-a="ricetta" data-v="${r.id}:${i}">${P.svg(r)}<span><small>${m}${uno ? ', solo ' + nomi(i) : ''}</small><b>${r.nome}</b>
      ${pr.length ? `<em class="male">${pr.map(([p, t]) => `${esc(p.nome)}: ${t}`).join(', ')}</em>` : av ? `<em class="box">${ico('box')}${cena ? 'Avanzi di ieri sera' : 'Da preparare la sera prima'}</em>` : `<em>${ico('orologio')}${r.min} min · ${Math.round(r.n.kcal)} kcal${extra ? ' · doppia dose' : ''}</em>`}</span></button>
      <button class="tondo" data-a="opz" data-v="${i}" aria-label="Opzioni per ${nomePasto(i)}">${ico(s.fisso ? 'chiuso' : 'altro')}</button></article>`;
  }
  function settimana() {
    const sp = L.spesa(S), oltre = sp.totale - S.budget, fine = L.iso(L.data(S.inizio, 6)), scaduta = L.oggi() > fine;
    const passati = Math.round((L.data(L.oggi()) - L.data(S.inizio)) / 864e5), oggi = passati >= 0 && passati < 7 ? passati : 0;
    const ora = new Date().getHours(), cand = S.slot.map((_, i) => i).filter(i => S.slot[i].d >= oggi && !(S.slot[i].d === oggi && S.slot[i].m === 'pranzo' && ora >= 15) && L.attivo(S.slot[i]) && L.ricettaDi(S, i)), e = cand[0], re = e != null && L.ricettaDi(S, e);
    const rotti = S.slot.some((_, i) => L.problemi(S, i).length);
    const quando = e == null ? '' : S.slot[e].d === oggi ? (S.slot[e].m === 'cena' ? 'Stasera' : 'Oggi a pranzo') : maiusc(nomePasto(e));
    return `<header class="testata"><div class="su"><p>${giorno(0, { day: 'numeric', month: 'long' })} – ${giorno(6, { day: 'numeric', month: 'long' })}</p><button class="chip giallo" data-a="rimescola">${ico('cambia')}Rimescola</button></div>
      ${re ? `<button class="eroe" data-a="ricetta" data-v="${re.id}:${e}"><span><small>${quando}</small><strong>${re.nome}</strong><em>${ico('orologio')}${S.slot[e].da != null ? 'già pronto' : re.min + ' min'}</em></span>${P.svg(re)}</button>` : '<h1 class="vuoto">Nessun pasto in casa</h1>'}</header>
      <section class="conto"><div><b>${euro(sp.totale)}</b><span>di ${S.budget} € al ${S.negozio === 'altro' ? 'supermercato' : esc(L.negozio(S).nome)}</span></div><div class="barra ${oltre > 0 ? 'oltre' : ''}"><i style="width:${Math.min(100, sp.totale / S.budget * 100)}%"></i></div><small>${oltre > 0 ? `${euro(oltre)} oltre il budget` : `Restano ${euro(-oltre)}`}. Conto indicativo, a confezioni intere.</small>
      ${oltre > 0 ? '<button class="chip" data-a="risparmia">Trova una settimana più economica</button>' : ''}</section>
      ${scaduta ? '<section class="nota"><p>Questa settimana è finita.</p><button class="chip" data-a="nuovasett">Preparane una da oggi</button></section>' : ''}
      ${rotti ? '<section class="nota"><p>Qualche piatto non va più bene per voi.</p><button class="chip" data-a="sostituisci">Sostituisci</button></section>' : ''}
      <nav class="giorni" aria-label="Giorni">${[0, 1, 2, 3, 4, 5, 6].map(d => `<button data-a="giorno" data-v="${d}" aria-current="${U.g === d}"><small>${giorno(d, { weekday: 'short' })}</small><b>${giorno(d, { day: 'numeric' })}</b></button>`).join('')}</nav>
      <div class="lista">${[0, 1, 2, 3, 4, 5, 6].map(d => `<section class="di" id="g${d}"><h2>${maiusc(giorno(d, { weekday: 'long' }))}${d === passati ? ' <span>oggi</span>' : ''}</h2>${carta(d * 2)}${carta(d * 2 + 1)}</section>`).join('')}</div>`;
  }

  /* ---------- Ricette ---------- */
  const FILTRI = ['Tutte', 'Preferite', 'Carne', 'Pesce', 'Vegetariani', ...Object.values(STILI)];
  function elenco() {
    const t = U.cerca.trim().toLowerCase(), chiave = Object.keys(STILI).find(k => STILI[k] === U.filtro);
    const l = D.ricette.filter(r => (U.filtro === 'Tutte' || r.gruppo === U.filtro || r.stili.includes(chiave) || (U.filtro === 'Preferite' && cuori(r))) && (!t || r.nome.toLowerCase().includes(t) || Object.keys(r.ing).some(i => ING[i].nome.toLowerCase().includes(t))));
    return l.length ? l.map(r => { const no = S.persone.map(p => [p, L.motivo(r, p)]).filter(x => x[1]); return `<button class="ric" data-a="ricetta" data-v="${r.id}">${P.svg(r)}<b>${r.nome}</b><small>${no.length ? `<span class="male">${no.map(([p, m]) => `${esc(p.nome)}: ${m}`).join(', ')}</span>` : `${r.min} min · ${euro(L.costo(S, r))} a testa`}</small>${cuori(r) ? `<i class="cuore" title="Piace a ${cuori(r)}">${ico('cuore')}</i>` : ''}</button>`; }).join('') : `<p class="niente">${U.filtro === 'Preferite' && !t ? 'Ancora nessuna. Apri una ricetta e tocca il cuore.' : 'Nessuna ricetta trovata. Prova con un ingrediente, per esempio “zucca”.'}</p>`;
  }
  const ricette = () => `<header class="titolo"><h1>${U.scegli != null ? 'Scegli per ' + nomePasto(U.scegli) : 'Ricette'}</h1>${U.scegli != null ? '<button class="chip" data-a="annullascelta">Annulla</button>' : ''}</header>
    <label class="cerca" for="cerca">${ico('cerca')}<input id="cerca" data-i="cerca" type="search" placeholder="Piatto o ingrediente" value="${esc(U.cerca)}" aria-label="Cerca un piatto o un ingrediente" autocomplete="off"></label>
    <div class="chips scorri">${FILTRI.map(f => chip('filtro', f, f, U.filtro === f)).join('')}</div><div class="griglia" id="elenco">${elenco()}</div>`;

  /* ---------- Spesa ---------- */
  const comprare = v => v.conf ? (v.formato ? (v.conf > 1 ? v.conf + ' × ' : '') + v.formato : `${v.conf} × ${peso(v.taglia)}`) : v.pezzi ? `${v.pezzi} pz` : peso(v.compra);
  function spesa() {
    const sp = L.spesa(S), da = sp.voci.filter(v => !v.casa), casa = sp.voci.filter(v => v.casa), presi = da.filter(v => S.presi[v.id]).length + S.extra.filter(x => x.ok).length, tot = da.length + S.extra.length;
    const riga = v => { const av = v.compra - v.g; return `<li class="${S.presi[v.id] ? 'preso' : ''}"><button class="spunta" role="checkbox" aria-checked="${!!S.presi[v.id]}" data-a="preso" data-v="${v.id}"><i>${ico('ok')}</i><span><b>${v.nome}</b><small>${comprare(v)}${v.nota ? ', ' + v.nota : ''}${v.conf && av > v.compra * .15 ? ` · avanzano ${peso(Math.round(av / 5) * 5)}` : ''}</small></span></button><button class="prezzo" data-a="prezzo" data-v="${v.id}" aria-label="${v.nome}, ${v.stima ? 'circa ' : ''}${euro(v.eur)}: da dove viene il prezzo">${v.stima ? '~ ' : ''}${euro(v.eur)}</button><button class="chip" data-a="casa" data-v="${v.id}" aria-label="${v.nome}: ce l'abbiamo già in casa">In casa</button></li>`; };
    return `<header class="titolo"><h1>Spesa</h1><button class="chip" data-a="mandalista">${ico('manda')}Manda lista</button></header>
      <section class="conto"><div><b>${euro(sp.totale)}</b><span>${presi} di ${tot} nel carrello</span></div><div class="barra"><i style="width:${tot ? presi / tot * 100 : 0}%"></i></div><small>A confezioni intere. Il segno ~ indica un prezzo stimato. Tocca un prezzo per vedere da dove viene o correggerlo.</small></section>
      ${D.reparti.map((n, k) => { const l = da.filter(v => v.rep === k); return l.length ? `<section class="reparto"><h2>${n}</h2><ul>${l.map(riga).join('')}</ul></section>` : ''; }).join('')}
      <section class="reparto"><h2>Aggiunte da voi</h2><ul>${S.extra.map((x, i) => `<li class="${x.ok ? 'preso' : ''}"><button class="spunta" role="checkbox" aria-checked="${!!x.ok}" data-a="extraok" data-v="${i}"><i>${ico('ok')}</i><span><b>${esc(x.t)}</b></span></button><button class="tondo" data-a="extravia" data-v="${i}" aria-label="Togli ${esc(x.t)}">${ico('x')}</button></li>`).join('')}</ul>
      <form id="aggiungi"><input id="nuova" data-i="nuova" value="${esc(U.nuova)}" enterkeyhint="done" placeholder="Caffè, detersivo…" aria-label="Aggiungi alla lista" maxlength="60" autocomplete="off"><button class="tondo pieno" aria-label="Aggiungi">${ico('piu')}</button></form></section>
      ${casa.length ? `<section class="reparto"><h2>Ce l'avete già</h2><div class="chips">${casa.map(v => chip('casa', v.id, v.nome + ico('x'), true, `aria-label="Rimetti ${v.nome} in lista"`)).join('')}</div></section>` : ''}
      ${sp.base.length ? `<section class="reparto"><h2>Controllate in dispensa</h2><p>${sp.base.map(b => b.nome.toLowerCase()).join(', ').replace(/^./, c => c.toUpperCase())}. Non sono nel conto.</p></section>` : ''}`;
  }

  /* ---------- Noi due ---------- */
  const noi = () => `<header class="titolo"><h1>Noi due</h1></header>
    ${S.persone.map((p, k) => `<details class="scheda" data-k="${k}" ${U['p' + k] ? 'open' : ''}><summary><span class="iniz n${k}">${esc((p.nome.trim()[0] || '?').toUpperCase())}</span><span><b>${esc(p.nome)}</b><small>${[{ tutto: 'mangia di tutto', pescetariano: 'pesce, no carne', vegetariano: 'dieta vegetariana', vegano: 'dieta vegana' }[p.dieta], ...p.no.map(a => 'no ' + D.allergeni[a].toLowerCase()), ...p.odia.map(o => 'no ' + ING[o].nome.toLowerCase()), p.pref.length && `${p.pref.length} ${p.pref.length > 1 ? 'piatti preferiti' : 'piatto preferito'}`].filter(Boolean).join(', ')}</small></span></summary>${persona(p, k)}</details>`).join('')}
    <section class="blocco"><h2>Supermercato</h2>${negozi()}</section><section class="blocco"><h2>Budget</h2>${budget()}</section>
    <section class="blocco"><h2>Pasti</h2>${pasti()}</section><section class="blocco"><h2>Stile</h2>${stili()}<p>Vale dal prossimo “Rimescola”.</p></section>
    <section class="blocco"><h2>L'altro telefono</h2><p>Manda menù, spesa e preferenze con un messaggio. Chi lo riceve lo copia, apre Mangiam e tocca “Incolla”. I due telefoni non si aggiornano da soli: dopo un cambiamento va rimandata.</p><div class="due"><button class="chip" data-a="manda">${ico('manda')}Manda la settimana</button><button class="chip" data-a="incolla">${ico('incolla')}Incolla</button></div></section>
    ${T.daInstallare ? `<section class="blocco"><h2>Schermata Home</h2><p>Dalla schermata Home si apre a tutto schermo e funziona anche senza rete. Quello che avete scelto qui non passa da solo: prima di spostarvi tocca “Manda la settimana”, poi incollala nell'app.</p><div class="due"><button class="chip" data-a="installa">${ico('casa')}Come si fa</button></div></section>` : ''}
    <section class="blocco"><button class="testuale" data-a="inizio">Rivedi il primo avvio</button><p>Allergeni ricavati dagli ingredienti delle ricette. Arachidi, sesamo, lupini e molluschi non sono in nessuna ricetta. Controllate sempre l'etichetta di quello che comprate.</p></section>`;

  /* ---------- Ricetta ---------- */
  const verifiche = r => { const v = Object.keys(r.ing).filter(i => ING[i].verifica); return v.length ? `<section><h2>Da controllare in etichetta</h2><ul class="ingr">${v.map(i => `<li><span>${ING[i].nome}</span><small>${ING[i].verifica}</small></li>`).join('')}</ul></section>` : ''; };
  function ricetta() {
    const r = RIC[U.ric]; if (!r) return '';
    const i = U.slot, s = i != null ? S.slot[i] : null, src = s && s.da != null ? s.da : i;
    const quote = s ? L.quote(S, S.slot[src]) + L.avanziDi(S, src).reduce((t, j) => t + L.quote(S, S.slot[j]), 0) : U.porz;
    const av = s ? L.avanziDi(S, src).length : 0;
    const tot = r.n.p * 4 + r.n.c * 4 + r.n.f * 9, macro = [['Proteine', r.n.p, 4, 'p'], ['Carboidrati', r.n.c, 4, 'c'], ['Grassi', r.n.f, 9, 'f']];
    return `<div class="foto"><button class="tondo" data-a="chiudiric" aria-label="Indietro">${ico('indietro')}</button>${P.svg(r)}</div><div class="corpo">
      <h1>${r.nome}</h1><p class="meta">${ico('orologio')}${r.min} minuti${r.box ? ` ${ico('box')}Buona anche domani` : ''}</p>
      <div class="chips">${S.persone.map((p, k) => chip('pref', k + ':' + r.id, `${ico('cuore')}Piace a ${esc(p.nome)}`, p.pref.includes(r.id))).join('')}</div>
      ${S.persone.map(p => [p, L.motivo(r, p)]).filter(x => x[1]).map(([p, m]) => `<p class="male">Non adatta a ${esc(p.nome)}: ${m}.</p>`).join('')}
      <section><h2>Valori per porzione</h2><div class="kcal">${S.persone.map(p => `<p><b>${Math.round(r.n.kcal * p.app)}</b> kcal<small>${esc(p.nome)}, porzione ${{ .8: 'leggera', 1: 'normale', 1.25: 'abbondante' }[p.app]}</small></p>`).join('')}</div>
        <div class="macro">${macro.map(([n, g, k, c]) => `<div style="flex:${Math.max(.14, g * k / tot)}"><i class="${c}"></i><b>${Math.round(g)} g</b><small>${n}</small></div>`).join('')}</div><small>Proteine, carboidrati e grassi si riferiscono alla porzione normale.</small></section>
      <section><div class="fila"><h2>Ingredienti</h2>${s ? '' : `<div class="conta"><button class="tondo" data-a="porz" data-v="-1" aria-label="Meno porzioni" ${U.porz < 2 ? 'disabled' : ''}>${ico('meno')}</button><b>${U.porz}</b><button class="tondo" data-a="porz" data-v="1" aria-label="Più porzioni" ${U.porz > 7 ? 'disabled' : ''}>${ico('piu')}</button></div>`}</div>
        <p class="meta">${s ? `Dosi per ${av ? `${nomePasto(src)} più il pranzo del giorno dopo` : nomePasto(i) + ', ' + nomi(i)}` : `${U.porz} ${U.porz > 1 ? 'porzioni normali' : 'porzione normale'}`}</p>
        <ul class="ingr">${Object.entries(r.ing).map(([id, g]) => `<li><span>${ING[id].nome}</span><b>${quanto(id, g * quote)}</b></li>`).join('')}</ul><small>Frutta e verdura si pesano già pulite: la lista della spesa aggiunge gli scarti.</small></section>
      <section><h2>Preparazione</h2><ol class="prep">${r.passi.map((p, k) => `<li><button data-a="fatto" data-v="${k}" aria-pressed="${U.fatti.includes(k)}"><i>${U.fatti.includes(k) ? ico('ok') : k + 1}</i><span>${p}</span></button></li>`).join('')}</ol>${r.box ? `<small>${D.note.avanzi}</small>` : ''}</section>${verifiche(r)}</div>
      <footer class="piede">${U.scegli != null ? `<button class="primo" data-a="usa" data-v="${U.scegli}:${r.id}">Metti ${nomePasto(U.scegli)}</button>` : s ? `<button class="primo" data-a="opz" data-v="${i}">Cambia piatto</button>` : `<button class="primo" data-a="quando" data-v="${r.id}">Metti in settimana</button>`}</footer>`;
  }

  /* ---------- Fogli dal basso ---------- */
  function foglio() {
    const f = U.foglio; if (!f) return '';
    if (f.t === 'quando') return `<h2>Quando?</h2><p>${RIC[f.r].nome} prende il posto del piatto previsto.</p><div class="posti">${S.slot.map((s, i) => s.spento ? '' : `<button data-a="usa" data-v="${i}:${f.r}"><b>${maiusc(nomePasto(i))}</b><small>${L.attivo(s) ? L.ricettaDi(S, i)?.nome || 'Vuoto' : 'Fuori casa'}</small></button>`).join('')}</div>`;
    if (f.t === 'prezzo') return foglioPrezzo(f);
    if (f.t === 'installa') return `<h2>Sulla schermata Home</h2><ol class="passaggi"><li><span>Tocca <b>Condividi</b> ${ico('manda')} in Safari. Se non lo vedi, è dentro il menu della pagina, accanto all'indirizzo.</span></li><li><span>Scorri e scegli <b>Aggiungi alla schermata Home</b> ${ico('casa')}</span></li><li><span>Lascia attivo <b>Apri come app web</b> e tocca <b>Aggiungi</b>.</span></li><li><span>D'ora in poi aprila dalla sua icona: le scelte fatte qui in Safari restano qui.</span></li></ol><button class="primo" data-a="chiudi">Ho capito</button>`;
    if (f.t === 'incolla') return `<h2>Incolla la settimana</h2><p>${f.male ? '<span class="male">Qui non trovo una settimana di Mangiam.</span> ' : ''}Copia tutto il messaggio che hai ricevuto e incollalo qui sotto.</p><textarea id="ricevuta" data-i="ricevuta" rows="3" aria-label="Messaggio ricevuto" autocomplete="off" autocapitalize="off" spellcheck="false">${esc(f.testo || '')}</textarea><button class="testuale" data-a="chiudi">Annulla</button>`;
    if (f.t === 'arrivata') return `<h2>È arrivata una settimana</h2>${T.daInstallare ? `<p>Se avete già Mangiam sulla schermata Home, copiala, apri l'app e in “Noi due” tocca “Incolla”.</p><button class="primo" data-a="ricopia">Copia la settimana</button><button class="testuale" data-a="accetta">Usala qui nel browser</button>` : `<p>Prende il posto di menù, spesa e preferenze su questo telefono.</p><button class="primo" data-a="accetta">Usa questa</button><button class="testuale" data-a="chiudi">Annulla</button>`}`;
    const i = f.i, s = S.slot[i], ora = L.spesa(S).totale;
    return `<h2>${maiusc(nomePasto(i))}</h2><h3>Chi mangia?</h3><div class="chips">${S.persone.map((p, k) => chip('chi', i + ':' + k, esc(p.nome), s.chi[k])).join('')}</div>
      ${L.attivo(s) ? `${s.r || s.da != null ? inter('fissa', 'Tieni questo piatto', 'Resta al suo posto quando rimescoli', s.fisso) : ''}
      <h3>Oppure cambia con</h3><div class="alt">${f.alt.map(id => { const r = RIC[id]; return `<button data-a="usa" data-v="${i}:${id}">${P.svg(r)}<span><b>${r.nome}</b><small>${r.min} min · ${Math.round(r.n.kcal)} kcal</small></span><em>${diff(L.seCambio(S, i, id) - ora)}</em></button>`; }).join('') || '<p>Nessun’altra ricetta va bene per chi mangia.</p>'}</div>
      <div class="due"><button class="chip" data-a="altre">${ico('cambia')}Altre idee</button><button class="chip" data-a="tutte" data-v="${i}">${ico('cerca')}Cerca tra tutte</button></div>` : '<p>Nessuno: pasto fuori casa, tolto anche dalla spesa.</p>'}
      <button class="primo" data-a="chiudi">Fatto</button>`;
  }
  const euroScritti = t => { const n = Number(String(t || '').trim().replace(',', '.')); return n > 0 && n < 1000 ? Math.round(n * 100) / 100 : null; };
  function foglioPrezzo(f) {
    const p = L.prezzo(S, f.id), unita = p.conf ? 'per ' + (p.formato || peso(p.conf)) : 'al chilo', v = L.spesa(S).voci.find(x => x.id === f.id);
    const da = p.origine === 'vostro' ? `Scritto da voi il ${giornoLungo(p.data)}.` : p.origine === 'scontrino' ? `Dai vostri scontrini, ${L.data(p.data + '-01').toLocaleDateString('it-IT', { month: 'long', year: 'numeric' })}.` : p.origine === 'stima' ? "È una stima: non l'ho trovato su nessun listino."
      : `Letto sul sito di Conad${p.data ? ' il ' + giornoLungo(p.data) : ''}${p.prodotto ? ': ' + esc(p.prodotto) : ''}.${S.negozio === 'conad' ? '' : ' Adattato al livello di prezzi del vostro supermercato.'}`;
    return `<h2>${ING[f.id].nome}</h2><p class="costo"><b>${p.circa ? '~ ' : ''}${euro(p.eur)}</b> ${unita}</p><p>${da}</p>${p.url ? `<a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">Apri la pagina</a>` : ''}
      ${v ? `<p>Serve per: ${v.per.join(', ')}.</p>` : ''}<form id="correggi"><label for="pagato">Quanto l'avete pagato?</label><div class="euro"><input id="pagato" data-i="pagato" inputmode="decimal" enterkeyhint="done" placeholder="0,00" value="${esc(f.testo || '')}" autocomplete="off"><span>€ ${unita}</span></div><small>Vale solo per ${S.negozio === 'altro' ? 'questo supermercato' : esc(L.negozio(S).nome)} e resta anche nelle prossime settimane.</small><button class="primo" ${euroScritti(f.testo) ? '' : 'disabled'}>Salva il prezzo</button></form>
      ${p.origine === 'vostro' ? '<button class="testuale" data-a="prezzoiniziale">Torna al prezzo di partenza</button>' : ''}`;
  }
  const idee = i => { const attuale = L.ricettaDi(S, i), usate = new Set(S.slot.map((_, j) => L.ricettaDi(S, j)?.id)), l = L.adatte(S, i).filter(r => r !== attuale).map(r => [Math.random() + (usate.has(r.id) ? 2 : 0) - .25 * r.stili.filter(x => S.stili.includes(x)).length, r.id]).sort((a, b) => a[0] - b[0]); return l.slice(0, 4).map(x => x[1]); };

  /* ---------- Disegno ---------- */
  function fuoco(fn) { // ridisegna senza perdere il fuoco della tastiera
    const e = document.activeElement, k = e && (e.id ? '#' + e.id : e.dataset?.a ? `[data-a="${e.dataset.a}"]${e.dataset.v != null ? `[data-v="${CSS.escape(e.dataset.v)}"]` : ''}` : null), box = e?.closest?.('#foglio,#ricetta,#app');
    fn(); if (k && box && !document.contains(e)) box.querySelector(k)?.focus({ preventScroll: true });
  }
  function disegna(su) {
    fuoco(() => {
      const m = $('#schermo'), t = m.scrollTop, fg = $('#foglio'), tf = fg.scrollTop, rc = $('#ricetta'), tr = rc.scrollTop, sx = m.querySelector('.scorri')?.scrollLeft;
      const inizio = !S.pronto;
      m.className = inizio ? 'avvio' : U.tab;
      m.innerHTML = inizio ? avvio() : { settimana, ricette, spesa, noi }[U.tab]();
      m.scrollTop = su ? 0 : t; if (sx) m.querySelector('.scorri').scrollLeft = sx;
      $('#barra').hidden = inizio;
      $('#barra').innerHTML = [['settimana', 'Settimana'], ['ricette', 'Ricette'], ['spesa', 'Spesa'], ['noi', 'Noi due']].map(([k, n]) => `<button data-a="tab" data-v="${k}" ${U.tab === k ? 'aria-current="page"' : ''}>${ico(k)}${n}</button>`).join('');
      rc.hidden = !U.ric; rc.innerHTML = ricetta(); rc.scrollTop = tr;
      fg.hidden = $('#velo').hidden = !U.foglio; fg.innerHTML = foglio(); fg.scrollTop = tf;
      $('#app').inert = !!(U.ric || U.foglio); rc.inert = !!U.foglio;
    });
    if (!su) segui();
  }
  function avviso(t, bottone) { // bottone: true = Annulla, oppure [azione, testo] per un avviso che resta
    const a = $('#avviso'), [az, nome] = bottone === true ? ['annulla', 'Annulla'] : bottone || []; a.innerHTML = `<span>${esc(t)}</span>${az ? `<button data-a="${az}">${nome}</button>` : ''}`; a.hidden = false;
    clearTimeout(timer); if (!Array.isArray(bottone)) timer = setTimeout(() => a.hidden = true, 6000);
  }
  const apriFoglio = f => { U.foglio = f; $('#foglio').scrollTop = 0; disegna(); $('#foglio').focus(); };
  const correggi = (id, eur) => muta(eur ? 'Prezzo aggiornato' : 'Tornato al prezzo di partenza', () => { const l = S.prezzi[S.negozio] ||= {}; if (eur) l[id] = { eur, conf: L.prezzo(S, id).conf, data: L.oggi() }; else delete l[id]; U.foglio = null; });

  /* ---------- Da un telefono all'altro ---------- */
  // cerca una settimana in un testo (il collegamento, o tutto il messaggio) e chiede conferma
  async function ricevi(testo) {
    const s = L.ripulito(await T.leggi(testo)); if (!s || !s.pronto) return false;
    apriFoglio({ t: 'arrivata', s, testo }); return true;
  }
  const dalLink = async () => { const h = location.hash; if (!h.startsWith('#s=')) return false; history.replaceState(null, '', location.pathname); if (!await ricevi(h)) avviso('Il collegamento è incompleto. Fattelo rimandare.'); return true; };
  const muta = (t, fn) => { prima = JSON.stringify(S); fn(); salva(); disegna(); if (t) avviso(t, true); };
  const cambiaPersona = (v, campo) => { const [k, x] = v.split(':'), l = S.persone[k][campo], n = l.indexOf(x); n < 0 ? l.push(x) : l.splice(n, 1); };
  const vai = t => { T.sveglio(false); U.scroll[U.tab] = $('#schermo').scrollTop; U.tab = t; U.ric = U.foglio = null; if (t !== 'ricette') U.scegli = null; disegna(true); $('#schermo').scrollTop = U.scroll[t] || 0; try { history.replaceState(null, '', '#' + t); } catch { } };

  function metti(i, id) {
    const s = S.slot[i];
    // se il nuovo piatto non si conserva, il pranzo del giorno dopo va cucinato a parte
    const soli = L.avanziDi(S, i).filter(() => !RIC[id].box);
    Object.assign(s, { r: id, da: null, chi: L.attivo(s) ? s.chi : [1, 1] });
    for (const j of soli) { S.slot[j].da = null; const l = L.adatte(S, j).filter(r => r.min <= 25 && r.id !== id), x = l[Math.random() * l.length | 0] || L.adatte(S, j)[0]; S.slot[j].r = x ? x.id : null; }
    return soli.length > 0;
  }
  const rifai = () => { S.slot = L.genera(S); S.presi = {}; };
  // settimana che parte da oggi: dopo le 15 il pranzo di oggi è già passato
  const daOggi = () => { S.inizio = L.oggi(); S.slot = []; rifai(); if (S.pranzi && new Date().getHours() >= 15) { S.slot[0].chi = [0, 0]; rifai(); } };

  const dopoInvio = (esito, copiata) => { if (esito === 'copiato') avviso(copiata); if (esito === 'no') avviso('Il browser non permette di copiare qui'); };

  const A = {
    tab: v => { if (!S.pronto) { if (!S.slot.length) daOggi(); S.pronto = true; salva(); } vai(v); },
    inizio: () => { S.pronto = false; U.passo = 0; U.ric = U.foglio = null; disegna(true); },
    passo: v => { U.passo = +v; disegna(true); },
    crea: () => { daOggi(); S.pronto = true; salva(); U.scroll = {}; vai('settimana'); },
    negozio: v => { S.negozio = v; salva(); disegna(); },
    dieta: v => { const [k, d] = v.split(':'); S.persone[k].dieta = d; salva(); disegna(); },
    no: v => { cambiaPersona(v, 'no'); salva(); disegna(); }, odia: v => { cambiaPersona(v, 'odia'); salva(); disegna(); },
    app: v => { const [k, n] = v.split(':'); S.persone[k].app = +n; salva(); disegna(); },
    pref: v => { cambiaPersona(v, 'pref'); salva(); disegna(); },
    stile: v => { const n = S.stili.indexOf(v); n < 0 ? S.stili.push(v) : S.stili.splice(n, 1); salva(); disegna(); },
    pranzi: v => { if (S.pranzi === !!+v) return; const f = () => { S.pranzi = !!+v; if (S.pronto) rifai(); }; S.pronto ? muta('Menù rifatto con i nuovi pasti', f) : (f(), disegna()); },
    avanzi: () => { const f = () => { S.avanzi = !S.avanzi; if (S.pronto) rifai(); }; S.pronto ? muta('Menù rifatto con i nuovi pasti', f) : (f(), disegna()); },
    rimescola: () => muta('Settimana rimescolata', rifai),
    risparmia: () => { const t = L.spesa(S).totale; let meglio = null, m = t; for (let k = 0; k < 3; k++) { const sl = L.genera({ ...S, budget: 0, stili: [] }, 220), x = L.spesa({ ...S, slot: sl }).totale; if (x < m) { m = x; meglio = sl; } } meglio ? muta(`Risparmiate ${euro(t - m)}`, () => { S.slot = meglio; S.presi = {}; }) : avviso('Con questi gusti non trovo di meglio. Prova ad alzare il budget.'); },
    nuovasett: () => muta('Nuova settimana pronta', () => { S.casa = {}; S.extra = S.extra.filter(x => !x.ok); daOggi(); }),
    sostituisci: () => muta('Piatti sostituiti', () => S.slot.forEach((s, i) => { if (!L.problemi(S, i).length) return; const id = idee(s.da != null ? s.da : i)[0]; if (id) metti(s.da != null ? s.da : i, id); else { s.r = null; s.da = null; } })),
    giorno: v => { const g = $('#g' + v), m = $('#schermo'); m.scrollTo({ top: g.getBoundingClientRect().top - m.getBoundingClientRect().top + m.scrollTop - 74, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); },
    ricetta: v => { const [id, i] = v.split(':'); U.ric = id; U.slot = i ? +i : null; U.fatti = []; $('#ricetta').scrollTop = 0; disegna(); $('#ricetta').focus(); T.sveglio(true); },
    chiudiric: () => { U.ric = null; T.sveglio(false); disegna(); $('#schermo').focus({ preventScroll: true }); },
    fatto: v => { const n = U.fatti.indexOf(+v); n < 0 ? U.fatti.push(+v) : U.fatti.splice(n, 1); disegna(); },
    porz: v => { U.porz = Math.min(8, Math.max(1, U.porz + +v)); disegna(); },
    opz: v => apriFoglio({ t: 'opz', i: +v, alt: idee(+v) }),
    altre: () => { U.foglio.alt = idee(U.foglio.i); disegna(); },
    quando: v => apriFoglio({ t: 'quando', r: v }),
    prezzo: v => apriFoglio({ t: 'prezzo', id: v }), prezzoiniziale: () => correggi(U.foglio.id, null),
    installa: () => apriFoglio({ t: 'installa' }),
    chiudi: () => { U.foglio = null; disegna(); (U.ric ? $('#ricetta') : $('#schermo')).focus({ preventScroll: true }); },
    chi: v => { const [i, k] = v.split(':'); S.slot[i].chi[k] = S.slot[i].chi[k] ? 0 : 1; if (L.attivo(S.slot[i]) && U.foglio) U.foglio.alt = idee(+i); salva(); disegna(); },
    torna: v => { S.slot[v].chi = [1, 1]; if (!L.ricettaDi(S, +v) || L.problemi(S, +v).length) S.slot[v].da = null, S.slot[v].r = idee(+v)[0] || null; salva(); disegna(); },
    fissa: () => { const s = S.slot[U.foglio.i]; s.fisso = !s.fisso; salva(); disegna(); },
    tutte: v => { U.foglio = null; vai('ricette'); U.scegli = +v; U.filtro = 'Tutte'; U.cerca = ''; disegna(true); },
    annullascelta: () => vai('settimana'),
    usa: v => { const [i, id] = v.split(':'); let solo; muta('', () => { solo = metti(+i, id); U.foglio = U.ric = U.scegli = null; }); vai('settimana'); avviso(solo ? 'Fatto. Non si conserva: per il pranzo dopo ho messo un altro piatto.' : `${RIC[id].nome}: ${nomePasto(+i)}`, true); },
    filtro: v => { U.filtro = v; disegna(); },
    preso: v => { S.presi[v] = !S.presi[v]; salva(); disegna(); }, casa: v => { S.casa[v] = !S.casa[v]; salva(); disegna(); },
    extraok: v => { S.extra[v].ok = !S.extra[v].ok; salva(); disegna(); }, extravia: v => muta('Tolto dalla lista', () => S.extra.splice(+v, 1)),
    mandalista: async () => {
      const da = L.spesa(S).voci.filter(v => !v.casa && !S.presi[v.id]);
      const t = D.reparti.map((n, k) => [n, da.filter(v => v.rep === k)]).filter(x => x[1].length).map(([n, l]) => `${n}\n${l.map(v => `- ${v.nome}: ${comprare(v)}`).join('\n')}`).concat(S.extra.some(x => !x.ok) ? ['Aggiunte da noi\n' + S.extra.filter(x => !x.ok).map(x => '- ' + x.t).join('\n')] : []).join('\n\n');
      dopoInvio(await T.manda(t), 'Lista copiata: incollala in un messaggio o nelle Note');
    },
    manda: async () => dopoInvio(await T.manda('La nostra settimana su Mangiam. Copia questo messaggio, apri l\'app e tocca “Incolla” in “Noi due”.\n' + await T.collegamento(S)), 'Settimana copiata: incollala in un messaggio'),
    incolla: async () => { const t = await T.appunti(); if (!t || !await ricevi(t)) apriFoglio({ t: 'incolla' }); },
    ricopia: async () => dopoInvio(await T.copia(U.foglio.testo), 'Copiata. Ora apri Mangiam dalla schermata Home'),
    accetta: () => { const s = U.foglio.s; muta('', () => { S = s; U.foglio = U.ric = U.scegli = null; }); vai('settimana'); avviso('Settimana ricevuta', true); },
    aggiorna: () => T.aggiorna(),
    annulla: () => { if (prima) { S = JSON.parse(prima); prima = null; salva(); disegna(); } $('#avviso').hidden = true; }
  };

  document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !['annulla', 'aggiorna'].includes(b.dataset.a)) $('#avviso').hidden = true; if (b) A[b.dataset.a]?.(b.dataset.v); });
  document.addEventListener('input', e => {
    const { i, v } = e.target.dataset || {};
    if (i === 'nome') { S.persone[v].nome = e.target.value.trim() || 'Persona ' + (+v + 1); salva(); }
    if (i === 'budget') { S.budget = +e.target.value; $('#valbudget').textContent = S.budget + ' €'; salva(); }
    if (i === 'nuova') U.nuova = e.target.value;
    if (i === 'pagato') { U.foglio.testo = e.target.value; $('#correggi .primo').disabled = !euroScritti(U.foglio.testo); }
    if (i === 'ricevuta') { const f = U.foglio; f.testo = e.target.value; if (f.testo.trim()) ricevi(f.testo).then(ok => { if (!ok && U.foglio === f && !f.male) { f.male = true; disegna(); } }); }
    if (i === 'cerca') { U.cerca = e.target.value; $('#elenco').innerHTML = elenco(); }
  });
  document.addEventListener('change', e => { const { i, v } = e.target.dataset || {}; 
    if (i === 'nome') { // senza ridisegnare: si perderebbe il tocco sul campo successivo
      const t = $(`.scheda[data-k="${v}"] summary`), n = S.persone[v].nome; if (t) { t.querySelector('b').textContent = n; t.querySelector('.iniz').textContent = n[0].toUpperCase(); }
    }
    if (i === 'odia' && e.target.value) A.odia(v + ':' + e.target.value);
  });
  document.addEventListener('submit', e => { e.preventDefault(); if (e.target.id === 'correggi') { const eur = euroScritti(U.foglio.testo); if (eur) correggi(U.foglio.id, eur); return; } const t = U.nuova.trim(); if (t) { S.extra.push({ t, ok: false }); salva(); U.nuova = ''; disegna(); $('#nuova').focus({ preventScroll: true }); } });
  document.addEventListener('toggle', e => { if (e.target.dataset?.k) U['p' + e.target.dataset.k] = e.target.open; }, true);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') U.foglio ? A.chiudi() : U.ric && A.chiudiric(); });
  function segui() { // evidenzia il giorno che si sta guardando
    if (U.tab !== 'settimana' || !S.pronto) return;
    const m = $('#schermo'), y = m.getBoundingClientRect().top + 130; let g = 0;
    m.querySelectorAll('.di').forEach((s, d) => { if (s.getBoundingClientRect().top <= y) g = d; });
    if (m.scrollTop + m.clientHeight >= m.scrollHeight - 4) g = 6;
    if (g !== U.g) { U.g = g; m.querySelectorAll('.giorni button').forEach((b, d) => b.setAttribute('aria-current', d === g)); }
  }
  $('#schermo').addEventListener('scroll', segui, { passive: true });
  addEventListener('hashchange', async () => { if (await dalLink()) return; const h = location.hash.slice(1); if (S.pronto && h !== U.tab && ['settimana', 'ricette', 'spesa', 'noi'].includes(h)) vai(h); });

  // tornando nell'app dopo ore: “oggi” e “stasera” vanno ricalcolati
  const adesso = () => L.oggi() + new Date().getHours(); let visto = adesso();
  document.addEventListener('visibilitychange', () => { if (document.visibilityState !== 'visible') return; if (visto !== adesso()) { visto = adesso(); disegna(); } });

  const h = location.hash.slice(1); if (S.pronto && ['ricette', 'spesa', 'noi'].includes(h)) U.tab = h;
  disegna(true); dalLink();
  T.avvia(() => avviso("C'è una versione nuova", ['aggiorna', 'Aggiorna']));
}
