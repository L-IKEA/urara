const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = path.join(__dirname,'..'), docs = path.join(root,'docs');
const read = f => fs.readFileSync(path.join(docs,f),'utf8');
const json = f => JSON.parse(fs.readFileSync(path.join(root,f),'utf8'));
const scripts = [...read('index.html').matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
function boot(saved = {}) {
  const storage = new Map(Object.entries(saved)), handlers = {};
  const nodes = new Map();
  const node = key => { if (!nodes.has(key)) nodes.set(key,{innerHTML:'',style:{},hidden:true}); return nodes.get(key); };
  const ctx = vm.createContext({
    document:{querySelector:node,querySelectorAll:()=>[],addEventListener:(n,f)=>handlers[n]=f},
    window:{addEventListener:()=>{}}, navigator:{}, location:{protocol:'file:'},
    localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v)},
    setTimeout:()=>0,clearTimeout:()=>{},confirm:()=>true
  });
  for(const file of scripts) vm.runInContext(read(file),ctx,{filename:file});
  const run = code => vm.runInContext(code,ctx);
  const value = code => JSON.parse(run('JSON.stringify('+code+')'));
  return {run,value,storage,handlers,nodes};
}
test('runtime deck counts match coverage metadata; N5–N2 complete',()=>{
  const {run,value}=boot();
  const c=json('data/korean-coverage.json');
  assert.equal(run('all().length'),c.korean);
  assert.equal(run('TRANSLATED_WORDS.length'),c.translated);
  assert.deepEqual(value('Object.fromEntries(levels.map(l=>[l,all().filter(w=>w.level===l).length]))'),c.counts);
  run('state.english=true');
  assert.equal(run('all().length'),c.total);
  assert.equal(run('UNTRANSLATED_WORDS.length'),c.english);
  assert.equal(run('all().filter(w=>w.level!=="N1"&&w.lang==="en").length'),0);
  assert.equal(run('new Set(all().map(w=>w.id)).size'),c.total);
});
test('PWA caches all scripts and manifest assets; cache version matches package',()=>{
  const sw=read('sw.js'), m=JSON.parse(read('manifest.webmanifest'));
  const cache=vm.runInNewContext(sw+'\n({cache:CACHE,assets:ASSETS})',{self:{addEventListener:()=>{}}});
  assert.equal(cache.cache,'urara-v'+json('package.json').version);
  assert.equal(new Set(cache.assets).size,cache.assets.length);
  for(const file of scripts) assert.ok(cache.assets.includes('./'+file),file);
  for(const file of ['index.html','style.css','manifest.webmanifest',...m.icons.map(i=>i.src)]) assert.ok(cache.assets.includes('./'+file),file);
  for(const file of cache.assets) assert.ok(fs.existsSync(path.join(docs,file)),file);
});
test('example links resolve to cards; same sentence ID retains Japanese text',()=>{
  const {value}=boot();
  const info=value('(()=>{const ids=new Set([...LOCAL_WORDS,...OPENJLPT_WORDS].map(w=>w.sourceId||w.id));const texts=new Map();let orphan=0,conflict=0;for(const [k,rows] of Object.entries(URARA_EXAMPLES)){if(!ids.has(k))orphan++;for(const e of rows){if(texts.has(e.id)&&texts.get(e.id)!==e.ja)conflict++;texts.set(e.id,e.ja)}}return {orphan,conflict}})()');
  assert.equal(info.orphan,0);assert.equal(info.conflict,0);
});
test('legacy backup retains records for newly translated OpenJLPT cards',()=>{
  const id='openjlpt-77ff01a624', key=id+'|kanji';
  const old={version:1,goal:30,level:'N2',records:{[key]:{due:123,interval:3,count:4,good:3,last:100}},daily:{'2026-01-01':4}};
  const {run,value,storage}=boot({'kotoba-v1':JSON.stringify(old)});
  assert.equal(run('state.level'),'N2');
  assert.equal(run('all().find(w=>w.id==="'+id+'").lang'),'ko');
  assert.deepEqual(value('state.records['+JSON.stringify(key)+']'),old.records[key]);
  assert.equal(run('save()'),true);
  assert.equal(JSON.parse(storage.get('urara-v1')).records[key].count,4);
});
test('rating updates only selected mode, daily count, and persistence',()=>{
  const {run,value,storage}=boot();
  run("begin('N2','reading','new',10);this.id=study.deck[0].w.id;study.reveal=true;rate('again')");
  const id=run('id');
  assert.equal(run('study.i'),1);
  assert.equal(run('today()'),1);
  assert.equal(run('state.records[id+"|kanji"]'),undefined);
  const record=value('state.records[id+"|reading"]');
  assert.equal(record.interval,10/1440);
  assert.equal(record.count,1);assert.equal(record.good,0);
  assert.ok(Math.abs(record.due-record.last-600000)<1);
  assert.equal(JSON.parse(storage.get('urara-v1')).records[id+'|reading'].count,1);
});
test('quiz choices are unique, language-matched, and contain correct answer',()=>{
  const {run,value}=boot();
  run("begin('N2','quiz','new',10)");
  const choices=value('study.choices'), correct=run('study.deck[0].w.meaning');
  assert.equal(choices.length,4);assert.equal(new Set(choices).size,4);
  assert.ok(choices.includes(correct));assert.ok(choices.every(c=>/[가-힣]/.test(c)));
});
test('TSV import rejects duplicates of hidden English cards and repeated rows',async()=>{
  const {run,value,handlers}=boot();
  const w=value('UNTRANSLATED_WORDS[0]');
  const row=[w.level,w.word,w.reading,'중복 테스트'].join('\t');
  const fresh='N2\t試験用新規語ZZ\tしけんようしんきご\t테스트 단어';
  await handlers.change({target:{id:'wordsFile',files:[{text:async()=>[row,fresh,fresh].join('\n')}],value:'x'}});
  assert.equal(run('state.custom.length'),1);
  assert.equal(run('state.custom[0].word'),'試験用新規語ZZ');
});

