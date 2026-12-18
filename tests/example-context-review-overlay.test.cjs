'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const {buildOverlay}=require('../scripts/example-context-review-overlay.cjs'),{digest,sourceDigest}=require('../scripts/example-context-review-sample.cjs');
function fixture(){
 const queues={glossCandidate:[],skipCandidate:[]},items=[],sample=[],sampleRows=[],prioritized=[],otherRemaining=[],priorityRows=[];
 for(let i=0;i<54;i++){
  const s={file:'test.json',queue:i<25?'glossCandidate':'skipCandidate',level:'N1',id:i+1,start:0,key:'k'+i,surface:'歩く',ja:'歩く。',tokenReading:'あるく'};
  const x={...s,ko:'걷다.',furigana:'',candidates:[{base:'歩く',reading:'あるく',meaning:'걷다',lang:'ko'}]};
  items.push(x);
  s.decision={id:s.id,start:0,key:s.key,surface:s.surface,status:s.queue==='glossCandidate'?'gloss':'skip',reason:'걷는 뜻이다.'};
  if(s.queue==='glossCandidate')Object.assign(s.decision,{base:'歩く',reading:'あるく',gloss:'걷다',note:'동사 설명'});
  queues[s.queue].push(s);
  const row={file:s.file,batchId:'batch',queue:s.queue,level:s.level,id:s.id,start:0,key:s.key,surface:s.surface,
    sourceDigest:sourceDigest(x),originalDecisionDigest:digest(s.decision),outcome:'pass',issue:'dictionary_sufficient',assessment:'문맥상 맞다.'};
  if(i<50){sample.push(s);sampleRows.push(row);}
  else if(i<53){prioritized.push(s);if(i<52)priorityRows.push(row);}
  else otherRemaining.push(s);
 }
 sampleRows[0].outcome='revise';sampleRows[0].proposed={...sample[0].decision,gloss:'걸어가다'};
 sampleRows[1].outcome='hold_source';
 priorityRows[0].outcome='revise';priorityRows[0].proposed={...prioritized[0].decision,status:'gloss',base:'歩く',reading:'あるく',gloss:'걷다',note:'동사 뜻'};
 priorityRows[1].outcome='hold_boundary';priorityRows[1].proposed={...prioritized[1].decision,status:'boundary'};
 const base={schema:1,sourceManifest:'source',canonicalManifest:'manifest',publicationAllowed:false};
 return {
  staged:{sourceManifest:'source',publicationAllowed:false,sample,queues},
  sampleReport:{...base,candidateCount:54,sampleCount:50,prioritizedCount:3,otherRemainingCount:1,prioritized,otherRemaining},
  canonical:{manifest:{sourceManifest:'source',manifestId:'manifest'},batches:[{file:'test.json',batch:{batchId:'batch',items}}]},
  sample:{...base,campaign:'sample',rows:sampleRows},
  priorities:[{...base,campaign:'priority',rows:priorityRows,counts:{revise:1,hold_boundary:1}}]
 };
}
const run=(f,cb=()=>{})=>buildOverlay(f.staged,f.sampleReport,f.canonical,f.sample,f.priorities,cb,f.ordinaryPackets);
test('overlay accepts validated edits and routes source/boundary holds without mutating staged input',()=>{
 const f=fixture(),before=digest(f.staged),r=run(f,(file,batch,ps)=>{assert.equal(file,'test.json');assert.equal(ps.length,4);});
 assert.equal(r.reviewedCount,52);assert.equal(r.readyCount,50);assert.equal(r.heldCount,2);
 assert.equal(r.heldByStatus.boundary,1);assert.equal(r.heldByStatus.defer,1);
 assert.equal(r.remainingPriorityCount,1);assert.equal(r.remainingOrdinaryCount,1);assert.equal(r.publicationAllowed,false);assert.equal(digest(f.staged),before);
});
test('a duplicate, stale source, altered row, or unreviewed identity fails closed',()=>{
 for(const change of [
  f=>{f.priorities[0].rows[1]=f.priorities[0].rows[0];f.priorities[0].counts={revise:2};},
  f=>f.priorities[0].rows[0].sourceDigest='stale',
  f=>f.priorities[0].rows[0].proposed.surface='別',
  f=>f.priorities[0].rows[0].id=54,
  f=>f.priorities[0].publicationAllowed=true
 ]){const f=fixture();change(f);assert.throws(()=>run(f));}
});
test('priority edits must have matching disposition and proposed status',()=>{
 const f=fixture();f.priorities[0].rows[1].proposed.status='gloss';assert.throws(()=>run(f));
});

function packetRow(f,s){
 const x=f.canonical.batches[0].batch.items.find(x=>x.id===s.id);
 return {file:s.file,batchId:'batch',queue:s.queue,level:s.level,id:s.id,start:s.start,key:s.key,surface:s.surface,
  sourceDigest:sourceDigest(x),originalDecisionDigest:digest(s.decision),outcome:'pass',issue:'dictionary_sufficient',assessment:'문맥과 기존 판단이 일치한다.'};
}
function ordinaryFixture(){
 const f=fixture(),p=f.priorities[0];
 p.rows.push(packetRow(f,f.sampleReport.prioritized[2]));p.counts.pass=1;
 f.ordinaryPackets=[{schema:1,sourceManifest:'source',canonicalManifest:'manifest',publicationAllowed:false,campaign:'ordinary-test',counts:{pass:1},
  rows:[packetRow(f,f.sampleReport.otherRemaining[0])]}];
 return f;
}
test('ordinary reviews use the same anchors after priority is complete',()=>{
 const f=ordinaryFixture(),before=digest(f.staged),r=run(f);
 assert.equal(r.reviewedCount,54);assert.equal(r.priorityReviewedCount,3);assert.equal(r.ordinaryReviewedCount,1);
 assert.equal(r.remainingPriorityCount,0);assert.equal(r.remainingOrdinaryCount,0);assert.equal(r.publicationAllowed,false);assert.equal(digest(f.staged),before);
});
test('ordinary routing rejects early, duplicate, wrong queue, stale, and publishable packets',()=>{
 for(const change of [
  f=>{f.priorities[0].rows.pop();delete f.priorities[0].counts.pass;},
  f=>f.ordinaryPackets.push({...f.ordinaryPackets[0],campaign:'other-campaign'}),
  f=>{f.ordinaryPackets[0].rows[0].queue='glossCandidate';},
  f=>{f.ordinaryPackets[0].rows[0].sourceDigest='stale';},
  f=>{f.ordinaryPackets[0].rows[0].originalDecisionDigest='stale';},
  f=>{f.ordinaryPackets[0].publicationAllowed=true;}
 ]){const f=ordinaryFixture();change(f);assert.throws(()=>run(f));}
});
