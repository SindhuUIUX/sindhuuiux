/* light / dark toggle for the monochrome theme */
(function(){
  var root=document.documentElement;
  function set(m){root.dataset.mode=m;try{localStorage.setItem('mode',m)}catch(e){}
    var b=document.querySelector('.mtog');if(b){b.setAttribute('aria-pressed',m==='dark');b.setAttribute('aria-label',m==='dark'?'Switch to light mode':'Switch to dark mode')}}
  function init(){
    var b=document.createElement('button');b.type='button';b.className='mtog';
    b.innerHTML='<svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg><svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
    b.addEventListener('click',function(){root.classList.add('mswap');set(root.dataset.mode==='dark'?'light':'dark');setTimeout(function(){root.classList.remove('mswap')},400)});
    document.body.appendChild(b);set(root.dataset.mode==='dark'?'dark':'light')}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