test('targeted review overlays preserve original IDs, source glosses and examples',()=>{
  const {run,value}=boot();
  const entries=value('Object.entries(URARA_REVIEW)');
  assert.equal(entries.length,22);
  for(const [id,r] of entries){
    const row=value('OPENJLPT_WORDS.find(w=>w.id==='+JSON.stringify(id)+')');
    const card=value('all().find(w=>w.id==='+JSON.stringify(id)+')');
    assert.ok(row&&card,id);assert.equal(row.word,r.word);assert.equal(row.reading,r.reading);
    assert.equal(card.meaning,r.meaning);assert.equal(card.pos,r.pos);
    assert.equal(card.meaningEn,row.meaning);assert.equal(card.sourcePos,row.pos);
    assert.ok(card.reviewNote&&/[가-힣]/.test(card.meaning));
    assert.equal(run('examplesFor(all().find(w=>w.id==='+JSON.stringify(id)+')).length'),run('examplesFor(OPENJLPT_WORDS.find(w=>w.id==='+JSON.stringify(id)+')).length'));
  }
  assert.equal(run('all().find(w=>w.word==="せめて").pos'),'adv');
  assert.equal(run('all().length'),json('data/korean-coverage.json').korean);
  run('detailId="openjlpt-5b1670aea6"');
  assert.ok(run('wordDetail()').includes('검수 메모'));
});

