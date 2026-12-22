'use strict';
// Development-only. Never changes app data; proposals must be reviewed and integrated separately.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const {load}=require('./example-context-queue.cjs');
const root=path.resolve(__dirname,'..');
const BASELINE='85552f485f4f2eac6ee953ea91714cb90bc7a498';
const digest=x=>crypto.createHash('sha256').update(JSON.stringify(x)).digest('hex');
const readJSON=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const same=(a,b,msg)=>assert.equal(digest(a),digest(b),msg);
const cmp=(a,b)=>a<b?-1:a>b?1:0;
const k=(id,start)=>id+':'+start;
const kana=/^[ぁ-ゖァ-ヺー]+$/u, kata=/^[ァ-ヺー・]+$/u, hangul=/[가-힣]/u;
const reported=new Map([[185153,'小節'],[90764,'ふけっ']]);
function hint(a,idx,t){
 if(idx.has(t.surface))return 'reading-mismatch';
 if(/[0-9０-９]/u.test(t.surface))return 'number-counter';
 if(kata.test(t.surface))return 'katakana-name-or-lexeme';
 if(kana.test(t.surface)&&(t.surface.length<=2||/[っッ]$/u.test(t.surface)))return 'boundary-or-inflection';
 if(kana.test(t.surface)&&t.surface.length>=5)return 'long-kana-or-compound';
 return 'lexeme-or-boundary';
}
function collect(db=load()){
 const {a,idx,examples,levels,excluded,ledger}=db,groups=new Map(),occurrences=new Map(),byHint={},stats={sentences:0,wordTokens:0,linked:0,unlinked:0,contextOnly:0,protectedUnlinked:0,protectedContextOverlap:0,actionable:0,corrupted:0};
 for(const e of [...examples.values()].sort((a,b)=>a.id-b.id)){
  const tokens=a.exampleDisplayTokens(e,idx,null);
  assert.ok(tokens,'precomputed token data missing '+e.id);
  stats.sentences++;
  if(tokens.map(t=>t.units.map(u=>u.s).join('')).join('')!==e.ja)stats.corrupted++;
  const key=a.exampleSourceKey(e);
  for(let i=0;i<tokens.length;i++){
   const t=tokens[i];if(!t.word)continue;stats.wordTokens++;
   if(a.exampleGrammar(t.surface,t.reading)||a.exampleCandidates(t.surface,t.reading,idx).length){stats.linked++;continue;}
   stats.unlinked++;
   const protectedItem=excluded.has(e.id),contextOnly=!!a.exampleContextGloss(e,t);
   if(contextOnly)stats.contextOnly++;
   if(protectedItem)stats.protectedUnlinked++;
   if(protectedItem&&contextOnly)stats.protectedContextOverlap++;
   if(protectedItem||contextOnly)continue; // do not train on independent evaluation rows or duplicate existing visible glosses
   const start=t.units[0].start,end=start+t.surface.length;
   assert.equal(e.ja.slice(start,end),t.surface);
   const normReading=a.exampleKana(t.reading||''),groupKey=JSON.stringify([t.surface,normReading]),hintType=hint(a,idx,t);
   let g=groups.get(groupKey);
   if(!g){g={groupId:digest([t.surface,normReading]).slice(0,24),surface:t.surface,reading:normReading,hint:hintType,reported:false,occurrences:[],samples:[]};groups.set(groupKey,g);}
   const row={id:e.id,key,start,end,reading:t.reading||''};
   assert.ok(!occurrences.has(k(e.id,start)),'duplicate occurrence');
   occurrences.set(k(e.id,start),{e,t,tokens,row,groupId:g.groupId});
   g.occurrences.push(row);stats.actionable++;byHint[hintType]=(byHint[hintType]||0)+1;
   const isReported=reported.get(e.id)===t.surface;
   if(isReported)g.reported=true;
   if(g.samples.length<3||isReported){
    const saved=ledger[k(e.id,start)];
    const sample={...row,sentence:e.ja,furigana:e.f||'',ko:a.translations[e.id]||e.ko||'',levels:[...(levels.get(e.id)||[])].sort(),near:tokens.slice(Math.max(0,i-3),i+4).map(z=>({start:z.units[0].start,surface:z.surface,reading:z.reading||''})),...(saved&&saved.key===key&&saved.surface===t.surface?{previousReview:{status:saved.status,reason:saved.reason||''}}:{})};
    if(isReported&&g.samples.length>=3)g.samples[2]=sample;else g.samples.push(sample);
   }
  }
 }
 assert.equal(stats.wordTokens,stats.linked+stats.unlinked);
 assert.equal(stats.corrupted,0);
 assert.equal(stats.unlinked,stats.actionable+stats.protectedUnlinked+stats.contextOnly-stats.protectedContextOverlap);
 const rows=[...groups.values()].map(g=>({...g,count:g.occurrences.length,
  ...(g.hint==='reading-mismatch'?{sameSurfaceReadings:[...new Set((idx.get(g.surface)||[]).map(x=>x.reading))].sort().slice(0,12)}:{})
 })).sort((a,b)=>Number(b.reported)-Number(a.reported)||b.count-a.count||cmp(a.surface,b.surface)||cmp(a.reading,b.reading));
 assert.equal(rows.reduce((n,g)=>n+g.count,0),stats.actionable);
 assert.equal(new Set(rows.map(g=>g.groupId)).size,rows.length);
 return {db,rows,occurrences,stats,byHint};
}
function sourceDigest(){
 const index=fs.readFileSync(path.join(root,'docs/index.html'),'utf8');
 const names=['docs/index.html',...Array.from(index.matchAll(/<script src="([^"]+)"/g),m=>'docs/'+m[1]),'data/context-decisions.json','tests/fixtures/example-boundary-gold.json','tests/fixtures/example-boundary-holdout.json','tests/fixtures/example-context-holdout.json'];
 return digest(names.map(n=>[n,crypto.createHash('sha256').update(fs.readFileSync(path.join(root,n))).digest('hex')]));
}
function plan(c=collect(),limit=35){
 assert.ok(Number.isInteger(limit)&&limit>=1&&limit<=50);
 const batches=[];
 for(let i=0;i<c.rows.length;i+=limit){
  const groups=c.rows.slice(i,i+limit),name='batch-'+String(batches.length+1).padStart(3,'0')+'.json';
  const payload={schema:1,baseline:BASELINE,groups};
  batches.push({name,batch:{...payload,batchId:digest(payload)}});
 }
 const summary={schema:1,baseline:BASELINE,inputDigest:sourceDigest(),groupLimit:limit,stats:c.stats,byHint:c.byHint,groups:c.rows.length,batches:batches.map(x=>({file:x.name,batchId:x.batch.batchId,groups:x.batch.groups.length,occurrences:x.batch.groups.reduce((n,g)=>n+g.count,0)}))};
 return {manifest:{...summary,manifestId:digest(summary)},batches};
}
function exportQueue(dir,p=plan()){
 fs.mkdirSync(dir,{recursive:true});const dest=path.join(dir,'batches');fs.mkdirSync(dest,{recursive:true});
 fs.writeFileSync(path.join(dir,'manifest.json'),JSON.stringify(p.manifest,null,2)+'\n');
 for(const x of p.batches)fs.writeFileSync(path.join(dest,x.name),JSON.stringify(x.batch)+'\n');
 return p.manifest;
}
function exactKeys(o,required,optional=[]){
 assert.ok(o&&typeof o==='object'&&!Array.isArray(o));const keys=Object.keys(o);
 assert.ok(required.every(x=>Object.hasOwn(o,x))&&keys.every(x=>required.includes(x)||optional.includes(x)),'unexpected/missing keys');
}
function str(v,max=300){assert.ok(typeof v==='string'&&v===v.trim()&&v.length>0&&v.length<=max);return v;}
function jp(v,max=100){str(v,max);assert.match(v,/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u);return v;}
function ko(v,max=500){str(v,max);assert.match(v,hangul);return v;}
function reading(v){str(v,100);assert.match(v,kana);return v;}
function reference(ref,group,c){
 exactKeys(ref,['id','key','start']);
 assert.ok(Number.isInteger(ref.id)&&Number.isInteger(ref.start));
 const o=c.occurrences.get(k(ref.id,ref.start));assert.ok(o&&o.groupId===group.groupId,'occurrence is not in group');
 assert.equal(ref.key,o.row.key);return o;
}
function validate(batch,result,c=collect(),p=plan(c)){
 const canonical=p.batches.find(x=>x.batch.batchId===batch.batchId);
 assert.ok(canonical,'unknown or stale batch');same(canonical.batch,batch,'batch changed');
 exactKeys(result,['schema','batchId','decisions']);assert.equal(result.schema,1);assert.equal(result.batchId,batch.batchId);
 assert.ok(Array.isArray(result.decisions));assert.equal(result.decisions.length,batch.groups.length);
 const groups=new Map(batch.groups.map(g=>[g.groupId,g])),seen=new Set(),stats={propose:0,hold:0,skip:0,lexicon:0,boundary:0,context:0,reading:0};
 for(const d of result.decisions){
  exactKeys(d,['groupId','status','reason'],['proposals']);const group=groups.get(d.groupId);
  assert.ok(group&&!seen.has(d.groupId),'foreign/duplicate group');seen.add(d.groupId);
  ko(d.reason,1000);assert.ok(['propose','hold','skip'].includes(d.status));stats[d.status]++;
  if(d.status!=='propose'){assert.ok(!Object.hasOwn(d,'proposals'));continue;}
  assert.ok(Array.isArray(d.proposals)&&d.proposals.length>0&&d.proposals.length<=20);
  const unique=new Set();
  for(const q of d.proposals){
   const signature=digest(q);assert.ok(!unique.has(signature),'duplicate proposal');unique.add(signature);
   assert.ok(['lexicon','boundary','context','reading'].includes(q.type));stats[q.type]++;
   if(q.type==='lexicon'){
    exactKeys(q,['type','base','reading','pos','gloss','evidence'],['aliases','note']);
    jp(q.base);reading(q.reading);str(q.pos,60);ko(q.gloss);
    if(q.aliases){assert.ok(Array.isArray(q.aliases)&&q.aliases.length<=6);assert.equal(new Set(q.aliases).size,q.aliases.length);q.aliases.forEach(x=>jp(x));}
    if(q.note)ko(q.note);
    assert.ok(Array.isArray(q.evidence)&&q.evidence.length>0&&q.evidence.length<=5);
    const refs=new Set();for(const ref of q.evidence){reference(ref,group,c);const key=k(ref.id,ref.start);assert.ok(!refs.has(key));refs.add(key);}
   }else if(q.type==='boundary'){
    exactKeys(q,['type','ref','from','to','pieces','reason']);const o=reference(q.ref,group,c);ko(q.reason);
    assert.ok(Number.isInteger(q.from)&&Number.isInteger(q.to)&&q.from>=0&&q.from<=o.row.start&&q.to>=o.row.end&&q.to<=o.e.ja.length&&q.to-q.from<=40);
    const ts=o.tokens.filter(t=>t.units[0].start>=q.from&&t.units.at(-1).end<=q.to);
    assert.ok(ts.length&&ts[0].units[0].start===q.from&&ts.at(-1).units.at(-1).end===q.to,'range must align with original token boundaries');
    assert.ok(Array.isArray(q.pieces)&&q.pieces.length>0&&q.pieces.length<=20);q.pieces.forEach(x=>str(x,40));
    assert.equal(q.pieces.join(''),o.e.ja.slice(q.from,q.to),'source text changed');
    assert.notDeepEqual(q.pieces,Array.from(ts,t=>t.surface),'no boundary change');
    const cuts=new Set(ts.flatMap(t=>t.units.map(u=>u.end)));let end=q.from;for(const piece of q.pieces){end+=piece.length;assert.ok(cuts.has(end),'cannot split original ruby unit');}
   }else if(q.type==='context'){
    exactKeys(q,['type','ref','base','reading','gloss','note']);reference(q.ref,group,c);jp(q.base);reading(q.reading);ko(q.gloss);ko(q.note);
   }else{
    exactKeys(q,['type','ref','reason']);reference(q.ref,group,c);ko(q.reason); // source reading not modified
   }
  }
 }
 return stats;
}
function status(queueDir,resultDir,c=collect(),p=plan(c)){
 same(readJSON(path.join(queueDir,'manifest.json')),p.manifest,'stale manifest');
 const expected=new Set(),invalid=[],totals={propose:0,hold:0,skip:0,lexicon:0,boundary:0,context:0,reading:0};
 let complete=0,groups=0,next=null;
 for(const {name,batch} of p.batches){
  expected.add(name);same(readJSON(path.join(queueDir,'batches',name)),batch,'stale batch '+name);
  const file=path.join(resultDir,name);if(!fs.existsSync(file)){next??=name;continue;}
  try{const s=validate(batch,readJSON(file),c,p);complete++;groups+=batch.groups.length;for(const k of Object.keys(totals))totals[k]+=s[k];}catch(e){next??=name;invalid.push({file:name,error:String(e.message)});}
 }
 const foreign=fs.existsSync(resultDir)?fs.readdirSync(resultDir).filter(x=>x.endsWith('.json')&&!expected.has(x)):[];
 return {complete,batches:p.batches.length,groups,totalGroups:p.manifest.groups,next,totals,invalid,foreign};
}
if(require.main===module){
 const [cmd,...args]=process.argv.slice(2);
 if(cmd==='export'){assert.ok(args[0]);const m=exportQueue(args[0]);console.log('UNLINKED_QUEUE '+JSON.stringify({...m,batches:m.batches.length}));}
 else if(cmd==='validate'){assert.equal(args.length,2);console.log(JSON.stringify(validate(readJSON(args[0]),readJSON(args[1]))));}
 else if(cmd==='status'){assert.equal(args.length,2);const s=status(...args);console.log(JSON.stringify(s));if(s.invalid.length||s.foreign.length)process.exitCode=1;}
 else throw Error('export DIR | validate BATCH RESULT | status QUEUE_DIR RESULTS_DIR');
}
module.exports={collect,plan,exportQueue,validate,status};
