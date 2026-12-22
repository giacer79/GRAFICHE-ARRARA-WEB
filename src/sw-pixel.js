/* Servizio web — sequenza della scena:
   monitor e fasce fissi; dopo 1 s le 3 immagini compaiono a pixel una dopo l'altra,
   poi compaiono titoletti e testi. */
(function(){
  var root=document.documentElement;if(!root.classList.contains('sw-px'))return;
  var scene=document.querySelector('.sw-scene');if(!scene)return;
  var objs=[].slice.call(scene.querySelectorAll('img.sw-obj'));
  /* --- 2) immagini a pixel dopo 1 s --- */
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
        try{
        if(t0===null)t0=t;var p=Math.min(1,(t-t0)/DUR),b=STEPS[Math.min(STEPS.length-1,Math.floor(p*STEPS.length))];
        ctx.clearRect(0,0,w,h);
        if(b<=1){ctx.imageSmoothingEnabled=true;ctx.drawImage(img,0,0)}
        else{var sw=Math.max(1,Math.round(w/b)),sh=Math.max(1,Math.round(h/b));sm.width=sw;sm.height=sh;sx.drawImage(img,0,0,sw,sh);ctx.imageSmoothingEnabled=false;ctx.drawImage(sm,0,0,sw,sh,0,0,w,h)}
        cv.style.opacity=Math.min(1,p*3);
        if(p<1)requestAnimationFrame(frame);else{img.style.display='';img.style.visibility='visible';cv.remove()}
        }catch(e){img.style.display='';img.style.visibility='visible';cv.remove()}
      })(performance.now());
    };
    setTimeout(function(){img.complete&&img.naturalWidth?go():img.addEventListener('load',go,{once:true})},delay);
  }
  var cards=[].slice.call(document.querySelectorAll('.sw-card'));
  function showCards(){
    cards.forEach(function(c,i){setTimeout(function(){c.classList.add('is-in')},i*180)});
    /* ultimo elemento della sequenza: il bagliore azzurro sullo schermo */
    var g=document.querySelector('.sw-glow');
    if(g)setTimeout(function(){g.classList.add('is-on')},cards.length*180+700);
  }
  function fire(){
    if(fired)return;fired=true;
    objs.forEach(function(o,i){pix(o,DELAY[i]||0)});
    setTimeout(showCards,DELAY[DELAY.length-1]+DUR+150);
  }
  /* parte da sola dopo 1 secondo */
  setTimeout(fire,1000);
  /* rete di sicurezza: titoli e testi non restano mai nascosti */
  setTimeout(showCards,9000);
})();
