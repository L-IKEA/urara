// Evaluate frozen reference boundaries; never used by the generator.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const docs=path.join(__dirname,'../docs'),read=f=>fs.readFileSync(path.join(docs,f),'utf8');
const original=require('../tests/fixtures/example-boundary-gold.json'),holdout=require('../tests/fixtures/example-boundary-holdout.json');
const fixture={items:[...original.items,...holdout.items]};const held=new Set(holdout.items.map(x=>x.id));
const nodes=new Map(),node=id=>{if(!nodes.has(id))nodes.set(id,{innerHTML:'',hidden:true,style:{}});return nodes.get(id)};
const ctx=vm.createContext({document:{querySelector:node,querySelectorAll:()=>[],addEventListener:()=>{}},window:{addEventListener:()=>{}},navigator:{},location:{protocol:'file:'},localStorage:{getItem:()=>null,setItem:()=>{}},setTimeout:()=>0,clearTimeout:()=>{}});
for(const m of read('index.html').matchAll(/<script src="([^"]+)"/g))vm.runInContext(read(m[1]),ctx,{filename:m[1]});
const a=vm.runInContext('({examplePrecomputedTokens,examples:URARA_EXAMPLES,segments:URARA_EXAMPLE_SEGMENTS})',ctx);
const examples=new Map(Object.values(a.examples).flat().map(e=>[e.id,e]));
const boundaries=ts=>{let n=0;return new Set(ts.slice(0,-1).map(t=>n+=t.length));};
const make=()=>({sentences:0,exact:0,tp:0,predicted:0,reference:0});
const totals={all:make(),N5:make(),N4:make(),original:make(),holdout:make()},errors=[];
assert.equal(fixture.items.length,200);assert.equal(new Set(fixture.items.map(x=>x.id)).size,200);
for(const row of fixture.items){
 const e=examples.get(row.id);assert.ok(e,row.id);assert.equal(row.tokens.join(''),e.ja);
 const actual=a.examplePrecomputedTokens(e,a.segments[e.id]);assert.ok(actual,e.ja);
 const pred=actual.map(t=>t.surface),p=boundaries(pred),g=boundaries(row.tokens),tp=[...p].filter(x=>g.has(x)).length,exact=tp===p.size&&tp===g.size;
 for(const x of [totals.all,totals[row.level],held.has(row.id)?totals.holdout:totals.original]){x.sentences++;x.exact+=Number(exact);x.tp+=tp;x.predicted+=p.size;x.reference+=g.size;}
 if(!exact)errors.push({id:row.id,level:row.level,ja:e.ja,expected:row.tokens,actual:pred});
}
for(const t of Object.values(totals)){t.precision=t.tp/t.predicted;t.recall=t.tp/t.reference;t.f1=2*t.tp/(t.predicted+t.reference);t.exactRate=t.exact/t.sentences;}
console.log('BOUNDARY_EVAL '+JSON.stringify({totals,errors}));