test('Korean example overlays are reused at runtime and preserve original sentences',()=>{
  const {run,value}=boot();
  const info=value('(()=>{let applied=0,missing=0,changed=0;for(const [id,rows] of Object.entries(URARA_EXAMPLES)){const result=examplesFor({id});for(let i=0;i<rows.length;i++){const e=rows[i],r=result[i];if(Object.hasOwn(URARA_EXAMPLE_KO,e.id)){applied++;if(r.ko!==URARA_EXAMPLE_KO[e.id])missing++;}else if(r.ko!==e.ko)missing++;if(r.ja!==e.ja||r.en!==e.en||r.f!==e.f||r.id!==e.id)changed++;}}return {applied,missing,changed}})()');
  const coverage=JSON.parse(fs.readFileSync(path.join(docs,'../data/examples-coverage.json'),'utf8'));
  assert.deepEqual(info,{applied:coverage.koreanTranslatedEntries-coverage.embeddedKoreanTranslatedEntries,missing:0,changed:0});
  const id=run('Object.keys(URARA_EXAMPLES).find(k=>URARA_EXAMPLES[k].some(e=>e.id===194412))');
  assert.ok(run('examplesPanel({id:'+JSON.stringify(id)+'}).includes("이미 스미스 씨를 만나 보셨군요.")'));
  assert.ok(run('examplesPanel({id:'+JSON.stringify(id)+'}).includes("한국어 번역 초안")'));
  run('state.exampleMeaning=false');
  assert.ok(!run('examplesPanel({id:'+JSON.stringify(id)+'}).includes("이미 스미스 씨를 만나 보셨군요.")'));
});

test('Urara icon assets match declared dimensions and all active icon references',()=>{
  const manifest=JSON.parse(read('manifest.webmanifest'));assert.deepEqual(manifest.icons.map(x=>x.sizes),['192x192','512x512']);
  for(const icon of manifest.icons){const b=fs.readFileSync(path.join(docs,icon.src));assert.equal(b.toString('ascii',0,4),'RIFF');assert.equal(b.toString('ascii',8,16),'WEBPVP8 ');assert.equal(b.readUInt32LE(4)+8,b.length);assert.equal(b.toString('hex',23,26),'9d012a');const w=b.readUInt16LE(26)&0x3fff,h=b.readUInt16LE(28)&0x3fff;assert.equal(w+'x'+h,icon.sizes);assert.equal(icon.type,'image/webp');assert.equal(icon.purpose,'any');}
  assert.match(read('index.html'),/rel="icon" type="image\/webp" href="urara-icon-192\.webp"/);assert.match(read('index.html'),/rel="apple-touch-icon" href="urara-icon-192\.webp"/);assert.match(read('app.js'),/src="urara-icon-192\.webp"/);assert.equal(manifest.id,'./');assert.equal(manifest.start_url,'./');assert.equal(manifest.scope,'./');
});

test('N1 Korean integration keeps a previous English card learning record and excludes held guesses by default',()=>{
  const id='openjlpt-23f01f9d4e',key=id+'|kanji',held=["openjlpt-4ec7fe1166","openjlpt-02e6ac02bf"];
  const old={version:1,level:'N1',goal:20,english:false,records:{[key]:{due:123,interval:4,count:5,good:4,last:100}},daily:{'2026-01-01':5}};
  const {run,value,storage}=boot({'urara-v1':JSON.stringify(old)});
  const card=value('all().find(w=>w.id==='+JSON.stringify(id)+')');
  assert.equal(card.lang,'ko');assert.equal(card.translationDraft,true);assert.equal(card.meaning,"의지할 대상, 기대할 곳; 목표나 목적; 기대, 짐작");
  assert.equal(card.meaningEn,run('OPENJLPT_WORDS.find(w=>w.id==='+JSON.stringify(id)+').meaning'));
  assert.deepEqual(value('state.records['+JSON.stringify(key)+']'),old.records[key]);
  assert.equal(run('all().filter(w=>w.level==="N1").length'),3077);
  for(const h of held) assert.equal(run('all().some(w=>w.id==='+JSON.stringify(h)+')'),false);
  run('state.english=true');
  for(const h of held) assert.equal(run('all().find(w=>w.id==='+JSON.stringify(h)+').lang'),'en');
  run("state.english=false;begin('N1','quiz','new',10)");
  assert.equal(run('study.deck.length'),10);
  assert.ok(value('study.choices').every(c=>/[가-힣]/.test(c)));
  assert.equal(run('save()'),true);assert.deepEqual(JSON.parse(storage.get('urara-v1')).records[key],old.records[key]);
});
