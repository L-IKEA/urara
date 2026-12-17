const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const source=fs.readFileSync(path.join(__dirname,'../docs/app.js'),'utf8');
const block=source.slice(source.indexOf('const EXAMPLE_PARTICLES='),source.indexOf('function examplesPanel(w)'));
const words=[
 {word:'食べる',reading:'たべる',meaning:'먹다',pos:'v1',level:'N5'},
 {word:'学校',reading:'がっこう',meaning:'학교',pos:'n',level:'N5'},
 {word:'生',reading:'せい',meaning:'생',pos:'n'},
 {word:'生',reading:'なま',meaning:'날것',pos:'n'},
 {word:'行く',reading:'いく',meaning:'가다',pos:'v5k-s'},
 {word:'青い',reading:'あおい',meaning:'파랗다',pos:'adj-i'},
 {word:'諦める',reading:'あきらめる',meaning:'포기하다',pos:'v1'},
 {word:'勉強する',reading:'べんきょうする',meaning:'공부하다',pos:'vs'},
 {word:'来る',reading:'くる',meaning:'오다',pos:'vk'},
 {word:'いい',reading:'いい',meaning:'좋다',pos:'adj-i'}
];
function api(){
 const context={LOCAL_WORDS:words,TRANSLATED_WORDS:[],UNTRANSLATED_WORDS:[],state:{custom:[]}};
 vm.createContext(context);
 vm.runInContext(block+'\nObject.assign(globalThis,{exampleDictionary,exampleTokens,exampleCandidates,exampleUnits,exampleGrammar,exampleRepairUnmatched,exampleApplyMorphology,examplePrecomputedTokens,exampleSourceKey});',context);
 return context;
}
const seg=new Intl.Segmenter('ja',{granularity:'word'});
test('lookup preserves source text and joins recognized inflections with ruby',()=>{
 const a=api(),index=a.exampleDictionary();
 for(const [ja,f,surface,base] of [
 ['学校で食べなかった。','{学校|がっこう}で{食|た}べなかった。','食べなかった','食べる'],
 ['学校に行った。','{学校|がっこう}に{行|い}った。','行った','行く'],
 ['青くなかった。','{青|あお}くなかった。','青くなかった','青い'],
 ['諦めなかった。','{諦|あきら}めなかった。','諦めなかった','諦める'],
 ['勉強しました。','{勉強|べんきょう}しました。','勉強しました','勉強する'],
 ['来なかった。','{来|こ}なかった。','来なかった','来る'],
 ['よかった。','よかった。','よかった','いい'],
 ['食べている。','{食|た}べている。','食べている','食べる'],
 ['学校に行ってください。','{学校|がっこう}に{行|い}ってください。','行ってください','行く'],
 ['勉強しなさい。','{勉強|べんきょう}しなさい。','勉強しなさい','勉強する'],
 ['食べられます。','{食|た}べられます。','食べられます','食べる'],
 ['行きましょう。','{行|い}きましょう。','行きましょう','行く'],
 ['食べてくれない。','{食|た}べてくれない。','食べてくれない','食べる'],
 ['食べて下さい。','{食|た}べて{下|くだ}さい。','食べて下さい','食べる'],
 ['つかえます。','つかえます。','つかえます','つかう'],
 ['ありますか。','ありますか。','ありますか','ある'],
 ['やってる。','やってる。','やってる','やる'],
 ['なくしちゃった。','なくしちゃった。','なくしちゃった','なくす'],
 ['調べてる。','{調|しら}べてる。','調べてる','調べる'],
 ['濡れずに。','{濡|ぬ}れずに。','濡れず','濡れる'],
 ['ならなきゃ。','ならなきゃ。','ならなきゃ','なる'],
 ['食べ終わった。','{食|た}べ{終|お}わった。','食べ終わった','食べ終わる']
 ]){
 const tokens=a.exampleTokens({ja,f},index,seg);
 assert.equal(tokens.map(t=>t.units.map(u=>u.s).join('')).join(''),ja);
 const t=tokens.find(t=>t.surface===surface);assert.ok(t);
 assert.ok(a.exampleCandidates(t.surface,t.reading,index).some(x=>x.w.word===base&&x.form));
 }
});
test('reading filters homographs, missing matches are not invented',()=>{
 const a=api(),idx=a.exampleDictionary();
 assert.equal(a.exampleCandidates('生','なま',idx).length,1);
 assert.equal(a.exampleCandidates('生','なま',idx)[0].w.meaning,'날것');
 assert.equal(a.exampleCandidates('生','いき',idx).length,0);
 assert.equal(a.exampleCandidates('未登録','',idx).length,0);
});
test('mismatching ruby falls back to original sentence and custom imports refresh index',()=>{
 const a=api();
 assert.equal(a.exampleUnits({ja:'学校。',f:'{別|べつ}。'}).map(x=>x.s).join(''),'学校。');
 assert.equal(a.exampleDictionary().has('テスト'),false);
 a.state.custom.push({word:'テスト',reading:'てすと',meaning:'시험'});
 assert.equal(a.exampleDictionary().has('テスト'),true);
});

