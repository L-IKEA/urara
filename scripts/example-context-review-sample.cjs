'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const digest=v=>crypto.createHash('sha256').update(JSON.stringify(v)).digest('hex');
const id=x=>x.id+':'+x.start;
const sourceDigest=x=>digest({ja:x.ja,ko:x.ko,furigana:x.furigana,tokenReading:x.tokenReading,candidates:x.candidates});
const outcomes=['pass','revise','hold_boundary','hold_source'];
const levels=['N5','N4','N3','N2','N1'];
const candidateQueues=['glossCandidate','skipCandidate'];
const kana=s=>String(s||'').normalize('NFKC').replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
const pair=(base,reading)=>String(base||'').normalize('NFKC')+'\0'+kana(reading);
function riskFlags(s,x){
 const d=s.decision,cs=x.candidates||[],flags=[];
 const readings=new Set(cs.map(c=>kana(c.reading)).filter(Boolean));
 const pairs=new Set(cs.map(c=>pair(c.base,c.reading)));
 if(s.queue==='skipCandidate'){
  if(readings.size>1)flags.push('skip_multiple_candidate_readings');
  if(pairs.size>1)flags.push('skip_multiple_candidate_lemmas');
  if(/^(ない|なかった|ありません|ありませんでした|し|だって|いけません|いけない)$/.test(s.surface))flags.push('skip_grammar_scope');
 }else if(s.queue==='glossCandidate'){
  if(!pairs.has(pair(d.base,d.reading)))flags.push('gloss_candidate_pair_absent');
  if(!readings.has(kana(d.reading)))flags.push('gloss_candidate_reading_absent');
  if(/(?:ない|なかった|ません|ませんでした|ず|ぬ)$/.test(s.surface))flags.push('gloss_negative_surface');
  if(/^(し|だって|ない|ある|いる|いけません|いけない|こと|もの)$/.test(s.surface))flags.push('gloss_grammar_scope');
 }
 return flags;
}
function validateSample(staged,canonical,review,validateProposals){
 assert.equal(staged.publicationAllowed,false);assert.equal(review.publicationAllowed,false);
 assert.equal(review.schema,1);assert.equal(staged.sourceManifest,review.sourceManifest);
 assert.equal(canonical.manifest.sourceManifest,review.sourceManifest);
 assert.equal(canonical.manifest.manifestId,review.canonicalManifest);
 assert.equal(staged.sample.length,50);assert.equal(review.rows.length,50);
 const batches=new Map(canonical.batches.map(({file,batch})=>[file,batch]));
 const candidates=new Map(),sampled=new Set(),counts=Object.fromEntries(outcomes.map(k=>[k,0])),strata={},proposals=new Map();
 for(const q of candidateQueues){
  assert.equal(staged.queues[q].length,staged.counts[q]);
  for(const s of staged.queues[q]){
   const b=batches.get(s.file),x=b?.items.find(x=>id(x)===id(s));
   assert.ok(x&&!candidates.has(id(s)),'missing/duplicate canonical row '+id(s));
   for(const k of ['id','start','surface','key','ja','tokenReading'])assert.equal(s[k],x[k],k+' '+id(s));
   candidates.set(id(s),{s:{...s,queue:q},x,batchId:b.batchId});
  }
 }
 for(let i=0;i<review.rows.length;i++){
  const row=review.rows[i],s=staged.sample[i],r=candidates.get(id(row));
  assert.ok(r&&!sampled.has(id(row)),'foreign/duplicate sample '+id(row));sampled.add(id(row));
  assert.ok(outcomes.includes(row.outcome));counts[row.outcome]++;
  for(const k of ['file','queue','level','id','start','key','surface'])assert.equal(row[k],s[k],k+' '+id(row));
  assert.equal(row.batchId,r.batchId);
  assert.equal(row.originalDecisionDigest,digest(s.decision),'stale decision '+id(row));
  assert.equal(row.originalDecisionDigest,digest(r.s.decision));
  assert.equal(row.sourceDigest,sourceDigest(r.x),'stale source '+id(row));
  assert.ok(typeof row.assessment==='string'&&/[가-힣]/.test(row.assessment)&&typeof row.issue==='string'&&row.issue.length);
  const stratum=row.queue+':'+row.level;strata[stratum]=(strata[stratum]||0)+1;
  if(row.outcome==='revise'){
   const p=row.proposed;assert.ok(p&&p.status==='gloss');
   for(const k of ['id','start','key','surface'])assert.equal(p[k],row[k]);
   assert.notEqual(digest(p),row.originalDecisionDigest,'unchanged proposal');
   if(!proposals.has(row.file))proposals.set(row.file,[]);
   proposals.get(row.file).push(p);
  }else assert.ok(!Object.hasOwn(row,'proposed'),'unexpected unapproved proposal');
 }
 for(const q of candidateQueues)for(const l of levels)assert.equal(strata[q+':'+l],5);
 assert.deepEqual(counts,review.counts);
 for(const [file,ps] of proposals)validateProposals(file,batches.get(file),ps);
 const remaining = [...candidates.values()].filter(({s})=>!sampled.has(id(s))).map(({s,x})=>({file:s.file,queue:s.queue,level:s.level,id:s.id,start:s.start,key:s.key,surface:s.surface,flags:riskFlags(s,x)}));
 const flagCounts={};
 for(const x of remaining)for(const f of x.flags)flagCounts[f]=(flagCounts[f]||0)+1;
 const prioritized=remaining.filter(x=>x.flags.length);
 const ordinary=remaining.filter(x=>!x.flags.length);
 assert.equal(remaining.length+sampled.size,candidates.size);
 return {schema:1,sourceManifest:review.sourceManifest,canonicalManifest:review.canonicalManifest,publicationAllowed:false,
  reviewCounts:counts,sampleCount:sampled.size,candidateCount:candidates.size,proposals:[...proposals.values()].flat().length,
  byQueue:Object.fromEntries(candidateQueues.map(q=>[q,Object.fromEntries(outcomes.map(o=>[o,review.rows.filter(x=>x.queue===q&&x.outcome===o).length]))])),
  riskCounts:flagCounts,prioritizedCount:prioritized.length,otherRemainingCount:ordinary.length,
  limitations:'Nonrandom balanced sample, AI review only. Risk signals are not confirmed errors and absence of signals is not approval. All remaining rows still need semantic review.',
  prioritized,otherRemaining:ordinary};
}
module.exports={validateSample,sourceDigest,digest,riskFlags};
if(require.main===module){
 const [stageFile,reviewFile,out]=process.argv.slice(2);assert.ok(stageFile&&reviewFile&&out);
 const root=path.resolve(__dirname,'..'),read=f=>JSON.parse(fs.readFileSync(f,'utf8'));
 const staged=read(stageFile),review=read(reviewFile);
 const {load}=require('./example-context-queue.cjs'),{plan,validate}=require('./example-context-review.cjs');
 const db=load(),canonical=plan(db,read(path.join(root,'data/context-review-v1.json')));
 const result=validateSample(staged,canonical,review,(file,batch,proposals)=>{
  const current=read(path.join(root,'data/context-review-results',file));
  const replacements=new Map(proposals.map(p=>[id(p),p]));
  assert.equal(replacements.size,proposals.length);
  const decisions=current.decisions.map(d=>replacements.get(id(d))||d);
  assert.equal(decisions.filter(d=>replacements.has(id(d))).length,proposals.length);
  validate(db,batch,{...current,decisions});
 });
 fs.mkdirSync(path.dirname(path.resolve(out)),{recursive:true});fs.writeFileSync(out,JSON.stringify(result,null,2)+'\n');
 const {prioritized,otherRemaining,...summary}=result;
 console.log('CONTEXT_SAMPLE '+JSON.stringify(summary));
 if(process.env.GITHUB_STEP_SUMMARY)fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,'\n## Context semantic sample (AI review, not release approval)\n\n'+Object.entries(result.reviewCounts).map(([k,v])=>'- '+k+': '+v).join('\n')+'\n\nRemaining heuristic priority: '+result.prioritizedCount+'; other pending: '+result.otherRemainingCount+'\n');
}
