'use strict';
// Build a disposable local preview, never write the app or ledger in the repo.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const {digest,sourceDigest}=require('./example-context-review-sample.cjs');
const read=f=>JSON.parse(fs.readFileSync(f,'utf8'));
const clone=x=>JSON.parse(JSON.stringify(x));
const id=x=>x.id+':'+x.start;
const fields=['id','start','key','surface'];
const countContext=x=>Object.values(x).reduce((n,v)=>n+v[1].length,0);
const hash=x=>crypto.createHash('sha256').update(x).digest('hex');
const bodyString=x=>JSON.stringify(x,null,2)+'\n';
const same=(a,b)=>assert.equal(digest(a),digest(b));
function requireActual(db,x){
 const e=db.examples.get(x.id);assert.ok(e&&!db.excluded.has(x.id),'missing or protected '+id(x));
 assert.equal(db.a.exampleSourceKey(e),x.key,'stale source key '+id(x));
 assert.equal(e.ja,x.ja);assert.equal(e.f||'',x.furigana);assert.equal(db.a.translations[e.id]||e.ko||'',x.ko);
 assert.equal(e.ja.slice(x.start,x.start+x.surface.length),x.surface);
 const t=db.a.exampleDisplayTokens(e,db.idx,null)?.find(t=>t.word&&t.units[0].start===x.start&&t.surface===x.surface&&t.reading===x.tokenReading);
 assert.ok(t,'stale token '+id(x));
 assert.ok(!db.a.exampleContextGloss(e,t),'already annotated '+id(x));
 const old=db.ledger[id(x)];assert.equal(old?.status,'review','not pending review '+id(x));
 assert.equal(old.key,x.key);assert.equal(old.surface,x.surface);
 return e;
}
function buildPreview(db,canonical,staged,overlay,validateBatch){
 assert.equal(staged.publicationAllowed,false);assert.equal(overlay.publicationAllowed,false);
 assert.equal(overlay.schema,1);assert.equal(overlay.sourceManifest,staged.sourceManifest);
 assert.equal(canonical.manifest.sourceManifest,staged.sourceManifest);
 assert.equal(overlay.canonicalManifest,canonical.manifest.manifestId);
 const batches=new Map(canonical.batches.map(({file,batch})=>[file,batch])), candidates=new Map();
 for(const q of ['glossCandidate','skipCandidate']){
  assert.equal(staged.counts[q],staged.queues[q].length);
  for(const s of staged.queues[q]){
   const b=batches.get(s.file),x=b?.items.find(x=>id(x)===id(s));
   assert.ok(x&&!candidates.has(id(s)),'foreign or duplicate candidate '+id(s));
   for(const f of [...fields,'ja','tokenReading'])assert.equal(x[f],s[f]);
   candidates.set(id(s),{s:{...s,queue:q},x,batchId:b.batchId});
  }
 }
 assert.equal(candidates.size,overlay.candidateCount);
 const seen=new Set(),checked=[],replacements=new Map();
 const context=clone(db.a.context),ledger=clone(db.ledger),contextBefore=digest(context),ledgerBefore=digest(ledger);
 const stats={gloss:0,skip:0,held:0,pendingPriority:0,pendingOrdinary:0};
 const rowCounts={ready:overlay.readyCount,held:overlay.heldCount,remainingPriority:overlay.remainingPriorityCount,remainingOrdinary:overlay.remainingOrdinaryCount};
 for(const [group,count] of Object.entries(rowCounts)){
  assert.equal(overlay[group].length,count,group+' count');
  for(const r of overlay[group]){
   const k=id(r),c=candidates.get(k);
   assert.ok(c&&!seen.has(k),'foreign or duplicate overlay row '+k);seen.add(k);
   for(const f of [...fields,'file','queue','level'])assert.equal(r[f],c.s[f],f+' '+k);
   const reviewed=group==='ready'||group==='held';
   if(reviewed){
    assert.equal(r.publicationAllowed,false);
    assert.equal(r.batchId,c.batchId);assert.equal(r.sourceDigest,sourceDigest(c.x),'stale source '+k);
    assert.equal(r.originalDecisionDigest,digest(c.s.decision),'stale original '+k);
    assert.ok(r.effective&&typeof r.origin==='string'&&r.origin.length);
    for(const f of fields)assert.equal(r.effective[f],r[f],f+' '+k);
   }
   requireActual(db,c.x);
   const baseCase={id:r.id,start:r.start,key:r.key,surface:r.surface,tokenReading:c.x.tokenReading};
   if(group!=='ready'){
    if(group==='held'){
      assert.equal(r.eligibleForDraft,false);assert.ok(['boundary','defer'].includes(r.effective.status));
      assert.equal(r.effective.status,r.outcome==='hold_boundary'?'boundary':'defer');
      stats.held++;
    }else stats[group==='remainingPriority'?'pendingPriority':'pendingOrdinary']++;
    checked.push({...baseCase,status:group==='held'?'held':'pending'});
    continue;
   }
   const d=r.effective;
   assert.equal(r.eligibleForDraft,true);assert.ok(['gloss','skip'].includes(d.status));
   assert.ok(['pass','revise'].includes(r.outcome));
   if(r.outcome==='pass')same(d,c.s.decision);
   else {assert.ok(r.proposed);same(d,r.proposed);assert.notEqual(digest(d),r.originalDecisionDigest);}
   if(!replacements.has(r.file))replacements.set(r.file,[]);
   replacements.get(r.file).push(d);
   if(d.status==='gloss'){
    const entry=context[d.id]??=[d.key,[]];
    assert.equal(entry[0],d.key,'existing source key mismatch '+k);
    assert.ok(Array.isArray(entry[1]));
    const end=d.start+d.surface.length;
    assert.ok(!entry[1].some(v=>v[0]<end&&v[0]+v[1].length>d.start),'overlapping context '+k);
    entry[1].push([d.start,d.surface,d.base,d.reading,d.gloss,d.note]);entry[1].sort((a,b)=>a[0]-b[0]);
    delete ledger[k];stats.gloss++;
    checked.push({...baseCase,status:'gloss',base:d.base,reading:d.reading,gloss:d.gloss,note:d.note});
   }else{
    ledger[k]={key:d.key,surface:d.surface,status:'skip',reason:d.reason};stats.skip++;
    checked.push({...baseCase,status:'skip'});
   }
  }
 }
 assert.equal(seen.size,candidates.size);
 assert.equal(stats.gloss+stats.skip,overlay.readyCount);
 assert.equal(stats.gloss,overlay.readyByStatus.gloss||0);assert.equal(stats.skip,overlay.readyByStatus.skip||0);
 assert.equal(stats.held,overlay.heldCount);assert.equal(stats.pendingPriority,overlay.remainingPriorityCount);
 assert.equal(stats.pendingOrdinary,overlay.remainingOrdinaryCount);
 for(const [file,ps] of replacements)validateBatch(file,batches.get(file),ps);
 // Every pre-existing gloss stays byte-equivalent at its original identity.
 for(const [sentence,v] of Object.entries(db.a.context)){
  const after=context[sentence];assert.equal(after[0],v[0]);
  for(const tuple of v[1])assert.ok(after[1].some(t=>digest(t)===digest(tuple)),'lost pre-existing gloss '+sentence+':'+tuple[0]);
 }
 assert.equal(countContext(context),countContext(db.a.context)+stats.gloss);
 const changed=new Set(checked.filter(x=>['gloss','skip'].includes(x.status)).map(id));
 for(const [k,v] of Object.entries(db.ledger))if(!changed.has(k))same(ledger[k],v);
 assert.equal(digest(db.a.context),contextBefore);assert.equal(digest(db.ledger),ledgerBefore);
 const audit={schema:1,publicationAllowed:false,sourceManifest:staged.sourceManifest,canonicalManifest:canonical.manifest.manifestId,
  candidateCount:candidates.size,reviewedCount:overlay.reviewedCount,stats,
  originalContextCount:countContext(db.a.context),previewContextCount:countContext(context),
  originalContextDigest:contextBefore,originalLedgerDigest:ledgerBefore,previewContextDigest:digest(context),previewLedgerDigest:digest(ledger),
  limitations:'Disposable AI-draft preview. Not a release approval. Any stale/mismatched identity fails the build; held and pending rows are excluded.'};
 return {context,ledger,audit,checked};
}
function assertOutside(root,target){
 const rel=path.relative(root,target);assert.ok(rel&& (rel==='..'||rel.startsWith('..'+path.sep)||path.isAbsolute(rel)),'preview must be outside repository');
}
function previewDir(root,out){
 const target=path.resolve(out);assertOutside(root,target);
 // Require an unused, real directory; never overwrite an existing preview.
 fs.mkdirSync(path.dirname(target),{recursive:true});
 const parent=fs.realpathSync(path.dirname(target));assertOutside(root,path.join(parent,path.basename(target)));
 fs.mkdirSync(target);assertOutside(root,fs.realpathSync(target));
 return target;
}
function replaceOnce(s,from,to){
 assert.equal(s.split(from).length,2,'preview isolation marker changed: '+from);
 return s.replace(from,to);
}
function writePreview(root,out,v){
 const dir=previewDir(root,out),docs=path.join(dir,'docs');
 fs.cpSync(path.join(root,'docs'),docs,{recursive:true,errorOnExist:true,force:false});
 const js='// Local AI-reviewed context preview; DO NOT PUBLISH.\nconst URARA_EXAMPLE_CONTEXT='+JSON.stringify(v.context)+';\n';
 fs.writeFileSync(path.join(docs,'example-context.js'),js);
 fs.writeFileSync(path.join(dir,'context-decisions.preview.json'),bodyString(v.ledger));
 // Keep preview storage separate and never register a service worker or install a manifest.
 const appPath=path.join(docs,'app.js');
 let app=fs.readFileSync(appPath,'utf8');
 app=replaceOnce(app,"KEY='urara-v1'","KEY='urara-context-preview-v1'");
 app=replaceOnce(app,"||localStorage.getItem('kotoba-v1')","");
 app=replaceOnce(app,"if('serviceWorker'in navigator&&","if(false&&'serviceWorker'in navigator&&");
 fs.writeFileSync(appPath,app);
 const indexPath=path.join(docs,'index.html');
 let index=fs.readFileSync(indexPath,'utf8');
 index=replaceOnce(index,'<link rel="manifest" href="manifest.webmanifest">','');
 index=replaceOnce(index,'<title>Urara · 일본어 학습</title>','<title>Urara · 미배포 검수용 미리보기</title>');
 index=replaceOnce(index,'<small>日本語 STUDY</small>','<small>검수용 미리보기 · 미배포</small>');
 fs.writeFileSync(indexPath,index);
 fs.writeFileSync(path.join(docs,'context-preview-cases.js'),'const URARA_CONTEXT_PREVIEW_CASES='+JSON.stringify(v.checked)+';\n');
 fs.copyFileSync(path.join(root,'scripts/example-context-preview-browser.js'),path.join(docs,'context-preview-check.js'));
 const harness=replaceOnce(index,'</body>','<script src="context-preview-cases.js" defer></script><script src="context-preview-check.js" defer></script></body>');
 fs.writeFileSync(path.join(docs,'context-preview-check.html'),harness);
 const manifest={...v.audit,files:{contextJsSha256:hash(js),ledgerSha256:hash(bodyString(v.ledger))}};
 fs.writeFileSync(path.join(dir,'preview-manifest.json'),bodyString(manifest));
 fs.writeFileSync(path.join(dir,'README-KO.txt'),'우라라 문맥별 뜻 로컬 검수용 미리보기 (미배포)\n\n이 폴더에서 python3 -m http.server 8765 --directory docs 를 실행한 뒤 http://127.0.0.1:8765/ 를 엽니다. 또는 docs/index.html을 직접 열 수 있습니다. 실제 학습 앱과 다른 저장 키를 사용하며 서비스워커/설치 기능을 비활성화했습니다. 데이터는 AI 검수 초안이며 main과 앱 배포본에는 반영되지 않았습니다. preview-manifest.json에서 반영/보류 수량을 확인할 수 있습니다.\n');
 return manifest;
}
module.exports={buildPreview,writePreview,previewDir};
if(require.main===module){
 const [stageFile,overlayFile,out]=process.argv.slice(2);assert.ok(stageFile&&overlayFile&&out);
 const root=path.resolve(__dirname,'..'),{load}=require('./example-context-queue.cjs'),{plan,validate}=require('./example-context-review.cjs');
 const db=load(),canonical=plan(db,read(path.join(root,'data/context-review-v1.json')));
 const result=buildPreview(db,canonical,read(stageFile),read(overlayFile),(file,batch,ps)=>{
  const orig=read(path.join(root,'data/context-review-results',file)),map=new Map(ps.map(p=>[id(p),p]));
  assert.equal(map.size,ps.length);
  const decisions=orig.decisions.map(d=>map.get(id(d))||d);
  assert.equal(decisions.filter(d=>map.has(id(d))).length,ps.length);
  validate(db,batch,{...orig,decisions});
 });
 const manifest=writePreview(root,out,result);console.log('CONTEXT_PREVIEW '+JSON.stringify(manifest));
}
