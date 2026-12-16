// Build-time morphology pilot. No browser dependency or live network requests.
// Run: node scripts/example-morphology-pilot.cjs /absolute/path/to/node_modules/kuromoji /output.json
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),zlib=require('node:zlib');
const {performance}=require('node:perf_hooks');
const docs=path.join(__dirname,'../docs'),read=f=>fs.readFileSync(path.join(docs,f),'utf8');
const packageDir=process.argv[2],output=process.argv[3];
if(!packageDir||!output)throw Error('Pass kuromoji package directory and output JSON path');
const kuromoji=require(path.resolve(packageDir)),version=require(path.resolve(packageDir,'package.json')).version;
assert.equal(version,'0.1.2');
const nodes=new Map(),node=k=>{if(!nodes.has(k))nodes.set(k,{innerHTML:'',hidden:true,style:{}});return nodes.get(k)};
const ctx=vm.createContext({document:{querySelector:node,querySelectorAll:()=>[],addEventListener:()=>{}},window:{addEventListener:()=>{}},navigator:{},location:{protocol:'file:'},localStorage:{getItem:()=>null,setItem:()=>{}},setTimeout:()=>0,clearTimeout:()=>{}});
for(const m of read('index.html').matchAll(/<script src="([^"]+)"/g))vm.runInContext(read(m[1]),ctx,{filename:m[1]});
const api=vm.runInContext('({exampleDictionary,exampleTokens,exampleUnits,exampleTokenReading,exampleCandidates,exampleGrammar,exampleKana,examples:URARA_EXAMPLES})',ctx);
const index=api.exampleDictionary(),seg=new Intl.Segmenter('ja',{granularity:'word'}),unique=new Map();
for(const list of Object.values(api.examples))for(const e of list)if(!unique.has(e.id))unique.set(e.id,e);
assert.equal(unique.size,12613);
const norm=s=>api.exampleKana(String(s||'').normalize('NFKC'));
const lexical=s=>/[\p{L}\p{N}]/u.test(s);
const isKo=x=>x.w.lang!=='en';
const posOK=(pos,w)=>{const p=String(w.pos||'').split(';').map(x=>x.trim());
 return pos==='動詞'?p.some(x=>/^v(?:1|5|k|s|z)/.test(x)):pos==='形容詞'?p.some(x=>/^adj-i/.test(x)):pos==='名詞'?p.some(x=>/^(n(?:-|$)|adj-na|pn|num)/.test(x)):pos==='副詞'?p.includes('adv'):false};
