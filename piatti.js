/* Piatti illustrati: ogni ricetta disegna il suo a partire da tipo e colori. */
window.Piatti = (() => {
  const tinta = (h, k) => '#' + [1, 3, 5].map(i => { const v = parseInt(h.slice(i, i + 2), 16); return Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k)).toString(16).padStart(2, '0'); }).join('');
  const verde = h => { const [r, g, b] = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); return g > r * 1.12 && g > b * 1.12; };
  function piatto(r) {
    let s = 7; for (const c of r.id) s = (s * 31 + c.charCodeAt(0)) >>> 0;
    const R = (a = 1, b = 0) => { s = (s * 1664525 + 1013904223) >>> 0; return b + (s / 4294967296) * (a - b); };
    const punto = (raggio, cx = 100, cy = 100) => { const a = R(6.283), d = Math.sqrt(R()) * raggio; return [(cx + Math.cos(a) * d).toFixed(1), (cy + Math.sin(a) * d).toFixed(1)]; };
    const [tipo, base, pezzi] = r.img;
    const bit = (c, x, y, k = 1) => {
      const g = `translate(${x} ${y}) rotate(${R(360) | 0}) scale(${(k * R(1.15, .8)).toFixed(2)})`;
      if (verde(c)) return `<g transform="${g}"><path d="M-10 0Q0-9 10 0Q0 9-10 0" fill="${c}"/><path d="M-8 0H8" stroke="${tinta(c, .35)}" stroke-width="1"/></g>`;
      return `<g transform="${g}"><rect x="-6" y="-4.6" width="12.5" height="10.5" rx="4" fill="${tinta(c, -.28)}"/><rect x="-6.5" y="-6" width="12.5" height="10.5" rx="4" fill="${c}"/><path d="M-3-3.4H2" stroke="${tinta(c, .45)}" stroke-width="1.6" stroke-linecap="round"/></g>`;
    };
    const sparsi = (n, raggio, k = 1, cs = pezzi, cx, cy) => Array.from({ length: n }, (_, i) => { const [x, y] = punto(raggio, cx, cy); return bit(cs[i % cs.length], x, y, k); }).join('');
    const macchia = (raggio, c) => { let d = ''; const n = 12, q = Array.from({ length: n }, (_, i) => { const a = i / n * 6.283, z = raggio * R(1.05, .93); return [100 + Math.cos(a) * z, 100 + Math.sin(a) * z]; }); q.forEach((p, i) => { const b = q[(i + 1) % n], m = [(p[0] + b[0]) / 2, (p[1] + b[1]) / 2]; d += i ? `Q${p.map(v => v.toFixed(1))} ${m.map(v => v.toFixed(1))}` : `M${m.map(v => v.toFixed(1))}`; }); const m = [(q[0][0] + q[1][0]) / 2, (q[0][1] + q[1][1]) / 2]; return `<path d="${d}Q${q[0].map(v => v.toFixed(1))} ${m.map(v => v.toFixed(1))}Z" fill="${c}"/>`; };
    let f = '';
    if (tipo === 'spag') {
      f = macchia(55, tinta(base, -.22));
      for (let i = 0; i < 34; i++) { const z = R(46, 14), a = R(360) | 0, [x, y] = punto(50 - z, 100, 100), c = tinta(base, R(.4, -.1)); f += `<ellipse cx="${x}" cy="${y}" rx="${z.toFixed(1)}" ry="${(z * R(.95, .6)).toFixed(1)}" transform="rotate(${a} 100 100)" fill="none" stroke="${c}" stroke-width="4.4" stroke-dasharray="${(z * R(4.6, 2.4)).toFixed(0)} 400" stroke-linecap="round"/>`; }
      f += sparsi(12, 42);
    } else if (tipo === 'corta') {
      f = macchia(54, tinta(base, -.25));
      for (let i = 0; i < 34; i++) { const [x, y] = punto(46), c = tinta(base, R(.3, -.06)); f += `<g transform="translate(${x} ${y}) rotate(${R(360) | 0})"><rect x="-14" y="-4.5" width="28" height="12" rx="5" fill="${tinta(c, -.25)}"/><rect x="-14" y="-6" width="28" height="11.5" rx="5" fill="${c}"/><path d="M-9-2H8M-9 1.5H8" stroke="${tinta(c, -.14)}" stroke-width="1"/><ellipse cx="12.4" cy="-.3" rx="2.6" ry="4.6" fill="${tinta(c, -.4)}"/></g>`; }
      f += sparsi(13, 44);
    } else if (tipo === 'riso') {
      f = macchia(56, tinta(base, -.12));
      for (let i = 0; i < 120; i++) { const [x, y] = punto(52); f += `<ellipse cx="${x}" cy="${y}" rx="4.6" ry="2.2" transform="rotate(${R(180) | 0} ${x} ${y})" fill="${tinta(base, R(.55, -.05))}"/>`; }
      f += sparsi(18, 40, 1.1);
    } else if (tipo === 'zuppa') {
      f = `<circle cx="100" cy="100" r="66" fill="${tinta(base, -.3)}"/><circle cx="100" cy="102" r="63" fill="${base}"/><path d="M52 86A52 52 0 0 1 92 50" stroke="${tinta(base, .4)}" stroke-width="5" stroke-linecap="round" fill="none"/>` + sparsi(24, 48) + Array.from({ length: 9 }, () => { const [x, y] = punto(52); return `<circle cx="${x}" cy="${y}" r="${R(4, 1.6).toFixed(1)}" fill="#f6d64a" opacity=".75"/>`; }).join('');
    } else if (tipo === 'gnocchi') {
      f = macchia(57, base) + Array.from({ length: 19 }, (_, i) => { const a = i * 2.4, d = 11.2 * Math.sqrt(i), c = pezzi[0], x = (100 + Math.cos(a) * d).toFixed(1), y = (100 + Math.sin(a) * d).toFixed(1); return `<g transform="translate(${x} ${y}) rotate(${R(360) | 0})"><ellipse cy="2.5" rx="12" ry="9" fill="${tinta(base, -.25)}"/><ellipse rx="12" ry="9" fill="${c}"/><path d="M-5-4Q0-6.5 5-4" stroke="${tinta(c, .45)}" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M-4 1.5H4" stroke="${tinta(c, -.14)}" stroke-width="1.2" stroke-linecap="round"/></g>`; }).join('') + sparsi(10, 46, .8, pezzi.slice(1));
    } else if (tipo === 'fetta') {
      f = sparsi(26, 27, 1.25, pezzi, 128, 106) + [0, 1, 2].map(i => `<g transform="translate(${66 + i * 13} ${76 + i * 21}) rotate(-24)"><path d="M-27-6Q-22-17 0-16T28-6Q30 10 14 14T-20 13Q-31 8-27-6" fill="${tinta(base, -.32)}" transform="translate(1.5 4)"/><path d="M-27-6Q-22-17 0-16T28-6Q30 10 14 14T-20 13Q-31 8-27-6" fill="${base}"/><path d="M-15-10L-9 9M-2-12L4 10M11-11L17 7" stroke="${tinta(base, -.22)}" stroke-width="2.6" stroke-linecap="round"/><path d="M-20-9Q-10-14 2-13" stroke="${tinta(base, .5)}" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>`).join('') + sparsi(5, 46, .7, pezzi.slice(-1));
    } else if (tipo === 'tondo') {
      f = `<circle cx="100" cy="103" r="58" fill="${tinta(base, -.3)}"/><circle cx="100" cy="100" r="58" fill="${base}"/><circle cx="100" cy="100" r="51" fill="${tinta(base, .2)}"/>` + Array.from({ length: 14 }, () => { const [x, y] = punto(48); return `<ellipse cx="${x}" cy="${y}" rx="${R(8, 3).toFixed(1)}" ry="${R(5, 2).toFixed(1)}" fill="${tinta(base, -.2)}" opacity=".6"/>`; }).join('') + sparsi(26, 40, 1.3);
    } else if (tipo === 'uova') {
      f = `<circle cx="100" cy="100" r="64" fill="${tinta(base, -.3)}"/><circle cx="100" cy="102" r="61" fill="${base}"/>` + sparsi(16, 52, .95) + [[78, 86], [122, 112]].map(([x, y]) => `<g transform="translate(${x} ${y})"><path d="M-24-3Q-20-22 1-20T24-4Q25 18 5 20T-24-3" fill="#fffaf0"/><circle cx="1" cy="1" r="10.5" fill="#e79a12"/><circle cy="-.5" r="10" fill="#fdb927"/><path d="M-5-4Q-2-8 3-7" stroke="#fff0b8" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>`).join('');
    } else {
      for (let i = 0; i < 30; i++) { const [x, y] = punto(46), c = tinta(base, R(.25, -.2)); f += `<g transform="translate(${x} ${y}) rotate(${R(360) | 0})"><path d="M-22 0Q-8-15 22 0Q-8 15-22 0" fill="${c}"/><path d="M-19 0H17" stroke="${tinta(c, .55)}" stroke-width="2"/></g>`; }
      f += sparsi(20, 44, 1.25);
    }
    const punti = Array.from({ length: 28 }, (_, i) => { const a = i / 28 * 6.2832; return `<circle cx="${(100 + Math.cos(a) * 81).toFixed(1)}" cy="${(100 + Math.sin(a) * 81).toFixed(1)}" r="2.1" fill="#2348c4"/>`; }).join('');
    return `<ellipse cx="102" cy="106" rx="95" ry="92" fill="#0a1a5c" opacity=".22"/><circle cx="100" cy="100" r="95" fill="#fff"/><circle cx="100" cy="100" r="92.5" fill="none" stroke="#2348c4" stroke-width="3.5"/>${punti}<circle cx="100" cy="100" r="70" fill="#dfe5f3"/><circle cx="100" cy="102" r="68" fill="#f6f8fd"/>${tipo === 'zuppa' || tipo === 'uova' ? f : `<g transform="translate(-14 -14) scale(1.14)">${f}</g>`}`;
  }
  const memo = {};
  const dentro = r => memo[r.id] ||= piatto(r);
  const svg = (r, cls = '') => `<svg class="piatto ${cls}" viewBox="0 0 200 200" aria-hidden="true">${dentro(r)}</svg>`;
  const tavola = (a, b) => {
    const posate = (x, y) => `<g transform="translate(${x} ${y})" fill="#dfe6f7"><path d="M-104-50v26q0 9 6 10v62q0 5 4 5t4-5v-62q6-1 6-10v-26h-3v24h-3v-24h-4v24h-3v-24h-3v24h-4z"/><path d="M98-52q14 14 11 58h-5v42q0 5-4 5t-4-5z"/></g>`;
    return `<svg viewBox="0 0 390 430" class="tavola" role="img" aria-label="Una tavola apparecchiata per due" preserveAspectRatio="xMidYMid slice">
      <defs><pattern id="maiolica" width="78" height="78" patternUnits="userSpaceOnUse"><rect width="78" height="78" fill="#1d3fb8"/><path d="M39 3Q55 23 39 39Q23 23 39 3M75 39Q55 55 39 39Q55 23 75 39M39 75Q23 55 39 39Q55 55 39 75M3 39Q23 23 39 39Q23 55 3 39" fill="#fff"/><path d="M39 12Q46 25 39 33Q32 25 39 12M66 39Q53 46 45 39Q53 32 66 39M39 66Q32 53 39 45Q46 53 39 66M12 39Q25 32 33 39Q25 46 12 39" fill="#4b71e8"/><circle cx="39" cy="39" r="6.5" fill="#ffd62e"/><path d="M0 0h17A17 17 0 0 1 0 17zM78 0v17A17 17 0 0 1 61 0zM0 78V61a17 17 0 0 1 17 17zM78 78H61a17 17 0 0 1 17-17z" fill="#ffd62e"/><path d="M0 0h9A9 9 0 0 1 0 9zM78 0v9A9 9 0 0 1 69 0zM0 78v-9a9 9 0 0 1 9 9zM78 78h-9a9 9 0 0 1 9-9z" fill="#1d3fb8"/></pattern></defs>
      <rect width="390" height="430" fill="url(#maiolica)"/><path d="M0 0h390v430H0z" fill="#12308f" opacity=".12"/>
      ${posate(152, 128)}${posate(238, 318)}
      <svg x="62" y="38" width="180" height="180" viewBox="0 0 200 200">${dentro(a)}</svg><svg x="148" y="228" width="180" height="180" viewBox="0 0 200 200">${dentro(b)}</svg>
      <g transform="translate(322 92)"><circle cx="4" cy="6" r="33" fill="#0a1a5c" opacity=".25"/><circle r="32" fill="#eaf1ff" opacity=".92"/><circle r="26" fill="#8e1738"/><path d="M-17-8A19 19 0 0 1 2-19" stroke="#e58aa0" stroke-width="4" fill="none" stroke-linecap="round"/></g>
      <g transform="translate(70 318)"><circle cx="4" cy="6" r="33" fill="#0a1a5c" opacity=".25"/><circle r="32" fill="#eaf1ff" opacity=".92"/><circle r="26" fill="#8e1738"/><path d="M-17-8A19 19 0 0 1 2-19" stroke="#e58aa0" stroke-width="4" fill="none" stroke-linecap="round"/></g>
      <g transform="translate(334 212) rotate(-28)"><ellipse cx="4" cy="6" rx="31" ry="22" fill="#0a1a5c" opacity=".25"/><path d="M-34 0Q-28-3-24-9Q-12-23 6-20T28-6Q31-3 36 0Q31 3 28 7Q14 22-6 20T-25 8Q-28 3-34 0" fill="#ffd62e"/><path d="M-24 7Q-12 20 6 19T27 6Q12 13-2 13T-24 7" fill="#eab512"/><path d="M-14-9Q-6-14 4-13" stroke="#fff6bf" stroke-width="4" fill="none" stroke-linecap="round"/></g></svg>`;
  };
  return { svg, tavola };
})();
