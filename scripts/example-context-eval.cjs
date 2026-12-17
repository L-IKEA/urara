// Frozen contextual gloss evaluation: exact reference span plus displayed candidates.
// This is a lexical gloss proxy, not a human adjudication of sense correctness.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const docs=path.join(__dirname,'../docs'),read=f=>fs.readFileSync(path.join(docs,f),'utf8');
const fixture=require('../tests/fixtures/example-context-holdout.json');
const nodes=new Map(),node=id=>{if(!nodes.has(id))nodes.set(id,{innerHTML:'',hidden:true,style:{}});return nodes.get(id)};
const ctx=vm.createContext({document:{querySelector:node,querySelectorAll:()=>[],addEventListener:()=>{}},window:{addEventListener:()=>{}},navigator:{},location:{protocol:'file:'},localStorage:{getItem:()=>null,setItem:()=>{}},setTimeout:()=>0,clearTimeout:()=>{}});
for(const m of read('index.html').matchAll(/<script src="([^"]+)"/g))vm.runInContext(read(m[1]),ctx,{filename:m[1]});
const a=vm.runInContext('({exampleDisplayTokens,exampleDictionary,exampleCandidates,exampleGrammar,exampleContextGloss,examples:URARA_EXAMPLES})',ctx);
const examples=new Map(Object.values(a.examples).flat().map(e=>[e.id,e])),idx=a.exampleDictionary();
const totals={targets:0,exactSpan:0,topGloss:0,visibleGloss:0,anyGloss:0,missingSpan:0,missingCandidate:0,visibleWithoutExpected:0,expectedOnlyHidden:0},details=[];
assert.equal(fixture.items.length,32);assert.equal(new Set(fixture.items.map(x=>x.id)).size,32);
for(const row of fixture.items){
 const e=examples.get(row.id);assert.ok(e,row.id);assert.equal(e.ja.slice(row.start,row.end),row.surface);
 const tokens=a.exampleDisplayTokens(e,idx,null);assert.ok(tokens,e.ja);let off=0,t;
 for(const token of tokens){if(off===row.start&&off+token.surface.length===row.end)t=token;off+=token.surface.length;}
 const re=new RegExp(row.pattern,'u'),matches=t?a.exampleCandidates(t.surface,t.reading,idx):[],grammar=t?a.exampleGrammar(t.surface,t.reading):null;
 const context=t?a.exampleContextGloss(e,t):null;
 const candidates=[...(context?[{word:context.base,meaning:context.gloss,ko:true}]:[]),...(grammar?[{word:'(grammar)',meaning:grammar[1],ko:true}]:[]),...matches.map(x=>({word:x.w.word,reading:x.w.reading,meaning:x.w.meaning,ko:x.w.lang!=='en'}))];
 const visible=candidates.slice(0,(grammar?9:8)+(context?1:0)),good=x=>x?.ko&&re.test(x.meaning);
 const top=!!good(visible[0]),shown=visible.some(good),any=candidates.some(good);
 totals.targets++;totals.exactSpan+=Number(!!t);totals.topGloss+=Number(top);totals.visibleGloss+=Number(shown);totals.anyGloss+=Number(any);
 if(!t)totals.missingSpan++;else if(!visible.length)totals.missingCandidate++;else if(!shown){if(any)totals.expectedOnlyHidden++;else totals.visibleWithoutExpected++;}
 details.push({id:row.id,ja:e.ja,surface:row.surface,gloss:row.gloss,exactSpan:!!t,top,shown,any,visible:visible.map(x=>({word:x.word,meaning:x.meaning})),...(!t?{tokens:tokens.map(t=>t.surface)}:{})});
}
console.log('CONTEXT_EVAL '+JSON.stringify({totals,details}));
