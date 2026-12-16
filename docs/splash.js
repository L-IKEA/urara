/* Splash controller: readiness is signalled by app.js after the initial render. */
(()=>{
  const splash=document.getElementById?.('urara-splash'), shell=document.getElementById?.('app-shell');
  if(!splash||!shell)return;
  const dots=document.getElementById('urara-splash-dots'), error=document.getElementById('urara-splash-error'), retry=document.getElementById('urara-splash-retry');
  let ready=false;
  function fail(){
    if(ready)return;
    dots.hidden=true;error.hidden=false;
    splash.setAttribute('aria-busy','false');
  }
  function scriptError(event){
    if(!ready&&(!event.target||event.target===window||event.target.tagName==='SCRIPT'))fail();
  }
  window.addEventListener('error',scriptError,true);
  document.addEventListener('DOMContentLoaded',()=>{if(!ready)fail()},{once:true});
  retry.addEventListener('click',()=>location.reload());
  window.URARA_SPLASH={ready(){
    if(ready)return;
    ready=true;
    window.removeEventListener('error',scriptError,true);
    shell.removeAttribute('inert');shell.setAttribute('aria-busy','false');
    splash.setAttribute('aria-hidden','true');splash.setAttribute('aria-busy','false');splash.classList.add('is-ready');
    if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){splash.hidden=true;return}
    // No minimum display time; fade out immediately. Timer only cleans up after the CSS transition.
    const hide=()=>{splash.hidden=true};
    splash.addEventListener('transitionend',e=>{if(e.target===splash&&e.propertyName==='opacity')hide()});
    setTimeout(hide,240);
  }};
})();
