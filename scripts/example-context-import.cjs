// Staged, reproducible import of a completed frozen campaign. No direct app writes.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),zlib=require('node:zlib'),assert=require('node:assert/strict');
const {load,validate}=require('./example-context-queue.cjs'),{status}=require('./example-context-campaign.cjs');
const read=p=>JSON.parse(fs.readFileSync(p,'utf8')),write=(p,x)=>fs.writeFileSync(p,JSON.stringify(x,null,2)+'\n');
const key=(id,start)=>id+':'+start,digest=x=>crypto.createHash('sha256').update(JSON.stringify(x)).digest('hex');
const levels=['N5','N4','N3','N2','N1'],rank=x=>digest([x.id,x.start,x.surface,'urara-context-audit-v1']);
function build(db,inputDir,resultDir,excludedKeys=new Set()){
 const st=status(db,inputDir,resultDir);assert.ok(st.complete,'campaign incomplete or invalid');assert.equal(st.manifestId,'2bcfcb36d2c336fc07b8b0aab8cda8d2d4a527779a7b77d2adfcbf88f6be0a4d');assert.deepEqual(st.totals,{gloss:12167,skip:16260,review:808,decided:29235});
 const m=read(path.join(inputDir,'manifest.json')),next=JSON.parse(JSON.stringify(db.a.context)),ledger=JSON.parse(JSON.stringify(db.ledger)),review=[],audit=[],withheld=[],seen=new Set(),foundExclusions=new Set();
 const stats=Object.fromEntries(levels.map(l=>[l,{gloss:0,skip:0,review:0,imported:0,withheld:0}]));
 for(const b of m.batches){
  const batch=read(path.join(inputDir,'batches',b.file)),result=read(path.join(resultDir,b.file));validate(db,batch,result);
  const rows=new Map();for(const r of batch.sentences)for(const t of r.targets)rows.set(key(r.id,t.start),{r,t});
  for(const d of result.decisions){
   const k=key(d.id,d.start);assert.ok(!seen.has(k));seen.add(k);const {r,t}=rows.get(k);const s=stats[b.level];s[d.status]++;
   const record={...d,level:b.level,tier:b.tier,batch:b.file,ja:r.ja,ko:r.ko,furigana:r.furigana,tokenReading:t.reading,candidates:t.candidates,grammar:t.grammar};
   if(d.status==='gloss'){
    // Candidate mismatch is a review hint only: a corrected lemma may be legitimate.
    const candidates=t.candidates||[],baseMatch=candidates.some(c=>c.base===d.base&&db.a.exampleKana(c.reading)===db.a.exampleKana(d.reading));
    const flags=[];if(!baseMatch)flags.push('lemma-reading-not-in-visible-candidates');
    if(d.note.length>110)flags.push('long-note');
    if(d.gloss===r.ko)flags.push('whole-sentence-gloss');
    // Quotes are a weak grounding signal: dictionary forms and grammar abstractions can be legitimate.
    const quotes=[...d.note.matchAll(/[「『]([^」』]+)[」』]/gu)].map(m=>m[1]).filter(q=>/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(q)&&/^[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}ー々]+$/u.test(q)&&q.length>=3);
    if(quotes.length&&!quotes.some(q=>r.ja.includes(q)||d.base.includes(q)||q===d.reading||q===d.surface))flags.push('quoted-example-not-in-source');
    const row={...record,flags};audit.push(row);
    if(excludedKeys.has(k)||flags.length){if(excludedKeys.has(k))foundExclusions.add(k);withheld.push(row);s.withheld++;continue;}
    const entry=next[d.id]??=[r.key,[]];assert.equal(entry[0],r.key);assert.ok(!entry[1].some(x=>x[0]===d.start));
    entry[1].push([d.start,d.surface,d.base,d.reading,d.gloss,d.note]);s.imported++;
   }else{
    ledger[k]={key:d.key,surface:d.surface,status:d.status,reason:d.reason};
    if(d.status==='review')review.push(record);
    if(d.status==='skip')audit.push(record);
   }
  }
 }
 assert.equal(seen.size,29235);assert.equal(foundExclusions.size,excludedKeys.size,'unknown exclusion');
 for(const v of Object.values(next))v[1].sort((a,b)=>a[0]-b[0]);
 const pilot=Object.values(db.a.context).reduce((n,v)=>n+v[1].length,0);assert.equal(pilot,50);
 const glossCount=Object.values(next).reduce((n,v)=>n+v[1].length,0);assert.equal(glossCount,pilot+12167-withheld.length);
 const compact='// AI-authored contextual gloss drafts; see DATA-NOTICE.md.\nconst URARA_EXAMPLE_CONTEXT='+JSON.stringify(next)+';\n';
 const samples=[];
 for(const level of levels){
  for(const decision of ['gloss','skip']){
   const candidates=audit.filter(x=>x.level===level&&x.status===decision).sort((a,b)=>rank(a).localeCompare(rank(b)));
   samples.push(...candidates.slice(0,decision==='gloss'?10:3));
  }
 }
 const flags={};for(const x of audit)for(const f of x.flags||[])flags[f]=(flags[f]||0)+1;
 const flagged=audit.filter(x=>x.flags?.length).sort((a,b)=>rank(a).localeCompare(rank(b))).slice(0,15);
 const cleanSamples=levels.flatMap(level=>audit.filter(x=>x.level===level&&x.status==='gloss'&&!x.flags.length&&!excludedKeys.has(key(x.id,x.start))).sort((a,b)=>digest([a.id,a.start,'clean-v1']).localeCompare(digest([b.id,b.start,'clean-v1']))).slice(0,10));
 const reviewSample=review.slice().sort((a,b)=>rank(a).localeCompare(rank(b))).slice(0,10);
 const summary={manifestId:st.manifestId,sourceResultCommit:'87919d7984ac40ef7057888506170b743ae7242f',counts:st.totals,byLevel:stats,existingPilot:pilot,withheld:withheld.length,totalGlosses:glossCount,contextSentences:Object.keys(next).length,bytes:Buffer.byteLength(compact),gzipBytes:zlib.gzipSync(compact).length,flags,reviewSampleCount:reviewSample.length,sampleCount:samples.length};
 return {compact,ledger,review,withheld,summary,samples,flagged,reviewSample,cleanSamples};
}
function main(){
 const [input,results,out,exclusionFile]=process.argv.slice(2);assert.ok(input&&results&&out);
 const root=path.resolve(__dirname,'..'),dir=path.resolve(out);assert.ok(dir!==root&&!dir.startsWith(root+path.sep),'stage outside repository');
 fs.mkdirSync(dir,{recursive:true});const real=fs.realpathSync(dir);assert.ok(real!==root&&!real.startsWith(root+path.sep));
 const exclusions=new Set(exclusionFile?read(exclusionFile).map(x=>key(x.id,x.start)):[]);
 const r=build(load({campaignBaseline:true}),input,results,exclusions);fs.writeFileSync(path.join(real,'example-context.js'),r.compact);
 for(const [file,value] of Object.entries({'context-decisions.json':r.ledger,'review.json':r.review,'withheld.json':r.withheld,'summary.json':r.summary,'samples.json':r.samples,'flagged.json':r.flagged,'clean-samples.json':r.cleanSamples}))write(path.join(real,file),value);
 console.log('CONTEXT_IMPORT_SUMMARY '+JSON.stringify(r.summary));
 for(const [kind,rows] of [['SAMPLE',r.samples],['FLAGGED',r.flagged],['REVIEW',r.reviewSample],['CLEAN',r.cleanSamples]])for(const row of rows){const {id,start,surface,level,tier,ja,ko,tokenReading,base,reading,gloss,note,status,reason,flags}=row;console.log('CONTEXT_'+kind+' '+JSON.stringify({id,start,surface,level,tier,ja,ko,tokenReading,base,reading,gloss,note,status,reason,flags}));}
}
module.exports={build};if(require.main===module)main();
