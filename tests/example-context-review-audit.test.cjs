'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),{triage}=require('../scripts/example-context-review-audit.cjs');
const gloss=(base,reading)=>({status:'gloss',base,reading,gloss:'뜻',note:'문맥 설명',reason:'문맥 근거'});
test('neighboring lexical scope cannot be silently attached to negative fragment',()=>{
 const x={ja:'このメッセージは意味をなさない。',surface:'ない',start:13,tokenReading:'ない',candidates:[]};
 x.start=x.ja.indexOf(x.surface);
 const f=triage(x,gloss('意味をなす','いみをなす'));
 assert.ok(f.includes('lemma_kanji_in_neighbor'));assert.ok(f.includes('short_fragment_long_lemma'));assert.ok(f.includes('reading_initial_disagreement'));
});
test('normal inflection is not automatically rejected',()=>{
 const x={ja:'先生にほめられて勉強した。',surface:'ほめられて',start:3,tokenReading:'ほめられて',candidates:[]};
 assert.deepEqual(triage(x,gloss('褒める','ほめる')),[]);
});
test('skip without Korean candidate is flagged, Korean candidate is not',()=>{
 const x={candidates:[{lang:'en',meaning:'go'}]};
 assert.deepEqual(triage(x,{status:'skip'}),['skip_without_korean_candidate']);
 assert.deepEqual(triage({candidates:[{lang:'ko',meaning:'가다'}]},{status:'skip'}),[]);
});
test('boundary and defer stay separate',()=>{assert.deepEqual(triage({}, {status:'boundary'}),[]);assert.deepEqual(triage({}, {status:'defer'}),[]);});
test('conflicting kanji or candidate reading is flagged',()=>{
 const x={ja:'芸術家',surface:'家',start:2,tokenReading:'いえ',candidates:[{base:'家',reading:'いえ'}]};
 const f=triage(x,gloss('家','か'));
 assert.ok(f.includes('same_lemma_different_candidate_reading'));assert.ok(f.includes('reading_initial_disagreement'));
});
