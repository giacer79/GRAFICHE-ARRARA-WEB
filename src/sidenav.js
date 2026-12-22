/* Barra menu laterale: copia i link del menu principale della pagina e li mostra in verticale
   non appena l'header esce dallo schermo. */
(function () {
  var nav = document.getElementById('site-nav');
  var header = document.querySelector('.site-header');
  if (!nav || !header) return;
  var bar = document.createElement('nav');
  bar.className = 'ac-side';
  bar.setAttribute('aria-label', 'Menu rapido');
  /* Iconcina web azzurra in alto: porta alla pagina "Anche online" */
  var web = document.createElement('a');
  web.className = 'ac-web';
  web.href = 'servizio-web.html';
  web.setAttribute('aria-label', 'Anche online: siti web');
  web.title = 'Anche online';
  web.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c2.8 2.8 4.2 6 4.2 9.5S14.8 18.7 12 21.5C9.2 18.7 7.8 15.5 7.8 12S9.2 5.3 12 2.5z"/></svg>';
  if (/servizio-web\.html$/.test(location.pathname)) web.classList.add('active');
  bar.appendChild(web);
  nav.querySelectorAll('a').forEach(function (a) {
    var c = a.cloneNode(true);
    c.removeAttribute('id');
    bar.appendChild(c);
  });
  document.body.appendChild(bar);
  function set(on) { bar.classList.toggle('is-on', on); }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (e) { set(!e[0].isIntersecting); }).observe(header);
  } else {
    var f = function () { set(window.scrollY > header.offsetHeight); };
    window.addEventListener('scroll', f, { passive: true }); f();
  }
  /* Il colore della barra segue la fascia che le scorre sotto */
  var tick = false;
  function bgUnder(el) {
    while (el && el !== document.documentElement) {
      var c = getComputedStyle(el).backgroundColor, m = c.match(/[\d.]+/g);
      if (m && (m.length < 4 || parseFloat(m[3]) > 0.5)) return [+m[0], +m[1], +m[2]];
      el = el.parentElement;
    }
    return [17, 29, 45];
  }
  function tint() {
    tick = false;
    var r = bar.getBoundingClientRect();
    if (!r.width) return;
    var x = Math.max(0, r.left - 8), links = bar.children;
    for (var i = 0; i < links.length; i++) {
      var l = links[i], lr = l.getBoundingClientRect();
      var rgb = bgUnder(document.elementFromPoint(x, lr.top + lr.height / 2));
      var key = rgb.join();
      if (l._k === key) continue;
      l._k = key;
      var lum = (0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]) / 255, dark = lum < 0.55, s = l.style;
      s.setProperty('--bg', 'rgba(' + key + ',.38)');
      s.setProperty('--ts', dark ? '0 1px 3px rgba(0,0,0,.45)' : 'none');
      s.setProperty('--fg', dark ? '#fff' : '#111d2d');
      s.setProperty('--ln', dark ? 'rgba(255,255,255,.22)' : 'rgba(17,29,45,.22)');
      s.setProperty('--wc', dark ? '#4fd8ff' : '#0a8fcf');
      s.setProperty('--hv', dark ? 'rgba(255,255,255,.14)' : 'rgba(17,29,45,.1)');
    }
  }
  function queue() { if (!tick) { tick = true; requestAnimationFrame(tint); } }
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  tint();
})();
