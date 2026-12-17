// Frozen, resumable annotation campaign. Input branch is generated once; results never deploy automatically.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const {load,scan,validate}=require('./example-context-queue.cjs');
const root=path.join(__dirname,'..'),read=p=>JSON.parse(fs.readFileSync(p,'utf8')),write=(p,x)=>fs.writeFileSync(p,JSON.stringify(x,null,2)+'\n'),digest=x=>crypto.createHash('sha256').update(JSON.stringify(x)).digest('hex');
const key=(id,start)=>id+':'+start,levels=['N5','N4','N3','N2','N1'],tiers=['priority','secondary'];
const firstFile=path.join(root,'data/context-queue/batch-n5-001.json');
const nameOK=/^batch-n[1-5]-\d{3,4}\.json$/;
function plan(db,report,first){
 const {batchId,...payload}=first;assert.equal(digest(payload),batchId);
 assert.equal(first.level,'N5');assert.equal(first.tier,'priority');
 const all=new Map();for(const row of report.rows)for(const t of row.targets){const k=key(row.id,t.start);assert.ok(!all.has(k));all.set(k,{row,t});}
 const assigned=new Set(),batches=[],seq={};
 function add(name,b){assert.ok(nameOK.test(name));assert.ok(!batches.some(x=>x.name===name));let count=0;
  for(const row of b.sentences)for(const t of row.targets){const k=key(row.id,t.start),source=all.get(k);assert.ok(source&&!assigned.has(k),'duplicate/unknown '+k);assert.equal(source.row.key,row.key);assert.equal(source.row.primary,b.level);assert.equal(source.t.tier,b.tier);assert.equal(JSON.stringify(source.t),JSON.stringify(t));assigned.add(k);count++;}
  assert.equal(count,b.targets);batches.push({name,batch:b});
 }
 add('batch-n5-001.json',first);seq.N5=1;
 for(const tier of tiers)for(const level of levels){
  const rows=report.rows.filter(r=>r.primary===level).map(r=>({...r,targets:r.targets.filter(t=>t.tier===tier&&!assigned.has(key(r.id,t.start)))})).filter(r=>r.targets.length);
  rows.sort((a,b)=>Math.max(...b.targets.map(t=>t.score))-Math.max(...a.targets.map(t=>t.score))||a.id-b.id);
  let sentences=[],n=0;
  function flush(){if(!n)return;const payload={schema:1,level,tier,sentences,targets:n};const batch={...payload,batchId:digest(payload)};seq[level]=(seq[level]||0)+1;add('batch-'+level.toLowerCase()+'-'+String(seq[level]).padStart(3,'0')+'.json',batch);sentences=[];n=0;}
  for(const row of rows){let targets=[...row.targets].sort((a,b)=>a.start-b.start);
   while(targets.length){if(sentences.length>=50||n>=80)flush();const take=targets.splice(0,80-n);sentences.push({...row,targets:take});n+=take.length;if(n>=80||sentences.length>=50)flush();}
  }
  flush();
 }
 assert.equal(assigned.size,all.size);assert.equal(assigned.size,report.summary.counts.annotate);
 assert.equal(batches.reduce((n,x)=>n+x.batch.targets,0),assigned.size);
 const rows=batches.map(({name,batch:b})=>({file:name,batchId:b.batchId,level:b.level,tier:b.tier,sentences:b.sentences.length,targets:b.targets}));
 const meta={schema:1,campaign:'context-v1',selection:'priority N5-N1, then secondary N5-N1; first batch unchanged; unlinked review separate',limits:{sentences:50,targets:80},totalTargets:assigned.size,totalBatches:rows.length,tiers:report.summary.tiers,excluded:report.summary.counts.review,batches:rows};
 return {manifest:{...meta,manifestId:digest(meta)},batches};
}
function generate(dir){const db=load({campaignBaseline:true}),report=scan(db),first=read(firstFile),p=plan(db,report,first);fs.mkdirSync(path.join(dir,'batches'),{recursive:true});for(const {name,batch} of p.batches)write(path.join(dir,'batches',name),batch);write(path.join(dir,'manifest.json'),p.manifest);write(path.join(dir,'boundary-review.json'),report.review);console.log('CAMPAIGN_PLAN '+JSON.stringify({...p.manifest,batches:undefined,first:p.manifest.batches[0],last:p.manifest.batches.at(-1),byTier:Object.fromEntries(tiers.map(t=>[t,p.manifest.batches.filter(b=>b.tier===t).length]))}));return p.manifest;}
function status(db,inputDir,resultDir){
 const m=read(path.join(inputDir,'manifest.json')),{manifestId,...meta}=m;assert.equal(digest(meta),manifestId,'manifest checksum');assert.equal(m.totalBatches,m.batches.length);assert.equal(m.totalTargets,m.batches.reduce((n,b)=>n+b.targets,0));
 const allowed=new Set(m.batches.map(b=>b.file));assert.equal(allowed.size,m.batches.length);
 const files=fs.existsSync(resultDir)?fs.readdirSync(resultDir).filter(f=>f.endsWith('.json')):[];
 const foreign=files.filter(f=>!allowed.has(f));const done=[],invalid=[],pending=[],totals={gloss:0,skip:0,review:0,decided:0},byTier={},byLevel={};
 const seen=new Set();
 for(const b of m.batches){
  assert.ok(nameOK.test(b.file));const batch=read(path.join(inputDir,'batches',b.file));const {batchId,...payload}=batch;assert.equal(batchId,b.batchId);assert.equal(digest(payload),batchId);assert.equal(batch.targets,b.targets);assert.equal(batch.level,b.level);assert.equal(batch.tier,b.tier);assert.equal(batch.sentences.length,b.sentences);
  for(const row of batch.sentences)for(const t of row.targets){const k=key(row.id,t.start);assert.ok(!seen.has(k),'overlapping batch '+k);seen.add(k);}
  const tier=byTier[b.tier]??={targets:0,decided:0,batches:0,done:0},level=byLevel[b.level]??={targets:0,decided:0,batches:0,done:0};for(const s of [tier,level]){s.targets+=b.targets;s.batches++;}
  if(!files.includes(b.file)){pending.push(b.file);continue;}
  try{const result=validate(db,batch,read(path.join(resultDir,b.file)));done.push(b.file);for(const k of ['gloss','skip','review'])totals[k]+=result.stats[k];totals.decided+=b.targets;for(const s of [tier,level]){s.decided+=b.targets;s.done++;}}
  catch(e){invalid.push({file:b.file,error:String(e.message).slice(0,500)});}
 }
 assert.equal(seen.size,m.totalTargets);
 const next=m.batches.find(b=>!done.includes(b.file))?.file||null;
 return {campaign:m.campaign,manifestId,totalTargets:m.totalTargets,totalBatches:m.totalBatches,completedBatches:done.length,pendingBatches:pending.length,invalidBatches:invalid.length,totals,byTier,byLevel,foreign,invalid,next,complete:!next&&!foreign.length};
}
function main(){const [cmd,input,results]=process.argv.slice(2);assert.ok(input);if(cmd==='generate')generate(input);else if(cmd==='status'){assert.ok(results);const s=status(load({campaignBaseline:true}),input,results);console.log('CAMPAIGN_STATUS '+JSON.stringify(s));if(s.invalidBatches||s.foreign.length)process.exitCode=1;}else throw Error('generate <input-dir> | status <input-dir> <result-dir>');}
module.exports={plan,status,generate};
if(require.main===module)main();
