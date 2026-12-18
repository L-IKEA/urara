'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const {validateSample,sourceDigest,digest,riskFlags}=require('../scripts/example-context-review-sample.cjs');
function fixture(){
 const queues={glossCandidate:[],skipCandidate:[]},batches=[],sample=[],rows=[];
 let id=0;
 for(const queue of Object.keys(queues))for(const level of ['N5','N4','N3','N2','N1']){
  const file=queue+'-'+level+'.json',batchId='batch-'+file,items=[];
  for(let j=0;j<6;j++){
   const s={file,queue,level,id:++id,start:0,key:'k'+id,surface:'歩く',ja:'歩く。',tokenReading:'あるく'};
   const x={...s,ko:'걷다.',furigana:'',candidates:[{base:'歩く',reading:'あるく',meaning:'걷다',lang:'ko'}]};
   items.push(x);
   s.decision={id:s.id,start:0,key:s.key,surface:s.surface,status:queue==='glossCandidate'?'gloss':'skip',reason:'걷는 뜻이다.'};
   if(queue==='glossCandidate')Object.assign(s.decision,{base:'歩く',reading:'あるく',gloss:'걷다',note:'동사 설명'});
   queues[queue].push(s);
   if(j<5){
    sample.push(s);
    rows.push({file,batchId,queue,level,id:s.id,start:0,key:s.key,surface:s.surface,sourceDigest:sourceDigest(x),
     originalDecisionDigest:digest(s.decision),outcome:'pass',issue:'dictionary_sufficient',assessment:'문맥상 맞다.'});
   }
  }
  batches.push({file,batch:{batchId,items}});
 }
 const staged={sourceManifest:'source',publicationAllowed:false,sample,queues,counts:{glossCandidate:30,skipCandidate:30}};
 const canonical={manifest:{sourceManifest:'source',manifestId:'manifest'},batches};
 const review={schema:1,sourceManifest:'source',canonicalManifest:'manifest',publicationAllowed:false,counts:{pass:50,revise:0,hold_boundary:0,hold_source:0},rows};
 return {staged,canonical,review};
}
test('sample coverage and remaining rows are separate, no release approval',()=>{
 const {staged,canonical,review}=fixture(),r=validateSample(staged,canonical,review,()=>assert.fail('no proposals'));
 assert.equal(r.sampleCount,50);assert.equal(r.candidateCount,60);assert.equal(r.otherRemainingCount,10);assert.equal(r.publicationAllowed,false);
});
test('a proposed replacement is validated without mutating original result',()=>{
 const {staged,canonical,review}=fixture();const row=review.rows[0],old=staged.sample[0].decision;
 row.outcome='revise';review.counts.pass--;review.counts.revise++;row.proposed={...old,gloss:'걸어가다'};
 let called=0;
 const r=validateSample(staged,canonical,review,(file,batch,ps)=>{called++;assert.equal(file,row.file);assert.equal(ps.length,1);assert.equal(ps[0].id,row.id);});
 assert.equal(called,1);assert.equal(r.proposals,1);assert.equal(old.gloss,'걷다');
});
test('stale decision or source, duplicated sample, false release flag fail closed',()=>{
 for(const change of [
  x=>x.review.rows[0].originalDecisionDigest='stale',
  x=>x.review.rows[0].sourceDigest='stale',
  x=>x.review.rows[1]={...x.review.rows[0]},
  x=>x.review.publicationAllowed=true,
  x=>x.review.rows[0].proposed={status:'gloss'}
 ]){const x=fixture();change(x);assert.throws(()=>validateSample(x.staged,x.canonical,x.review,()=>{}));}
});
test('risk signals explicitly include ambiguous readings and negative gloss surfaces',()=>{
 const x={candidates:[{base:'人',reading:'ひと'},{base:'人',reading:'にん'}]};
 assert.deepEqual(riskFlags({queue:'skipCandidate',surface:'人',decision:{status:'skip'}},x),['skip_multiple_candidate_readings','skip_multiple_candidate_lemmas']);
 assert.ok(riskFlags({queue:'glossCandidate',surface:'出せない',decision:{base:'出す',reading:'だす'}},{candidates:[{base:'出す',reading:'だす'}]}).includes('gloss_negative_surface'));
});
