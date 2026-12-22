'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const {load}=require('../scripts/example-context-queue.cjs');
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8'),sha=f=>crypto.createHash('sha256').update(read(f)).digest('hex');
const m=JSON.parse(read('data/unlinked-release-alpha138.json')),version=JSON.parse(read('package.json')).version;
const start=t=>t.units[0].start,end=t=>t.units.at(-1).end;
function metrics(){return {sentences:0,wordTokens:0,dictionaryOrGrammar:0,contextOnly:0,noLookup:0,noLookupChars:0};}
function inspect(db,e,tokens,out){
 out.sentences++;const chars=new Set();
 assert.equal(tokens.map(t=>t.surface).join(''),e.ja);
 for(const t of tokens){if(!t.word)continue;out.wordTokens++;if(db.a.exampleGrammar(t.surface,t.reading)||db.a.exampleCandidates(t.surface,t.reading,db.idx).length)out.dictionaryOrGrammar++;else if(db.a.exampleContextGloss(e,t))out.contextOnly++;else{out.noLookup++;out.noLookupChars+=t.surface.length;continue;}for(let i=start(t);i<end(t);i++)chars.add(i);}
 return chars;
}
test('alpha.138 reproduces verified preview while preserving original files, source, historical data, holdouts and prior lookups',{skip:version!==m.version},()=>{
 assert.equal(sha('docs/example-context.js'),m.hashes.baseContext);
 assert.equal(sha('docs/example-segments.js'),m.hashes.baseSegments);
 assert.equal(sha('docs/example-unlinked-runtime.js'),m.hashes.runtime);
 const base=load({historicalUnlinked:true}),live=load(),before=metrics(),after=metrics();
 for(const prop of ['words','examples','translations'])assert.equal(JSON.stringify(base.a[prop]),JSON.stringify(live.a[prop]),prop+' changed');
 let protectedSentences=0,changed=0;
 for(const e of base.examples.values()){
  const old=base.a.exampleDisplayTokens(e,base.idx,null),next=live.a.exampleDisplayTokens(e,live.idx,null);
  assert.ok(old&&next);
  assert.equal(JSON.stringify(old.flatMap(t=>t.units)),JSON.stringify(next.flatMap(t=>t.units)),'ruby '+e.id);
  const prev=inspect(base,e,old,before),now=inspect(live,e,next,after);
  for(const i of prev)assert.ok(now.has(i),'previous visible meaning lost '+e.id+':'+i);
  for(const row of base.a.context[e.id]?.[1]||[]){assert.ok(live.a.context[e.id][1].some(x=>JSON.stringify(x)===JSON.stringify(row)));assert.ok(next.some(t=>start(t)===row[0]&&t.surface===row[1]&&live.a.exampleContextGloss(e,t)));}
  if(JSON.stringify(old)!==JSON.stringify(next))changed++;
  if(base.excluded.has(e.id)){protectedSentences++;assert.equal(JSON.stringify(old),JSON.stringify(next));assert.equal(JSON.stringify(base.a.context[e.id]),JSON.stringify(live.a.context[e.id]));}
 }
 assert.deepEqual(before,m.report.before);assert.deepEqual(after,m.report.after);assert.equal(protectedSentences,m.report.protectedCount.sentences);assert.equal(changed,m.report.changedSentences);
 assert.equal(Object.values(base.a.context).reduce((n,v)=>n+v[1].length,0),11282);
 assert.equal(Object.values(live.a.context).reduce((n,v)=>n+v[1].length,0),13404);
 for(const [id,surface,gloss] of [[185153,'小節','마디'],[90764,'ふけった','잠기다']]){const e=live.examples.get(id),t=live.a.exampleDisplayTokens(e,live.idx,null).find(t=>t.surface===surface);assert.ok(t);assert.ok(live.a.exampleContextGloss(e,t)?.gloss.includes(gloss)||live.a.exampleCandidates(t.surface,t.reading,live.idx).some(x=>x.w.meaning.includes(gloss)));}
 assert.ok(read('docs/app.js').includes("KEY='urara-v1'"));assert.ok(read('docs/app.js').includes("||localStorage.getItem('kotoba-v1')"));
 assert.ok(read('docs/sw.js').includes("CACHE='urara-v"+m.version+"'")&&read('docs/sw.js').includes("'./example-unlinked-runtime.js'"));
 const index=read('docs/index.html');assert.ok(index.indexOf('src="example-context.js"')<index.indexOf('src="example-unlinked-runtime.js"')&&index.indexOf('src="example-unlinked-runtime.js"')<index.indexOf('src="app.js"'));
 console.log('UNLINKED_RELEASE_ALPHA138 '+JSON.stringify({before,after,protectedSentences,changed}));
});
