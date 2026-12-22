'use strict';
// Extend the established real Chromium smoke suite, running on the isolated copy only.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{spawnSync}=require('node:child_process');
const root=path.resolve(__dirname,'..'),out=path.resolve(process.argv[2]);
assert.ok(fs.existsSync(path.join(out,'report.json')),'generate preview first');
assert.ok(!out.startsWith(root+path.sep)&&out!==root);
let src=fs.readFileSync(path.join(__dirname,'splash-browser.cjs'),'utf8');
const online="await checkN1('online');",offline="await checkN1('offline')";
assert.equal(src.split(online).length,2);assert.equal(src.split(offline).length,2);
const check=String.raw`
  const checkReported=async label=>{
   const result=await ev(\`(()=>{const before=JSON.stringify(state.records),es=Object.values(URARA_EXAMPLES).flat(),results=[];
    for(const [id,surface,gloss] of [[185153,'小節','마디'],[90764,'ふけった','잠기다']]){const e=es.find(e=>e.id===id),a=document.createElement('article');a.className='example-item';a.innerHTML='<p class="example-ja">'+interactiveSentence(e)+'</p><div class="example-lookup" hidden></div>';document.body.appendChild(a);
     try{const b=[...a.querySelectorAll('[data-example-token]')].find(b=>b.dataset.exampleToken===surface);if(!b)return null;b.click();const p=a.querySelector('.example-lookup');results.push({id,shown:!p.hidden&&p.textContent.includes(gloss)&&!p.querySelector('.notice'),furigana:b.textContent.length>0});p.querySelector('[data-example-close]').click();if(!p.hidden)return null;}finally{a.remove();}}
    return {results,unchanged:before===JSON.stringify(state.records)};})()\`);
   assert.ok(result?.results.length===2&&result.results.every(x=>x.shown&&x.furigana)&&result.unchanged,JSON.stringify(result));
   console.log('REPORTED_LOOKUP_BROWSER PASS '+label+' '+JSON.stringify(result));
  };
  await checkReported('online');
`.replaceAll('\\`','`');
src=src.replace(online,online+'\n'+check).replace(offline,offline+";await checkReported('offline')");
fs.mkdirSync(path.join(out,'scripts'),{recursive:true});const file=path.join(out,'scripts','preview-browser.cjs');fs.writeFileSync(file,src);
const run=spawnSync(process.execPath,[file],{stdio:'inherit'});if(run.error)throw run.error;assert.equal(run.status,0,'preview browser checks failed');
