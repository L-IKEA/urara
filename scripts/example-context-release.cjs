// Produce a checked release snapshot outside the working tree, never publish by itself.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const {load}=require('./example-context-queue.cjs'),{build}=require('./example-context-import.cjs');
const [input,results,output]=process.argv.slice(2);assert.ok(input&&results&&output);
const root=path.resolve(__dirname,'..');fs.mkdirSync(output,{recursive:true});const out=fs.realpathSync(output);
assert.ok(out!==root&&!out.startsWith(root+path.sep),'staging must be outside repository');
const r=build(load({campaignBaseline:true}),input,results);
assert.equal(r.summary.totalGlosses,9620);assert.equal(r.summary.contextSentences,6713);assert.equal(r.summary.withheld,2597);assert.equal(r.review.length,808);
const queue=[...r.withheld,...r.review].map(x=>({...x,reviewKind:x.status==='gloss'?'withheld-draft':'original-review'}));
assert.equal(new Set(queue.map(x=>x.id+':'+x.start)).size,3405);
for(const x of r.withheld){
 const k=x.id+':'+x.start;assert.ok(!Object.hasOwn(r.ledger,k));
 r.ledger[k]={key:x.key,surface:x.surface,status:'review',reason:'자동 선별 보류: '+x.flags.join(', ')};
}
assert.equal(Object.keys(r.ledger).length,19665);
const write=(name,value)=>fs.writeFileSync(path.join(out,name),JSON.stringify(value,null,2)+'\n');
fs.writeFileSync(path.join(out,'example-context.js'),r.compact);
write('context-decisions.json',r.ledger);
write('context-review-v1.json',{schema:1,manifestId:r.summary.manifestId,sourceResultCommit:r.summary.sourceResultCommit,count:3405,items:queue});
write('context-release-v1.json',{...r.summary,release:'0.3.8-alpha.135',reviewQueueCount:3405,decisionLedgerCount:19665,overlaySha256:crypto.createHash('sha256').update(r.compact).digest('hex')});
console.log('CONTEXT_RELEASE '+JSON.stringify({...r.summary,reviewQueueCount:3405,decisionLedgerCount:19665}));
