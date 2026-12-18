const test=require('node:test'),assert=require('node:assert/strict'), {historicalAlpha135}=require('./helpers/context-alpha135.cjs'),{plan,validate}=require('../scripts/example-context-review.cjs'),q=require('../data/context-review-v1.json');
test('archived second-pass review partitions all unresolved cases, protects source and rejects bad decisions',()=>{
 const {db}=historicalAlpha135(),p=plan(db,q);assert.equal(p.manifest.totalTargets,3405);assert.equal(p.manifest.groups['confirmed-cross-context'].total,3);
 assert.equal(new Set(p.batches.flatMap(b=>b.batch.items.map(x=>x.id+':'+x.start))).size,3405);assert.ok(p.batches.every(b=>b.batch.items.length<=40));
 assert.equal(plan(db,q).manifest.manifestId,p.manifest.manifestId);
 const b=p.batches[0].batch,r={schema:1,batchId:b.batchId,decisions:b.items.map(x=>({id:x.id,start:x.start,key:x.key,surface:x.surface,status:'defer',reason:'테스트용 보류'}))};
 assert.equal(validate(db,b,r).defer,b.items.length);
 for(const mutate of [x=>x.decisions.pop(),x=>x.decisions[0].key='wrong',x=>x.decisions[0].surface+='誤',x=>x.decisions[0].id=String(x.decisions[0].id),x=>x.decisions[0].status='unknown',x=>x.decisions[0].reason='English',x=>x.batchId='wrong']){const bad=JSON.parse(JSON.stringify(r));mutate(bad);assert.throws(()=>validate(db,b,bad));}
 assert.equal(Object.values(db.a.context).reduce((n,v)=>n+v[1].length,0),9620);
 console.log('REVIEW_TEST '+JSON.stringify({targets:p.manifest.totalTargets,batches:p.manifest.totalBatches,groups:p.manifest.groups}));
});