test('real corpus preserves every sentence; report local candidate coverage',()=>{
 const docs=path.join(__dirname,'../docs'),read=f=>fs.readFileSync(path.join(docs,f),'utf8');
 const nodes=new Map(), node=k=>{if(!nodes.has(k))nodes.set(k,{innerHTML:'',hidden:true,style:{}});return nodes.get(k)};
 const ctx=vm.createContext({document:{querySelector:node,querySelectorAll:()=>[],addEventListener:()=>{}},window:{addEventListener:()=>{}},navigator:{},location:{protocol:'file:'},localStorage:{getItem:()=>null,setItem:()=>{}},setTimeout:()=>0,clearTimeout:()=>{}});
 for(const m of read('index.html').matchAll(/<script src="([^"]+)"/g))vm.runInContext(read(m[1]),ctx,{filename:m[1]});
 const stats=vm.runInContext(`(()=>{const index=exampleDictionary(),segmenter=new Intl.Segmenter('ja',{granularity:'word'}),unique=new Map(),stats={sentences:0,wordTokens:0,matched:0,korean:0,unmatched:0,corrupted:0,wordChars:0,matchedChars:0,koreanChars:0,deviceMismatch:0,invalidPrecomputed:0},miss=new Map(),samples=new Map();
 for(const list of Object.values(URARA_EXAMPLES))for(const e of list)if(!unique.has(e.id))unique.set(e.id,e);
 for(const e of unique.values()){
  const tokens=exampleDisplayTokens(e,index,segmenter);stats.sentences++;
  const stable=examplePrecomputedTokens(e,URARA_EXAMPLE_SEGMENTS[e.id]);if(!stable)stats.invalidPrecomputed++;
  const coarse={segment:()=>{throw Error('browser segmenter must not be called')}};
  if(JSON.stringify(exampleDisplayTokens(e,index,coarse))!==JSON.stringify(tokens)||JSON.stringify(exampleDisplayTokens(e,index,null))!==JSON.stringify(tokens))stats.deviceMismatch++;
  if(tokens.map(t=>t.units.map(u=>u.s).join('')).join('')!==e.ja)stats.corrupted++;
  for(const t of tokens){if(!t.word)continue;stats.wordTokens++;stats.wordChars+=t.surface.length;
   const matches=exampleCandidates(t.surface,t.reading,index),particle=exampleGrammar(t.surface,t.reading);
   if(matches.length||particle){stats.matched++;stats.matchedChars+=t.surface.length;}else {stats.unmatched++;miss.set(t.surface,(miss.get(t.surface)||0)+1);if(!samples.has(t.surface))samples.set(t.surface,e.ja);}
   if(particle||matches.some(x=>x.w.lang!=='en')){stats.korean++;stats.koreanChars+=t.surface.length;}
  }
 }
 stats.precomputedSentences=Object.keys(URARA_EXAMPLE_SEGMENTS).length;stats.topMissing=[...miss].sort((a,b)=>b[1]-a[1]).slice(0,60).map(([s,n])=>[s,n,samples.get(s)]);return stats})()`,ctx);
 assert.equal(stats.sentences,12613);assert.equal(stats.corrupted,0);assert.equal(stats.wordTokens,stats.matched+stats.unmatched);assert.equal(stats.precomputedSentences,12613);assert.equal(stats.invalidPrecomputed,0);assert.equal(stats.deviceMismatch,0);
 console.log('EXAMPLE_LOOKUP_COVERAGE '+JSON.stringify(stats));

 const contextStats=vm.runInContext(`(()=>{const index=exampleDictionary(),unique=new Map(),result={sentences:0,glosses:0,attached:0,invalid:0,leaks:0,staleRejected:0,offsetRejected:0};
  for(const list of Object.values(URARA_EXAMPLES))for(const e of list)if(!unique.has(e.id))unique.set(e.id,e);
  for(const [id,entry] of Object.entries(URARA_EXAMPLE_CONTEXT)){
   result.sentences++;const e=unique.get(Number(id));if(!e){result.invalid++;continue;}
   const tokens=exampleDisplayTokens(e,index,null);
   for(const row of entry[1]){
    result.glosses++;const [start,surface,base,reading,gloss,note]=row,t=tokens.find(t=>t.units[0]?.start===start&&t.surface===surface),actual=t&&exampleContextGloss(e,t);
    if(!actual||actual.base!==base||actual.reading!==reading||actual.gloss!==gloss||actual.note!==note)result.invalid++;
    else result.attached++;
    if(!exampleContextAt(id,'invalid-'+entry[0],start,surface))result.staleRejected++;
    if(!exampleContextAt(id,entry[0],start+1,surface))result.offsetRejected++;
   }
  }
  for(const e of unique.values())if(!Object.hasOwn(URARA_EXAMPLE_CONTEXT,e.id))for(const t of exampleDisplayTokens(e,index,null))if(exampleContextGloss(e,t))result.leaks++;
  return result;
 })()`,ctx);
 assert.ok(contextStats.sentences>=45&&contextStats.glosses>=50);assert.equal(contextStats.attached,contextStats.glosses);assert.equal(contextStats.invalid,0);assert.equal(contextStats.leaks,0);assert.equal(contextStats.staleRejected,contextStats.glosses);assert.equal(contextStats.offsetRejected,contextStats.glosses);
 const evalIds=new Set([...require('./fixtures/example-boundary-gold.json').items,...require('./fixtures/example-boundary-holdout.json').items,...require('./fixtures/example-context-holdout.json').items].map(x=>x.id));
 const pilotIds=vm.runInContext('Object.keys(URARA_EXAMPLE_CONTEXT).map(Number)',ctx);
 assert.ok(pilotIds.every(id=>!evalIds.has(id)));
 console.log('CONTEXT_PILOT_COVERAGE '+JSON.stringify(contextStats));

 const gold=[[222600,["この","学校","は","たくさん","の","生徒","が","います","。"]],[192885,["よい","友達","が","たくさん","いて","うれしい","。"]],[79333,["友達","が","ここ","に","いない","ので","がっかり","だ","。"]],[101169,["彼","は","彼ら","が","名声","に","憧れている","と","思った","。"]],[206358,["その","問題","全体","を","検討しなさい","。"]],[172419,["今後","旅行","の","際","は","ぜひ","当社","を","ご","検討","ください","。"]],[230690,["あの","人達","は","都会","の","生活","に","あこがれている","。"]]];
 for(const [id,expected] of gold){const actual=vm.runInContext(`(()=>{const e=Object.values(URARA_EXAMPLES).flat().find(e=>e.id===${id}),idx=exampleDictionary();const tokens=exampleDisplayTokens(e,idx,null);return JSON.stringify({tokens:tokens.map(t=>t.surface),missing:tokens.filter(t=>t.word&&!exampleGrammar(t.surface,t.reading)&&!exampleCandidates(t.surface,t.reading,idx).some(x=>x.w.lang!=='en')).map(t=>t.surface)})})()`,ctx);assert.deepEqual(JSON.parse(actual),{tokens:expected,missing:[]},String(id));}
 const audited=[[176617,'さがしています','さがす'],[228970,'洗われました','洗う'],[228970,'いつ','いつ'],[223885,'つくられた','つくる'],[165940,'とった','とる'],[217322,'外出したくない','外出する'],[209091,'あきらめられた','あきらめる'],[222164,'出したくない','出す'],[124816,'すられた','する'],[196552,'打ち上げられた','打ち上げる'],[174378,'あいましょう','あう'],[185035,'しみて','しみる'],[91658,'ひざまずいて','ひざまずく'],[208448,'いま','いま'],[232988,'はずされた','はずす'],[174854,'さけられない','さける'],[159083,'ひったくられた','ひったくる'],[198449,'たのしかった','たのしい'],[124989,'たたまれ','たたむ'],[145362,'かせられた','かせる'],[152833,'たずさわろう','たずさわる'],[182110,'ひっかかりました','ひっかかる']];
 for(const [id,surface,base] of audited){const ok=vm.runInContext(`(()=>{const e=Object.values(URARA_EXAMPLES).flat().find(e=>e.id===${id}),idx=exampleDictionary(),t=exampleDisplayTokens(e,idx,null).find(t=>t.surface===${JSON.stringify(surface)});return !!t&&exampleCandidates(t.surface,t.reading,idx).some(x=>x.w.word===${JSON.stringify(base)}&&x.w.lang!=='en')})()`,ctx);assert.ok(ok,id+' '+surface);}
});

