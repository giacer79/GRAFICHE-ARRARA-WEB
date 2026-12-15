window.__arraraReady = true;
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');
const setMenu = open => {
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Chiudi il menu' : 'Apri il menu');
  nav.classList.toggle('open', open);
};
menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
document.addEventListener('click', e => { if (!nav.contains(e.target) && !menuButton.contains(e.target)) setMenu(false); });

// Pausa del bagliore dell'header e dell'anello fuori schermo.
if ('IntersectionObserver' in window) {
  const header = document.querySelector('.site-header');
  new IntersectionObserver(en => header.classList.toggle('is-paused', !en[0].isIntersecting)).observe(header);
  const hero = document.querySelector('.cl-hero');
  new IntersectionObserver(en => hero.classList.toggle('is-offscreen', !en[0].isIntersecting), { rootMargin: '120px 0px' }).observe(hero);
}

// Entrata allo scroll.
if (document.documentElement.classList.contains('js')) {
  const items = document.querySelectorAll('.cl-intro > *, .cl-card, .cl-sectors > *, .cl-cta > *');
  items.forEach((el, i) => el.style.setProperty('--d', ((i % 3) * .1).toFixed(2) + 's'));
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
  }), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
  items.forEach(el => io.observe(el));
}

/* Grafico a torta 3D: lavori archiviati per settore (dal NAS). Solo JS/SVG, nessuna libreria. */
(() => {
  const host = document.getElementById('cl-pie');
  if (!host) return;
  const DATA = [
    ['Associazioni e volontariato', 1502, '#e62d39', 'Parrocchie, pro loco, circoli, onlus'],
    ['Industria e tecnologia', 1393, '#111d2d', 'Meccanica, chimica, plastica, software'],
    ['Editoria e comunicazione', 1038, '#ff4f8b', 'Case editrici, agenzie, studi grafici'],
    ['Ristorazione e ospitalità', 791, '#3580b7', 'Ristoranti, bar, pasticcerie, hotel'],
    ['Studi professionali e sanità', 656, '#7a0f3a', 'Studi legali e tecnici, medici, farmacie'],
    ['Commercio, moda e design', 615, '#00b8cc', 'Negozi, gioiellerie, orologi, benessere'],
    ['Edilizia e impianti', 472, '#515761', 'Imprese edili, impiantisti, serramenti'],
    ['Eventi, sport e tempo libero', 450, '#f28aa8', 'Feste, manifestazioni, società sportive'],
    ['Enti pubblici e istituzioni', 354, '#1d3a5f', 'Comuni, regioni, parchi, ospedali'],
    ['Auto, moto e officine', 270, '#b5a1ac', 'Carrozzerie, concessionarie, ricambi'],
    ['Banche e assicurazioni', 267, '#bf1049', 'Istituti di credito, agenzie, broker'],
    ['Scuole e formazione', 171, '#8fd3e0', 'Asili, scuole, istituti, accademie']
  ];
  const total = DATA.reduce((s, d) => s + d[1], 0);
  const NS = 'http://www.w3.org/2000/svg';
  const W = 1000, H = 600, CX = 500, CY = 255, RX = 250, RY = 124, TH = 50, TAU = Math.PI * 2;
  const pct = v => (v / total * 100).toLocaleString('it-IT', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + '%';
  const shade = (hex, k) => { const n = parseInt(hex.slice(1), 16); const f = c => Math.round(c * (1 - k)); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; };
  const el = (n, a = {}, p) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
  const P = (a, dy = 0) => [CX + RX * Math.cos(a), CY + RY * Math.sin(a) + dy];
  const f1 = n => n.toFixed(1);

  const svg = el('svg', { viewBox: `-170 0 1340 ${H}`, class: 'cl-pie-svg', role: 'img', 'aria-label': 'Ripartizione dei lavori per settore: ' + DATA.map(d => d[0] + ' ' + pct(d[1])).join(', ') });
  const defs = el('defs', {}, svg);
  const rg = el('radialGradient', { id: 'cl-gloss', cx: '35%', cy: '28%', r: '75%' }, defs);
  el('stop', { offset: '0', 'stop-color': '#fff', 'stop-opacity': '.34' }, rg); el('stop', { offset: '.6', 'stop-color': '#fff', 'stop-opacity': '0' }, rg);
  const blur = el('filter', { id: 'cl-blur', x: '-20%', y: '-60%', width: '140%', height: '220%' }, defs); el('feGaussianBlur', { stdDeviation: '14' }, blur);
  el('ellipse', { cx: CX, cy: CY + TH + 18, rx: RX * 1.04, ry: RY * 1.02, fill: '#111d2d', opacity: '.28', filter: 'url(#cl-blur)' }, svg);
  const pie = el('g', { class: 'cl-pie-slices' }, svg);
  const gloss = el('ellipse', { cx: CX, cy: CY, rx: RX, ry: RY, fill: 'url(#cl-gloss)', class: 'cl-pie-gloss', 'pointer-events': 'none' }, svg);
  const leaders = el('g', { class: 'cl-pie-leaders' }, svg);

  // angoli: parte dall'alto, in senso orario
  let acc = -Math.PI / 2; const ang = DATA.map(d => { const s = acc; acc += d[1] / total * TAU; return [s, acc, (s + acc) / 2]; });
  const groups = DATA.map((d, i) => {
    const g = el('g', { class: 'cl-sl', 'data-i': i }, pie);
    return { g, wall: el('path', { fill: shade(d[2], .38) }, g), top: el('path', { fill: d[2], stroke: '#edebec', 'stroke-width': '1.4', 'stroke-linejoin': 'round' }, g) };
  });
  const draw = (p) => {
    const lim = -Math.PI / 2 + p * TAU;
    groups.forEach((o, i) => {
      const s = ang[i][0], e = Math.min(ang[i][1], lim);
      if (e <= s) { o.top.setAttribute('d', ''); o.wall.setAttribute('d', ''); return; }
      let t = `M${CX},${CY}`; const step = .04;
      for (let a = s; a < e; a += step) t += 'L' + P(a).map(f1);
      t += 'L' + P(e).map(f1) + 'Z'; o.top.setAttribute('d', t);
      const lo = Math.max(s, 0), hi = Math.min(e, Math.PI);
      if (hi > lo) {
        let w = 'M' + P(lo).map(f1);
        for (let a = lo; a < hi; a += step) w += 'L' + P(a).map(f1);
        w += 'L' + P(hi).map(f1) + 'L' + P(hi, TH).map(f1);
        for (let a = hi; a > lo; a -= step) w += 'L' + P(a, TH).map(f1);
        w += 'L' + P(lo, TH).map(f1) + 'Z'; o.wall.setAttribute('d', w);
      } else o.wall.setAttribute('d', '');
    });
  };

  // etichette con linea di richiamo, su due colonne
  const labels = DATA.map((d, i) => { const m = ang[i][2]; const [ax, ay] = P(m, m > 0 && m < Math.PI ? TH * .5 : 0); return { i, m, ax, ay, right: Math.cos(m) >= 0 }; });
  [true, false].forEach(side => {
    const col = labels.filter(l => l.right === side).sort((a, b) => a.ay - b.ay), gap = 58;
    col.forEach((l, k) => { l.ly = l.ay; if (k && l.ly < col[k - 1].ly + gap) l.ly = col[k - 1].ly + gap; });
    const over = col.length ? col[col.length - 1].ly - (H - 46) : 0; if (over > 0) col.forEach(l => l.ly -= over);
    for (let k = col.length - 2; k >= 0; k--) if (col[k].ly > col[k + 1].ly - gap) col[k].ly = col[k + 1].ly - gap;
    col.forEach(l => { if (l.ly < 36) l.ly = 36; });
  });
  labels.forEach(l => {
    const d = DATA[l.i], sg = l.right ? 1 : -1, ex = CX + sg * (RX + 46), lx = CX + sg * (RX + 74);
    const g = el('g', { class: 'cl-lb', 'data-i': l.i, style: `--d:${(.9 + l.i * .07).toFixed(2)}s` }, leaders);
    el('path', { d: `M${f1(l.ax)},${f1(l.ay)}L${f1(ex)},${f1(l.ly)}L${f1(lx - sg * 6)},${f1(l.ly)}`, fill: 'none', stroke: d[2], 'stroke-width': '1.4' }, g);
    el('circle', { cx: f1(l.ax), cy: f1(l.ay), r: 3.6, fill: d[2], stroke: '#fff', 'stroke-width': '1.2' }, g);
    const an = l.right ? 'start' : 'end';
    const t1 = el('text', { x: f1(lx), y: f1(l.ly - 2), 'text-anchor': an, class: 'cl-lb-n' }, g); t1.textContent = d[0].toUpperCase();
    const t2 = el('text', { x: f1(lx), y: f1(l.ly + 20), 'text-anchor': an, class: 'cl-lb-p' }, g); t2.textContent = pct(d[1]);
  });
  host.appendChild(svg);

  // legenda per schermi stretti
  const ul = document.createElement('ul'); ul.className = 'cl-pie-legend';
  DATA.forEach((d, i) => { const li = document.createElement('li'); li.dataset.i = i; li.innerHTML = `<i style="background:${d[2]}"></i><span>${d[0]}</span><b>${pct(d[1])}</b>`; ul.appendChild(li); });
  host.appendChild(ul);

  // evidenza al passaggio del mouse
  const hl = i => { host.classList.toggle('has-hl', i !== null); host.querySelectorAll('[data-i]').forEach(n => n.classList.toggle('is-hl', n.dataset.i == i)); };
  host.addEventListener('pointerover', e => { const n = e.target.closest('[data-i]'); if (n) hl(n.dataset.i); });
  host.addEventListener('pointerleave', () => hl(null));

  // entrata: la torta si "apre" a giro, poi compaiono le linee e i nomi
  const done = () => { draw(1); host.classList.add('is-done'); };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) { done(); return; }
  draw(0);
  new IntersectionObserver((en, io) => {
    if (!en[0].isIntersecting) return; io.disconnect();
    const t0 = performance.now(), dur = 1500;
    const step = t => { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3); draw(e); if (k < 1) requestAnimationFrame(step); else done(); };
    requestAnimationFrame(step);
  }, { threshold: .3 }).observe(host);
})();
