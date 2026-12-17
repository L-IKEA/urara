// Second-pass contextual review: immutable work list, no automatic publication.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const {load}=require('./example-context-queue.cjs');
const root=path.resolve(__dirname,'..'),read=f=>JSON.parse(fs.readFileSync(f,'utf8')),digest=x=>crypto.createHash('sha256').update(JSON.stringify(x)).digest('hex'),key=x=>x.id+':'+x.start;
const known=new Set(['173191:7','102366:0','233071:10']);
const levels=['N5','N4','N3','N2','N1'],kana=/^[ぁ-ゖァ-ヺー]+$/u,ja=/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u,ko=/[가-힣]/u;
function group(x){
 if(known.has(key(x)))return 'confirmed-cross-context';
 if(x.reviewKind==='original-review'){
  if(/분리|잘렸|잘못 묶|앞부분|끝부분|경계|일부만|토큰/.test(x.reason))return 'boundary-suspected';
  return 'original-review-other';
 }
 const f=x.flags||[];
 return f.includes('lemma-reading-not-in-visible-candidates')?'lemma-reading-mismatch':'note-grounding';
}
const groups=['confirmed-cross-context','lemma-reading-mismatch','note-grounding','boundary-suspected','original-review-other'];
function source(db,x){
 const e=db.examples.get(x.id);assert.ok(e&&!db.excluded.has(x.id),'missing/held-out '+key(x));assert.equal(db.a.exampleSourceKey(e),x.key);assert.equal(e.ja,x.ja);assert.equal(e.f||'',x.furigana);assert.equal(db.a.translations[e.id]||e.ko||'',x.ko);
 const t=db.a.exampleDisplayTokens(e,db.idx,null).find(t=>t.word&&t.units[0].start===x.start&&t.surface===x.surface&&t.reading===x.tokenReading);
 assert.ok(t,'stale token '+key(x));assert.ok(!db.a.exampleContextGloss(e,t),'already deployed '+key(x));const old=db.ledger[key(x)];assert.equal(old?.status,'review');assert.equal(old.key,x.key);assert.equal(old.surface,x.surface);
}
function plan(db,q){
 assert.equal(q.count,3405);assert.equal(q.items.length,q.count);const ids=new Set(),rows=[],stats={};
 for(const x of q.items){source(db,x);assert.ok(!ids.has(key(x)));ids.add(key(x));assert.ok(levels.includes(x.level));const category=group(x);rows.push({...x,category});const s=stats[category]??={total:0,byLevel:{}};s.total++;s.byLevel[x.level]=(s.byLevel[x.level]||0)+1;}
 const batches=[];let seq=0;
 for(const category of groups)for(const level of levels){const list=rows.filter(x=>x.category===category&&x.level===level).sort((a,b)=>a.id-b.id||a.start-b.start);
  for(let i=0;i<list.length;i+=40){const items=list.slice(i,i+40),payload={schema:1,category,level,items};batches.push({file:'review-'+String(++seq).padStart(3,'0')+'.json',batch:{...payload,batchId:digest(payload)}});}
 }
 assert.equal(batches.reduce((n,b)=>n+b.batch.items.length,0),q.count);
 const meta={schema:1,campaign:'context-review-v2',sourceRelease:'0.3.8-alpha.135',sourceManifest:q.manifestId,sourceQueueDigest:digest(q),totalTargets:q.count,totalBatches:batches.length,groups:stats,batches:batches.map(({file,batch})=>({file,batchId:batch.batchId,category:batch.category,level:batch.level,targets:batch.items.length}))};
 return {manifest:{...meta,manifestId:digest(meta)},batches};
}
function validate(db,batch,result){
 const {batchId,...payload}=batch;assert.equal(batchId,digest(payload));assert.equal(result.schema,1);assert.equal(result.batchId,batchId);assert.ok(Array.isArray(result.decisions));assert.equal(result.decisions.length,batch.items.length);
 const expected=new Map(batch.items.map(x=>[key(x),x])),seen=new Set(),stats={gloss:0,skip:0,boundary:0,defer:0};
 const validText=(v,max)=>typeof v==='string'&&v===v.trim()&&v.length>0&&v.length<=max&&!/[\r\n<>]/.test(v);
 for(const d of result.decisions){const k=key(d),x=expected.get(k);assert.ok(x&&!seen.has(k),'foreign or duplicate '+k);seen.add(k);source(db,x);assert.equal(d.id,x.id);assert.equal(d.start,x.start);assert.equal(d.key,x.key);assert.equal(d.surface,x.surface);assert.ok(Object.hasOwn(stats,d.status));
  const fields=['id','start','key','surface','status','reason',...(d.status==='gloss'?['base','reading','gloss','note']:[])];assert.deepEqual(Object.keys(d).sort(),fields.sort());assert.ok(validText(d.reason,240)&&ko.test(d.reason),'Korean justification required');
  if(d.status==='gloss'){for(const f of ['base','reading','gloss','note'])assert.ok(validText(d[f],160),f);assert.ok(ja.test(d.base)&&kana.test(d.reading)&&ko.test(d.gloss)&&ko.test(d.note));}
  stats[d.status]++;
 }
 return stats;
}
function main(){const [cmd,a,b]=process.argv.slice(2),db=load(),q=read(path.join(root,'data/context-review-v1.json')),p=plan(db,q);
 if(cmd==='generate'){assert.ok(a);fs.mkdirSync(path.join(a,'batches'),{recursive:true});for(const {file,batch} of p.batches)fs.writeFileSync(path.join(a,'batches',file),JSON.stringify(batch,null,2)+'\n');fs.writeFileSync(path.join(a,'manifest.json'),JSON.stringify(p.manifest,null,2)+'\n');console.log('REVIEW_PLAN '+JSON.stringify({...p.manifest,batches:undefined,first:p.manifest.batches.slice(0,5)}));for(const b of p.batches.filter(b=>b.batch.category==='confirmed-cross-context'))console.log('REVIEW_CONFIRMED '+JSON.stringify(b));}
 else if(cmd==='validate'){const batch=read(a),result=read(b),canonical=p.batches.find(x=>x.batch.batchId===batch.batchId);assert.ok(canonical);assert.deepEqual(batch,canonical.batch);console.log('REVIEW_RESULT '+JSON.stringify(validate(db,batch,result)));}
 else throw Error('generate <directory> | validate <batch> <result>');
}
module.exports={plan,validate,group};if(require.main===module)main();