test('grammar candidates distinguish meaningful expressions from incomplete fragments',()=>{const a=api();for(const s of ['だ','です','た','て','ます','なさい','ている','について'])assert.ok(a.exampleGrammar(s,s),s);for(const s of ['れ','っ','さい','てい','ま'])assert.equal(a.exampleGrammar(s,s),null,s);assert.equal(a.exampleGrammar('達','たつ'),null);});

test('lookup-only supplements preserve reading distinctions and reject incomplete fragments',()=>{const a=api(),idx=a.exampleDictionary();assert.ok(a.exampleCandidates('月','がつ',idx).some(x=>x.w.meaning.includes('달력')));assert.ok(!a.exampleCandidates('月','つき',idx).some(x=>x.w.meaning.includes('달력')));assert.ok(a.exampleCandidates('もの','もの',idx).some(x=>x.w.exampleSupplement));assert.ok(a.exampleCandidates('よさそう','よさそう',idx).some(x=>x.w.word==='いい'));assert.ok(!a.exampleCandidates('よそう','よそう',idx).some(x=>x.w.word==='いい'));assert.ok(a.exampleGrammar('１２','')?.[1].includes('12'));assert.equal(a.exampleGrammar('っ','っ'),null);assert.equal(a.state.custom.length,0);});

test('repair only unmatched ruby-backed spans without changing source or known words',()=>{const a=api(),idx=a.exampleDictionary();const e={ja:'学校へ',f:'{学校|がっこう}へ'},u=a.exampleUnits(e);const result=a.exampleRepairUnmatched({surface:e.ja,reading:'がっこうへ',units:u,word:true},idx);assert.equal(result.map(t=>t.surface).join(''),e.ja);assert.equal(result[0].surface,'学校');assert.equal(result[0].reading,'がっこう');assert.equal(result[1].surface,'へ');const wrong=a.exampleUnits({ja:'学校へ',f:'{学校|こうこう}へ'});assert.equal(a.exampleRepairUnmatched({surface:e.ja,reading:'こうこうへ',units:wrong,word:true},idx).length,1);const fragment=a.exampleUnits({ja:'てい'});assert.equal(a.exampleRepairUnmatched({surface:'てい',reading:'てい',units:fragment,word:true},idx).length,1);});

