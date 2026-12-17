'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const hira=s=>String(s||'').normalize('NFKC').replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
const kanji=s=>[...String(s||'').matchAll(/\p{Script=Han}/gu)].map(m=>m[0]);
const short=/^(ない|なかった|ぬ|ず|た|だ|て|で|さ|れる|られる|ます|ました|です|いる|います|ある|する|した|された|こと|もの|の|に|を|が|は|と|も)$/;
function triage(x,d){
 const f=[];
 if(d.status==='gloss'){
  const sk=kanji(x.surface),bk=kanji(d.base);
  const near=x.ja.slice(Math.max(0,x.start-8),x.start)+x.ja.slice(x.start+x.surface.length,x.start+x.surface.length+8);
  if(bk.some(c=>!sk.includes(c)&&near.includes(c)))f.push('lemma_kanji_in_neighbor');
  if(sk.length&&bk.length&&!bk.some(c=>sk.includes(c)))f.push('surface_lemma_kanji_disjoint');
  if(short.test(x.surface)&&d.base.length>=x.surface.length+2&&hira(d.base)!==hira(x.surface))f.push('short_fragment_long_lemma');
  if(x.tokenReading&&hira(x.tokenReading)[0]!==hira(d.reading)[0])f.push('reading_initial_disagreement');
  const same=(x.candidates||[]).filter(c=>hira(c.base)===hira(d.base));
  if(same.length&&!same.some(c=>hira(c.reading)===hira(d.reading)))f.push('same_lemma_different_candidate_reading');
  const quotes=[...(d.note+' '+d.reason).matchAll(/[「『]([^」』]{4,})[」』]/gu)].map(m=>m[1]);
  if(quotes.some(s=>/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(s)&&!x.ja.includes(s)&&!d.base.includes(s)))f.push('quoted_expression_not_verbatim');
 }
 if(d.status==='skip'&&!(x.candidates||[]).some(c=>c.lang==='ko'&&/[가-힣]/.test(c.meaning)))f.push('skip_without_korean_candidate');
 return f;
}
function audit(source,canonical,results,validateResult){
 assert.equal(source.count,3405);assert.equal(source.items.length,source.count);assert.equal(canonical.length,97);assert.equal(results.length,97);
 const key=x=>x.id+':'+x.start,seen=new Set(),totals={gloss:0,skip:0,boundary:0,defer:0},flagCounts={};
 const queues={glossFlagged:[],glossUnflagged:[],skipFlagged:[],skipUnflagged:[],boundary:[],defer:[]};
 for(let i=0;i<canonical.length;i++){
  const {file,batch}=canonical[i],r=results[i];validateResult(batch,r);
  const expected=new Map(batch.items.map(x=>[key(x),x]));
  for(const d of r.decisions){
   const k=key(d),x=expected.get(k);assert.ok(x&&!seen.has(k),'duplicate or foreign '+k);seen.add(k);
   assert.equal(x.ja.slice(x.start,x.start+x.surface.length),x.surface,'span '+k);
   assert.equal(d.surface,x.surface);assert.equal(d.key,x.key);
   assert.ok(Object.hasOwn(totals,d.status));totals[d.status]++;
   const flags=triage(x,d);for(const f of flags)flagCounts[f]=(flagCounts[f]||0)+1;
   const bucket=d.status==='gloss'?(flags.length?'glossFlagged':'glossUnflagged'):d.status==='skip'?(flags.length?'skipFlagged':'skipUnflagged'):d.status;
   queues[bucket].push({file,level:x.level,id:d.id,start:d.start,key:d.key,surface:d.surface,flags,ja:x.ja,tokenReading:x.tokenReading,decision:d});
  }
 }
 assert.equal(seen.size,source.count);assert.equal(Object.values(totals).reduce((a,b)=>a+b,0),source.count);
 assert.deepEqual([...seen].sort(),source.items.map(key).sort());
 const queueCounts=Object.fromEntries(Object.entries(queues).map(([k,v])=>[k,v.length]));
 assert.equal(Object.values(queueCounts).reduce((a,b)=>a+b,0),source.count);
 return {schema:1,sourceManifest:source.manifestId,sourceCount:source.count,batchCount:canonical.length,totals,flagCounts,queueCounts,limitations:'Heuristic flags are not confirmed linguistic errors; absence of flags is not semantic approval. No automatic publication. Boundary/defer require separate review.',queues};
}
module.exports={triage,audit};
if(require.main===module){
 const root=path.resolve(__dirname,'..'),dir=path.resolve(process.argv[2]||path.join(root,'data/context-review-results')),out=process.argv[3];
 if(!out)throw Error('usage: node scripts/example-context-review-audit.cjs <results-dir> <report.json>');
 const read=f=>JSON.parse(fs.readFileSync(f,'utf8')),source=read(path.join(root,'data/context-review-v1.json'));
 const {load}=require('./example-context-queue.cjs'),{plan,validate}=require('./example-context-review.cjs'),db=load(),p=plan(db,source);
 assert.deepEqual(fs.readdirSync(dir).filter(f=>/^review-\d+\.json$/.test(f)).sort(),p.batches.map(x=>x.file).sort());
 const results=p.batches.map(x=>read(path.join(dir,x.file)));
 const report=audit(source,p.batches,results,(b,r)=>validate(db,b,r));
 report.inputs=p.batches.map((x,i)=>({file:x.file,batchId:results[i].batchId,sha256:crypto.createHash('sha256').update(fs.readFileSync(path.join(dir,x.file))).digest('hex')}));
 fs.mkdirSync(path.dirname(path.resolve(out)),{recursive:true});fs.writeFileSync(out,JSON.stringify(report,null,2)+'\n');
 const summary={sourceCount:report.sourceCount,batchCount:report.batchCount,totals:report.totals,flagCounts:report.flagCounts,queueCounts:report.queueCounts};
 console.log('CONTEXT_AUDIT '+JSON.stringify(summary));
 if(process.env.GITHUB_STEP_SUMMARY)fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,'## Context review audit\n\n'+Object.entries(summary.queueCounts).map(([k,v])=>'- '+k+': '+v).join('\n')+'\n\nHeuristic triage only; no language approval or publication.\n');
}
