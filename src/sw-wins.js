/* Finestre web della pagina "Anche online": compaiono al passaggio di ciascuna delle 3 sezioni */
(function () {
  var wins = [].slice.call(document.querySelectorAll('.sw-wins'));
  if (!wins.length) return;
  var root = document.documentElement;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
  var mobile = window.matchMedia && matchMedia('(max-width:900px)');
  function show(w) { w.classList.add('is-in'); }
  if (reduce || !('IntersectionObserver' in window)) { wins.forEach(show); return; }
  /* con l'animazione a pixel le card compaiono dopo qualche secondo: le finestre aspettano la loro card */
  function cardReady(card) { return !root.classList.contains('sw-px') || !card || card.classList.contains('is-in'); }
  wins.forEach(function (w) {
    var card = document.getElementById(w.getAttribute('data-for'));
    var target = mobile && mobile.matches ? w : (card || w);
    var seen = false, done = false;
    function tryShow() {
      if (done || !seen) return;
      if (!cardReady(card)) { setTimeout(tryShow, 250); return; }
      done = true; setTimeout(function () { show(w); }, 350);
    }
    new IntersectionObserver(function (e) {
      if (e[0].isIntersecting) { seen = true; tryShow(); }
    }, { rootMargin: '0px 0px -18% 0px', threshold: 0.01 }).observe(target);
  });
})();
