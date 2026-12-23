/* Finestre web della pagina "Anche online".
   Desktop (con mouse): compaiono solo per una sezione alla volta, quando il mouse passa sull'immagine di quella sezione.
   Mobile / touch: ogni coppia compare sotto la sua card quando entra nello schermo. */
(function () {
  var wins = [].slice.call(document.querySelectorAll('.sw-wins'));
  if (!wins.length) return;
  var root = document.documentElement;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
  var mobile = window.matchMedia && matchMedia('(max-width:900px)');
  var hover = window.matchMedia && matchMedia('(hover:hover)');
  function show(w) { w.classList.add('is-in'); }
  function byId(id) { return wins.filter(function (w) { return w.getAttribute('data-for') === id; })[0]; }

  /* ---- desktop: rollover sull'immagine ---- */
  var map = [['.sw-obj--shop', 'sito-vetrina'], ['.sw-obj--landing', 'landing-page'], ['.sw-obj--coord', 'coordinato']];
  var objs = map.map(function (m) {
    var img = document.querySelector(m[0]);
    return { img: img, wins: byId(m[1]), data: null, tried: false };
  }).filter(function (o) { return o.img && o.wins; });
  var art = document.querySelector('.sw-art');

  function alphaData(o) {            /* maschera di trasparenza dell'immagine, per colpire la forma e non il rettangolo */
    if (o.tried) return o.data; o.tried = true;
    try {
      var w = 160, h = Math.max(1, Math.round(160 * o.img.naturalHeight / o.img.naturalWidth));
      var c = document.createElement('canvas'); c.width = w; c.height = h;
      var x = c.getContext('2d'); x.drawImage(o.img, 0, 0, w, h);
      o.data = { w: w, h: h, px: x.getImageData(0, 0, w, h).data };
    } catch (e) { o.data = null; }
    return o.data;
  }
  function hit(o, mx, my) {
    var r = o.img.getBoundingClientRect();
    if (mx < r.left || mx > r.right || my < r.top || my > r.bottom || !r.width) return false;
    var d = o.img.complete && o.img.naturalWidth ? alphaData(o) : null;
    if (!d) return true;
    var ix = Math.min(d.w - 1, Math.floor((mx - r.left) / r.width * d.w));
    var iy = Math.min(d.h - 1, Math.floor((my - r.top) / r.height * d.h));
    return d.px[(iy * d.w + ix) * 4 + 3] > 40;
  }
  var current = null, leaveT = 0, ticking = false, lx = 0, ly = 0;
  function set(o) {
    if (o === current) return;
    current = o;
    if (art) art.classList.toggle('has-win', !!o);
    objs.forEach(function (p) { p.wins.classList.toggle('is-in', p === o); });
  }
  function update() {
    ticking = false;
    var found = null;
    for (var i = objs.length - 1; i >= 0; i--) { if (hit(objs[i], lx, ly)) { found = objs[i]; break; } }
    if (found) { clearTimeout(leaveT); leaveT = 0; set(found); }
    else if (current && !leaveT) { leaveT = setTimeout(function () { leaveT = 0; set(null); }, 160); }
  }
  function onMove(e) { lx = e.clientX; ly = e.clientY; if (!ticking) { ticking = true; requestAnimationFrame(update); } }

  /* ---- mobile / touch: sotto la card ---- */
  function scrollMode() {
    if (!('IntersectionObserver' in window)) { wins.forEach(show); return; }
    function cardReady(card) { return !root.classList.contains('sw-px') || !card || card.classList.contains('is-in'); }
    wins.forEach(function (w) {
      var card = document.getElementById(w.getAttribute('data-for'));
      var seen = false, done = false;
      function tryShow() {
        if (done || !seen) return;
        if (!cardReady(card)) { setTimeout(tryShow, 250); return; }
        done = true; setTimeout(function () { show(w); }, 250);
      }
      new IntersectionObserver(function (e) { if (e[0].isIntersecting) { seen = true; tryShow(); } },
        { rootMargin: '0px 0px -12% 0px', threshold: 0.01 }).observe(w);
    });
  }

  if (reduce && !(hover && hover.matches && !mobile.matches)) { wins.forEach(show); return; }
  var desktop = hover && hover.matches && !mobile.matches;
  if (desktop && art) { document.addEventListener('mousemove', onMove, { passive: true }); art.addEventListener('mouseleave', function () { clearTimeout(leaveT); set(null); }); }
  else scrollMode();
})();
