'use strict';
// Pin the reviewed release payload for alpha.136; future releases have their own manifest.
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8'),sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const m=JSON.parse(read('data/context-release-alpha136.json')),version=JSON.parse(read('package.json')).version;
test('alpha.136 matches final verified context release and keeps production storage and service worker',{skip:version!==m.version},()=>{
 const js=read('docs/example-context.js'),ledger=read('data/context-decisions.json'),app=read('docs/app.js'),sw=read('docs/sw.js');
 assert.equal(sha(js),m.verifiedArtifact.releaseContextSha256);
 assert.equal(sha(ledger),m.verifiedArtifact.releaseLedgerSha256);
 const prefix='// AI-authored contextual gloss drafts; see DATA-NOTICE.md.\n';
 assert.ok(js.startsWith(prefix));
 const preview=js.replace(prefix,'// Local AI-reviewed context preview; DO NOT PUBLISH.\n');
 assert.equal(sha(preview),m.verifiedArtifact.previewContextSha256);
 const contexts=JSON.parse(js.slice(js.indexOf('const URARA_EXAMPLE_CONTEXT=')+'const URARA_EXAMPLE_CONTEXT='.length).trimEnd().slice(0,-1));
 assert.equal(Object.keys(contexts).length,m.counts.releaseSentences);
 assert.equal(Object.values(contexts).reduce((n,v)=>n+v[1].length,0),m.counts.releaseGlosses);
 assert.equal(m.counts.existingGlosses+m.counts.gloss,m.counts.releaseGlosses);
 assert.equal(m.counts.gloss+m.counts.skip+m.counts.held,m.counts.reviewed);
 assert.ok(app.includes("KEY='urara-v1'")&&app.includes("||localStorage.getItem('kotoba-v1')")&&app.includes("if('serviceWorker'in navigator&&"));
 assert.ok(!app.includes("urara-context-preview-v1"));
 assert.ok(sw.includes("CACHE='urara-v"+m.version+"'")&&sw.includes("'./example-context.js'"));
 assert.ok(read('docs/index.html').includes('<link rel="manifest" href="manifest.webmanifest">'));
});
