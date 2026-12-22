/* Bagliore azzurro sullo schermo del monitor: due macchie di luce che
   si spostano a caso (posizione e durata casuali) in loop continuo. */
(function(){
  var g=document.querySelector('.sw-glow');if(!g)return;
  var blobs=g.querySelectorAll('i');
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches){
    blobs.forEach(function(b,i){b.style.setProperty('--x',i?'95%':'15%');b.style.setProperty('--y',i?'20%':'10%')});return;
  }
  function r(a,b){return a+Math.random()*(b-a)}
  function move(b){
    var t=r(2.6,5.5);
    b.style.setProperty('--t',t+'s');
    b.style.setProperty('--x',r(-10,120)+'%');
    b.style.setProperty('--y',r(-15,40)+'%');
    b.style.opacity=r(.45,.95).toFixed(2);
    setTimeout(function(){move(b)},t*1000);
  }
  blobs.forEach(function(b,i){setTimeout(function(){move(b)},i*700)});
})();
