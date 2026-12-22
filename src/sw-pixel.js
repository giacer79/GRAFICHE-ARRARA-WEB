/* Servizio web — sequenza della scena:
   1) all'apertura compare il monitor, poi si aggiungono le 3 fasce arancioni;
   2) quando inizia lo scroll compaiono a pixel, una dopo l'altra, le 3 immagini. */
(function(){
  var root=document.documentElement;if(!root.classList.contains('sw-px'))return;
  var scene=document.querySelector('.sw-scene');if(!scene)return;
  var layers=[].slice.call(scene.querySelectorAll('img.sw-l:not(.sw-l--all)')),allL=scene.querySelector('.sw-l--all');
  var objs=[].slice.call(scene.querySelectorAll('img.sw-obj'));
  /* --- 1) strati: monitor, poi fasce sinistra, alto, destra --- */
  var LD=[200,900,1300,1700];
  function start(){layers.forEach(function(l,i){l.loading='eager';setTimeout(function(){l.classList.add('is-in')},LD[i]||0)});if(allL){allL.loading='eager';setTimeout(function(){allL.classList.add('is-in')},LD[3]+800)}}
  var bg=scene.querySelector('.sw-bg');bg.loading='eager';
  (bg.complete&&bg.naturalWidth)?start():bg.addEventListener('load',start,{once:true});
  /* --- 2) immagini a pixel allo scroll --- */
  var STEPS=[48,24,12,6,3,1],DELAY=[0,320,640],DUR=450,fired=false;
  function pix(img,delay){
    objs.forEach(function(o){o.loading='eager'});
    var go=function(){
      var w=img.naturalWidth,h=img.naturalHeight;if(!w)return;
      var cv=document.createElement('canvas');cv.width=w;cv.height=h;cv.className=img.className;cv.setAttribute('role','img');cv.setAttribute('aria-label',img.alt);
      var ctx=cv.getContext('2d'),sm=document.createElement('canvas'),sx=sm.getContext('2d');
      cv.style.opacity=0;img.parentNode.insertBefore(cv,img);img.style.display='none';
      var t0=null;
      (function frame(t){
        if(t0===null)t0=t;var p=Math.min(1,(t-t0)/DUR),b=STEPS[Math.min(STEPS.length-1,Math.floor(p*STEPS.length))];
        ctx.clearRect(0,0,w,h);
        if(b<=1){ctx.imageSmoothingEnabled=true;ctx.drawImage(img,0,0)}
        else{var sw=Math.max(1,Math.round(w/b)),sh=Math.max(1,Math.round(h/b));sm.width=sw;sm.height=sh;sx.drawImage(img,0,0,sw,sh);ctx.imageSmoothingEnabled=false;ctx.drawImage(sm,0,0,sw,sh,0,0,w,h)}
        cv.style.opacity=Math.min(1,p*3);
        if(p<1)requestAnimationFrame(frame);else{img.style.display='';img.style.visibility='visible';cv.remove()}
      })(performance.now());
    };
    setTimeout(function(){img.complete&&img.naturalWidth?go():img.addEventListener('load',go,{once:true})},delay);
  }
  function fire(){
    if(fired)return;fired=true;window.removeEventListener('scroll',onScroll);window.removeEventListener('wheel',fire);window.removeEventListener('touchmove',fire);
    objs.forEach(function(o,i){pix(o,DELAY[i]||0)});
  }
  function onScroll(){if((window.pageYOffset||0)>6)fire()}
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('wheel',fire,{passive:true});window.addEventListener('touchmove',fire,{passive:true});
  onScroll();
  /* rete di sicurezza: se nessuno scorre, le immagini compaiono comunque */
  setTimeout(fire,20000);
})();
