'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
test('N1 integration reconstructs the runtime overlay, preserves source and excludes exactly held IDs',()=>{
 const v2=require('../data/n1-ko-review-v2/review.json'),v3=require('../data/n1-ko-review-v3/review.json');
 const ctx=vm.createContext({URARA_KO:{}});const source=read('docs/openjlpt.js');
 assert.equal(crypto.createHash('sha256').update(source).digest('hex'),'187ba671748c2844069e6f55aede848fbd5823fc8d5eb5615b5f22ed902f9a40');
 vm.runInContext(source,ctx);
 const deck=Array.from(vm.runInContext('OPENJLPT_WORDS.filter(w=>w.level==="N1")',ctx));
 for(let i=1;i<=30;i++) vm.runInContext(read('docs/ko-n1-'+String(i).padStart(3,'0')+'.js'),ctx);
 const original=JSON.parse(JSON.stringify(ctx.URARA_KO));assert.equal(Object.keys(original).length,2953);
 const reviewed=new Set(v2.records.map(r=>r.id)),held=new Set(v2.records.filter(r=>r.status==='hold').map(r=>r.id));
 assert.deepEqual(v3.holds.map(r=>r.id),[...held]);assert.equal(held.size,2);
 const expected={...original};const batchCount={};let edits=0;
 for(const r of v3.records){assert.ok(!reviewed.has(r.id));reviewed.add(r.id);const w=deck.find(w=>w.id===r.id);
  assert.deepEqual([r.word,r.reading,r.pos],[w.word,w.reading,w.pos]);assert.equal(r.before,original[r.id]);
  assert.equal(r.batch,String(Math.floor(deck.indexOf(w)/100)+1).padStart(3,'0'));batchCount[r.batch]=(batchCount[r.batch]||0)+1;
  if(r.status==='revise'){assert.ok(r.reason&&r.after!==r.before&&/[가-힣]/.test(r.after));expected[r.id]=r.after;edits++}else assert.equal(r.status,'keep');
 }
 assert.equal(v3.records.length,90);assert.equal(edits,8);assert.equal(reviewed.size,356);
 assert.equal(Object.keys(batchCount).length,30);assert.ok(Object.values(batchCount).every(n=>n===3));
 for(const id of held)delete expected[id];
 const active={URARA_KO:{}};vm.runInNewContext(read('docs/ko-n1-runtime.js'),active);
 assert.deepEqual(JSON.parse(JSON.stringify(active.URARA_KO)),expected);assert.equal(Object.keys(expected).length,2951);
 assert.ok(Object.values(expected).every(x=>/[가-힣]/.test(x)));
 for(const file of ['docs/index.html','docs/sw.js']){assert.equal(read(file).split('ko-n1-runtime.js').length,2);assert.doesNotMatch(read(file),/ko-n1-\d{3}\.js/)}
 assert.ok(read('docs/app.js').includes("KEY='urara-v1'"));
});
