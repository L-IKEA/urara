const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const {load,scan}=require('../scripts/example-context-queue.cjs');
const {historicalAlpha135}=require('./helpers/context-alpha135.cjs');
test('archived alpha.135 context release partitions all decisions and excludes held data',()=>{
 const root=path.join(__dirname,'..'),manifest=require('../data/context-release-v1.json'),queue=require('../data/context-review-v1.json'),db=historicalAlpha135().db;
 assert.equal(Object.keys(db.a.context).length,manifest.contextSentences);
 assert.equal(Object.values(db.a.context).reduce((n,v)=>n+v[1].length,0),manifest.totalGlosses);
 assert.equal(Object.keys(db.ledger).length,manifest.decisionLedgerCount);
 assert.equal(queue.items.length,manifest.reviewQueueCount);
 assert.equal(queue.manifestId,manifest.manifestId);
 const keys=new Set();for(const x of queue.items){const k=x.id+':'+x.start;assert.ok(!keys.has(k));keys.add(k);assert.equal(db.ledger[k]?.status,'review');assert.equal(db.ledger[k]?.key,x.key);assert.equal(db.ledger[k]?.surface,x.surface);assert.ok(!db.a.context[x.id]?.[1].some(row=>row[0]===x.start));}
 const report=scan(db).summary.counts;
 assert.equal(report.existingContext,manifest.totalGlosses);assert.equal(report.decided,manifest.decisionLedgerCount);
 assert.equal(report.annotate,0);assert.equal(report.review,7509);
 console.log('CONTEXT_RELEASE_PARTITION '+JSON.stringify(report));
});

test('alpha.136 live release partitions historical decisions and preserves all other queue counts',()=>{
 const m=require('../data/context-release-alpha136.json'),v=require('../package.json').version;
 if(v!==m.version)return;
 const {stats}=historicalAlpha135(),db=load(),old=require('../data/context-release-v1.json');
 assert.deepEqual(stats,{gloss:m.counts.gloss,skip:m.counts.skip,review:m.counts.held+m.counts.previouslyFlaggedOrDeferred});
 const report=scan(db).summary.counts;
 assert.equal(report.existingContext,m.counts.releaseGlosses);
 assert.equal(report.decided,old.decisionLedgerCount-m.counts.gloss);
 assert.equal(report.annotate,0);assert.equal(report.review,7509);
 console.log('CONTEXT_RELEASE_ALPHA136_PARTITION '+JSON.stringify(report));
});
