/* Tassello "Ti serve anche un sito web?": entra da destra quando compare nello schermo (una volta sola). */
(function () {
  var rows = document.querySelectorAll('.web-tile-row');
  if (!rows.length) return;
  var reduce = false;
  try { reduce = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  if (reduce || !('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('wt-js');
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { var t = e.target; io.unobserve(t); setTimeout(function () { t.classList.add('is-in'); }, 450); setTimeout(function () { t.classList.add('is-live'); }, 1650); }
    });
  }, { threshold: 0.35 });
  rows.forEach(function (r) { io.observe(r); });
})();
