// Chromium smoke test, no dependencies besides a Chrome/Chromium executable and Node 22.
const assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path'),http=require('node:http');
const {spawn,spawnSync}=require('node:child_process');
const docs=path.join(__dirname,'../docs');
const chrome=process.env.CHROME_BIN||['google-chrome','chromium','chromium-browser'].find(x=>spawnSync('which',[x],{encoding:'utf8'}).status===0);
if(!chrome)throw Error('Chrome/Chromium required for real browser smoke test');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function until(fn,description,timeout=15000){const deadline=Date.now()+timeout;let last;while(Date.now()<deadline){try{last=await fn();if(last)return last}catch(e){last=e}await sleep(75)}throw Error(description+' timed out: '+String(last))}
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'urara-chrome-'));
const gates=new Map();
const mime={'.js':'application/javascript','.html':'text/html; charset=utf-8','.css':'text/css','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{
 const u=new URL(req.url,'http://localhost'),parts=u.pathname.split('/').filter(Boolean),id=parts.shift(),file=parts.join('/')||'index.html';
 if(!id||!/^case\d+$/.test(id)||file.includes('..')){res.writeHead(404);res.end();return}
 const send=()=>{const p=path.join(docs,file);if(!fs.existsSync(p)||!fs.statSync(p).isFile()){res.writeHead(404);res.end();return}res.writeHead(200,{'Content-Type':mime[path.extname(p)]||'application/octet-stream','Cache-Control':'no-store'});res.end(fs.readFileSync(p))};
 if(file==='app.js'&&gates.has(id)){const g=gates.get(id);g.requested=true;g.release=()=>{if(g.fail){res.writeHead(404);res.end()}else send()};return}
 send();
});
async function main(){
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const origin='http://127.0.0.1:'+server.address().port;
 const child=spawn(chrome,['--headless=new','--no-sandbox','--disable-dev-shm-usage','--disable-background-networking','--remote-debugging-port=0','--user-data-dir='+tmp,'about:blank'],{stdio:'ignore'});
 let ws;
 try{
  const port=await until(()=>fs.existsSync(path.join(tmp,'DevToolsActivePort'))&&fs.readFileSync(path.join(tmp,'DevToolsActivePort'),'utf8').split('\n')[0],'DevTools startup');
  const target=await until(async()=>{const list=await (await fetch('http://127.0.0.1:'+port+'/json/list')).json();return list.find(x=>x.type==='page')},'page target');
  ws=new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve,reject)=>{ws.addEventListener('open',resolve,{once:true});ws.addEventListener('error',reject,{once:true})});
  let seq=0;const pending=new Map();
  ws.addEventListener('message',event=>{const data=JSON.parse(event.data);if(data.id&&pending.has(data.id)){const p=pending.get(data.id);pending.delete(data.id);data.error?p.reject(Error(data.error.message)):p.resolve(data.result)}});
  const call=(method,params={})=>new Promise((resolve,reject)=>{const id=++seq;pending.set(id,{resolve,reject});ws.send(JSON.stringify({id,method,params}))});
  const ev=async expression=>{const r=await call('Runtime.evaluate',{expression,returnByValue:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.text);return r.result.value};
  await call('Page.enable');await call('Network.enable');await call('Network.setCacheDisabled',{cacheDisabled:true});
  const sizes=[[320,568],[360,800],[412,915],[864,1536],[800,360]];
  for(let i=0;i<sizes.length;i++){
   const [width,height]=sizes[i],id='case'+i,g={};gates.set(id,g);
   await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:true});
   await call('Page.navigate',{url:origin+'/'+id+'/'});
   await until(()=>g.requested&&g.release,'app data gate '+id);
   const layout=await until(async()=>ev(`(()=>{const s=document.querySelector('#urara-splash'),b=document.querySelector('.urara-splash-brand'),d=document.querySelector('#urara-splash-dots'),shell=document.querySelector('#app-shell');if(!s||!b||!d||!shell||!window.URARA_SPLASH||!b.querySelector('img').naturalWidth)return null;const r=b.getBoundingClientRect(),q=d.getBoundingClientRect();return {visible:!s.hidden,inert:shell.inert,brand:[r.x,r.y,r.width,r.height],dots:[q.x,q.y,q.width,q.height],animations:[...d.children].map(x=>getComputedStyle(x).animationDelay),vw:innerWidth,vh:innerHeight}})()`),'splash render');
   assert.equal(layout.visible,true);assert.equal(layout.inert,true);
   const [x,y,w,h]=layout.brand,[dx,dy,dw,dh]=layout.dots;
   assert.ok(x>=0&&y>=0&&x+w<=layout.vw+1&&y+h<dy&&dy+dh<=layout.vh+1&&dx>=0&&dx+dw<=layout.vw+1,JSON.stringify(layout));
   assert.ok(Math.abs(w/h-365/525)<.01);assert.deepEqual(layout.animations,['0s','0.15s','0.3s']);
   g.release();await until(()=>ev("document.querySelector('#urara-splash')?.hidden && !document.querySelector('#app-shell')?.inert && document.querySelector('#main')?.textContent.includes('한자 도감')"),'real app ready');
   assert.equal(await ev("document.querySelector('#app-shell').getAttribute('aria-busy')"),'false');
   console.log('SPLASH_BROWSER PASS '+width+'x'+height);
  }
  // Fast startup without a network gate: observe a genuinely visible frame before fade-out.
  // Repeat with the installed service worker serving all data offline.
  await call('Page.addScriptToEvaluateOnNewDocument',{source:`(()=>{window.__splashFrames=[];function sample(){const s=document.querySelector('#urara-splash'),b=s?.querySelector('.urara-splash-brand'),img=b?.querySelector('img');if(s&&b&&img&&!s.hidden){const opacity=Number(getComputedStyle(s).opacity)*Number(getComputedStyle(b).opacity);window.__splashFrames.push({opacity,loaded:img.complete&&img.naturalWidth>0,closing:s.classList.contains('is-ready')});}if(!s?.hidden)requestAnimationFrame(sample);}requestAnimationFrame(sample)})()`});
  const fast='case8';await call('Emulation.setDeviceMetricsOverride',{width:412,height:915,deviceScaleFactor:1,mobile:true});
  await call('Network.setCacheDisabled',{cacheDisabled:false});await call('Page.navigate',{url:origin+'/'+fast+'/'});
  const checkFast=async label=>{
   await until(()=>ev("document.querySelector('#urara-splash')?.hidden && !document.querySelector('#app-shell')?.inert && document.querySelector('#main')?.textContent.includes('한자 도감')"),label+' app ready');
   const frames=await ev('window.__splashFrames');
   assert.ok(frames.some(f=>f.loaded&&f.opacity>=.5&&!f.closing),JSON.stringify(frames));
   console.log('SPLASH_BROWSER PASS '+label+' visible brand frame');
  };
  await checkFast('ungated startup');

  // Real browser example lookup: check keyboard/click, ruby toggle and no learning mutation.
  const lookup=await ev(`(()=>{const w=all().find(w=>w.word==='早い'&&examplesFor(w).length);if(!w)return null;
   detailId=w.id;goto('detail');const buttons=[...document.querySelectorAll('.example-token')];
   const b=buttons.find(b=>exampleCandidates(b.dataset.exampleToken,b.dataset.exampleReading,exampleDictionary()).length);
   if(!b)return null;const article=b.closest('.example-item'),p=article.querySelector('.example-lookup'),before=JSON.stringify(state.records);
   b.click();const open=!p.hidden&&b.getAttribute('aria-pressed')==='true'&&p.querySelector('.example-lookup-entry')!==null;
   p.querySelector('[data-example-close]').click();const closed=p.hidden&&b.getAttribute('aria-pressed')==='false';
   const beforeRuby=document.querySelectorAll('.example-ja ruby').length;document.querySelector('[data-action="exampleFur"]').click();
   const afterRuby=document.querySelectorAll('.example-ja ruby').length;
   document.querySelector('[data-action="exampleFur"]').click();
   return {open,closed,beforeRuby,afterRuby,unchanged:before===JSON.stringify(state.records),tokens:buttons.length};
  })()`);
  assert.ok(lookup&&lookup.open&&lookup.closed&&lookup.unchanged&&lookup.tokens>0,JSON.stringify(lookup));
  assert.ok(lookup.beforeRuby>0&&lookup.afterRuby===0,JSON.stringify(lookup));
  console.log('EXAMPLE_LOOKUP_BROWSER PASS '+JSON.stringify(lookup));


  const checkMorph=async label=>{
   const result=await ev(`(()=>{const idx=exampleDictionary(),seg=new Intl.Segmenter('ja',{granularity:'word'});const e=Object.values(URARA_EXAMPLES).flat().find(e=>URARA_MORPH_BOUNDARIES[e.id]?.some(h=>h[2]==='かけましょう'));if(!e)return null;const h=URARA_MORPH_BOUNDARIES[e.id].find(h=>h[2]==='かけましょう');
    const base=exampleTokens(e,idx,seg),tokens=exampleDisplayTokens(e,idx,seg);if(!tokens.some(t=>t.surface===h[2]))return null;
    const a=document.createElement('article');a.className='example-item';a.innerHTML='<div class="example-ja">'+interactiveSentence(e)+'</div><div class="example-lookup" hidden></div>';document.body.appendChild(a);
    try{const b=[...a.querySelectorAll('.example-token')].find(x=>x.dataset.exampleToken===h[2]);if(!b)return null;const records=JSON.stringify(state.records);b.click();return {opened:!a.querySelector('.example-lookup').hidden,meaning:!!a.querySelector('.example-lookup-entry'),unchanged:records===JSON.stringify(state.records),source:tokens.map(t=>t.surface).join('')===e.ja,baselineMissing:!base.some(t=>t.surface===h[2]),entries:Object.keys(URARA_MORPH_BOUNDARIES).length};}finally{a.remove();}
   })()`);
   assert.ok(result?.opened&&result.meaning&&result.unchanged&&result.source&&result.entries===307,JSON.stringify(result));
   console.log('MORPH_BROWSER PASS '+label+' '+JSON.stringify(result));
  };
  await checkMorph('online');

  const checkStable=async label=>{
   const result=await ev(`(()=>{const idx=exampleDictionary(),ids=[222600,192885,79333,101169,206358,172419,230690],allExamples=Object.values(URARA_EXAMPLES).flat(),before=JSON.stringify(state.records);const original=Intl.Segmenter;let count=0,closed=true,nowrap=true;
    try{Intl.Segmenter=undefined;for(const id of ids){const e=allExamples.find(e=>e.id===id);if(!e)return null;const a=document.createElement('article');a.className='example-item';a.style.maxWidth='270px';a.innerHTML='<div class="example-ja">'+interactiveSentence(e)+'</div><div class="example-lookup" hidden></div>';document.body.appendChild(a);
     try{const tokens=exampleDisplayTokens(e,idx,null),buttons=[...a.querySelectorAll('.example-token')];if(buttons.length!==tokens.filter(t=>t.word).length||tokens.map(t=>t.surface).join('')!==e.ja)return null;for(const b of buttons){b.click();const p=a.querySelector('.example-lookup');if(p.hidden||p.querySelector('.notice'))return null;const close=p.querySelector('[data-example-close]');nowrap=nowrap&&getComputedStyle(close).whiteSpace==='nowrap';close.click();closed=closed&&p.hidden;count++;}}finally{a.remove();}
    }}finally{Intl.Segmenter=original;}
    return {count,closed,nowrap,unchanged:before===JSON.stringify(state.records),entries:Object.keys(URARA_EXAMPLE_SEGMENTS).length};
   })()`);
   assert.ok(result&&result.count>40&&result.closed&&result.nowrap&&result.unchanged&&result.entries===12613,JSON.stringify(result));
   console.log('STABLE_SEGMENT_BROWSER PASS '+label+' '+JSON.stringify(result));
  };
  await checkStable('online');

  const checkContext=async label=>{
   const result=await ev(`(()=>{const unique=new Map(Object.values(URARA_EXAMPLES).flat().map(e=>[e.id,e])),before=JSON.stringify(state.records);let count=0,fallback=0,errors=0,expected=0;
    const sample=Object.entries(URARA_EXAMPLE_CONTEXT).slice(0,60);for(const [id,entry] of sample){expected+=entry[1].length;const e=unique.get(Number(id));if(!e){errors++;continue;}const a=document.createElement('article');a.className='example-item';a.style.maxWidth='270px';a.innerHTML='<div class="example-ja">'+interactiveSentence(e)+'</div><div class="example-lookup" hidden></div>';document.body.appendChild(a);
     try{const buttons=[...a.querySelectorAll('.example-token')],p=a.querySelector('.example-lookup');for(const b of buttons){const start=Number(b.dataset.exampleContextStart),row=entry[1].find(x=>x[0]===start&&x[1]===b.dataset.exampleToken);if(!row)continue;
      b.click();const card=p.querySelector('.example-context-gloss');if(p.hidden||!card||!card.textContent.includes(row[4])||!card.textContent.includes(row[2])||!card.textContent.includes('AI 작성 초안'))errors++;
      const matches=exampleCandidates(b.dataset.exampleToken,b.dataset.exampleReading,exampleDictionary());
      if(p.querySelectorAll('.example-lookup-entry').length!==Math.min(matches.length,8))errors++;
      p.querySelector('[data-example-close]').click();if(!p.hidden)errors++;count++;
     }
     const plain=buttons.find(b=>b.dataset.exampleContextId===undefined);if(plain){plain.click();if(p.querySelector('.example-context-gloss'))errors++;p.querySelector('[data-example-close]').click();fallback++;}
     }finally{a.remove();}
    }
    return {count,expected,fallback,errors,unchanged:before===JSON.stringify(state.records)};
   })()`);
   assert.ok(result?.count>=50&&result.count===result.expected&&result.fallback>30&&result.errors===0&&result.unchanged,JSON.stringify(result));
   console.log('CONTEXT_PILOT_BROWSER PASS '+label+' '+JSON.stringify(result));
  };
  await checkContext('online');
  const checkN1=async label=>{
   const result=await ev(`(()=>{const before=JSON.stringify(state.records),w=all().find(w=>w.id==='openjlpt-23f01f9d4e');if(!w)return null;
    detailId=w.id;goto('detail');const shown=document.querySelector('.meaning')?.textContent;
    const english=document.querySelector('details')?.textContent.includes(w.meaningEn);const draft=document.querySelector('#main').textContent.includes('한국어 번역 초안');
    begin('N1','quiz','new',10);const choices=study.choices||[];return {shown,english,draft,count:all().filter(w=>w.level==='N1').length,quiz:choices.length===4&&choices.every(c=>/[가-힣]/.test(c)),held:UNTRANSLATED_WORDS.length,unchanged:before===JSON.stringify(state.records)};
   })()`);
   assert.ok(result?.shown==="의지할 대상, 기대할 곳; 목표나 목적; 기대, 짐작"&&result.english&&result.draft&&result.count===3077&&result.quiz&&result.held===2&&result.unchanged,JSON.stringify(result));
   console.log('N1_BROWSER PASS '+label+' '+JSON.stringify(result));
  };
  await checkN1('online');

  const checkReported=async label=>{
   const result=await ev(`(()=>{const before=JSON.stringify(state.records),es=Object.values(URARA_EXAMPLES).flat(),results=[];
    for(const [id,surface,gloss] of [[185153,'小節','마디'],[90764,'ふけった','잠기다']]){const e=es.find(e=>e.id===id),a=document.createElement('article');a.className='example-item';a.innerHTML='<p class="example-ja">'+interactiveSentence(e)+'</p><div class="example-lookup" hidden></div>';document.body.appendChild(a);
     try{const b=[...a.querySelectorAll('[data-example-token]')].find(b=>b.dataset.exampleToken===surface);if(!b)return null;b.click();const p=a.querySelector('.example-lookup');results.push({id,shown:!p.hidden&&p.textContent.includes(gloss)&&!p.querySelector('.notice'),furigana:b.textContent.length>0});p.querySelector('[data-example-close]').click();if(!p.hidden)return null;}finally{a.remove();}}
    return {results,unchanged:before===JSON.stringify(state.records)};})()`);
   assert.ok(result?.results.length===2&&result.results.every(x=>x.shown&&x.furigana)&&result.unchanged,JSON.stringify(result));
   console.log('REPORTED_LOOKUP_BROWSER PASS '+label+' '+JSON.stringify(result));
  };
  await checkReported('online');





  await until(()=>ev('!!navigator.serviceWorker.controller'),'service worker active');
  await call('Network.emulateNetworkConditions',{offline:true,latency:0,downloadThroughput:0,uploadThroughput:0});
  try{const previous=await ev('performance.timeOrigin');await call('Page.reload');await until(()=>ev('performance.timeOrigin!=='+previous),'new offline navigation');await checkFast('offline cached startup');await checkMorph('offline');await checkStable('offline');await checkContext('offline');await checkN1('offline');await checkReported('offline')}finally{await call('Network.emulateNetworkConditions',{offline:false,latency:0,downloadThroughput:-1,uploadThroughput:-1})}
  // Missing app.js must not spin forever; real DOM displays retry.
  const id='case9',g={fail:true};gates.set(id,g);await call('Page.navigate',{url:origin+'/'+id+'/'});await until(()=>g.requested&&g.release,'failure gate');g.release();
  await until(()=>ev("!document.querySelector('#urara-splash-error')?.hidden && document.querySelector('#urara-splash-dots')?.hidden"),'startup error UI');
  console.log('SPLASH_BROWSER PASS initialization error');
 }finally{if(ws)ws.close();for(const g of gates.values())try{g.release?.()}catch{};child.kill();await sleep(200);server.close();try{fs.rmSync(tmp,{recursive:true,force:true})}catch{}}
}
main().catch(e=>{console.error(e);process.exitCode=1;server.close()});
