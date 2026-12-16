/* Splash controller: app readiness and artwork presentation are separate. */
(()=>{
  const splash=document.getElementById?.('urara-splash'), shell=document.getElementById?.('app-shell');
  if(!splash||!shell)return;
  const dots=document.getElementById('urara-splash-dots'), error=document.getElementById('urara-splash-error'), retry=document.getElementById('urara-splash-retry');
  const brand=splash.querySelector?.('.urara-splash-brand');
  let ready=false,closing=false;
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
  function close(){
    if(closing)return;closing=true;
    shell.removeAttribute('inert');shell.setAttribute('aria-busy','false');
    splash.setAttribute('aria-hidden','true');splash.setAttribute('aria-busy','false');splash.classList.add('is-ready');
    if(document.hidden||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){splash.hidden=true;return}
    const hide=()=>{splash.hidden=true};
    splash.addEventListener('transitionend',e=>{if(e.target===splash&&e.propertyName==='opacity')hide()});
    // Cleanup only; no artificial loading delay.
    setTimeout(hide,380);
  }
  window.URARA_SPLASH={ready(){
    if(ready)return;
    ready=true;
    window.removeEventListener('error',scriptError,true);
    // Loading is actually finished; freeze the dots during the visual handoff.
    splash.classList.add('is-loaded');splash.setAttribute('aria-busy','false');
    if(document.hidden||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches||!window.requestAnimationFrame){close();return}
    const images=Array.from(splash.querySelectorAll?.('img')||[]);
    // Await only the brand/decoration's actual decode, not a fixed hold.
    // A deadline is a fail-open guard for missing or stalled art, never a minimum.
    let guard=setTimeout(close,700);
    const proceed=()=>{
      if(closing)return;
      // Two frame callbacks give the already loaded artwork a rendering opportunity.
      window.requestAnimationFrame(()=>window.requestAnimationFrame(()=>{
        if(closing)return;
        // Finish the short entrance animation if still running, then crossfade.
        const animations=brand?.getAnimations?.()||[];
        const entrance=animations.filter(a=>a.animationName==='urara-brand-in'&&a.playState!=='finished');
        Promise.allSettled(entrance.map(a=>a.finished)).then(()=>{
          clearTimeout(guard);close();
        });
      }));
    };
    Promise.allSettled(images.map(img=>Promise.resolve().then(()=>img.decode?.()))).then(proceed);
    document.addEventListener('visibilitychange',()=>{if(document.hidden){clearTimeout(guard);close()}},{once:true});
  }};
})();