test('morphology overlay preserves source, rejects stale spans and never overrides known words',()=>{const a=api(),idx=a.exampleDictionary(),e={ja:'学校へ',f:'{学校|がっこう}へ'},u=a.exampleUnits(e),unknown=[{surface:e.ja,reading:'がっこうへ',units:u,word:true}];const good=a.exampleApplyMorphology(e,unknown,idx,[[0,2,'学校']]);assert.equal(good.map(t=>t.surface).join(''),e.ja);assert.equal(good[0].surface,'学校');assert.equal(good[0].units[0].r,'がっこう');for(const h of [[[0,1,'学']],[[0,2,'高校']],[[0,2,'学校x']],[[0,99,'学校']],[[2,3,'へ']]])assert.equal(a.exampleApplyMorphology(e,unknown,idx,h),unknown);const known=a.exampleTokens(e,idx,seg);assert.equal(a.exampleApplyMorphology(e,known,idx,[[0,2,'学校']]),known);const wrong={ja:e.ja,f:'{学校|こうこう}へ'},w=[{surface:e.ja,reading:'こうこうへ',units:a.exampleUnits(wrong),word:true}];assert.equal(a.exampleApplyMorphology(wrong,w,idx,[[0,2,'学校']]),w);});

test('precomputed tokens reject stale source and invalid ruby split',()=>{const a=api(),e={ja:'学校。',f:'{学校|がっこう}。'},hash=a.exampleSourceKey(e);assert.ok(a.examplePrecomputedTokens(e,[hash,'21']));assert.equal(a.examplePrecomputedTokens(e,['wrong','21']),null);assert.equal(a.examplePrecomputedTokens(e,[hash,'111']),null);assert.equal(a.examplePrecomputedTokens(e,[hash,'111',[[0,[[1,'がく'],[1,'こう']]]]]),null);assert.ok(a.examplePrecomputedTokens(e,[hash,'111',[[0,[[1,'がっ'],[1,'こう']]]]]));});
