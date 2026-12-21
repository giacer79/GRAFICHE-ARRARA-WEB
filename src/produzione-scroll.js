/* Pagina Produzione: man mano che si scrolla, box e immagini arrivano da fuori pagina (dai lati) e si compongono.
   Alcuni elementi (immagini principali, gallerie Tabloid e Cartotecnica) invece si aprono in orizzontale da una linea centrale.
   Animazione legata allo scroll, una volta sola: tornando su gli elementi restano al loro posto. */
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var root = document.documentElement;
  var items = Array.prototype.slice.call(document.querySelectorAll('.am-item'));
  var targets = [];
  function add(el, extra, mode) { if (el) targets.push({ el: el, dir: 1, delay: extra || 0, mode: mode || 'fly' }); }
  items.forEach(function (it) {
    it.classList.remove('pg-reveal');            // niente doppia animazione
    if (it.id === 'scatole') {
      var stage = it.querySelector('.bx-stage');
      var big = it.querySelector('.bx-box:not(.bx-box--small):not(.bx-box--lumea)'), sm = it.querySelector('.bx-box--small'), lu = it.querySelector('.bx-box--lumea');
      // scatola grande: entra da destra, finisce a +20°; scatolina bianca: entra da sinistra, finisce a -14° (un po' dopo)
      if (big) targets.push({ el: big, item: it, stage: stage, dir: 1, final: 20, spin: -300, lag: 0, mode: 'box', delay: 0 });
      if (sm) targets.push({ el: sm, item: it, stage: stage, dir: -1, final: -14, spin: -330, lag: 0.38, from: 'right', mode: 'box', delay: 0 });
      // Luméa: arriva per ultima dal basso, ruota e si posa; poi spuntano le foglie da sotto
      if (lu) targets.push({ el: lu, item: it, stage: stage, dir: 0, final: -22, spin: 200, lag: 0.5, from: 'bottom', mode: 'box', delay: 0, leaves: true });
      // MaleStreet (viste dall'alto): scivolano da destra una dopo l'altra, senza ruotare né sovrapporsi
      var m1 = it.querySelector('.bx-box--m1'), m2 = it.querySelector('.bx-box--m2');
      if (m1) targets.push({ el: m1, item: it, stage: stage, dir: 1, final: 9, spin: 0, lag: 0.62, from: 'slide', mode: 'box', delay: 0 });
      return;
    }
    add(it.querySelector(':scope > .am-copy'));
    add(it.querySelector(':scope > .am-media'), .08, 'open');
    var blocks = it.querySelectorAll(':scope > .tb-block');
    Array.prototype.forEach.call(blocks, function (b) {
      add(b.querySelector('.tb-title'));
      var open = (b.id === 'tabloid' || b.id === 'cartotecnica') ? 'open' : 'fly';
      Array.prototype.forEach.call(b.querySelectorAll('.tb-fig'), function (f, i) { add(f, i * .07, open); });
    });
  });
  var band = document.querySelector('.am-cta-band .wrap');
  if (band) { add(band); }
  document.querySelectorAll('.am-item.pg-reveal,.am-cta-band .wrap>*').forEach(function (e) { e.classList.remove('pg-reveal'); });
  if (!targets.length) return;
  root.classList.add('prod-fly');
  targets.forEach(function (t) { t.el.setAttribute('data-fly', ''); });

  var vw = innerWidth, vh = innerHeight;
  var first = true;   // all'apertura: ciò che è già nello schermo è subito completo, si animano solo le sezioni più in basso
  function measure() {
    vw = innerWidth; vh = innerHeight;
    targets.forEach(function (t) { t.el.style.transform = 'none'; t.el.style.clipPath = 'none'; });
    targets.forEach(function (t) {
      if (t.mode === 'box') return;
      var r = t.el.getBoundingClientRect();
      t.dir = (r.left + r.width / 2) < vw / 2 ? -1 : 1;
      if (t.el.classList.contains('wrap')) t.dir = 0;   // fascia finale: sale dal basso
    });
  }
  function ease(p) { return 1 - Math.pow(1 - p, 3); }
  var ticking = false;
  function update() {
    ticking = false;
    targets.forEach(function (t) {
      if (t.mode === 'box') {   // scatole: entrano dai lati ruotando, con ombra che si definisce atterrando; coordinate allo scroll
        var sr = t.stage.getBoundingClientRect();
        // parte quando la sezione sbuca dal basso e finisce, per tutte le scatole, quando è centrata nello schermo
        var s0 = vh * 0.95, end = vh / 2 - sr.height / 2, span = Math.max(80, s0 - end);
        var pb = Math.max(0, Math.min(1, (s0 - sr.top - t.lag * span * 0.5) / (span * (1 - t.lag * 0.5))));
        if (first && sr.top < vh) pb = 1;
        pb = t.best = Math.max(t.best || 0, pb);
        var eb = ease(pb), inv = 1 - eb;
        t.done = eb >= 0.999;
        if (t.leaves && t.done) t.item.classList.add('leaves-on');
        var x = t.dir * inv * (vw * 0.65), y = inv * 60;
        if (t.from === 'slide') { x = inv * (vw - sr.left + 60); y = 0; }
        if (t.from === 'bottom') { x = 0; y = inv * (sr.height * 0.9); }
        if (t.from === 'right') {
          x = inv * (vw - sr.left + 120);
          y = inv * (sr.height * 0.62);
        }
        t.el.style.opacity = Math.min(1, eb * 4).toFixed(3);
        t.el.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) rotate(' + (t.final + inv * t.spin).toFixed(1) + 'deg) scale(' + (t.from === 'slide' ? 1 : 0.5 + 0.5 * eb).toFixed(3) + ')';
        if (t.from === 'slide') { t.el.style.filter = 'drop-shadow(' + (8 + 22 * eb).toFixed(1) + 'px ' + (3 + 7 * eb).toFixed(1) + 'px ' + (8 + 18 * eb).toFixed(1) + 'px rgba(10,20,25,' + (0.18 + 0.2 * eb).toFixed(2) + '))'; return; }
        t.el.style.filter = 'drop-shadow(0 ' + (6 + 20 * eb).toFixed(1) + 'px ' + (8 + 24 * eb).toFixed(1) + 'px rgba(10,20,25,' + (0.18 + 0.2 * eb).toFixed(2) + '))';
        return;
      }
      var r = t.el.getBoundingClientRect();
      // r.top non dipende dal translateX: il progresso resta stabile
      var start = vh * 0.98 - t.delay * vh * 0.25;
      var p = Math.max(0, Math.min(1, (start - r.top) / (vh * 0.52)));
      if (scrollY + vh >= root.scrollHeight - 2 && r.top < vh) p = 1;   // fondo pagina: completa
      if (first && r.top < vh) p = 1;
      p = t.best = Math.max(t.best || 0, p);
      var e = ease(p);
      if (t.mode === 'open') {   // si apre in orizzontale da una linea centrale, ma solo quando il fondo dell'elemento è già entrato nello schermo
        var base = Math.min(r.bottom, r.top + vh * 0.85);
        var po = Math.max(0, Math.min(1, (vh * 0.98 - t.delay * vh * 0.1 - base) / (vh * 0.3)));
        if (first && r.top < vh) po = 1;
        po = t.bestOpen = Math.max(t.bestOpen || 0, po);
        e = ease(po);
        var h = (1 - e) * 50;
        t.el.style.opacity = '1';
        t.el.style.transform = 'none';
        t.el.style.clipPath = e >= 0.999 ? 'none' : 'inset(' + h.toFixed(2) + '% 0 ' + h.toFixed(2) + '% 0)';
        return;
      }
      var x = t.dir * (1 - e) * vw * 0.75;
      var y = t.dir === 0 ? (1 - e) * 80 : 0;
      t.el.style.opacity = (0.15 + 0.85 * e).toFixed(3);
      t.el.style.transform = e >= 0.999 ? 'none' : 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) rotate(' + (t.dir * (1 - e) * 2.2).toFixed(2) + 'deg)';
    });
    boxesDone();
    first = false;
  }
  function boxesDone() {
    var bs = targets.filter(function (t) { return t.mode === 'box'; });
    if (bs.length) bs[0].item.classList.toggle('box-done', bs[0].done);
  }
  function req() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  addEventListener('scroll', req, { passive: true });
  addEventListener('resize', function () { measure(); req(); });
  addEventListener('load', function () { measure(); req(); });
  measure(); update();
})();
