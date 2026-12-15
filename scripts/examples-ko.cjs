const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const levels = ['n5','n4','n3','n2','n1'];
const nextFile = 'examples-ko-next.js';
const read = file => fs.readFileSync(path.join(root,file),'utf8');
const write = (file,value) => fs.writeFileSync(path.join(root,file),value);
const toJson = value => JSON.stringify(value,null,2) + '\n';
function load(sources) {
  const ctx = vm.createContext({});
  for (const file of sources) vm.runInContext(read('docs/'+file),ctx);
  return ctx;
}
function input() {
  const base = ['examples.js',...levels.map(level=>'examples-'+level+'.js')];
  const group = sources=>Object.values(vm.runInContext('URARA_EXAMPLES',load(sources))).flat();
  const rows = group(base);
  const byLevel = Object.fromEntries(levels.map(level=>[level,group([base[0],'examples-'+level+'.js'])]));
  const previous = vm.runInContext('URARA_EXAMPLE_KO',load('abcdefghijklm'.split('').map(x=>'examples-ko-'+x+'.js')));
  const nextCtx = vm.createContext({});
  vm.runInContext('const URARA_EXAMPLE_KO = Object.create(null)',nextCtx);
  vm.runInContext(read('docs/'+nextFile),nextCtx);
  const next = vm.runInContext('URARA_EXAMPLE_KO',nextCtx);
  return {rows,byLevel,previous,next};
}
function pending() {
  const {rows,byLevel,previous,next} = input();
  const seen = new Set([...Object.keys(previous),...Object.keys(next)].map(Number));
  for (const row of rows) if (row.ko) seen.add(row.id);
  const queue = [];
  for (const level of levels) {
    for (const {id,ja,en} of byLevel[level]) {
      if (seen.has(id)) continue;
      seen.add(id);
      queue.push({id,level,ja,en});
    }
  }
  return queue;
}
function updateCoverage() {
  const {rows,byLevel,previous,next} = input();
  const cov = JSON.parse(read('data/examples-coverage.json'));
  const translated = row=>row.ko || Object.hasOwn(previous,row.id) || Object.hasOwn(next,row.id);
  const count = rows=>new Set(rows.map(row=>row.id)).size;
  cov.koreanTranslatedEntries=rows.filter(translated).length;
  cov.koreanTranslatedUnique=count(rows.filter(translated));
  cov.overlayKoreanTranslatedUnique=Object.keys(previous).length+Object.keys(next).length;
  for(const level of levels) cov.uniqueByLevel[level].korean=count(byLevel[level].filter(translated));
  write('data/examples-coverage.json',toJson(cov));
}
function apply(batch) {
  const queue = pending();
  assert.ok(Array.isArray(batch) && batch.length <= 100 && batch.length > 0);
  const {next} = input();
  const reviewPath='data/examples-ko-review.json';
  const review=JSON.parse(read(reviewPath));
  for (const [i,entry] of batch.entries()) {
    assert.equal(entry.id,queue[i]?.id,'Batch must match the start of the pending queue');
    assert.ok(typeof entry.ko==='string' && /[가-힣]/.test(entry.ko) && entry.ko.trim()===entry.ko);
    assert.ok(entry.note===undefined || (typeof entry.note==='string' && entry.note.trim()));
    next[entry.id]=entry.ko;
    if (entry.note) review[entry.id]=entry.note;
  }
  write('docs/'+nextFile,'// Korean draft translations of Tatoeba examples via OpenJLPT; CC BY-SA 4.0. See DATA-NOTICE.md.\nObject.assign(URARA_EXAMPLE_KO,'+JSON.stringify(next,null,2)+');\n');
  write(reviewPath,toJson(review));
  updateCoverage();
  const old=JSON.parse(read('package.json')).version;
  const match=old.match(/^(0\.3\.8-alpha\.)(\d+)$/);
  assert.ok(match,'Unexpected version; review the release metadata');
  const version=match[1]+(Number(match[2])+1);
  for (const file of ['package.json','docs/app.js','docs/sw.js','README.md']) {
    const value=read(file);
    write(file,file==='README.md'?value.replace(old,version):value.replaceAll(old,version));
  }
  console.log('Applied '+batch.length+' example drafts; '+pending().length+' remaining.');
}
if(require.main===module){
  const [command,arg]=process.argv.slice(2);
  if(command==='queue'){
    const queue=pending();
    console.log(toJson(queue.slice(0,arg===undefined?100:Number(arg))));
  } else if(command==='apply' && arg) apply(JSON.parse(fs.readFileSync(arg,'utf8')));
  else if(command==='status') console.log(toJson({pending:pending().length,coverage:JSON.parse(read('data/examples-coverage.json'))}));
  else throw new Error('Use queue [count], apply batch.json, or status');
}
module.exports={input,pending};
