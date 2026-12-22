// Development-only contextual annotation queue. No runtime requests or automatic publication.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const root=path.join(__dirname,'..'),docs=path.join(root,'docs'),read=f=>fs.readFileSync(path.join(docs,f),'utf8'),json=f=>JSON.parse(fs.readFileSync(f,'utf8'));
const digest=x=>crypto.createHash('sha256').update(JSON.stringify(x)).digest('hex');
function load({campaignBaseline=false,historicalVocabulary=campaignBaseline,historicalUnlinked=historicalVocabulary}={}){
 const nodes=new Map(),node=id=>{if(!nodes.has(id))nodes.set(id,{innerHTML:'',hidden:true,style:{}});return nodes.get(id)};
 const ctx=vm.createContext({document:{querySelector:node,querySelectorAll:()=>[],addEventListener:()=>{}},window:{addEventListener:()=>{}},navigator:{},location:{protocol:'file:'},localStorage:{getItem:()=>null,setItem:()=>{}},setTimeout:()=>0,clearTimeout:()=>{}});
 for(const m of read('index.html').matchAll(/<script src="([^"]+)"/g)){if(historicalVocabulary&&m[1]==='ko-n1-runtime.js')continue;if(historicalUnlinked&&m[1]==='example-unlinked-runtime.js')continue;vm.runInContext(campaignBaseline&&m[1]==='example-context.js'&&fs.existsSync(path.join(root,'data/context-queue/pilot-context.js'))?fs.readFileSync(path.join(root,'data/context-queue/pilot-context.js'),'utf8'):read(m[1]),ctx,{filename:m[1]});}
 const a=vm.runInContext('({exampleDictionary,exampleDisplayTokens,exampleCandidates,exampleGrammar,exampleSourceKey,exampleContextGloss,exampleKana,examples:URARA_EXAMPLES,translations:URARA_EXAMPLE_KO,context:URARA_EXAMPLE_CONTEXT,words:[...LOCAL_WORDS,...TRANSLATED_WORDS,...UNTRANSLATED_WORDS]})',ctx);
 const examples=new Map(),levels=new Map(),excluded=new Set();
 for(const list of Object.values(a.examples))for(const e of list)if(!examples.has(e.id))examples.set(e.id,e);
 for(const w of a.words){if(!/^N[1-5]$/.test(w.level))continue;for(const e of a.examples[w.sourceId||w.id]||[]){if(!levels.has(e.id))levels.set(e.id,new Set());levels.get(e.id).add(w.level);}}
 for(const name of ['example-boundary-gold','example-boundary-holdout','example-context-holdout'])for(const x of json(path.join(root,'tests/fixtures',name+'.json')).items)excluded.add(x.id);
 const ledgerPath=path.join(root,'data/context-decisions.json');
 const ledger=!campaignBaseline&&fs.existsSync(ledgerPath)?json(ledgerPath):{};
 return {a,examples,levels,excluded,idx:a.exampleDictionary(),ledger};
}
const targetKey=(id,start)=>id+':'+start;
const kana=/^[ぁ-ゖァ-ヺー]+$/u, hangul=/[가-힣]/u;
const riskBases=new Set('する やる なる ある いる 行く 来る くる いく かける 掛ける 付く つく 取る とる 入る 入れる 出る 出す 見る みる 聞く きく 通る 通う 切る 切れる 止める 止まる 上がる 上げる 下がる 下げる 落ちる 落とす 食う くう 合う あう 当たる 当てる 立つ たつ 経つ 乗る 乗せる 伸びる 引く ひく 打つ うつ 持つ もつ 使う つかう 渡す 過ぎる すぎる いい 良い よい 悪い まずい うまい 上手い きれい 面白い 大丈夫 結構 先 前 後 方 手 口 足 背 気 もの こと ところ つもり ほう よう くらい ほど なかなか まったく よく すぐ まだ もう'.split(' '));
const fixedGrammar=new Set('は が を に へ で と の も から まで より か ね よ や です だ ます た て'.split(' '));
function classify(a,t,idx){
 const m=a.exampleCandidates(t.surface,t.reading,idx),g=a.exampleGrammar(t.surface,t.reading),ko=m.filter(x=>x.w.lang!=='en');
 const unique=[...new Map(m.map(x=>[x.w.word+'\0'+x.w.reading+'\0'+x.w.meaning+'\0'+x.form,x])).values()];
 const bases=new Set(unique.map(x=>x.w.word+'\0'+a.exampleKana(x.w.reading)));
 const reasons=[];
 if(!m.length&&!g){
  // Unlinked spans may be malformed. Do not ask annotator to invent a word.
  return {route:'review',reasons:[kana.test(t.surface)&&t.surface.length<=2?'short-kana-unlinked':kana.test(t.surface)&&t.surface.length>=5?'long-kana-unlinked':'unlinked-span'],candidates:[]};
 }
 if(g&&fixedGrammar.has(t.surface))return {route:'skip',reasons:['basic-grammar'],candidates:[]};
 if(m.length&&!ko.length&&!g)reasons.push('english-only');
 if(bases.size>1)reasons.push('multiple-lemmas');
 if(ko.some(x=>riskBases.has(x.w.word))||riskBases.has(t.surface))reasons.push('context-sensitive-lexeme');
 if(ko.some(x=>/[·、,;／/]| 또는 | 혹은 /.test(x.w.meaning)))reasons.push('multiple-gloss-hint');
 if(m.some(x=>x.form&&/수동|가능|사역|수혜|구어|완료|희망|존경|겸양|이동·변화/.test(x.form)))reasons.push('complex-inflection');
 if(g&&m.length)reasons.push('grammar-lexeme-overlap');
 if(!reasons.length)return {route:'skip',reasons:['ordinary-candidate'],candidates:[]};
 // A comma or candidate count is only a prioritization heuristic, not ambiguity proof.
 const score=reasons.reduce((n,r)=>n+({'english-only':5,'multiple-lemmas':4,'context-sensitive-lexeme':4,'multiple-gloss-hint':1,'complex-inflection':3,'grammar-lexeme-overlap':3}[r]||0),0);
 return {route:'annotate',score,tier:score>=3?'priority':'secondary',reasons,candidates:unique.slice(0,8).map(x=>({base:x.w.word,reading:x.w.reading,meaning:x.w.meaning,lang:x.w.lang==='en'?'en':'ko',form:x.form||'',pos:x.w.pos||''})),candidateCount:unique.length,...(g?{grammar:g[1]}:{})};
}
function scan(db){
 const {a,examples,levels,excluded,idx,ledger}=db,rows=[],review=[],counts={sentences:0,wordTokens:0,holdoutSentences:0,holdoutTokens:0,existingContext:0,decided:0,ordinary:0,annotate:0,review:0},byLevel={},reasons={},tiers={priority:0,secondary:0};
 for(const e of [...examples.values()].sort((a,b)=>a.id-b.id)){
  const tokens=a.exampleDisplayTokens(e,idx,null);assert.ok(tokens,e.id);counts.sentences++;
  const lv=[...(levels.get(e.id)||[])].sort((a,b)=>Number(b[1])-Number(a[1])),primary=lv[0]||'unlinked';
  if(excluded.has(e.id))counts.holdoutSentences++;
  const stat=byLevel[primary]??={sentences:0,wordTokens:0,holdoutTokens:0,existingContext:0,decided:0,ordinary:0,annotate:0,review:0};stat.sentences++;
  const targets=[],reviewTargets=[],key=a.exampleSourceKey(e);
  for(const t of tokens){
   if(!t.word)continue;
   counts.wordTokens++;stat.wordTokens++;
   const start=t.units[0].start,end=start+t.surface.length;
   if(excluded.has(e.id)){counts.holdoutTokens++;stat.holdoutTokens++;continue;}
   if(a.exampleContextGloss(e,t)){counts.existingContext++;stat.existingContext++;continue;}
   const saved=ledger[targetKey(e.id,start)];
   if(saved&&saved.key===key&&saved.surface===t.surface&&['skip','review'].includes(saved.status)){counts.decided++;stat.decided++;continue;}
   const v=classify(a,t,idx);
   if(v.route==='skip'){counts.ordinary++;stat.ordinary++;continue;}
   counts[v.route]++;stat[v.route]++;for(const r of v.reasons)reasons[r]=(reasons[r]||0)+1;
   if(v.route==='annotate')tiers[v.tier]++;
   const target={start,end,surface:t.surface,reading:t.reading,...v};
   (v.route==='review'?reviewTargets:targets).push(target);
  }
  const sentence={id:e.id,key,levels:lv,primary,ja:e.ja,furigana:e.f||'',ko:a.translations[e.id]||e.ko||'',en:e.en||'',tokens:tokens.map(t=>({start:t.units[0].start,surface:t.surface,reading:t.reading,word:t.word}))};
  if(targets.length)rows.push({...sentence,targets});
  if(reviewTargets.length)review.push({...sentence,targets:reviewTargets});
 }
 assert.equal(counts.wordTokens,counts.holdoutTokens+counts.existingContext+counts.decided+counts.ordinary+counts.annotate+counts.review);
 return {rows,review,summary:{schema:1,counts,byLevel,reasons,tiers,annotationSentences:rows.length,reviewSentences:review.length,method:'heuristic routing; not verified semantic ambiguity or error counts. Primary level = easiest linked JLPT deck; distinct sentences counted once.'}};
}
function makeBatch(scan,level,maxSentences,maxTargets){
 const rows=scan.rows.filter(r=>r.primary===level&&r.targets.some(t=>t.tier==='priority')).map(r=>({...r,targets:r.targets.filter(t=>t.tier==='priority')})).sort((a,b)=>Math.max(...b.targets.map(t=>t.score))-Math.max(...a.targets.map(t=>t.score))||a.id-b.id);
 const sentences=[];let n=0;
 for(const row of rows){
  if(sentences.length>=maxSentences||n>=maxTargets)break;
  const targets=[...row.targets].sort((a,b)=>b.score-a.score||a.start-b.start).slice(0,maxTargets-n).sort((a,b)=>a.start-b.start);
  sentences.push({...row,targets});n+=targets.length;
 }
 const payload={schema:1,level,tier:'priority',sentences,targets:n};
 return {...payload,batchId:digest(payload)};
}
function validate(db,batch,result){
 const {a,examples,excluded,idx,ledger}=db;
 const {batchId,...payload}=batch;assert.equal(digest(payload),batchId,'batch checksum');
 assert.equal(batch.schema,1);assert.equal(result.schema,1);assert.equal(result.batchId,batchId,'result batchId');assert.ok(Array.isArray(result.decisions));
 const expected=new Map();
 for(const row of batch.sentences){
  const e=examples.get(row.id);assert.ok(e&&!excluded.has(row.id),'unknown or held-out sentence '+row.id);
  assert.equal(a.exampleSourceKey(e),row.key,'stale sentence '+row.id);assert.equal(e.ja,row.ja);assert.equal(e.f||'',row.furigana);assert.equal(a.translations[e.id]||e.ko||'',row.ko,'stale Korean translation');assert.equal(e.en||'',row.en,'stale English translation');
  const tokens=a.exampleDisplayTokens(e,idx,null);
  for(const t of row.targets){
   const k=targetKey(row.id,t.start),actual=tokens.find(x=>x.word&&x.units[0].start===t.start&&x.surface===t.surface&&x.reading===t.reading);
   assert.ok(actual&&!a.exampleContextGloss(e,actual),'stale or already annotated '+k);assert.equal(t.end,t.start+t.surface.length);
   assert.ok(!expected.has(k),'duplicate target '+k);assert.equal(classify(a,actual,idx).route,'annotate','target no longer eligible '+k);
   const saved=ledger[k];assert.ok(!saved||saved.key!==row.key||saved.surface!==t.surface,'already decided '+k);
   expected.set(k,{row,t});
  }
 }
 assert.equal(expected.size,batch.targets);assert.equal(result.decisions.length,expected.size,'every target needs exactly one decision');
 const next=JSON.parse(JSON.stringify(a.context)),nextLedger=JSON.parse(JSON.stringify(ledger)),stats={gloss:0,skip:0,review:0},seen=new Set();
 for(const d of result.decisions){
  const k=targetKey(d.id,d.start),ref=expected.get(k);assert.ok(ref&&!seen.has(k),'foreign or duplicate decision '+k);seen.add(k);
  const {row,t}=ref;assert.equal(d.id,row.id);assert.equal(d.start,t.start);assert.equal(d.key,row.key);assert.equal(d.surface,t.surface);assert.ok(Object.hasOwn(stats,d.status),'invalid status '+k);
  const fields=d.status==='gloss'?['id','key','start','surface','status','base','reading','gloss','note']:['id','key','start','surface','status','reason'];
  assert.deepEqual(Object.keys(d).sort(),fields.sort(),'unexpected/missing fields '+k);
  if(d.status==='gloss'){
   for(const field of ['base','reading','gloss','note'])assert.ok(typeof d[field]==='string'&&d[field].trim()===d[field]&&d[field].length>0&&d[field].length<=160&&!/[\r\n<>]/.test(d[field]),field+' '+k);
   assert.ok(kana.test(d.reading),'reading must be kana '+k);assert.ok(hangul.test(d.gloss)&&hangul.test(d.note),'Korean gloss and note required '+k);
   assert.ok(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(d.base),'Japanese lemma '+k);
   const entry=next[d.id]??=[row.key,[]];assert.equal(entry[0],row.key);assert.ok(!entry[1].some(x=>x[0]===d.start),'overlap existing gloss '+k);
   entry[1].push([d.start,d.surface,d.base,d.reading,d.gloss,d.note]);entry[1].sort((a,b)=>a[0]-b[0]);
  }else{
   assert.ok(typeof d.reason==='string'&&d.reason.trim()&&d.reason.length<=240&&hangul.test(d.reason),'Korean reason '+k);
   nextLedger[k]={key:row.key,surface:t.surface,status:d.status,reason:d.reason};
  }
  stats[d.status]++;
 }
 return {context:next,ledger:nextLedger,stats};
}
function write(f,x){fs.writeFileSync(f,JSON.stringify(x,null,2)+'\n');}
function main(){
 const [mode,...args]=process.argv.slice(2),db=load();
 if(mode==='export'){
  const [dir,level='N5',s='25',t='60']=args;assert.ok(dir&&/^N[1-5]$/.test(level));const maxSentences=Number(s),maxTargets=Number(t);assert.ok(Number.isInteger(maxSentences)&&maxSentences>0&&maxSentences<=100&&Number.isInteger(maxTargets)&&maxTargets>0&&maxTargets<=500);
  const report=scan(db),batch=makeBatch(report,level,maxSentences,maxTargets);fs.mkdirSync(dir,{recursive:true});write(path.join(dir,'summary.json'),report.summary);write(path.join(dir,'annotation-queue.json'),report.rows);write(path.join(dir,'boundary-review.json'),report.review);write(path.join(dir,'batch.json'),batch);
  console.log('CONTEXT_QUEUE_SUMMARY '+JSON.stringify(report.summary));console.log('CONTEXT_BATCH '+JSON.stringify(batch));
 }else if(mode==='validate'){
  const [batchFile,resultFile,out]=args;assert.ok(batchFile&&resultFile&&out);const result=validate(db,json(batchFile),json(resultFile));
  const resolved=path.resolve(out);assert.ok(resolved!==root&&!resolved.startsWith(root+path.sep),'staging directory must be outside repository');fs.mkdirSync(resolved,{recursive:true});const real=fs.realpathSync(resolved);assert.ok(real!==root&&!real.startsWith(root+path.sep),'staging path resolves inside repository');fs.writeFileSync(path.join(real,'example-context.js'),'// AI-authored contextual gloss drafts; see DATA-NOTICE.md.\nconst URARA_EXAMPLE_CONTEXT='+JSON.stringify(result.context)+';\n');write(path.join(real,'context-decisions.json'),result.ledger);write(path.join(real,'validation.json'),result.stats);
  console.log('CONTEXT_IMPORT_PREVIEW '+JSON.stringify(result.stats));
 }else throw Error('export <out> [N5..N1] [maxSentences] [maxTargets] | validate <batch.json> <result.json> <staging-dir>');
}
module.exports={load,scan,makeBatch,validate,classify};
if(require.main===module)main();
