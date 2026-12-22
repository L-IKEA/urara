'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {collect,plan,exportQueue,validate,status}=require('../scripts/unlinked-example-queue.cjs');
test('pinned alpha.137 unlinked audit covers unique occurrences and protects evaluation or contextual glosses',()=>{
 const c=collect(),p=plan(c);
 assert.equal(c.stats.sentences,12613);assert.equal(c.stats.wordTokens,101910);
 assert.equal(c.stats.linked,94301);assert.equal(c.stats.unlinked,7609);assert.equal(c.stats.corrupted,0);
 assert.equal(c.occurrences.size,c.stats.actionable);
 assert.ok(c.rows.every(g=>g.count===g.occurrences.length&&g.samples.length>=1&&g.samples.length<=3));
 assert.ok(c.rows.every(g=>g.occurrences.every(o=>!c.db.excluded.has(o.id))));
 assert.ok(c.rows.length<c.stats.actionable);
 assert.deepEqual(p,plan(c));
 assert.equal(p.batches.reduce((n,b)=>n+b.batch.groups.length,0),p.manifest.groups);
 for(const [id,surface] of [[185153,'小節'],[90764,'ふけっ']]){
  const g=p.batches[0].batch.groups.find(x=>x.surface===surface&&x.occurrences.some(o=>o.id===id));
  assert.ok(g&&g.reported,surface);assert.ok(g.samples.some(s=>s.id===id));
 }
 const batch=p.batches[0].batch,group=batch.groups.find(g=>g.surface==='ふけっ'&&g.reported),row=group.occurrences.find(o=>o.id===90764),ref={id:row.id,key:row.key,start:row.start};
 const result={schema:1,batchId:batch.batchId,decisions:batch.groups.map(g=>({groupId:g.groupId,status:'hold',reason:'테스트 전용 보류'}))};
 const decision=result.decisions.find(d=>d.groupId===group.groupId);
 Object.assign(decision,{status:'propose',reason:'테스트 전용 분리·사전 제안',proposals:[{type:'boundary',ref,from:row.start,to:row.end+1,pieces:['ふけった'],reason:'테스트 전용 복원'},{type:'lexicon',base:'耽る',reading:'ふける',pos:'v5r',gloss:'몰두하다, 빠지다',aliases:['ふける'],evidence:[ref]}]});
 const s=validate(batch,result,c,p);assert.equal(s.propose,1);assert.equal(s.boundary,1);assert.equal(s.lexicon,1);
 const bad=fn=>{const x=JSON.parse(JSON.stringify(result));fn(x,x.decisions.find(d=>d.groupId===group.groupId));assert.throws(()=>validate(batch,x,c,p));};
 bad(x=>x.decisions.pop());bad(x=>x.decisions.push(x.decisions[0]));bad((x,d)=>d.groupId='foreign');bad((x,d)=>d.proposals[0].ref.key='stale');bad((x,d)=>d.proposals[0].pieces=['老けた']);bad((x,d)=>d.proposals[0].pieces=['ふけっ','た']);bad((x,d)=>d.proposals[1].evidence[0].start++);bad((x,d)=>d.proposals[1].gloss='English');bad((x,d)=>d.proposals[1].reading='ABC');bad((x,d)=>d.proposals[1].extra=true);
 const temp=fs.mkdtempSync(path.join(os.tmpdir(),'urara-unlinked-')),queue=path.join(temp,'queue'),results=path.join(temp,'results');
 try{exportQueue(queue,p);fs.mkdirSync(results);assert.equal(status(queue,results,c,p).next,p.batches[0].name);fs.writeFileSync(path.join(results,p.batches[0].name),JSON.stringify(result));const current=status(queue,results,c,p);assert.equal(current.complete,1);assert.equal(current.next,p.batches[1].name);assert.deepEqual(current.invalid,[]);fs.writeFileSync(path.join(results,'foreign.json'),'{}');assert.equal(status(queue,results,c,p).foreign.length,1);}finally{fs.rmSync(temp,{recursive:true,force:true});}
 console.log('UNLINKED_TEST '+JSON.stringify({stats:c.stats,groups:p.manifest.groups,batches:p.batches.length,byHint:p.manifest.byHint}));
});
