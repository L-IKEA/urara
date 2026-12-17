const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {load,scan}=require('../scripts/example-context-queue.cjs'),{plan,status}=require('../scripts/example-context-campaign.cjs');
const first=require('../data/context-queue/batch-n5-001.json');
test('campaign covers each eligible target once and resumes after a valid batch',()=>{
 const db=load({campaignBaseline:true}),report=scan(db),p=plan(db,report,first),dir=fs.mkdtempSync(path.join(os.tmpdir(),'urara-campaign-'));
 try{
  assert.equal(p.manifest.totalTargets,29235);assert.equal(p.manifest.tiers.priority,16912);assert.equal(p.manifest.tiers.secondary,12323);
  assert.deepEqual(p.batches[0].batch,first);assert.equal(p.batches[0].name,'batch-n5-001.json');
  assert.ok(p.batches.slice(1).every(({batch:b})=>b.sentences.length<=50&&b.targets<=80));
  assert.equal(p.manifest.manifestId,plan(db,report,first).manifest.manifestId);
  const tiers=p.batches.map(b=>b.batch.tier);assert.ok(tiers.slice(tiers.indexOf('secondary')).every(t=>t==='secondary'));
  fs.mkdirSync(path.join(dir,'batches'));const results=path.join(dir,'results');fs.mkdirSync(results);
  fs.writeFileSync(path.join(dir,'manifest.json'),JSON.stringify(p.manifest));for(const b of p.batches)fs.writeFileSync(path.join(dir,'batches',b.name),JSON.stringify(b.batch));
  const empty=status(db,dir,results);assert.equal(empty.completedBatches,0);assert.equal(empty.next,p.batches[0].name);
  const result={schema:1,batchId:first.batchId,decisions:first.sentences.flatMap(r=>r.targets.map(t=>({id:r.id,key:r.key,start:t.start,surface:t.surface,status:'skip',reason:'테스트용 생략'})))};
  fs.writeFileSync(path.join(results,p.batches[0].name),JSON.stringify(result));
  const s=status(db,dir,results);assert.equal(s.completedBatches,1);assert.equal(s.totals.decided,37);assert.equal(s.next,p.batches[1].name);assert.equal(s.invalidBatches,0);
  result.decisions.pop();fs.writeFileSync(path.join(results,p.batches[0].name),JSON.stringify(result));const bad=status(db,dir,results);assert.equal(bad.invalidBatches,1);assert.equal(bad.completedBatches,0);assert.equal(bad.next,p.batches[0].name);
  fs.writeFileSync(path.join(results,'foreign.json'),'{}');assert.equal(status(db,dir,results).foreign.length,1);
  console.log('CAMPAIGN_TEST '+JSON.stringify({batches:p.manifest.totalBatches,targets:p.manifest.totalTargets,first:p.batches[0].name,next:p.batches[1].name}));
 }finally{fs.rmSync(dir,{recursive:true,force:true});}
});