const summarize=(matches,grammar)=>({any:!!(matches.length||grammar),ko:!!(grammar||matches.some(isKo))});
function analyze(e,tokenizer){
 const units=api.exampleUnits(e),boundaries=new Set([0,...units.map(u=>u.end)]);
 const baseline=api.exampleTokens(e,index,seg),morph=tokenizer.tokenize(e.ja);
 assert.equal(baseline.map(t=>t.surface).join(''),e.ja);
 assert.equal(morph.map(t=>t.surface_form).join(''),e.ja);
 const mask=new Uint8Array(e.ja.length),koMask=new Uint8Array(e.ja.length),eligible=new Uint8Array(e.ja.length);
 let off=0;
 for(const t of baseline){
  const end=off+t.surface.length;
  if(t.word){eligible.fill(1,off,end);const s=summarize(api.exampleCandidates(t.surface,t.reading,index),api.exampleGrammar(t.surface,t.reading));if(s.any)mask.fill(1,off,end);if(s.ko)koMask.fill(1,off,end);}
  off=end;
 }
 const rows=[],extra=[],hybrid=mask.slice(),hybridKo=koMask.slice();let cursor=0,conflicts=0,crossed=0,lemmaFallback=0;
 for(const t of morph){
  const surface=t.surface_form,start=cursor,end=start+surface.length;cursor=end;
  if(!lexical(surface))continue;
  if(!boundaries.has(start)||!boundaries.has(end)){crossed++;continue;}
  const us=units.filter(u=>u.start>=start&&u.end<=end),sourceReading=api.exampleTokenReading(us);
  const engineReading=t.reading&&t.reading!=='*'?norm(t.reading):'';
  const conflict=sourceReading&&engineReading&&norm(sourceReading)!==engineReading&&!['は','を','へ'].includes(surface);
  if(conflict){conflicts++;continue;}
  const reading=sourceReading||engineReading,grammar=api.exampleGrammar(surface,reading);
  let matches=api.exampleCandidates(surface,reading,index).filter(x=>!x.form||x.form!=='연용형'),method='surface';
  const base=t.basic_form;
  // Only allow analyzer lemmas from known inflecting POS, unique dictionary reading.
  // No analyzer reading is reinterpreted as the lemma reading.
  if(!matches.length&&t.word_type==='KNOWN'&&base&&base!=='*'&&base!==surface&&['動詞','形容詞'].includes(t.pos)){
   const all=(index.get(base)||[]).filter(x=>!x.form&&posOK(t.pos,x.w));
   if(all.length&&new Set(all.map(x=>norm(x.w.reading))).size===1){matches=all;method='lemma';lemmaFallback++;}
  }
  const s=summarize(matches,grammar);if(!s.any)continue;
  let gain=0,koGain=0,existing=0;
  for(let i=start;i<end;i++)if(eligible[i]){if(!mask[i])gain++;else existing++;if(s.ko&&!koMask[i])koGain++;}
  rows.push({start,end,any:s.any,ko:s.ko});
  // Only add a separate hint over entirely unmatched characters. Never replace existing
  // known spans, never add a partial token that crosses a baseline known span.
  if(gain>0&&!existing&&Array.from(eligible.slice(start,end)).every(Boolean)){
   hybrid.fill(1,start,end);if(s.ko)hybridKo.fill(1,start,end);
   extra.push({start,end,surface,reading,base:base&&base!=='*'?base:surface,pos:t.pos,method,ko:s.ko});
  }
 }

 // Second pass: form learner-sized groups using analyzer boundaries, but accept only
 // Korean candidates already present in Urara. Export offsets + source text, not IPADIC readings/lemmas.
 const offsets=[];let mpos=0;
 for(const t of morph){offsets.push({t,start:mpos,end:mpos+t.surface_form.length});mpos+=t.surface_form.length;}
 const grouped=[],groupMask=mask.slice(),groupKo=koMask.slice();
 for(let i=0;i<offsets.length;i++){
  const first=offsets[i];if(!boundaries.has(first.start)||!lexical(first.t.surface_form))continue;
  let best=null;
  for(let j=i;j<Math.min(i+8,offsets.length);j++){
   const last=offsets[j],start=first.start,end=last.end,surface=e.ja.slice(start,end);
   if(!lexical(last.t.surface_form)||end-start>24||!Array.from(eligible.slice(start,end)).every(Boolean)||Array.from(mask.slice(start,end)).some(Boolean))break;
   if(!boundaries.has(end))continue;
   const us=units.filter(u=>u.start>=start&&u.end<=end),reading=api.exampleTokenReading(us);
   const parts=offsets.slice(i,j+1);
   // Validate each available source reading against the engine; never cross ruby.
   if(parts.some(({t,start:a,end:b})=>{
    if(!boundaries.has(a)||!boundaries.has(b))return false;
    const r=api.exampleTokenReading(units.filter(u=>u.start>=a&&u.end<=b));
    return r&&t.reading&&t.reading!=='*'&&norm(r)!==norm(t.reading)&&!['は','を','へ'].includes(t.surface_form);
   }))continue;
   // Single analyzer stems/auxiliaries are not publishable learner units.
   const pos=first.t.pos,standalone=j===i;
   if(standalone&&(['助動詞','助詞','接頭詞','記号'].includes(pos)||first.t.pos_detail_1==='非自立'||first.t.pos_detail_1==='接尾'||first.t.conjugated_form?.includes('連用')))continue;
   if(standalone&&surface.length===1&&!/[\p{Script=Han}]/u.test(surface))continue;
   if(/^[一二三四五六七八九十百千万億兆零〇]+$/.test(surface))continue;
   if(e.ja.slice(end,end+surface.length)===surface||e.ja.slice(Math.max(0,start-surface.length),start)===surface)continue;
   const matches=api.exampleCandidates(surface,reading,index).filter(x=>x.w.lang!=='en'&&x.form!=='연용형');
   if(!matches.length)continue;
   // Without source ruby, require an unambiguous local surface reading and agreement
   // with the concatenated analyzer reading whenever all readings exist.
   const engine=parts.every(p=>p.t.reading&&p.t.reading!=='*')?parts.map(p=>norm(p.t.reading)).join(''):'';
   if(!reading&&(new Set(matches.map(x=>norm(x.reading))).size!==1||!engine||!matches.some(x=>norm(x.reading)===engine)))continue;
   if(reading&&engine&&norm(reading)!==engine)continue;
   best={start,end,surface,j};
  }
  if(best){grouped.push([best.start,best.end,best.surface]);groupMask.fill(1,best.start,best.end);groupKo.fill(1,best.start,best.end);i=best.j;}
 }

 const morphMask=new Uint8Array(e.ja.length),morphKo=new Uint8Array(e.ja.length);
 for(const r of rows){morphMask.fill(1,r.start,r.end);if(r.ko)morphKo.fill(1,r.start,r.end);}
 const count=a=>a.reduce((n,v,i)=>n+(eligible[i]&&v?1:0),0);
 return {eligible:count(eligible),baseline:count(mask),baselineKo:count(koMask),morph:count(morphMask),morphKo:count(morphKo),hybrid:count(hybrid),hybridKo:count(hybridKo),conflicts,crossed,lemmaFallback,extra,grouped,groupedChars:count(groupMask),groupedKo:count(groupKo)};
}
async function main(){
 const dic=path.resolve(packageDir,'dict'),dictBytes=fs.readdirSync(dic).reduce((n,f)=>n+fs.statSync(path.join(dic,f)).size,0);
 let now=performance.now();const tokenizer=await new Promise((resolve,reject)=>kuromoji.builder({dicPath:dic}).build((err,t)=>err?reject(err):resolve(t)));
 const initMs=Math.round(performance.now()-now);now=performance.now();
 const stats={sentences:0,eligible:0,baseline:0,baselineKo:0,morph:0,morphKo:0,hybrid:0,hybridKo:0,conflicts:0,crossed:0,lemmaFallback:0,extraSpans:0,improvedSentences:0,sourceFailures:0,groupedChars:0,groupedKo:0,groupedSpans:0,groupedSentences:0};
 const data={},samples=[],groups={},groupSamples=[];
 for(const e of unique.values()){
  let a;try{a=analyze(e,tokenizer)}catch(err){stats.sourceFailures++;if(stats.sourceFailures<=3)console.log('MORPH_SOURCE_FAILURE '+JSON.stringify({id:e.id,error:String(err)}));continue;}
  stats.sentences++;for(const k of ['eligible','baseline','baselineKo','morph','morphKo','hybrid','hybridKo','conflicts','crossed','lemmaFallback','groupedChars','groupedKo'])stats[k]+=a[k];
  if(a.grouped.length){groups[e.id]=a.grouped;stats.groupedSpans+=a.grouped.length;stats.groupedSentences++;if(groupSamples.length<20)groupSamples.push({ja:e.ja,groups:a.grouped});}
  if(a.extra.length){stats.extraSpans+=a.extra.length;stats.improvedSentences++;data[e.id]=a.extra;if(samples.length<12)samples.push({ja:e.ja,extra:a.extra});}
 }
 const json=JSON.stringify({schema:1,analyzer:'kuromoji@'+version,entries:data});
 fs.mkdirSync(path.dirname(path.resolve(output)),{recursive:true});fs.writeFileSync(output,json);
 const groupJson=JSON.stringify(groups);fs.writeFileSync(output+'.grouped.json',groupJson);for(const [i,part] of Object.entries(Object.entries(groups).reduce((a,x,i)=>{if(i%40===0)a.push([]);a.at(-1).push(x);return a},[])))console.log('MORPH_GROUP_DATA '+i+' '+JSON.stringify(part));
 const report={...stats,groupBytes:Buffer.byteLength(groupJson),groupGzipBytes:zlib.gzipSync(groupJson).length,groupSamples,initMs,analysisMs:Math.round(performance.now()-now),dictionaryBytes:dictBytes,overlayBytes:Buffer.byteLength(json),overlayGzipBytes:zlib.gzipSync(json).length,samples};
 console.log('MORPH_PILOT '+JSON.stringify(report));fs.writeFileSync(output+'.report.json',JSON.stringify(report,null,2));
 assert.equal(stats.sourceFailures,0);assert.equal(stats.sentences,12613);assert.equal(stats.eligible,200908);assert.equal(stats.baseline,174579);assert.equal(stats.baselineKo,160652);assert.ok(stats.hybrid>=stats.baseline&&stats.hybridKo>=stats.baselineKo);
}
main().catch(e=>{console.error(e);process.exitCode=1});
