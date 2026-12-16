const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');const docs=path.join(__dirname,'../docs');const read=f=>fs.readFileSync(path.join(docs,f),'utf8');test('linked example data integrity',()=>{const ctx=vm.createContext({});for(const f of ['examples.js','examples-n5.js','examples-n4.js','examples-n3.js','examples-n2.js','examples-n1.js'])vm.runInContext(read(f),ctx);const data=vm.runInContext('URARA_EXAMPLES',ctx);const rows=Object.values(data).flat();assert.equal(rows.length,13715);assert.equal(Object.keys(data).length,7243);assert.equal(new Set(rows.map(e=>e.id)).size,12613);assert.equal(new Set(rows.filter(e=>e.ko).map(e=>e.id)).size,44);for(const e of rows){assert.ok(e.ja&&Number.isInteger(e.id));if(e.f)assert.equal(e.f.replace(/\{([^{}|]+)\|([^{}|]+)\}/g,'$1'),e.ja)}new vm.Script(read('app.js'));new vm.Script(read('sw.js'))});

test('example translation overlay targets unique untranslated N5 IDs and matches coverage',()=>{
  const ctx=vm.createContext({});
  for(const f of ['examples.js','examples-n5.js','examples-n4.js','examples-n3.js','examples-n2.js','examples-n1.js'])vm.runInContext(read(f),ctx);
  vm.runInContext(read('examples-ko-a.js'),ctx);
  const first=Object.keys(vm.runInContext('URARA_EXAMPLE_KO',ctx)).map(Number);
  vm.runInContext(read('examples-ko-b.js'),ctx);
  const second=Object.keys(vm.runInContext('URARA_EXAMPLE_KO',ctx)).map(Number);
  vm.runInContext(read('examples-ko-c.js'),ctx);
  const third=Object.keys(vm.runInContext('URARA_EXAMPLE_KO',ctx)).map(Number);
  vm.runInContext(read('examples-ko-d.js'),ctx);
  const fourth=Object.keys(vm.runInContext('URARA_EXAMPLE_KO',ctx)).map(Number);
  vm.runInContext(read('examples-ko-e.js'),ctx);
  const fifth=Object.keys(vm.runInContext('URARA_EXAMPLE_KO',ctx)).map(Number);
  vm.runInContext(read('examples-ko-f.js'),ctx);
  const sixth=Object.keys(vm.runInContext('URARA_EXAMPLE_KO',ctx)).map(Number);
  vm.runInContext(read('examples-ko-g.js'),ctx);
  const seventh=Object.keys(vm.runInContext('URARA_EXAMPLE_KO',ctx)).map(Number);
  vm.runInContext(read('examples-ko-h.js'),ctx);
  const eighth=Object.keys(vm.runInContext('URARA_EXAMPLE_KO',ctx)).map(Number);
  vm.runInContext(read('examples-ko-i.js'),ctx);
  const ninth=Object.keys(vm.runInContext('URARA_EXAMPLE_KO',ctx)).map(Number);
  vm.runInContext(read('examples-ko-j.js'),ctx);
  const tenth=Object.keys(vm.runInContext('URARA_EXAMPLE_KO',ctx)).map(Number);
  vm.runInContext(read('examples-ko-k.js'),ctx);
  const eleventh=Object.keys(vm.runInContext('URARA_EXAMPLE_KO',ctx)).map(Number);
  vm.runInContext(read('examples-ko-l.js'),ctx);
  const twelfth=Object.keys(vm.runInContext('URARA_EXAMPLE_KO',ctx)).map(Number);
  vm.runInContext(read('examples-ko-m.js'),ctx);
  const {data,ko}=vm.runInContext('({data:URARA_EXAMPLES,ko:URARA_EXAMPLE_KO})',ctx);
  const n5ctx=vm.createContext({});
  for(const f of ['examples.js','examples-n5.js'])vm.runInContext(read(f),n5ctx);
  const n5=Object.values(vm.runInContext('URARA_EXAMPLES',n5ctx)).flat();
  const rows=Object.values(data).flat(), old=new Set(rows.filter(e=>e.ko).map(e=>e.id));
  const eligible=[...new Set(n5.filter(e=>!old.has(e.id)).map(e=>e.id))].slice(0,1211);
  const keys=Object.keys(ko).map(Number);
  assert.equal(first.length,100);
  assert.deepEqual([...first].sort((a,b)=>a-b),eligible.slice(0,100).sort((a,b)=>a-b));
  assert.equal(second.length,200);
  assert.deepEqual([...second].sort((a,b)=>a-b),eligible.slice(0,200).sort((a,b)=>a-b));
  assert.equal(third.length,300);
  assert.deepEqual([...third].sort((a,b)=>a-b),eligible.slice(0,300).sort((a,b)=>a-b));
  for(const [ids,count] of [[fourth,400],[fifth,500],[sixth,600]]){
    assert.equal(ids.length,count);
    assert.deepEqual([...ids].sort((a,b)=>a-b),eligible.slice(0,count).sort((a,b)=>a-b));
  }
  for(const [ids,count] of [[seventh,700],[eighth,800],[ninth,900]]){
    assert.equal(ids.length,count);
    assert.deepEqual([...ids].sort((a,b)=>a-b),eligible.slice(0,count).sort((a,b)=>a-b));
  }
  for(const [ids,count] of [[tenth,1000],[eleventh,1100],[twelfth,1200]]){
    assert.equal(ids.length,count);
    assert.deepEqual([...ids].sort((a,b)=>a-b),eligible.slice(0,count).sort((a,b)=>a-b));
  }
  assert.equal(keys.length,1211);
  assert.deepEqual([...keys].sort((a,b)=>a-b),[...eligible].sort((a,b)=>a-b));
  for(const k of keys){assert.ok(!old.has(k));assert.ok(/[가-힣]/.test(ko[k]));}
  const newctx=vm.createContext({});
  vm.runInContext('const URARA_EXAMPLE_KO = Object.create(null)',newctx);
  vm.runInContext(read('examples-ko-next.js'),newctx);
  const next=vm.runInContext('URARA_EXAMPLE_KO',newctx);
  const allIds=new Set(rows.map(e=>e.id));
  for(const [key,value] of Object.entries(next)){
    const id=Number(key);
    assert.ok(allIds.has(id) && !old.has(id) && !Object.hasOwn(ko,key), 'A new draft must target an untranslated ID');
    assert.ok(typeof value==='string' && /[가-힣]/.test(value));
  }
  assert.match(read('index.html'),/examples-ko-next\.js" defer><\/script><script src="app\.js" defer/);
  assert.match(read('sw.js'),/examples-ko-next\.js/);
  const translated=e=>Object.hasOwn(ko,e.id)||Object.hasOwn(next,e.id)||!!e.ko;
  const cov=JSON.parse(fs.readFileSync(path.join(docs,'../data/examples-coverage.json'),'utf8'));
  assert.equal(Object.keys(next).length + keys.length,cov.overlayKoreanTranslatedUnique);
  assert.equal(rows.filter(translated).length,cov.koreanTranslatedEntries);
  assert.equal(new Set(rows.filter(translated).map(e=>e.id)).size,cov.koreanTranslatedUnique);
  assert.equal(new Set(n5.map(e=>e.id)).size,cov.n5UniqueSentences);
  assert.equal(new Set(n5.filter(translated).map(e=>e.id)).size,cov.n5KoreanTranslatedUnique);
  assert.ok(n5.every(translated),'Every N5 linked example must have Korean text');
  for(const level of ['n5','n4','n3','n2','n1']){
    const group=vm.createContext({});
    for(const file of ['examples.js','examples-'+level+'.js'])vm.runInContext(read(file),group);
    const sentences=Object.values(vm.runInContext('URARA_EXAMPLES',group)).flat();
    assert.equal(new Set(sentences.map(e=>e.id)).size,cov.uniqueByLevel[level].total);
    assert.equal(new Set(sentences.filter(translated).map(e=>e.id)).size,cov.uniqueByLevel[level].korean);
  }
});
