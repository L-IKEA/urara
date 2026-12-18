'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const {findSuspects,stage}=require('../scripts/example-context-review-stage.cjs');
const phrases=['勉強に励む','犯罪に及ぶ','眉をひそめる','判断を誤る','海外に派遣する','病気になった','上着を脱いだ','授業を受ける'];
function row(file,i,ja,reason,status='gloss',flags=[]){
  const id=(file==='review-063.json'?100:200)+i,surface=ja.slice(0,2),key='k'+id,start=0;
  return {file,level:'N1',id,start,key,surface,ja,flags,decision:{id,start,key,surface,status,reason,note:'',...(status==='gloss'?{base:surface,reading:'よみ',gloss:'뜻'}:{})}};
}
const a=phrases.map((s,i)=>row('review-063.json',i,s+'。','설명 '+s));
const b=phrases.map((s,i)=>row('review-064.json',i,'赤字を出さず。','다른 설명 '+s,i%2?'skip':'gloss'));
test('mismatched batch content is detected using source support, including skip rows',()=>{
  const result=findSuspects(new Map([['review-063.json',a],['review-064.json',b]]));
  assert.deepEqual(result.quarantined,['review-064.json']);
  assert.ok(result.pairs.some(p=>p.offset===0&&p.matches===8&&p.aSupport===8&&p.bSupport===0));
});
test('similar source text does not make a small batch pair suspicious',()=>{
  assert.deepEqual(findSuspects(new Map([['a',a.slice(0,3)],['b',b.slice(0,3)]])).quarantined,[]);
});
test('unrelated batches with repeated base are not quarantined',()=>{
  const unrelated=b.map(x=>({...x,decision:{...x.decision,reason:'별개의 문장',note:''}}));
  assert.deepEqual(findSuspects(new Map([['a',a],['b',unrelated]])).quarantined,[]);
});
test('ambiguous repeated explanation quarantines both rather than choosing blindly',()=>{
  const aa=a.map(x=>({...x,ja:'違う文章。'}));
  const result=findSuspects(new Map([['a',aa],['b',b]]));
  assert.deepEqual(result.quarantined,['a','b']);
});
function fixture(){
  const queues={glossUnflagged:[...a,...b.filter(x=>x.decision.status==='gloss')],skipUnflagged:b.filter(x=>x.decision.status==='skip'),glossFlagged:[],skipFlagged:[],boundary:[],defer:[]};
  return {schema:1,sourceManifest:'test',sourceCount:16,batchCount:2,inputs:[{file:'review-063.json'},{file:'review-064.json'}],
    queues,queueCounts:Object.fromEntries(Object.entries(queues).map(([q,rs])=>[q,rs.length]))};
}
test('staging is exhaustive, pending, and quarantine takes priority over candidate queues',()=>{
  const r=stage(fixture());
  assert.equal(r.publicationAllowed,false);
  assert.equal(r.counts.glossCandidate,8);assert.equal(r.counts.skipCandidate,0);
  assert.equal(r.counts.quarantine,8);assert.equal(r.quarantinePrevious.skipUnflagged,4);
  assert.equal(r.sample.length,5);assert.ok(r.sample.every(x=>x.reviewStatus==='pending'));
  assert.equal(Object.values(r.counts).reduce((a,b)=>a+b,0),16);
  assert.equal(new Set(Object.values(r.queues).flat().map(x=>x.id+':'+x.start)).size,16);
});
test('duplicate/altered identity causes staging to fail closed',()=>{
  const r=fixture();r.queues.glossUnflagged[1]=r.queues.glossUnflagged[0];assert.throws(()=>stage(r),/duplicate/);
  const s=fixture();s.queues.glossUnflagged[0]={...s.queues.glossUnflagged[0],key:'changed'};assert.throws(()=>stage(s));
});
test('064 recovery retains 40 identities and archives the corrupted original unchanged',()=>{
  const fs=require('node:fs'),crypto=require('node:crypto'),path=require('node:path');
  const root=path.resolve(__dirname,'..');
  const archived=fs.readFileSync(path.join(root,'data/context-review-quarantine/review-064.original.json'));
  assert.equal(crypto.createHash('sha256').update(archived).digest('hex'),'9a51a7ba6dd04e0bbc087aa41de366daee79994e78f850a992998cbcf16eb439');
  const old=JSON.parse(archived),repaired=JSON.parse(fs.readFileSync(path.join(root,'data/context-review-results/review-064.json'),'utf8'));
  assert.equal(repaired.batchId,old.batchId);
  assert.equal(old.decisions.length,40);assert.equal(repaired.decisions.length,40);
  const original=new Map(old.decisions.map(d=>[d.id+':'+d.start,d]));
  const all=new Set();
  for(const d of repaired.decisions){
    const key=d.id+':'+d.start,prev=original.get(key);assert.ok(prev&&!all.has(key),key);all.add(key);
    for(const k of ['id','start','key','surface'])assert.equal(d[k],prev[k]);
    assert.notEqual(d.reason,prev.reason,'old corrupted reason '+key);
    if(d.status==='gloss')assert.notEqual(d.note,prev.note,'old corrupted note '+key);
  }
  const first=repaired.decisions.find(d=>d.id===111708&&d.start===9);
  assert.equal(first.base,'出す');assert.equal(first.reading,'だす');assert.match(first.gloss,/적자/);
});
