'use strict';
// Reconstruct the archived alpha.135 review fixture in memory, never in live files.
// Keep historical campaign tests valid after an approved release without weakening source guards.
const assert=require('node:assert/strict'),crypto=require('node:crypto');
const queue=require('../../data/context-review-v1.json'),oldManifest=require('../../data/context-release-v1.json');
const {load,scan}=require('../../scripts/example-context-queue.cjs');
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
function historicalAlpha135(){
 const db=load({historicalVocabulary:true}),stats={gloss:0,skip:0,review:0};
 const ids=new Set();
 for(const x of queue.items){
  const k=x.id+':'+x.start;
  assert.ok(!ids.has(k),'duplicate historical queue entry');ids.add(k);
  const c=db.a.context[x.id],rows=c?.[1].filter(r=>r[0]===x.start)||[],saved=db.ledger[k];
  assert.ok(rows.length<=1);
  if(rows.length){
   assert.equal(c[0],x.key);assert.equal(rows[0][1],x.surface);assert.equal(saved,undefined);
   c[1].splice(c[1].indexOf(rows[0]),1);if(!c[1].length)delete db.a.context[x.id];
   stats.gloss++;
  }else{
   assert.equal(saved?.key,x.key);assert.equal(saved?.surface,x.surface);
   assert.ok(['skip','review'].includes(saved.status));stats[saved.status]++;
   if(saved.status==='review')continue;
  }
  db.ledger[k]={key:x.key,surface:x.surface,status:'review',reason:x.reviewKind==='withheld-draft'?'자동 선별 보류: '+x.flags.join(', '):x.reason};
 }
 const baseline='// AI-authored contextual gloss drafts; see DATA-NOTICE.md.\nconst URARA_EXAMPLE_CONTEXT='+JSON.stringify(db.a.context)+';\n';
 assert.equal(sha(baseline),oldManifest.overlaySha256,'reconstructed alpha.135 runtime data must match archived payload exactly');
 assert.equal(Object.keys(db.ledger).length,oldManifest.decisionLedgerCount);
 assert.equal(stats.gloss+stats.skip+stats.review,queue.count);
 return {db,stats};
}
module.exports={historicalAlpha135};
