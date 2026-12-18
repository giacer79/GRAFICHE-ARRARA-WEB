(function(){
  var root=document.documentElement,body=document.body;
  function native(){return body.classList.contains('ga-native-dark')?'dark':'light'}
  function current(){var t=root.getAttribute('data-theme');return t==='dark'||t==='light'?t:native()}
  var b=document.createElement('button');
  b.type='button';b.className='ga-theme';
  b.innerHTML='<svg class="i-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg><svg class="i-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  function sync(){var c=current();b.setAttribute('data-mode',c);b.setAttribute('aria-label',c==='dark'?'Passa al tema chiaro':'Passa al tema scuro');b.title=b.getAttribute('aria-label')}
  b.addEventListener('click',function(){
    var next=current()==='dark'?'light':'dark';
    root.setAttribute('data-theme',next);
    try{localStorage.setItem('ga-theme',next)}catch(e){}
    sync();
  });
  sync();(document.querySelector('.header-inner')||body).appendChild(b);
})();
