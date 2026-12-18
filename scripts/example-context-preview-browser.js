'use strict';
// Runs only in the copied preview's dedicated check page, not in production.
(function(){
 const fail=m=>{throw Error(m);};
 const check=(ok,m)=>{if(!ok)fail(m);};
 const stats={gloss:0,skip:0,held:0,pending:0,clicks:0};
 const summary=document.createElement('pre');summary.id='context-preview-browser-result';document.body.append(summary);
 const article=document.createElement('article');article.className='example-item';
 article.style.cssText='position:fixed;left:-10000px;top:0';document.body.append(article);
 try{
  const examples=new Map();
  for(const list of Object.values(URARA_EXAMPLES))for(const e of list)if(!examples.has(e.id))examples.set(e.id,e);
  const index=exampleDictionary(),segmenter=new Intl.Segmenter('ja',{granularity:'word'});
  for(const r of URARA_CONTEXT_PREVIEW_CASES){
   const key=r.id+':'+r.start,e=examples.get(r.id);
   check(e&&exampleSourceKey(e)===r.key,'browser source '+key);
   const tokens=exampleDisplayTokens(e,index,segmenter).filter(t=>t.word);
   const i=tokens.findIndex(t=>t.units[0].start===r.start&&t.surface===r.surface&&t.reading===r.tokenReading);
   check(i>=0,'browser token '+key);
   const c=exampleContextGloss(e,tokens[i]);
   if(r.status==='gloss'){
    check(c&&['base','reading','gloss','note'].every(f=>c[f]===r[f]),'browser context '+key);
    check(exampleContextAt(r.id,r.key+'-stale',r.start,r.surface)===null,'stale source must not show '+key);
    check(exampleContextAt(r.id,r.key,r.start,r.surface+'-different')===null,'stale surface must not show '+key);
   }else check(c===null,'unapproved context exposed '+key);
   stats[r.status]++;
   // Verify the actual DOM and delegated click behavior, not only lookup data.
   if(r.status==='gloss'||r.status==='skip'){
    article.innerHTML='<p class="example-ja" lang="ja">'+interactiveSentence(e)+'</p><div class="example-lookup" aria-live="polite" hidden></div>';
    const btn=article.querySelectorAll('.example-token')[i],panel=article.querySelector('.example-lookup');
    check(btn&&btn.dataset.exampleToken===r.surface,'button mismatch '+key);
    if(r.status==='gloss'){
     check(btn.dataset.exampleContextId===String(r.id)&&btn.dataset.exampleContextKey===r.key&&btn.dataset.exampleContextStart===String(r.start),'button context attrs '+key);
    }else check(btn.dataset.exampleContextId===undefined,'unexpected context attrs '+key);
    btn.click();
    check(!panel.hidden&&btn.getAttribute('aria-pressed')==='true','click did not open panel '+key);
    const section=panel.querySelector('.example-context-gloss');
    if(r.status==='gloss'){
     check(section,'missing context section '+key);
     check(section.querySelector('p b')?.textContent===r.gloss,'rendered Korean meaning '+key);
     check(section.querySelector(':scope > div > b')?.textContent===r.base,'rendered lemma '+key);
     check(section.querySelector(':scope > div > small')?.textContent===r.reading,'rendered reading '+key);
     check([...section.querySelectorAll('small')].at(-1)?.textContent===r.note,'rendered explanation '+key);
     check(panel.querySelector('.example-dictionary-label'),'dictionary section label '+key);
    }else{
     check(!section,'skip must not show context '+key);
     check(panel.querySelector('.example-lookup-entry')||panel.textContent.includes('문법·조사 용법 후보'),'dictionary fallback absent '+key);
    }
    panel.querySelector('[data-example-close]').click();
    check(panel.hidden&&btn.getAttribute('aria-pressed')==='false','close did not reset '+key);
    stats.clicks++;
   }
  }
  article.remove();
  document.documentElement.dataset.previewCheck='pass';
  summary.textContent='CONTEXT_BROWSER '+JSON.stringify(stats);
 }catch(err){
  article.remove();document.documentElement.dataset.previewCheck='fail';
  summary.textContent='CONTEXT_BROWSER_FAIL '+String(err?.message||err);console.error(err);
 }
})();
