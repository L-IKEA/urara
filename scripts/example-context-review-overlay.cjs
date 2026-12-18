'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {digest,sourceDigest}=require('./example-context-review-sample.cjs');
const identity=x=>x.id+':'+x.start;
const queues=['glossCandidate','skipCandidate'];
const outcomes=['pass','revise','hold_source','hold_boundary','defer'];
const read=f=>JSON.parse(fs.readFileSync(f,'utf8'));
function counts(rows,field='outcome'){return rows.reduce((o,x)=>(o[x[field]]=(o[x[field]]||0)+1,o),{});}
function buildOverlay(staged,sampleReport,canonical,sample,priorities,validateBatch,ordinaryPackets=[]){
 for(const r of [staged,sampleReport,sample,...priorities,...ordinaryPackets])assert.equal(r.publicationAllowed,false);
 assert.equal(sample.sourceManifest,staged.sourceManifest);
 assert.equal(sampleReport.sourceManifest,staged.sourceManifest);
 assert.equal(canonical.manifest.sourceManifest,staged.sourceManifest);
 assert.equal(sampleReport.canonicalManifest,canonical.manifest.manifestId);
 assert.equal(sample.canonicalManifest,canonical.manifest.manifestId);
 const batches=new Map(canonical.batches.map(({file,batch})=>[file,batch]));
 const candidates=new Map();
 for(const q of queues)for(const s of staged.queues[q]){
  const b=batches.get(s.file),x=b?.items.find(x=>identity(x)===identity(s));
  assert.ok(x&&!candidates.has(identity(s)));
  for(const f of ['id','start','surface','key','ja','tokenReading'])assert.equal(x[f],s[f]);
  candidates.set(identity(s),{s:{...s,queue:q},x,batchId:b.batchId});
 }
 assert.equal(candidates.size,sampleReport.candidateCount);
 const priority=new Set(sampleReport.prioritized.map(identity)), ordinary=new Set(sampleReport.otherRemaining.map(identity));
 assert.equal(priority.size,sampleReport.prioritizedCount);
 assert.equal(ordinary.size,sampleReport.otherRemainingCount);
 assert.ok([...priority].every(k=>!ordinary.has(k)&&candidates.has(k)));
 assert.ok([...ordinary].every(k=>candidates.has(k)));
 const sampleKeys=new Set(staged.sample.map(identity));assert.equal(sampleKeys.size,sampleReport.sampleCount);
 assert.equal(candidates.size,sampleKeys.size+priority.size+ordinary.size);
 const seen=new Set(),entries=[],replacements=new Map(),campaigns=new Set();
 function add(row,origin,allowed,reviewedSample=false){
  const k=identity(row),r=candidates.get(k);
  assert.ok(r&&allowed.has(k)&&!seen.has(k),'foreign/duplicate '+k);seen.add(k);
  assert.ok(outcomes.includes(row.outcome),k);
  for(const f of ['file','queue','level','id','start','key','surface'])assert.equal(row[f],r.s[f],f+' '+k);
  assert.equal(row.batchId,r.batchId);assert.equal(row.originalDecisionDigest,digest(r.s.decision),'stale decision '+k);
  assert.equal(row.sourceDigest,sourceDigest(r.x),'stale source '+k);
  assert.ok(typeof row.assessment==='string'&&/[가-힣]/.test(row.assessment)&&row.assessment.length<=240&&row.assessment===row.assessment.trim()&&!/[\r\n<>]/.test(row.assessment));
  assert.ok(typeof row.issue==='string'&&row.issue.length);
  let effective=r.s.decision;
  const hold={hold_boundary:'boundary',hold_source:'defer',defer:'defer'}[row.outcome];
  if(row.outcome==='revise'){
   assert.ok(row.proposed&&['gloss','skip'].includes(row.proposed.status));
   assert.notEqual(digest(row.proposed),row.originalDecisionDigest);
   effective=row.proposed;
  }else if(hold){
   if(reviewedSample&&!row.proposed)effective={id:row.id,start:row.start,key:row.key,surface:row.surface,status:hold,reason:row.assessment};
   else {assert.equal(row.proposed?.status,hold);effective=row.proposed;}
  }else assert.ok(!Object.hasOwn(row,'proposed'));
  for(const f of ['id','start','key','surface'])assert.equal(effective[f],row[f]);
  const eligible=['gloss','skip'].includes(effective.status);
  entries.push({...row,origin,effective,eligibleForDraft:eligible,publicationAllowed:false});
  if(row.outcome!=='pass'){
   if(!replacements.has(row.file))replacements.set(row.file,[]);
   replacements.get(row.file).push(effective);
  }
 }
 assert.equal(sample.rows.length,50);assert.equal(sample.schema,1);
 for(const row of sample.rows)add(row,sample.campaign,sampleKeys,true);
 assert.equal(seen.size,sampleKeys.size);
 function addPacket(packet,allowed){
  assert.equal(packet.schema,1);assert.equal(packet.sourceManifest,staged.sourceManifest);
  assert.equal(packet.canonicalManifest,canonical.manifest.manifestId);
  assert.ok(typeof packet.campaign==='string'&&packet.campaign.length&&!campaigns.has(packet.campaign));
  campaigns.add(packet.campaign);
  assert.ok(packet.rows.length>0&&packet.rows.length<=100);assert.deepEqual(counts(packet.rows),packet.counts);
  for(const row of packet.rows)add(row,packet.campaign,allowed);
 }
 for(const packet of priorities)addPacket(packet,priority);
 const priorityReviewedCount=seen.size-sampleKeys.size;
 if(ordinaryPackets.length)assert.equal(priorityReviewedCount,priority.size,'finish priority review before ordinary review');
 for(const packet of ordinaryPackets)addPacket(packet,ordinary);
 const ordinaryReviewedCount=seen.size-sampleKeys.size-priorityReviewedCount;
 // Validate full canonical batches with replacements inserted, but never write them back.
 for(const [file,ps] of replacements)validateBatch(file,batches.get(file),ps);
 const remainingPriority=sampleReport.prioritized.filter(r=>!seen.has(identity(r)));
 const remainingOrdinary=sampleReport.otherRemaining.filter(r=>!seen.has(identity(r)));
 const ready=entries.filter(r=>r.eligibleForDraft);
 const held=entries.filter(r=>!r.eligibleForDraft);
 assert.equal(ready.length+held.length+remainingPriority.length+remainingOrdinary.length,candidates.size);
 return {schema:1,sourceManifest:staged.sourceManifest,canonicalManifest:canonical.manifest.manifestId,publicationAllowed:false,
   candidateCount:candidates.size,reviewedCount:entries.length,reviewCounts:counts(entries),readyCount:ready.length,readyByStatus:counts(ready.map(r=>r.effective),'status'),heldCount:held.length,heldByStatus:counts(held.map(r=>r.effective),'status'),remainingPriorityCount:remainingPriority.length,remainingOrdinaryCount:remainingOrdinary.length,
   priorityReviewedCount,ordinaryReviewedCount,packets:[...priorities,...ordinaryPackets].map(p=>({campaign:p.campaign,count:p.rows.length,counts:p.counts})),
   limitations:'AI review overlay only, no runtime publication and no source text/token changes. Holds require a later boundary/source review. Unsampled and unreviewed rows are not approved.',
   ready,held,remainingPriority,remainingOrdinary};
}
module.exports={buildOverlay};
if(require.main===module){
 const [stageFile,sampleReportFile,sampleFile,priorityDir,out]=process.argv.slice(2);
 assert.ok(stageFile&&sampleReportFile&&sampleFile&&priorityDir&&out);
 const root=path.resolve(__dirname,'..'),{load}=require('./example-context-queue.cjs'),{plan,validate}=require('./example-context-review.cjs');
 const db=load(),canonical=plan(db,read(path.join(root,'data/context-review-v1.json')));
 const paths=fs.readdirSync(priorityDir).filter(f=>/^priority-\d+\.json$/.test(f)).sort();
 assert.ok(paths.length,'no priority packets');
 const ordinaryPaths=fs.readdirSync(priorityDir).filter(f=>/^ordinary-\d+\.json$/.test(f)).sort();
 const result=buildOverlay(read(stageFile),read(sampleReportFile),canonical,read(sampleFile),paths.map(f=>read(path.join(priorityDir,f))),(file,batch,ps)=>{
   const r=read(path.join(root,'data/context-review-results',file)),map=new Map(ps.map(p=>[identity(p),p]));
   assert.equal(map.size,ps.length);
   const decisions=r.decisions.map(d=>map.get(identity(d))||d);
   assert.equal(decisions.filter(d=>map.has(identity(d))).length,ps.length);
   validate(db,batch,{...r,decisions});
 },ordinaryPaths.map(f=>read(path.join(priorityDir,f))));
 fs.mkdirSync(path.dirname(path.resolve(out)),{recursive:true});fs.writeFileSync(out,JSON.stringify(result,null,2)+'\n');
 const {ready,held,remainingPriority,remainingOrdinary,...summary}=result;
 console.log('CONTEXT_OVERLAY '+JSON.stringify(summary));
 if(process.env.GITHUB_STEP_SUMMARY)fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,'\n## Context semantic overlay (not release approval)\n\n- Reviewed: '+result.reviewedCount+'\n- Ready draft: '+result.readyCount+'\n- Held: '+result.heldCount+'\n- Remaining priority: '+result.remainingPriorityCount+'\n- Remaining ordinary: '+result.remainingOrdinaryCount+'\n');
}
