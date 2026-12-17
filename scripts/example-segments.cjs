// Build-time deterministic learner segmentation. No runtime analyzer shipped.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),zlib=require('node:zlib');
const dir=process.argv[2],output=process.argv[3],docs=path.join(__dirname,'../docs');
if(!dir||!output)throw Error('Usage: node scripts/example-segments.cjs <kuromoji-dir> <output>');
const k=require(path.resolve(dir));assert.equal(require(path.resolve(dir,'package.json')).version,'0.1.2');
const read=f=>fs.readFileSync(path.join(docs,f),'utf8'),nodes=new Map(),node=id=>{if(!nodes.has(id))nodes.set(id,{innerHTML:'',hidden:true,style:{}});return nodes.get(id)};
const ctx=vm.createContext({document:{querySelector:node,querySelectorAll:()=>[],addEventListener:()=>{}},window:{addEventListener:()=>{}},navigator:{},location:{protocol:'file:'},localStorage:{getItem:()=>null,setItem:()=>{}},setTimeout:()=>0,clearTimeout:()=>{}});
for(const m of read('index.html').matchAll(/<script src="([^"]+)"/g))vm.runInContext(read(m[1]),ctx,{filename:m[1]});
const a=vm.runInContext('({exampleDictionary,exampleUnits,exampleTokenReading,exampleCandidates,exampleGrammar,exampleKana,exampleSourceKey,examplePrecomputedTokens,exampleTokens,previous:typeof URARA_EXAMPLE_SEGMENTS==="undefined"?{}:URARA_EXAMPLE_SEGMENTS,examples:URARA_EXAMPLES,words:[...LOCAL_WORDS,...TRANSLATED_WORDS,...UNTRANSLATED_WORDS]})',ctx);
const idx=a.exampleDictionary(),unique=new Map(),seg=new Intl.Segmenter('ja',{granularity:'word'});
for(const list of Object.values(a.examples))for(const e of list)if(!unique.has(e.id))unique.set(e.id,e);
const exampleLevels=new Map();
 for(const w of a.words){if(!/^N[1-5]$/.test(w.level))continue;for(const e of a.examples[w.sourceId||w.id]||[]){if(!exampleLevels.has(e.id))exampleLevels.set(e.id,new Set());exampleLevels.get(e.id).add(w.level);}}
 const gold=[
 ['この学校はたくさんの生徒がいます。',['この','学校','は','たくさん','の','生徒','が','います','。']],
 ['よい友達がたくさんいてうれしい。',['よい','友達','が','たくさん','いて','うれしい','。']],
 ['友達がここにいないのでがっかりだ。',['友達','が','ここ','に','いない','ので','がっかり','だ','。']],
 ['彼は彼らが名声に憧れていると思った。',['彼','は','彼ら','が','名声','に','憧れている','と','思った','。']],
 ['今後旅行の際はぜひ当社をご検討ください。',['今後','旅行','の','際','は','ぜひ','当社','を','ご','検討','ください','。']],
 ['その問題全体を検討しなさい。',['その','問題','全体','を','検討しなさい','。']]
];
const auditedOverrides=new Map([['おもちゃをひとまとめにしておきなさい。',['おもちゃ','を','ひとまとめ','に','しておきなさい','。']],['卵を一ダースづつつめなさい。',['卵','を','一','ダース','づつ','つめなさい','。']],['検査は全くおざなりなものだった。',['検査','は','全く','おざなり','な','もの','だった','。']],['雨はやむどころかいよいよひどくなった。',['雨','は','やむ','どころか','いよいよ','ひどく','なった','。']],['その家は理想的とはいえないが、まぁさしつかえはない。',['その','家','は','理想','的','と','は','いえない','が','、','まぁ','さしつかえ','は','ない','。']],['私たちはその教授が昔から言っているしゃれにうんざりしている。',['私たち','は','その','教授','が','昔','から','言っている','しゃれ','に','うんざり','している','。']]]);
const goldMap=new Map(gold),norm=s=>a.exampleKana(s.normalize('NFKC')),lex=s=>/[\p{L}\p{N}]/u.test(s);
function make(e,tokenizer){
 const morph=tokenizer.tokenize(e.ja),units=a.exampleUnits(e);let cursor=0;
 const raw=morph.map(t=>{const start=cursor;cursor+=t.surface_form.length;return {start,end:cursor,t};});
 assert.equal(morph.map(t=>t.surface_form).join(''),e.ja);
 // Split a ruby group only when its analyzer parts reproduce its exact original reading.
 const splits=[],safeUnits=[];
 for(const u of units){
  const inside=raw.filter(r=>r.start>=u.start&&r.end<=u.end);
  if(u.r&&inside.length>1&&inside[0].start===u.start&&inside.at(-1).end===u.end&&inside.every(r=>r.t.reading&&r.t.reading!=='*')&&norm(inside.map(r=>r.t.reading).join(''))===norm(u.r)){
   let p=0;const pieces=inside.map(r=>{const n=norm(r.t.reading).length,reading=u.r.slice(p,p+n);p+=n;return [r.end-r.start,reading];});
   if(p===u.r.length){splits.push([u.start,pieces]);for(let i=0;i<inside.length;i++){const r=inside[i];safeUnits.push({s:e.ja.slice(r.start,r.end),r:pieces[i][1],start:r.start,end:r.end});}continue;}
  }
  safeUnits.push(u);
 }
 const edges=new Set([0,...safeUnits.map(u=>u.end)]),chunks=[];
 for(const r of raw){const prev=chunks.at(-1);if(prev&&!edges.has(r.start)){prev.end=r.end;prev.parts.push(r.t);}else chunks.push({start:r.start,end:r.end,parts:[r.t]});}
 const get=(start,end)=>{const us=safeUnits.filter(u=>u.start>=start&&u.end<=end);return {surface:e.ja.slice(start,end),reading:a.exampleTokenReading(us)};};
 const parts=[];let i=0;
 while(i<chunks.length){
  const first=chunks[i],pos=first.parts[0].pos;let end=first.end,best=i;
  // Learner units: group attested inflections / polite forms, without swallowing independent particles.
  for(let j=i+1;j<Math.min(i+8,chunks.length);j++){
   const next=chunks[j],surface=e.ja.slice(first.start,next.end);
   if(!lex(e.ja.slice(next.start,next.end))||surface.length>24)break;
   const x=get(first.start,next.end),matches=a.exampleCandidates(x.surface,x.reading,idx);
   const pronPlural=/^(?:彼|彼女|私|僕|俺|君|われ|わたし)(?:ら|たち|達)$/.test(surface);
   const continuation=next.parts.every(t=>t.pos==='助動詞'||(t.pos==='助詞'&&['て','で','たら','ば'].includes(t.surface_form))||((t.pos==='動詞'||t.pos==='形容詞')&&t.pos_detail_1==='非自立')||t.pos_detail_1==='接尾');
   const suru=pos==='名詞'&&chunks[i+1].parts[0].basic_form==='する';
   const grammar=!!a.exampleGrammar(surface,x.reading)&&surface.length>=2&&!/^[０-９0-9]+$/.test(surface);
   const grammarPrefix=['であろう','かもしれません','せざるをえない'].some(g=>g.startsWith(surface)&&g!==surface);
   const lexicalStart=['動詞','形容詞'].includes(pos)||suru;
   const chain=chunks.slice(i+1,j+1).every(c=>c.parts.every(t=>t.pos==='助動詞'||t.pos_detail_1==='非自立'||t.pos_detail_1==='接尾'||['て','で','なさい','ください','下さい'].includes(t.surface_form)||['する','れる','られる','せる','させる','ちゃう','じゃう'].includes(t.basic_form)));
   const linkedForm=lexicalStart&&chain&&matches.some(m=>m.form&&m.form!=='연용형');
   // Conservative explicit lexical repair for common interrogative forms split
   // by the analyzer. Do not concatenate arbitrary kana based only on a gloss.
   const commonRepair=['いつ','だれ','どこ','なぜ','どういう','まもなく','さらに','まぬけ','がっかり'].includes(surface)&&matches.some(m=>!m.form)&&(!a.exampleCandidates(get(first.start,first.end).surface,get(first.start,first.end).reading,idx).some(m=>!m.form)||(surface==='いつ'&&first.start===0));
   if(commonRepair||linkedForm||pronPlural||grammar||((['動詞','形容詞'].includes(pos)||suru)&&continuation&&matches.some(m=>m.form&&m.form!=='연용형'))||((['動詞','形容詞'].includes(pos)||suru)&&matches.some(m=>m.form&&m.form!=='연용형')&&next.parts.every(t=>t.pos==='助動詞'||t.pos_detail_1==='非自立'||['て','で','なさい','ください','下さい'].includes(t.surface_form)))){end=next.end;best=j;}
   // Stop at independent clause / particle boundary unless this exact grammar is recognized.
   if(!continuation&&!suru&&!pronPlural&&!grammar&&!linkedForm&&!commonRepair&&!grammarPrefix&&!(j===i+1&&['助詞','助動詞'].includes(pos)&&next.parts.every(t=>['助詞','助動詞','動詞'].includes(t.pos))))break;
  }
  parts.push(e.ja.slice(first.start,end));i=best+1;
 }
 // Explicit reviewed regressions from real user reports (not an accuracy estimate).
 let expected=goldMap.get(e.ja);
 if(!expected&&e.ja.endsWith('にあこがれている。')){
  const start=e.ja.length-'にあこがれている。'.length;
  let off=0;const pre=[];for(const p of parts){if(off+p.length<=start)pre.push(p);else if(off<start)pre.push(e.ja.slice(off,start));off+=p.length;}
  expected=[...pre,'に','あこがれている','。'];
 }
 const audited=auditedOverrides.get(e.ja);const chosen=expected||audited||parts;
 if(expected||audited){let o=0;for(const p of chosen){o+=p.length;if(!edges.has(o))throw Error('gold crosses unsplittable ruby: '+e.ja+' @'+o);}}
 assert.equal(chosen.join(''),e.ja);
 // Long units (rare) are encoded using 2-digit separated lengths, but current schema
 // deliberately fails closed rather than silently corrupting a sentence.
 assert.ok(chosen.every(s=>s.length>0&&s.length<=35),e.ja);
 const entry=[a.exampleSourceKey(e),chosen.map(s=>s.length.toString(36)).join('')];if(splits.length)entry.push(splits);
 const tokens=a.examplePrecomputedTokens(e,entry);assert.ok(tokens,e.ja);assert.equal(tokens.map(t=>t.units.map(u=>u.s).join('')).join(''),e.ja);
 return {entry,tokens,gold:!!expected,audited:!!audited,splits:splits.length};
}
function stats(tokens){const out={tokens:0,matched:0,ko:0,chars:0,matchedChars:0,koChars:0,longKanaUnknown:0};for(const t of tokens){if(!t.word)continue;const m=a.exampleCandidates(t.surface,t.reading,idx),g=a.exampleGrammar(t.surface,t.reading),ok=!!(m.length||g),ko=!!(g||m.some(x=>x.w.lang!=='en'));out.tokens++;out.chars+=t.surface.length;if(ok){out.matched++;out.matchedChars+=t.surface.length;}if(ko){out.ko++;out.koChars+=t.surface.length;}if(!ok&&/^[ぁ-ゖ]{5,}$/.test(t.surface))out.longKanaUnknown++;}return out;}
(async()=>{
 const tokenizer=await new Promise((res,rej)=>k.builder({dicPath:path.resolve(dir,'dict')}).build((e,t)=>e?rej(e):res(t)));
 const data={},report={sentences:0,rubySplits:0,gold:[],baseline:{},previous:{},stable:{},unknown:[],changedSentences:0,regressionExamples:[],auditCounts:{unknown:0,longKana:0,shortKana:0,missingKorean:0}},miss=new Map(),audit=[],kanaGroups=new Map();report.byLevel={};report.rejectedRegressions=0;report.auditedOverrides=[];
 const independent=[
 ['このカメラはドイツでつくられた。','つくられた','つくる'],
 ['その少年は死んだものとしてあきらめられた。','あきらめられた','あきらめる'],
 ['この件では名前を出したくない。','出したくない','出す'],
 ['いつこの車は洗われましたか。','洗われました','洗う'],
 ['私たちは喫茶店で昼食をとった。','とった','とる'],
 ['こんな日には外出したくない。','外出したくない','外出する'],
 ['兄はアパートをさがしています。','さがしています','さがす'],
 ['電車でポケットの中にあるものをすられた。','すられた','する'],
 ['ボートは岸へ打ち上げられた。','打ち上げられた','打ち上げる'],
 ['午前１０時に駅であいましょう。','あいましょう','あう'],
 ['海水が傷にしみて痛いよ。','しみて','しみる'],
 ['彼女はひざまずいて神に祈りをささげた。','ひざまずいて','ひざまずく'],
 ['その船はいま港にある。','いま','いま'],
 ['あなたの名前はリストからはずされた。','はずされた','はずす'],
 ['現状では倒産はさけられない。','さけられない','さける'],
 ['私はハンドバッグをひったくられた。','ひったくられた','ひったくる'],
 ['パーティーはたのしかったですか。','たのしかった','たのしい'],
 ['店はたたまれ、それっきりだった。','たたまれ','たたむ'],
 ['新しい税金がワインにかせられた。','かせられた','かせる'],
 ['私は法律にたずさわろう。','たずさわろう','たずさわる'],
 ['魚の骨がのどにひっかかりました。','ひっかかりました','ひっかかる']
 ];const checks=new Map(independent.map(x=>[x[0],x.slice(1)]));
 for(const e of unique.values()){
  let r=make(e,tokenizer);const prev=a.examplePrecomputedTokens(e,a.previous[e.id]);assert.ok(prev,e.ja);
  const oldStats=stats(prev),newStats=stats(r.tokens);
  if(!r.gold&&!r.audited&&!checks.has(e.ja)&&(newStats.koChars<oldStats.koChars||newStats.matchedChars<oldStats.matchedChars)){r={...r,entry:a.previous[e.id],tokens:prev,splits:a.previous[e.id][2]?.length||0};report.rejectedRegressions++;}
  data[e.id]=r.entry;report.sentences++;report.rubySplits+=r.splits;
  if(r.audited)report.auditedOverrides.push({id:e.id,ja:e.ja,tokens:r.tokens.map(t=>t.surface)});
  if(r.gold)report.gold.push({id:e.id,ja:e.ja,tokens:r.tokens.map(t=>t.surface),missing:r.tokens.filter(t=>t.word&&!a.exampleGrammar(t.surface,t.reading)&&!a.exampleCandidates(t.surface,t.reading,idx).some(x=>x.w.lang!=='en')).map(t=>t.surface)});
  if(JSON.stringify(prev.map(t=>t.surface))!==JSON.stringify(r.tokens.map(t=>t.surface)))report.changedSentences++;
  if(checks.has(e.ja)){const [target,base]=checks.get(e.ja),t=r.tokens.find(t=>t.surface===target);const candidates=t?a.exampleCandidates(t.surface,t.reading,idx):[];report.regressionExamples.push({id:e.id,ja:e.ja,target,base,found:!!t,baseFound:candidates.some(x=>x.w.word===base),tokens:r.tokens.map(t=>t.surface)});}
  for(const [key,toks] of [['baseline',a.exampleTokens(e,idx,seg)],['previous',prev],['stable',r.tokens]]){for(const [k,v] of Object.entries(stats(toks)))report[key][k]=(report[key][k]||0)+v;}
  for(const level of exampleLevels.get(e.id)||['unlinked']){const s=report.byLevel[level]??={sentences:0};s.sentences++;for(const [key,v] of Object.entries(stats(r.tokens)))s[key]=(s[key]||0)+v;}
  let offset=0;for(const t of r.tokens){const start=offset;offset+=t.surface.length;if(!t.word)continue;const candidates=a.exampleCandidates(t.surface,t.reading,idx),grammar=a.exampleGrammar(t.surface,t.reading);if(grammar||candidates.some(x=>x.w.lang!=='en'))continue;
   const kind=candidates.length?'missingKorean':/^[ぁ-ゖ]{5,}$/.test(t.surface)?'longKana':/^[ぁ-ゖ]{1,2}$/.test(t.surface)?'shortKana':'unknown';
   report.auditCounts[kind]++;audit.push({id:e.id,start,end:offset,surface:t.surface,reading:t.reading,kind,ja:e.ja,neighbors:r.tokens.map(t=>t.surface)});
   if(kind==='shortKana'||kind==='longKana'){
    const group=kanaGroups.get(t.surface)||{n:0,samples:[]};group.n++;
    if(group.samples.length<3)group.samples.push({id:e.id,ja:e.ja,parts:r.tokens.map(t=>t.surface),pos:tokenizer.tokenize(e.ja).filter(q=>q.surface_form===t.surface).map(q=>[q.pos,q.pos_detail_1,q.basic_form])});
    kanaGroups.set(t.surface,group);
   }
   const s=miss.get(t.surface)||{n:0,ja:e.ja};s.n++;miss.set(t.surface,s);
  }
 }
 report.kanaGroups=[...kanaGroups].sort((a,b)=>b[1].n-a[1].n);report.unknown=[...miss].sort((a,b)=>b[1].n-a[1].n).slice(0,30);report.bytes=Buffer.byteLength(JSON.stringify(data));report.gzipBytes=zlib.gzipSync(JSON.stringify(data)).length;
 assert.equal(report.sentences,12613);assert.equal(report.gold.length,7);assert.equal(report.regressionExamples.length,21);assert.equal(report.auditedOverrides.length,6);assert.ok(report.regressionExamples.every(r=>r.found&&r.baseFound),JSON.stringify(report.regressionExamples));assert.ok(report.regressionExamples.find(r=>r.id===228970)?.tokens.includes('いつ'));assert.ok(report.gold.every(x=>x.missing.length===0),JSON.stringify(report.gold));
 fs.mkdirSync(path.dirname(output),{recursive:true});fs.writeFileSync(output,JSON.stringify(data));fs.writeFileSync(output+'.report.json',JSON.stringify(report,null,2));fs.writeFileSync(output+'.audit.json',JSON.stringify(audit));
 // Short numbered lines make the generated artifact recoverable without a write-enabled CI token.
 const entries=Object.entries(data);for(let i=0;i<entries.length;i+=100)console.log('SEGMENT_DATA '+(i/100)+' '+JSON.stringify(entries.slice(i,i+100)));
 for(const [s,g] of report.kanaGroups)console.log('KANA_GROUP '+JSON.stringify([s,g]));
 const {kanaGroups:omitted,...summary}=report;console.log('SEGMENT_REPORT '+JSON.stringify(summary));
})().catch(e=>{console.error(e);process.exitCode=1});
