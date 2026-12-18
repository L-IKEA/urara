'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {buildPreview,writePreview,previewDir}=require('../scripts/example-context-preview.cjs'),{digest,sourceDigest}=require('../scripts/example-context-review-sample.cjs');
function fixture(){
 const examples=new Map(),ledger={},items=[],staged={publicationAllowed:false,sourceManifest:'source',counts:{glossCandidate:3,skipCandidate:1},queues:{glossCandidate:[],skipCandidate:[]}};
 const overlay={schema:1,publicationAllowed:false,sourceManifest:'source',canonicalManifest:'canonical',candidateCount:4,reviewedCount:3,
  readyCount:2,readyByStatus:{gloss:1,skip:1},heldCount:1,remainingPriorityCount:1,remainingOrdinaryCount:0,ready:[],held:[],remainingPriority:[],remainingOrdinary:[]};
 const origContext={99:['previous',[[0,'既存','既存','きそん','기존','보존']]]};
 const a={context:origContext,translations:{},exampleSourceKey:e=>e.key,exampleDisplayTokens:e=>[{word:true,units:[{start:0}],surface:e.ja,reading:'あるく'}],exampleContextGloss:()=>null};
 for(let i=1;i<=4;i++){
  const q=i===2?'skipCandidate':'glossCandidate',e={id:i,key:'k'+i,ja:'歩く',ko:'걷다.',f:''};
  examples.set(i,e);ledger[i+':0']={key:e.key,surface:e.ja,status:'review',reason:'검수 대기'};
  const x={id:i,start:0,key:e.key,surface:e.ja,ja:e.ja,ko:e.ko,furigana:'',tokenReading:'あるく',level:'N1',candidates:[{base:'歩く',reading:'あるく',lang:'ko',meaning:'걷다'}]};
  items.push(x);
  const s={...x,file:'review-001.json',decision:{id:i,start:0,key:e.key,surface:e.ja,status:q==='skipCandidate'?'skip':'gloss',reason:'걷는 뜻이다.'}};
  if(q==='glossCandidate')Object.assign(s.decision,{base:'歩く',reading:'あるく',gloss:'걷다',note:'동사 설명'});
  staged.queues[q].push(s);
  const r={file:s.file,queue:q,level:x.level,id:i,start:0,key:e.key,surface:e.ja,batchId:'batch',originalDecisionDigest:digest(s.decision),sourceDigest:sourceDigest(x),outcome:'pass',origin:'sample',effective:s.decision,eligibleForDraft:true,publicationAllowed:false};
  if(i<=2)overlay.ready.push(r);
  else if(i===3){r.outcome='hold_boundary';r.eligibleForDraft=false;r.effective={id:i,start:0,key:e.key,surface:e.ja,status:'boundary',reason:'경계 보류'};overlay.held.push(r);}
  else overlay.remainingPriority.push(r);
 }
 const canonical={manifest:{sourceManifest:'source',manifestId:'canonical'},batches:[{file:'review-001.json',batch:{batchId:'batch',items}}]};
 return {db:{a,examples,ledger,excluded:new Set(),idx:{}},canonical,staged,overlay};
}
const run=(f,cb=()=>{})=>buildPreview(f.db,f.canonical,f.staged,f.overlay,cb);
test('imports only reviewed gloss/skip, preserves existing entries and pending ledger',()=>{
 const f=fixture(),before=digest({context:f.db.a.context,ledger:f.db.ledger});
 let n=0;
 const v=run(f,(file,batch,ps)=>{assert.equal(file,'review-001.json');n=ps.length;});
 assert.equal(n,2);assert.deepEqual(v.audit.stats,{gloss:1,skip:1,held:1,pendingPriority:1,pendingOrdinary:0});
 assert.deepEqual(v.context['1'],['k1',[[0,'歩く','歩く','あるく','걷다','동사 설명']]]);
 assert.deepEqual(v.context['99'],f.db.a.context['99']);
 assert.equal(v.context['2'],undefined);assert.equal(v.context['3'],undefined);assert.equal(v.context['4'],undefined);
 assert.equal(v.ledger['1:0'],undefined);assert.equal(v.ledger['2:0'].status,'skip');
 assert.equal(v.ledger['3:0'].status,'review');assert.equal(v.ledger['4:0'].status,'review');
 assert.equal(v.audit.publicationAllowed,false);assert.equal(digest({context:f.db.a.context,ledger:f.db.ledger}),before);
});
test('stale source, token, ledger, duplicate or tampered decision fail closed',()=>{
 for(const change of [
  f=>f.db.examples.get(1).key='stale',
  f=>f.db.examples.get(1).ja='別の文',
  f=>f.db.a.exampleDisplayTokens=()=>[],
  f=>f.db.ledger['1:0'].status='skip',
  f=>f.db.excluded.add(1),
  f=>f.overlay.ready[0].sourceDigest='stale',
  f=>f.overlay.ready[0].originalDecisionDigest='stale',
  f=>f.overlay.ready[0].effective={...f.overlay.ready[0].effective,gloss:'다른 뜻'},
  f=>f.overlay.ready[1]=f.overlay.ready[0],
  f=>f.overlay.ready[0].eligibleForDraft=false,
  f=>f.overlay.publicationAllowed=true
 ]){const f=fixture();change(f);assert.throws(()=>run(f));}
});
test('overlap is rejected even if a malformed baseline does not resolve the existing tuple',()=>{
 const f=fixture();f.db.a.context['1']=['k1',[[0,'歩く','歩く','あるく','다른 뜻','설명']]];
 assert.throws(()=>run(f),/overlapping context/);
});
test('a revision requires the validated proposed decision, not a free-form replacement',()=>{
 const f=fixture(),r=f.overlay.ready[0];
 r.outcome='revise';r.proposed={...r.effective,gloss:'걸어가다'};r.effective=r.proposed;
 assert.equal(run(f).context['1'][1][0][4],'걸어가다');
 r.effective={...r.proposed,gloss:'오류'};assert.throws(()=>run(f));
});
test('preview copies files, isolates storage and install behavior, and refuses in-repo or repeated output',()=>{
 const temp=fs.mkdtempSync(path.join(os.tmpdir(),'urara-preview-test-')),root=path.join(temp,'repo'),out=path.join(temp,'preview');
 try{
  fs.mkdirSync(path.join(root,'docs'),{recursive:true});fs.mkdirSync(path.join(root,'scripts'));
  const index='<html><head><link rel="manifest" href="manifest.webmanifest"><title>Urara · 일본어 학습</title></head><body><small>日本語 STUDY</small></body></html>';
  const app="const KEY='urara-v1';localStorage.getItem(KEY)||localStorage.getItem('kotoba-v1');if('serviceWorker'in navigator&&true){}";
  fs.writeFileSync(path.join(root,'docs/index.html'),index);fs.writeFileSync(path.join(root,'docs/app.js'),app);
  fs.writeFileSync(path.join(root,'docs/example-context.js'),'const URARA_EXAMPLE_CONTEXT={};');
  fs.writeFileSync(path.join(root,'scripts/example-context-preview-browser.js'),'// test');
  const v=run(fixture());assert.throws(()=>previewDir(root,path.join(root,'bad')));
  const m=writePreview(root,out,v);assert.equal(m.publicationAllowed,false);
  assert.equal(fs.readFileSync(path.join(root,'docs/app.js'),'utf8'),app);
  assert.equal(fs.readFileSync(path.join(root,'docs/index.html'),'utf8'),index);
  assert.match(fs.readFileSync(path.join(out,'docs/app.js'),'utf8'),/urara-context-preview-v1/);
  assert.doesNotMatch(fs.readFileSync(path.join(out,'docs/app.js'),'utf8'),/kotoba-v1/);
  assert.match(fs.readFileSync(path.join(out,'docs/app.js'),'utf8'),/if\(false&&'serviceWorker'/);
  assert.doesNotMatch(fs.readFileSync(path.join(out,'docs/index.html'),'utf8'),/rel="manifest"/);
  assert.match(fs.readFileSync(path.join(out,'docs/context-preview-check.html'),'utf8'),/context-preview-check.js/);
  assert.throws(()=>writePreview(root,out,v));
 }finally{fs.rmSync(temp,{recursive:true,force:true});}
});
