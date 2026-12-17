'use strict';
const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict');
const JP = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}々ー]+/gu;
function grams(text) {
  const result = new Set();
  for (const run of String(text || '').normalize('NFKC').matchAll(JP)) {
    const chars = [...run[0]];
    for (let i = 0; i + 3 <= chars.length; i++) result.add(chars.slice(i, i+3).join(''));
  }
  return result;
}
const compareRows = (a,b) => a.id-b.id || a.start-b.start;
const identity = x => x.id+':'+x.start;
function prepare(row) {
  const d = row.decision;
  return {row, explanation:grams((d.reason||'')+' '+(d.note||'')), source:grams(row.ja)};
}
function match(a,b) {
  const shared = [...a.explanation].filter(g=>b.explanation.has(g));
  if (shared.length < 2 || shared.length / Math.min(a.explanation.size,b.explanation.size) < .4) return null;
  const aOnly = shared.filter(g=>a.source.has(g)&&!b.source.has(g));
  const bOnly = shared.filter(g=>b.source.has(g)&&!a.source.has(g));
  return {a:identity(a.row),b:identity(b.row),shared,aOnly,bOnly};
}
// Compare near-aligned rows across *all* batch pairs. The evidence is a
// heuristic: direction needs asymmetric support in the actual Japanese sources.
function findSuspects(groups) {
  const entries = [...groups].sort(([a],[b])=>a.localeCompare(b))
    .map(([file,rows])=>[file,[...rows].sort(compareRows).map(prepare)]);
  const pairs = [], quarantined = new Set();
  for (let i=0;i<entries.length;i++) for (let j=i+1;j<entries.length;j++) {
    const [aFile,a] = entries[i], [bFile,b] = entries[j];
    for (let offset=-3;offset<=3;offset++) {
      let compared=0;
      const evidence=[];
      for (let k=0;k<a.length;k++) {
        if (!b[k+offset]) continue;
        compared++;
        const m=match(a[k],b[k+offset]); if (m) evidence.push(m);
      }
      if (evidence.length<6 || evidence.length/compared<.3) continue;
      const aSupport=evidence.filter(m=>m.aOnly.length).length,bSupport=evidence.filter(m=>m.bOnly.length).length;
      const suspect=aSupport>=6&&aSupport>=3*(bSupport+1)?[bFile]:
        bSupport>=6&&bSupport>=3*(aSupport+1)?[aFile]:[aFile,bFile];
      suspect.forEach(f=>quarantined.add(f));
      pairs.push({aFile,bFile,offset,compared,matches:evidence.length,aSupport,bSupport,suspect,evidence});
    }
  }
  return {pairs,quarantined:[...quarantined].sort()};
}
function stage(report) {
  assert.equal(report.schema,1);
  const types=['glossUnflagged','skipUnflagged','glossFlagged','skipFlagged','boundary','defer'];
  assert.equal(Object.keys(report.queues).length,types.length);
  const seen=new Set(),groups=new Map();
  for (const type of types) {
    assert.equal(report.queues[type].length,report.queueCounts[type]);
    for (const x of report.queues[type]) {
      assert.equal(x.ja.slice(x.start,x.start+x.surface.length),x.surface);
      for (const f of ['id','start','key','surface']) assert.equal(x[f],x.decision[f]);
      assert.ok(!seen.has(identity(x)),'duplicate '+identity(x)); seen.add(identity(x));
      if(!groups.has(x.file)) groups.set(x.file,[]);
      groups.get(x.file).push({...x,auditBucket:type});
    }
  }
  assert.equal(seen.size,report.sourceCount);assert.equal(groups.size,report.batchCount);
  assert.equal(report.inputs.length,report.batchCount);
  assert.deepEqual(report.inputs.map(x=>x.file).sort(),[...groups.keys()].sort());
  const overlap=findSuspects(groups), quarantined=new Set(overlap.quarantined);
  const queues={glossCandidate:[],skipCandidate:[],flaggedGloss:[],flaggedSkip:[],boundary:[],defer:[],quarantine:[]};
  const route={glossUnflagged:'glossCandidate',skipUnflagged:'skipCandidate',glossFlagged:'flaggedGloss',skipFlagged:'flaggedSkip',boundary:'boundary',defer:'defer'};
  const quarantinePrevious={}, flagCounts={}, byLevel={};
  for(const [file,rows] of [...groups].sort(([a],[b])=>a.localeCompare(b))) for(const x of rows.sort(compareRows)){
    const q=quarantined.has(file)?'quarantine':route[x.auditBucket];
    queues[q].push(x);
    (byLevel[x.level]??={})[q]=(byLevel[x.level][q]||0)+1;
    if(q==='quarantine')quarantinePrevious[x.auditBucket]=(quarantinePrevious[x.auditBucket]||0)+1;
    if(q==='flaggedGloss'||q==='flaggedSkip') for(const f of x.flags)flagCounts[f]=(flagCounts[f]||0)+1;
  }
  const counts=Object.fromEntries(Object.entries(queues).map(([q,rs])=>[q,rs.length]));
  assert.equal(Object.values(counts).reduce((a,b)=>a+b,0),report.sourceCount);
  assert.equal(new Set(Object.values(queues).flat().map(identity)).size,report.sourceCount);
  // A deterministic, level-stratified initial sample (not semantic approval).
  const sample=[];
  for(const q of ['glossCandidate','skipCandidate']) for(const level of ['N5','N4','N3','N2','N1']){
    const rows=queues[q].filter(x=>x.level===level),n=Math.min(5,rows.length);
    for(let i=0;i<n;i++) {
      const index=n===1?0:Math.floor(i*(rows.length-1)/(n-1));
      sample.push({queue:q,...rows[index],reviewStatus:'pending'});
    }
  }
  return {schema:1,sourceManifest:report.sourceManifest,sourceCount:report.sourceCount,batchCount:report.batchCount,
    inputs:report.inputs,publicationAllowed:false,
    limitations:'All candidate rows still require independent semantic review. Positional cross-batch heuristic can miss isolated or displaced mistakes; no app changes. Quarantine needs fresh review against original examples.',
    counts,byLevel,flagCounts,quarantinePrevious,overlap,sample,queues};
}
module.exports={grams,findSuspects,stage};
if(require.main===module){
  const [input,out]=process.argv.slice(2);
  if(!input||!out)throw Error('usage: node scripts/example-context-review-stage.cjs <audit-report.json> <stage-report.json>');
  const result=stage(JSON.parse(fs.readFileSync(input,'utf8')));
  fs.mkdirSync(path.dirname(path.resolve(out)),{recursive:true});
  fs.writeFileSync(out,JSON.stringify(result,null,2)+'\n');
  const summary={counts:result.counts,byLevel:result.byLevel,flagCounts:result.flagCounts,quarantinePrevious:result.quarantinePrevious,quarantined:result.overlap.quarantined,pairs:result.overlap.pairs.map(({evidence,...p})=>p),sample:result.sample.length,publicationAllowed:result.publicationAllowed};
  console.log('CONTEXT_STAGE '+JSON.stringify(summary));
  if(process.env.GITHUB_STEP_SUMMARY)fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,'\n## Context review staging (not approved)\n\n'+Object.entries(result.counts).map(([k,v])=>'- '+k+': '+v).join('\n')+'\n\nQuarantined batches: '+result.overlap.quarantined.join(', ')+'\n\nNo automatic publication.\n');
}
