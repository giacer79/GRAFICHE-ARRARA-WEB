/* Servizio web: le 3 immagini davanti allo schermo compaiono a pixel all'apertura */
(function(){
  var root=document.documentElement;if(!root.classList.contains('sw-px'))return;
  var art=document.querySelector('.sw-art');if(!art||!('IntersectionObserver' in window))return;
  var objs=[].slice.call(art.querySelectorAll('img.sw-obj'));
  var STEPS=[56,36,24,15,9,5,3,1];            // dimensione dei "pixel" (1 = nitido)
  var DELAY=[250,1000,1750], DUR=1000;
  function run(img,delay){
    var go=function(){
      var w=img.naturalWidth,h=img.naturalHeight;if(!w){return}
      var cv=document.createElement('canvas');cv.width=w;cv.height=h;cv.className=img.className;cv.setAttribute('role','img');cv.setAttribute('aria-label',img.alt);
      var ctx=cv.getContext('2d'),sm=document.createElement('canvas'),sx=sm.getContext('2d');
      cv.style.opacity=0;img.parentNode.insertBefore(cv,img);img.style.display='none';
      var t0=null;
      function frame(t){
        if(t0===null)t0=t;var p=Math.min(1,(t-t0)/DUR);
        var i=Math.min(STEPS.length-1,Math.floor(p*STEPS.length)),b=STEPS[i];
        ctx.clearRect(0,0,w,h);
        if(b<=1){ctx.imageSmoothingEnabled=true;ctx.drawImage(img,0,0)}
        else{var sw=Math.max(1,Math.round(w/b)),sh=Math.max(1,Math.round(h/b));sm.width=sw;sm.height=sh;sx.clearRect(0,0,sw,sh);sx.drawImage(img,0,0,sw,sh);ctx.imageSmoothingEnabled=false;ctx.drawImage(sm,0,0,sw,sh,0,0,w,h)}
        cv.style.opacity=Math.min(1,p*3);
        if(p<1)requestAnimationFrame(frame);else{cv.style.opacity=1;img.style.display='';img.style.visibility='visible';cv.remove()}
      }
      requestAnimationFrame(frame);
    };
    setTimeout(function(){img.complete?go():img.addEventListener('load',go,{once:true})},delay);
  }
  var done=false;
  new IntersectionObserver(function(es,io){
    es.forEach(function(e){if(e.isIntersecting&&!done){done=true;io.disconnect();objs.forEach(function(o,i){o.loading='eager';run(o,DELAY[i]||0)})}});
  },{threshold:.08}).observe(art);
  /* rete di sicurezza: se qualcosa non parte, le immagini compaiono comunque */
  setTimeout(function(){objs.forEach(function(o){if(!done)o.style.visibility='visible'})},6000);
})();
