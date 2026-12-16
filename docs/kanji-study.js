'use strict';
// Browse-only phase 1. No changes to vocabulary IDs, storage schema or review records.
let kanjiLevel='ALL',kanjiQuery='',kanjiSelected=null,kanjiWordId=null,kanjiPage=0,kanjiReadingVisible=true,kanjiCatalogPage=0;
const KANJI_CATALOG_SIZE=48;
const kanjiByChar=new Map(URARA_KANJI.map(k=>[k.char,k]));
let kanjiSearchIndex=null,kanjiFilterMemo=null,kanjiDeckMemo=null;
const kanjiNorm=s=>String(s??'').normalize('NFKC').replace(/[\u30a1-\u30f6]/g,c=>String.fromCharCode(c.charCodeAt(0)-96)).toLowerCase();
const kanjiKunLabel=s=>s.replace(/^([^.]*)\.(.*)$/,'$1($2)');
// Normalize once, retaining field boundaries and the original result order.
function kanjiFilter(){
  const q=kanjiNorm(kanjiQuery.trim());
  if(kanjiFilterMemo?.q===q&&kanjiFilterMemo.level===kanjiLevel)return kanjiFilterMemo.list;
  if(q&&!kanjiSearchIndex)kanjiSearchIndex=URARA_KANJI.map(k=>({k,fields:[k.char,k.korean,k.meaning,...k.on,...k.kun,...k.kun.map(r=>r.replace('.','')),...k.examples.flatMap(e=>[e.word,e.reading,e.meaning])].map(kanjiNorm)}));
  const inLevel=k=>kanjiLevel==='ALL'||k.level===kanjiLevel;
  const list=q?kanjiSearchIndex.filter(({k,fields})=>inLevel(k)&&fields.some(v=>v.includes(q))).map(({k})=>k):URARA_KANJI.filter(inLevel);
  kanjiFilterMemo={q,level:kanjiLevel,list};return list;
}
function kanjiSwitch(active){return '<div class="kanji-switch" aria-label="도감 종류"><button class="'+(active==='words'?'':'out')+'" data-action="words" aria-pressed="'+(active==='words')+'">어휘 도감</button><button class="'+(active==='kanji'?'':'out')+'" data-kanji-action="catalog" aria-pressed="'+(active==='kanji')+'">한자 도감</button></div>'}
function kanjiHome(){return '<section class="panel kanji-home"><div><small>漢字 STUDY</small><h3>한자 하나, 여러 단어</h3><p>음독·훈독과 활용 어휘를 함께 익혀요.</p></div><button class="alt" data-kanji-action="catalog">한자 도감</button></section>'}
function kanjiPager(pages){
  return pages>1?'<div class="row kanji-pager"><button class="alt" data-kanji-action="catalog-prev" '+(kanjiCatalogPage===0?'disabled':'')+'>이전</button><small aria-live="polite">'+(kanjiCatalogPage+1)+' / '+pages+' 페이지</small><button class="alt" data-kanji-action="catalog-next" '+(kanjiCatalogPage>=pages-1?'disabled':'')+'>다음</button></div>':'';
}
function kanjiGrid(){
  const list=kanjiFilter(),pages=Math.max(1,Math.ceil(list.length/KANJI_CATALOG_SIZE));
  kanjiCatalogPage=Math.max(0,Math.min(kanjiCatalogPage,pages-1));
  const offset=kanjiCatalogPage*KANJI_CATALOG_SIZE,page=list.slice(offset,offset+KANJI_CATALOG_SIZE);
  return '<p class="muted" aria-live="polite">등록 한자 '+list.length+'개 · 학습용 추정 급수'+(list.length?' · '+(offset+1)+'–'+(offset+page.length)+'번째':'')+'</p>'+(list.length?kanjiPager(pages)+'<div class="kanji-grid">'+page.map(k=>'<button class="kanji-tile out" data-kanji-action="detail" data-kanji-char="'+esc(k.char)+'"><b lang="ja">'+esc(k.char)+'</b><small>'+esc(k.korean)+'</small><small>'+k.level+'</small></button>').join('')+'</div>'+kanjiPager(pages):'<section class="panel"><p>검색 결과가 없습니다. 급수나 검색어를 바꿔 보세요.</p></section>');
}
function kanjiRefreshGrid(scroll=false){
  const grid=$('#kanjiGrid');grid.innerHTML=kanjiGrid();if(scroll)grid.scrollIntoView?.({block:'start'});
}
function kanjiCatalog(){return '<h2>도감</h2>'+kanjiSwitch('kanji')+'<section class="panel"><h3>한자 집중 학습</h3><p class="muted">한자 하나에서 읽기와 여러 단어로 확장해요.</p><label for="kanjiSearch">한자·한국어 뜻·일본어 읽기 검색</label><input type="search" id="kanjiSearch" placeholder="예: 早, 조, そう" value="'+esc(kanjiQuery)+'"><div class="chips">'+['ALL',...levels].map(l=>'<button class="'+(l===kanjiLevel?'active':'')+'" data-kanji-action="level" data-kanji-level="'+l+'" aria-pressed="'+(l===kanjiLevel)+'">'+(l==='ALL'?'전체':l)+'</button>').join('')+'</div><div id="kanjiGrid">'+kanjiGrid()+'</div></section><p class="notice">현재 '+URARA_KANJI.length+'자 우선 등록. 급수는 비공식 학습 분류이며 전체 JLPT 한자 목록이 아닙니다. 읽기는 대표적인 용법 중심입니다.</p>'}
const kanjiWordKey=w=>w.word+'|'+kanjiNorm(w.reading);
const kanjiExampleCount=w=>(URARA_EXAMPLES[w.sourceId||w.id]||[]).length;
function kanjiBuildDeckIndex(deck){
  const lookup=new Map(),byChar=new Map(),byId=new Map();
  for(const w of deck){
    const key=kanjiWordKey(w),prev=lookup.get(key);
    if(!prev||(!kanjiExampleCount(prev)&&kanjiExampleCount(w)))lookup.set(key,w);
    if(!byId.has(w.id))byId.set(w.id,w);
  }
  for(const w of lookup.values())for(const c of new Set(w.word))if(kanjiByChar.has(c)){
    if(!byChar.has(c))byChar.set(c,[]);byChar.get(c).push(w);
  }
  return {deck,lookup,byChar,byId,links:new Map()};
}
// Runtime imports append cards; backup restore replaces the array. English toggle changes the active deck.
function kanjiDeckIndex(){
  if(!kanjiDeckMemo||kanjiDeckMemo.custom!==state.custom||kanjiDeckMemo.length!==state.custom.length||kanjiDeckMemo.english!==state.english){
    kanjiDeckMemo={custom:state.custom,length:state.custom.length,english:state.english,index:kanjiBuildDeckIndex(all())};
  }
  return kanjiDeckMemo.index;
}
function kanjiWordLinks(k,deck){
  const index=deck===undefined?kanjiDeckIndex():kanjiBuildDeckIndex(deck);
  if(index.links.has(k))return index.links.get(k);
  const curated=k.examples.map(e=>({...e,card:index.lookup.get(kanjiWordKey(e))||null}));
  const shown=new Set(curated.map(kanjiWordKey));
  const extra=(index.byChar.get(k.char)||[]).filter(w=>!shown.has(kanjiWordKey(w)));
  extra.sort((a,b)=>levels.indexOf(a.level)-levels.indexOf(b.level)||a.word.localeCompare(b.word,'ja'));
  const result={curated,extra};index.links.set(k,result);return result;
}
function kanjiExampleCard(id,char){
  if(!id)return null;const index=kanjiDeckIndex(),w=index.byId.get(id);
  return w?.word.includes(char)?w:index.deck.find(x=>x.id===id&&x.word.includes(char))||null;
}
function kanjiWordRow(e,card){const curated=Boolean(e.type&&e.key),meaning=curated?e.meaning:(card?card.meaning:e.meaning);return '<div class="kanji-word"><div class="kanji-word-text"><b lang="ja">'+esc(e.word)+'</b>'+(kanjiReadingVisible?'<span class="kanji-word-reading" lang="ja">'+esc(e.reading)+'</span>':'')+'<p>'+(!curated&&card?.lang==='en'?'[영어] ':'')+esc(meaning)+'</p><small>'+(card?esc(card.level)+' · 기존 어휘'+(curated&&card.lang==='en'?' (영어 원본)':''):'보충 어휘 · 별도 뜻 초안')+'</small></div><div class="kanji-word-actions"><button class="alt" data-kanji-action="speak" data-kanji-text="'+esc(e.reading)+'" aria-label="'+esc(e.word)+' 읽기 듣기">▶ 듣기</button>'+(card?'<button class="out" data-kanji-action="example" data-kanji-id="'+esc(card.id)+'">예문 '+kanjiExampleCount(card)+'개</button>':'<small>연결 예문 없음</small>')+'</div></div>'}
function kanjiGroup(k,type,curated){
  const readings=type==='o'?k.on:k.kun;const keys=[...new Set(readings.map(r=>r.split('.')[0]))];
  return '<section class="panel kanji-group '+(type==='o'?'kanji-on':'kanji-kun')+'"><h3>'+(type==='o'?'音読み · 음독':'訓読み · 훈독')+'</h3>'+(keys.length?keys.map(key=>{const forms=readings.filter(r=>r.split('.')[0]===key);const words=curated.filter(e=>e.type===type&&e.key===key);return '<div class="kanji-reading-group"><div class="row"><b lang="ja">'+esc(forms.map(kanjiKunLabel).join('、'))+'</b><button class="alt" data-kanji-action="speak" data-kanji-text="'+esc(forms[0].replace('.',''))+'" aria-label="읽기 듣기">▶</button></div>'+(words.length?words.map(e=>kanjiWordRow(e,e.card)).join(''):'<p class="muted">대표 활용 어휘 검수 전</p>')+'</div>'}).join(''):'<p class="muted">이 학습 데이터에는 대표 '+(type==='o'?'음독':'훈독')+'이 등록되어 있지 않습니다.</p>')+'</section>';
}
function kanjiDetailView(){
  const k=kanjiByChar.get(kanjiSelected);if(!k)return kanjiCatalog();
  const {curated,extra}=kanjiWordLinks(k);
  const pages=Math.max(1,Math.ceil(extra.length/12));kanjiPage=Math.min(Math.max(0,kanjiPage),pages-1);
  const w=kanjiExampleCard(kanjiWordId,k.char);
  return '<div class="row"><button class="alt" data-kanji-action="catalog">← 한자 도감</button><small>'+k.level+' · 추정 급수</small></div><section class="panel kanji-hero"><div class="kanji-glyph" lang="ja">'+esc(k.char)+'</div><div><small>한국 한자음·훈</small><h2>'+esc(k.korean)+'</h2><p>'+esc(k.meaning)+'</p></div></section><div class="row kanji-controls"><small>읽기별 대표 활용 어휘</small><button class="alt" data-kanji-action="reading" aria-pressed="'+kanjiReadingVisible+'">단어 읽기 '+(kanjiReadingVisible?'ON':'OFF')+'</button></div>'+kanjiGroup(k,'o',curated)+kanjiGroup(k,'k',curated)+'<section class="panel"><h3>관련 어휘 · 기타 / 미분류</h3><p class="notice">이 한자가 포함된 기존 어휘입니다. 음독·훈독을 임의로 추정하지 않습니다. 복합어·특수 읽기 등이 포함됩니다.</p>'+ (extra.length?extra.slice(kanjiPage*12,(kanjiPage+1)*12).map(w=>kanjiWordRow(w,w)).join(''):'<p class="muted">추가 연결 어휘가 없습니다.</p>')+(pages>1?'<div class="row"><button class="alt" data-kanji-action="prev" '+(kanjiPage===0?'disabled':'')+'>이전</button><small>'+(kanjiPage+1)+' / '+pages+'</small><button class="alt" data-kanji-action="next" '+(kanjiPage>=pages-1?'disabled':'')+'>다음</button></div>':'')+'</section>'+(w?'<section id="kanjiExample"><div class="row"><h3 lang="ja">'+esc(w.word)+' 활용 예문</h3><button class="alt" data-kanji-action="close-example">닫기</button></div>'+examplesPanel(w)+'</section>':'<p class="notice">관련 어휘의 예문 버튼을 누르면 기존 일본어 예문, 한국어 번역(있는 경우), 후리가나와 문장 TTS를 열 수 있습니다.</p>')+'<p class="notice">읽기 및 뜻은 학습용 대표 정보이며 완전한 사전이 아닙니다. 실제 단어에서 음의 변화가 생길 수 있습니다.</p>';
}
function kanjiAction(el){
  const a=el.dataset.kanjiAction;if(!a)return false;
  switch(a){
    case 'catalog':kanjiWordId=null;goto('kanji');break;
    case 'level':if(['ALL',...levels].includes(el.dataset.kanjiLevel)){kanjiLevel=el.dataset.kanjiLevel;kanjiCatalogPage=0;render()}break;
    case 'detail':if(kanjiByChar.has(el.dataset.kanjiChar)){kanjiSelected=el.dataset.kanjiChar;kanjiWordId=null;kanjiPage=0;goto('kanjiDetail')}break;
    case 'speak':if(el.dataset.kanjiText)speak({reading:el.dataset.kanjiText});break;
    case 'reading':kanjiReadingVisible=!kanjiReadingVisible;render();break;
    case 'example':if(kanjiExampleCard(el.dataset.kanjiId,kanjiSelected)){kanjiWordId=el.dataset.kanjiId;render();$('#kanjiExample')?.scrollIntoView?.({block:'start',behavior:'smooth'})}break;
    case 'close-example':kanjiWordId=null;render();break;
    case 'catalog-prev':kanjiCatalogPage=Math.max(0,kanjiCatalogPage-1);kanjiRefreshGrid(true);break;
    case 'catalog-next':kanjiCatalogPage++;kanjiRefreshGrid(true);break;
    case 'prev':kanjiPage=Math.max(0,kanjiPage-1);render();break;
    case 'next':kanjiPage++;render();break;
  }return true;
}
