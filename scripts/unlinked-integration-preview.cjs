'use strict';
// Build only a disposable preview outside this checkout. Never rewrite published docs.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const {collect,plan,status}=require('./unlinked-example-queue.cjs');
const root=path.resolve(__dirname,'..'),docs=path.join(root,'docs');
const json=p=>JSON.parse(fs.readFileSync(p,'utf8')),read=(d,f)=>fs.readFileSync(path.join(d,f),'utf8');
const clone=x=>JSON.parse(JSON.stringify(x)),key=(id,start)=>id+':'+start;
const start=t=>t.units[0].start,end=t=>t.units.at(-1).end;
const overlap=(a,b,c,d)=>a<d&&c<b;
const kana=/^[ぁ-ゖァ-ヺー]+$/u,short=/^[ぁ-ゖァ-ヺー]{1,2}$/u;
function boot(d){
 const nodes=new Map(),node=id=>{if(!nodes.has(id))nodes.set(id,{innerHTML:'',hidden:true,style:{}});return nodes.get(id)};
 const ctx=vm.createContext({document:{querySelector:node,querySelectorAll:()=>[],addEventListener:()=>{}},window:{addEventListener:()=>{}},navigator:{},location:{protocol:'file:'},localStorage:{getItem:()=>null,setItem:()=>{}},setTimeout:()=>0,clearTimeout:()=>{}});
 for(const m of read(d,'index.html').matchAll(/<script src="([^"]+)"/g))vm.runInContext(read(d,m[1]),ctx,{filename:m[1]});
 const a=vm.runInContext('({exampleDictionary,exampleDisplayTokens,exampleCandidates,exampleGrammar,exampleSourceKey,exampleContextGloss,exampleKana,examplePrecomputedTokens,exampleForms,segments:URARA_EXAMPLE_SEGMENTS,context:URARA_EXAMPLE_CONTEXT,examples:URARA_EXAMPLES,words:[...LOCAL_WORDS,...TRANSLATED_WORDS,...UNTRANSLATED_WORDS],translations:URARA_EXAMPLE_KO})',ctx);
 return {a,idx:a.exampleDictionary()};
}
function recognized(a,idx,t,{ko=false}={}){return !t.word||!!a.exampleGrammar(t.surface,t.reading)||a.exampleCandidates(t.surface,t.reading,idx).some(x=>!ko||x.w.lang!=='en');}
function entryFor(a,e,tokens){const old=a.segments[e.id];assert.ok(old&&old[0]===a.exampleSourceKey(e));const lengths=tokens.map(t=>{const n=t.surface.length;assert.ok(n>=1&&n<=35);return n.toString(36)}).join('');return [old[0],lengths,...clone(old.slice(2))];}
function splitRange(a,e,tokens,q){
 const old=tokens.filter(t=>start(t)>=q.from&&end(t)<=q.to);
 if(!old.length||start(old[0])!==q.from||end(old.at(-1))!==q.to)return null;
 const rest=[...tokens.filter(t=>end(t)<=q.from),...q.pieces.map(surface=>({surface})),...tokens.filter(t=>start(t)>=q.to)];
 if(rest.some(t=>t.surface.length>35))return null;
 const entry=entryFor(a,e,rest),next=a.examplePrecomputedTokens(e,entry);
 return next?{entry,next,old,pieces:next.filter(t=>start(t)>=q.from&&end(t)<=q.to)}:null;
}
function appendData(file,variable,obj){fs.appendFileSync(file,'\n// Isolated unlinked example preview candidate.\nObject.assign('+variable+','+JSON.stringify(obj)+');\n');}
function stage(dest){
 assert.ok(path.isAbsolute(dest)&&!overlapPath(dest,root),'destination must be outside repository');assert.ok(!fs.existsSync(dest),'destination already exists');
 const queue=path.join(root,'data/unlinked-queue'),results=path.join(root,'data/unlinked-results');
 const c=collect(),p=plan(c),s=status(queue,results,c,p);
 assert.ok(s.complete===s.batches&&s.groups===s.totalGroups&&!s.invalid.length&&!s.foreign.length,JSON.stringify(s));
 const d=path.join(dest,'docs');fs.mkdirSync(dest,{recursive:true});fs.cpSync(docs,d,{recursive:true});
 const base=boot(docs),{a,idx}=base,proposals=[],blocks=new Map(),groupRows=new Map(c.rows.map(g=>[g.groupId,g]));
 function block(id,from,to){const list=blocks.get(id)||[];list.push([from,to]);blocks.set(id,list);}
 for(const {name} of p.batches)for(const g of json(path.join(results,name)).decisions){
  if(g.status==='hold')for(const o of groupRows.get(g.groupId).occurrences)block(o.id,o.start,o.end);
  for(const [i,q] of (g.proposals||[]).entries()){
   proposals.push({q,batch:name,group:g.groupId,i});
   if(q.type==='reading'){const o=c.occurrences.get(key(q.ref.id,q.ref.start));block(o.e.id,o.row.start,o.row.end);}
  }
 }
 const ledger=[],record=(r,state,reason)=>ledger.push({batch:r.batch,group:r.group,i:r.i,type:r.q.type,state,reason,...(r.q.ref?{ref:r.q.ref}:{}),...(r.q.type==='lexicon'?{base:r.q.base}:{})});
 const isBlocked=(id,lo,hi)=>(blocks.get(id)||[]).some(([a,b])=>overlap(lo,hi,a,b));
 const lexReviewed=json(path.join(root,'data/unlinked-integration/lexicon-review.json'));
 const supplement=[],boundary=proposals.filter(r=>r.q.type==='boundary');
 for(const r of proposals.filter(r=>r.q.type==='lexicon')){
  const q=r.q,review={base:q.base,reading:q.reading,pos:q.pos,gloss:q.gloss,aliases:q.aliases||[]};
  if(!lexReviewed.some(x=>JSON.stringify(x)===JSON.stringify(review))){record(r,'deferred','not independently reviewed');continue;}
  const spellings=[q.base,...q.aliases||[]].filter(w=>!a.exampleCandidates(w,q.reading,idx).length);
  if(!spellings.length){record(r,'deferred','existing exact dictionary entry');continue;}
  const forms=spellings.flatMap(word=>[{surface:word,reading:q.reading},...a.exampleForms({word,reading:q.reading,pos:q.pos})]);
  const matches=t=>t.reading&&forms.some(f=>f.surface===t.surface&&a.exampleKana(f.reading)===a.exampleKana(t.reading));
  const evidence=q.evidence.some(ref=>{const o=c.occurrences.get(key(ref.id,ref.start));if(matches(o.t))return true;
   return boundary.filter(b=>b.q.ref.id===ref.id&&b.q.from<=ref.start&&b.q.to>=o.row.end).some(b=>splitRange(a,o.e,o.tokens,b.q)?.pieces.some(matches));});
  if(!evidence){record(r,'deferred','no exact evidence form and source reading');continue;}
  supplement.push([spellings.join('|'),q.reading,q.gloss,q.pos]);record(r,'accepted','reviewed supplement with exact evidence');
 }
 let app=read(d,'app.js');assert.equal(app.split('const EXAMPLE_SUPPLEMENT=[').length,2);
 app=app.replace('const EXAMPLE_SUPPLEMENT=[','const EXAMPLE_SUPPLEMENT=[\n'+supplement.map(x=>JSON.stringify(x)+',').join('\n')+'\n');
 fs.writeFileSync(path.join(d,'app.js'),app);
 const enriched=boot(d),newIdx=enriched.idx,segments={},context={},changed=new Map();
 const boundaryGroups=new Map();for(const r of boundary){const list=boundaryGroups.get(r.q.ref.id)||[];list.push(r);boundaryGroups.set(r.q.ref.id,list);}
 for(const [id,rs] of boundaryGroups){
  const e=c.db.examples.get(id),original=a.exampleDisplayTokens(e,idx,null);let tokens=original;
  const seen=new Set();
  for(const r of rs){const q=r.q,sig=JSON.stringify([q.from,q.to,q.pieces]);
   if(seen.has(sig)){record(r,'deferred','duplicate boundary proposal');continue;}seen.add(sig);
   if(rs.some(r2=>r2!==r&&overlap(q.from,q.to,r2.q.from,r2.q.to)&&JSON.stringify([r2.q.from,r2.q.to,r2.q.pieces])!==sig)){record(r,'deferred','conflicting overlapping boundary proposals');continue;}
   if(c.db.excluded.has(id)||isBlocked(id,q.from,q.to)||(a.context[id]?.[1]||[]).some(row=>overlap(q.from,q.to,row[0],row[0]+row[1].length))){record(r,'deferred','protected or existing context span');continue;}
   const split=splitRange(a,e,tokens,q);
   if(!split){record(r,'deferred','invalid original ruby-preserving boundary');continue;}
   if(!split.old.some(t=>!recognized(a,idx,t))||split.pieces.some(t=>t.word&&(!t.reading||!recognized(enriched.a,newIdx,t,{ko:true})))){record(r,'deferred','new pieces not all demonstrably linked in Korean');continue;}
   tokens=split.next;segments[id]=split.entry;changed.set(id,tokens);record(r,'accepted','new pieces linked; original ruby and text preserved');
  }
 }
 const contextGroups=new Map();for(const r of proposals.filter(r=>r.q.type==='context')){const k=key(r.q.ref.id,r.q.ref.start),list=contextGroups.get(k)||[];list.push(r);contextGroups.set(k,list);}
 for(const rs of contextGroups.values())for(const r of rs){const q=r.q,o=c.occurrences.get(key(q.ref.id,q.ref.start)),id=o.e.id;
  const t=(changed.get(id)||o.tokens).find(t=>start(t)===o.row.start&&t.surface===o.t.surface);
  if(rs.length!==1){record(r,'deferred','competing context proposals');continue;}
  if(!t||c.db.excluded.has(id)||isBlocked(id,o.row.start,o.row.end)||a.exampleContextGloss(o.e,o.t)){record(r,'deferred','changed/protected token or existing context');continue;}
  if(q.base!==t.surface||!kana.test(t.reading)||a.exampleKana(q.reading)!==a.exampleKana(t.reading)||short.test(t.surface)||/[っッ]$/u.test(t.surface)){record(r,'deferred','surface or source reading insufficiently certain');continue;}
  const entry=context[id]??=[o.row.key,clone(a.context[id]?.[1]||[])];
  entry[1].push([o.row.start,t.surface,q.base,q.reading,q.gloss,q.note]);record(r,'accepted','exact surface and source reading, labeled AI draft');
 }
 for(const r of proposals.filter(r=>r.q.type==='reading'))record(r,'deferred','source reading never rewritten automatically');
 assert.equal(ledger.length,proposals.length);
 appendData(path.join(d,'example-segments.js'),'URARA_EXAMPLE_SEGMENTS',segments);
 appendData(path.join(d,'example-context.js'),'URARA_EXAMPLE_CONTEXT',context);
 // Unique cache version for the isolated preview; same production storage format, no deployed files touched.
 for(const f of ['app.js','sw.js']){const v=read(d,f);assert.ok(v.includes('0.3.8-alpha.137'));fs.writeFileSync(path.join(d,f),v.replaceAll('0.3.8-alpha.137','0.3.8-alpha.137-preview32'));}
 const final=boot(d),before={sentences:0,wordTokens:0,dictionaryOrGrammar:0,contextOnly:0,noLookup:0,noLookupChars:0},after=clone(before);
 const protectedCount={sentences:0},linkedChars=(a,idx,tokens,e)=>{const linked=new Set();for(const t of tokens)if(t.word&&(recognized(a,idx,t)||a.exampleContextGloss(e,t)))for(let i=start(t);i<end(t);i++)linked.add(i);return linked;};
 function count(out,a,idx,tokens,e){out.sentences++;for(const t of tokens){if(!t.word)continue;out.wordTokens++;if(recognized(a,idx,t))out.dictionaryOrGrammar++;else if(a.exampleContextGloss(e,t))out.contextOnly++;else {out.noLookup++;out.noLookupChars+=t.surface.length;}}}
 assert.equal(JSON.stringify(final.a.words),JSON.stringify(a.words),'vocabulary or IDs changed');assert.equal(JSON.stringify(final.a.examples),JSON.stringify(a.examples),'source examples changed');assert.equal(JSON.stringify(final.a.translations),JSON.stringify(a.translations),'translations changed');
 for(const e of c.db.examples.values()){
  const old=a.exampleDisplayTokens(e,idx,null),next=final.a.exampleDisplayTokens(e,final.idx,null);assert.ok(next,'invalid final tokenization '+e.id);
  assert.equal(next.map(t=>t.surface).join(''),e.ja,'source text '+e.id);
  assert.equal(JSON.stringify(next.flatMap(t=>t.units)),JSON.stringify(old.flatMap(t=>t.units)),'ruby units changed '+e.id);
  const prevLinked=linkedChars(a,idx,old,e),nowLinked=linkedChars(final.a,final.idx,next,e);for(const i of prevLinked)assert.ok(nowLinked.has(i),'previous visible meaning lost '+e.id+':'+i);
  for(const row of a.context[e.id]?.[1]||[]){assert.ok(final.a.context[e.id][1].some(x=>JSON.stringify(x)===JSON.stringify(row)),'existing context changed');const t=next.find(t=>start(t)===row[0]&&t.surface===row[1]);assert.ok(t&&final.a.exampleContextGloss(e,t),'existing context orphaned');}
  if(c.db.excluded.has(e.id)){protectedCount.sentences++;assert.equal(JSON.stringify(next),JSON.stringify(old),'protected boundary changed');assert.equal(JSON.stringify(final.a.context[e.id]),JSON.stringify(a.context[e.id]),'protected context changed');}
  count(before,a,idx,old,e);count(after,final.a,final.idx,next,e);
 }
 assert.equal(before.noLookup,c.stats.unlinked-c.stats.contextOnly);assert.ok(after.noLookup<before.noLookup&&after.noLookupChars<before.noLookupChars,'lookup did not improve');
 for(const [id,surface,gloss] of [[185153,'小節','마디'],[90764,'ふけった','잠기다']]){const e=c.db.examples.get(id),t=final.a.exampleDisplayTokens(e,final.idx,null).find(t=>t.surface===surface);assert.ok(t,'reported expression missing '+id);assert.ok(final.a.exampleContextGloss(e,t)?.gloss.includes(gloss)||final.a.exampleCandidates(t.surface,t.reading,final.idx).some(x=>x.w.meaning.includes(gloss)),'reported meaning missing '+id);}
 const dispositions={};for(const r of ledger){const n=dispositions[r.type]??={accepted:0,deferred:0};n[r.state]++;}
 const report={baseline:p.manifest.baseline,manifestId:p.manifest.manifestId,review:s,dispositions,before,after,protectedCount,changedSentences:Object.keys(segments).length,contextSentences:Object.keys(context).length,supplementEntries:supplement.length,reportedExamples:'passed',semanticStatus:'AI drafts; source/reading and linkage checked, not independent full linguistic verification'};
 fs.writeFileSync(path.join(dest,'report.json'),JSON.stringify(report,null,2)+'\n');fs.writeFileSync(path.join(dest,'decisions.json'),JSON.stringify(ledger,null,2)+'\n');
 fs.writeFileSync(path.join(dest,'candidate.json'),JSON.stringify({supplement,segments,context})+'\n');console.log('UNLINKED_PREVIEW '+JSON.stringify(report));
 return report;
}
function overlapPath(dest,root){const rel=path.relative(root,path.resolve(dest));return !rel||(!rel.startsWith('..'+path.sep)&&rel!=='..');}
if(require.main===module)stage(process.argv[2]);
module.exports={stage,splitRange};
