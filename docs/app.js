'use strict';
const $=s=>document.querySelector(s), DAY=86400000, KEY='urara-v1', levels=['N5','N4','N3','N2','N1'], modes={kanji:'한자 → 뜻',reading:'한자 → 발음',kana:'히라가나 → 뜻',audio:'소리 → 뜻',quiz:'객관식 · 뜻'};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dayKey=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const defaults=()=>({version:1,goal:20,level:'N5',fur:false,records:{},daily:{},custom:[],english:false,ttsRate:.85,exampleFur:true,exampleMeaning:true});
function load(){try{return validate(JSON.parse(localStorage.getItem(KEY)||localStorage.getItem('kotoba-v1')))}catch{return defaults()}}
function validate(o){if(!o||o.version!==1)throw Error('지원하지 않는 백업 형식');const d=defaults();d.goal=Number.isInteger(o.goal)&&o.goal>=5&&o.goal<=100?o.goal:20;d.level=levels.includes(o.level)?o.level:'N5';d.fur=!!o.fur;d.english=!!o.english;d.ttsRate=[.65,.85,1,1.15].includes(o.ttsRate)?o.ttsRate:.85;d.exampleFur=o.exampleFur!==false;d.exampleMeaning=o.exampleMeaning!==false;d.custom=Array.isArray(o.custom)?o.custom.filter(w=>w&&typeof w.id==='string'&&w.id.startsWith('custom-')&&levels.includes(w.level)&&['word','reading','meaning'].every(k=>typeof w[k]==='string'&&w[k].trim())).slice(0,20000):[];for(const [k,v] of Object.entries(o.records||{})){if(v&&['due','interval','count','good','last'].every(a=>Number.isFinite(v[a]))&&v.count>=0&&v.good>=0&&v.good<=v.count&&v.interval>=0)d.records[k]={due:v.due,interval:v.interval,count:v.count,good:v.good,last:v.last};}for(const [k,v] of Object.entries(o.daily||{})){if(/^\d{4}-\d{2}-\d{2}$/.test(k)&&Number.isInteger(v)&&v>=0)d.daily[k]=v;}return d}
let state=load(), tab='home', filter='ALL', query='', wordPage=0, detailId=null, study=null, setupMode='kanji', setupLevel=state.level, setupCount=20, setupSource='mixed', toastTimer;
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));return true}catch{toast('기기 저장 실패: 백업을 내보내 주세요.');return false}}
function toast(t){const el=$('#toast');el.textContent=t;el.style.display='block';clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.style.display='none',2600)}
const LOCAL_WORDS=WORDS.map(w=>({...w,...(OPENJLPT_MATCHES[w.id]||{})}));const TRANSLATED_WORDS=OPENJLPT_WORDS.filter(w=>Object.hasOwn(URARA_KO,w.id)).map(w=>{const r=URARA_REVIEW[w.id];return {...w,meaning:r?.meaning||URARA_KO[w.id],pos:r?.pos||w.pos,meaningEn:w.meaning,lang:'ko',translationDraft:true,...(r?{reviewNote:r.note,sourcePos:w.pos}:{})}});const UNTRANSLATED_WORDS=OPENJLPT_WORDS.filter(w=>!Object.hasOwn(URARA_KO,w.id));const all=()=>[...LOCAL_WORDS,...TRANSLATED_WORDS,...state.custom,...(state.english?UNTRANSLATED_WORDS:[])];const wordImportKey=w=>w.level+'|'+w.word+'|'+w.reading;const importKeys=()=>new Set([...LOCAL_WORDS,...TRANSLATED_WORDS,...UNTRANSLATED_WORDS,...state.custom].map(wordImportKey));const rec=(w,m)=>state.records[w.id+'|'+m];const now=()=>Date.now();const due=(w,m)=>!!rec(w,m)&&rec(w,m).due<=now();const countDue=()=>all().reduce((n,w)=>n+Object.keys(modes).filter(m=>due(w,m)).length,0);const known=(w,m='kanji')=>!!rec(w,m)&&rec(w,m).interval>=3;const today=()=>state.daily[dayKey()]||0;const bar=(n)=>`<div class="bar"><i style="width:${Math.max(0,Math.min(100,n))}%"></i></div>`;const btn=(txt,act,cls='')=>`<button class="${cls}" data-action="${act}">${txt}</button>`;const select=(id,opts,val)=>`<select id="${id}">${Object.entries(opts).map(([k,v])=>`<option value="${esc(k)}" ${String(val)===String(k)?'selected':''}>${esc(v)}</option>`).join('')}</select>`;
function speak(w){if(!('speechSynthesis'in window)){toast('이 브라우저는 음성 재생을 지원하지 않습니다.');return}const u=new SpeechSynthesisUtterance(w.reading);u.lang='ja-JP';u.rate=state.ttsRate;const v=speechSynthesis.getVoices().find(v=>v.lang.toLowerCase().startsWith('ja'));if(v)u.voice=v;u.onerror=()=>toast('일본어 음성 재생 실패. 기기 TTS 설정을 확인하세요.');speechSynthesis.cancel();speechSynthesis.speak(u)}

function examplesFor(w){return (URARA_EXAMPLES[w.sourceId||w.id]||[]).map(e=>Object.hasOwn(URARA_EXAMPLE_KO,e.id)?{...e,ko:URARA_EXAMPLE_KO[e.id]}:e)}
const POS_KO={n:'명사','n-suf':'접미 명사','n-pref':'접두 명사','n-t':'시간 명사','n-adv':'부사적 명사','adj-i':'い형용사','adj-na':'な형용사','adj-no':'の형용사','adj-pn':'연체사',adv:'부사','adv-to':'と형 부사',prt:'조사',conj:'접속사',int:'감탄사',exp:'표현',pref:'접두사',suf:'접미사',pron:'대명사',pn:'대명사',ctr:'조수사',v1:'1단 동사',vs:'する동사','vs-i':'する동사',vk:'くる동사',vi:'자동사',vt:'타동사'};
function posText(pos){return String(pos||'').split(';').map(s=>s.trim()).filter(Boolean).map(s=>POS_KO[s]||(/^v5/.test(s)?'5단 동사':s)).filter((s,i,a)=>a.indexOf(s)===i).join(' · ')}
function rubySentence(e){if(!state.exampleFur||!e.f)return esc(e.ja);let out='',last=0;const re=/\{([^{}|]+)\|([^{}|]+)\}/g;let m;while((m=re.exec(e.f))){out+=esc(e.f.slice(last,m.index))+'<ruby>'+esc(m[1])+'<rt>'+esc(m[2])+'</rt></ruby>';last=re.lastIndex}return out+esc(e.f.slice(last))}

// Example lookup: local dictionary candidates, not a contextual morphological analysis.
const EXAMPLE_PARTICLES={
  'は':['わ','화제 · 대비 (~은/는)'],'が':['が','주어 (~이/가) · 접속 (~지만)'],'を':['お','목적어 (~을/를)'],'に':['に','시간 · 장소 · 대상 (~에/에게)'],'へ':['え','방향 (~로)'],'で':['で','장소 · 수단 · 원인 (~에서/로)'],'と':['と','동반 · 인용 · 연결 (~와/과, ~라고)'],'の':['の','수식 · 소유 (~의) · 명사화'],'も':['も','추가 (~도)'],'から':['から','출발점 (~부터) · 이유 (~ 때문에)'],'まで':['まで','범위의 끝 (~까지)'],'より':['より','비교 (~보다) · 출발점'],'か':['か','의문 · 선택 (~까, 또는)'],'ね':['ね','확인 · 공감 (~네/죠)'],'よ':['よ','알림 · 강조'],'や':['や','예시 나열 (~이나)']
};

const EXAMPLE_GRAMMAR={
 'だ':['だ','단정의 조동사 · ~이다 (보통체)'],'だった':['だった','단정의 과거형 · ~였다'],'だろう':['だろう','추측 · ~일 것이다, ~겠지'],'です':['です','정중한 단정 · ~입니다'],'でした':['でした','정중한 과거 단정 · ~였습니다'],'でしょう':['でしょう','정중한 추측·확인 · ~겠지요'],
 'た':['た','과거·완료 조동사 · ~했다, ~한'],'て':['て','동작 연결 · ~하고, ~해서 (앞말의 활용형 일부일 수 있음)'],'で':['で','연결형 · ~이고, ~해서 (조사 용법도 있음)'],'ます':['ます','정중한 동사 표현 · ~합니다'],'ました':['ました','정중한 과거형 · ~했습니다'],'ません':['ません','정중한 부정형 · ~하지 않습니다'],'ませんでした':['ませんでした','정중한 과거 부정형 · ~하지 않았습니다'],
 'な':['な','な형용사의 명사 수식 또는 종조사 · ~한, ~구나, ~하지 마 (문맥에 따라 다름)'],'さ':['さ','정도·성질을 나타내는 접미사 (~함, ~기) 또는 종조사'],'ば':['ば','조건 · ~하면, ~라면'],'たら':['たら','조건·시간 · ~하면, ~했을 때'],'なら':['なら','조건·화제 · ~라면'],'ん':['ん','설명의 の 또는 부정 표현 등의 구어형 후보'],'ず':['ず','부정 연결 · ~하지 않고'],'たい':['たい','희망 · ~하고 싶다'],'たち':['たち','복수를 나타내는 접미사 · ~들'],'達':['たち','복수 접미사 · ~들'],'だけ':['だけ','한정 · ~만, ~만큼'],'しか':['しか','한정 · ~밖에 (부정 표현과 함께)'],'ほど':['ほど','정도 · ~정도, ~만큼'],'くらい':['くらい','정도 · ~쯤, ~만큼'],'ぐらい':['ぐらい','정도 · ~쯤, ~만큼'],'など':['など','예시 · ~등'],'ので':['ので','이유 · ~하므로, ~해서'],'のに':['のに','역접 · ~인데도, ~했는데'],'けど':['けど','역접·완곡 · ~지만'],'けれど':['けれど','역접 · ~지만'],'けれども':['けれども','역접 · ~지만'],'って':['って','구어 인용·화제 · ~라고, ~는 (활용형 일부일 수 있음)'],'という':['という','인용·명명 · ~라고 하는'],'として':['として','자격·입장 · ~로서'],'について':['について','대상·화제 · ~에 대해'],'によって':['によって','수단·원인·차이 · ~에 의해, ~에 따라'],'にとって':['にとって','관점 · ~에게 있어서'],'かも':['かも','가능성 · ~일지도 (구어 표현)'],'なんて':['なんて','예시·놀람·평가 · ~라니, ~따위'],'わ':['わ','종조사 · 감정이나 강조 (화자와 문맥에 따라 다름)'],
 'お':['お','공손한 접두사 또는 단어 일부'],'ご':['ご','공손한 접두사 또는 단어 일부'],'れる':['れる','수동·가능·존경·자발의 활용 표현 후보'],'られる':['られる','수동·가능·존경·자발의 활용 표현 후보'],'なさい':['なさい','지시·명령 · ~하세요'],'ください':['ください','정중한 요청 · ~해 주세요'],'ている':['ている','진행·상태 · ~하고 있다, ~해 있다'],'ていた':['ていた','과거 진행·상태 · ~하고 있었다'],'でいる':['でいる','상태·진행 · ~하고 있다 (앞말과 함께)'],'てしまう':['てしまう','완료·유감 · ~해 버리다'],'てしまった':['てしまった','완료·유감의 과거형 · ~해 버렸다'],'てください':['てください','정중한 요청 · ~해 주세요'],'ないで':['ないで','부정 연결·요청 · ~하지 않고, ~하지 말고'],'なくて':['なくて','부정 연결 · ~하지 않아서, ~하지 않고'],'なければ':['なければ','부정 조건 · ~하지 않으면'],'ませんか':['ませんか','정중한 권유·질문 · ~하지 않겠습니까?']
};

// Lookup-only editorial entries. Do not add to the SRS deck or assign JLPT levels.
// Explicit spelling variants share the same reading; ambiguous readings stay separate.
const EXAMPLE_SUPPLEMENT=[
 ...(typeof URARA_UNLINKED_SUPPLEMENT!=='undefined'?URARA_UNLINKED_SUPPLEMENT:[]),

 ['畳む|たたむ','たたむ','접다, (가게 등을) 접다, 폐업하다','v5m'],['課せる|かせる','かせる','부과하다, 지우다','v1'],['尖らせる|とがらせる','とがらせる','뾰족하게 하다, 날카롭게 하다','v1'],['携わる|たずさわる','たずさわる','종사하다, 관여하다','v5r'],['優しい|やさしい','やさしい','상냥하다, 친절하다','adj-i'],['易しい|やさしい','やさしい','쉽다, 어렵지 않다','adj-i'],['湧き上がる|わきあがる','わきあがる','솟아오르다, 북받치다','v5r'],['もたせかける','もたせかける','기대어 놓다','v1'],['のしかかる','のしかかる','짓누르다, 무겁게 부담을 주다','v5r'],['呼び起こす|よびおこす','よびおこす','불러일으키다, 깨우다','v5s'],['差し挟む|さしはさむ','さしはさむ','사이에 끼우다, 끼어들다','v5m'],['掘り返す|ほりかえす','ほりかえす','다시 파다, 뒤집어 파다','v5s'],['引っ掛かる|ひっかかる','ひっかかる','걸리다, 걸려 들다','v5r'],['脅かす|おびやかす','おびやかす','위협하다','v5s'],['かしこまる','かしこまる','삼가다, 공손히 응하다','v5r'],['おざなり','おざなり','성의 없이 대충 하는 것','adj-na; n'],['止む|やむ','やむ','(비·바람 등이) 그치다','v5m'],['差し支え|さしつかえ','さしつかえ','지장, 장애','n'],['洒落|しゃれ','しゃれ','농담, 재치 있는 말','n'],['うんざり','うんざり','진저리 나다, 질리다','adv; vs'],['あれよあれよ','あれよあれよ','어어 하는 사이에, 순식간에','adv'],['ないものねだり','ないものねだり','없는 것을 바라거나 요구함','n'],['しょんぼり','しょんぼり','풀이 죽어, 시무룩하게','adv; vs'],['よくもまあ','よくもまあ','참 어떻게 감히 (놀람·비난)','exp'],['十分|じゅうぶん','じゅうぶん','충분함, 충분히','adj-na; adv'],['要するに|ようするに','ようするに','요컨대, 요약하면','adv'],['有難い|ありがたい','ありがたい','고맙다, 감사하다','adj-i'],['もくもくと','もくもくと','(연기 등이) 뭉게뭉게','adv'],['大丈夫|だいじょうぶ','だいじょうぶ','괜찮다, 문제없다','adj-na'],['一つ一つ|ひとつひとつ','ひとつひとつ','하나하나, 하나씩','adv'],['こっぴどい','こっぴどい','몹시 심하다, 호되다','adj-i'],['それどころか','それどころか','그뿐 아니라, 오히려','conj'],['そそっかしい','そそっかしい','덜렁거리다, 경솔하다','adj-i'],['一向に|いっこうに','いっこうに','전혀 (주로 부정과 함께)','adv'],['おじいちゃん','おじいちゃん','할아버지 (친근한 표현)','n'],['突き当たり|つきあたり','つきあたり','막다른 곳','n'],['ぺちゃんこ','ぺちゃんこ','납작하게 찌그러진 모양','adj-na; n'],['ほら','ほら','자, 봐, 있잖아','int'],['とこ','とこ','곳, 부분, 때 (ところ의 구어형)','n'],['髭|ひげ','ひげ','수염','n'],['かれら','かれら','그들','pn'],['おかげさま','おかげさま','덕분 (공손한 표현)','n'],['お待ちどおさま','おまちどおさま','기다리게 해서 죄송합니다','exp'],

 ['外す|はずす','はずす','빼다, 제외하다, 벗기다','v5s'],['避ける|さける','さける','피하다, 회피하다','v1'],['空く|すく','すく','비다, 배가 고프다','v5k'],['空かす|すかす','すかす','비게 하다 (배를 고프게 하다 등)','v5s'],['ひったくる','ひったくる','낚아채다, 빼앗다','v5r'],['さぼる','さぼる','땡땡이치다, 게으름 피우다','v5r'],['要る|いる','いる','필요하다','v5r'],['ゆく','ゆく','가다','v5k-s'],['食いしばる|くいしばる','くいしばる','이를 악물다','v5r'],['引き付ける|ひきつける','ひきつける','끌어당기다, 매료하다','v1'],['しがみつく','しがみつく','매달리다, 꼭 붙잡다','v5k'],['こびりつく','こびりつく','눌어붙다','v5k'],['覗き込む|のぞきこむ','のぞきこむ','들여다보다','v5m'],['楽しい|たのしい','たのしい','즐겁다','adj-i'],['忙しい|いそがしい','いそがしい','바쁘다','adj-i'],['柔らかい|やわらかい','やわらかい','부드럽다','adj-i'],['寂しい|さびしい','さびしい','쓸쓸하다, 외롭다','adj-i'],['さみしい','さみしい','쓸쓸하다, 외롭다','adj-i'],['うっとうしい','うっとうしい','성가시다, 답답하다','adj-i'],['いがらっぽい','いがらっぽい','목이 따끔거리다, 칼칼하다','adj-i'],['かっこいい','かっこいい','멋있다','adj-i'],['馬鹿馬鹿しい|ばかばかしい','ばかばかしい','터무니없다, 어처구니없다','adj-i'],['みすぼらしい','みすぼらしい','초라하다','adj-i'],['まるっきり','まるっきり','완전히, 전혀','adv'],['真っ先に|まっさきに','まっさきに','가장 먼저','adv'],['ひょっとしたら','ひょっとしたら','어쩌면','adv'],['ありったけ','ありったけ','있는 것 전부, 온 힘','n; adv'],['蕁麻疹|じんましん','じんましん','두드러기','n'],['怪我|けが','けが','부상, 상처','n; vs'],['玩具|おもちゃ','おもちゃ','장난감','n'],['一まとめ|ひとまとめ','ひとまとめ','한데 묶음','n'],['きり','きり','끝, 한계; ~뿐','n'],['おい','おい','어이, 이봐','int'],['君|くん','くん','~군 (호칭)','n-suf'],['頃|ごろ','ごろ','~쯤, 무렵','n-suf'],['きつい','きつい','빡빡하다, 힘들다, 강하다','adj-i'],['やつら','やつら','녀석들 (격식 없는 표현)','pn'],['おとうさん|お父さん','おとうさん','아버지','n'],

 ['する','する','하다','vs'],['擦る|する','する','문지르다; (문맥에 따라) 소매치기하다','v5r'],['掏る|する','する','소매치기하다','v5r'],['当てる|あてる','あてる','대다, 맞히다','v1'],['打ち上げる|うちあげる','うちあげる','쏘아 올리다, 해변에 밀어 올리다','v1'],['会う|あう','あう','만나다','v5u'],['空く|あく','あく','비다, 자리가 나다','v5k'],['嗅ぐ|かぐ','かぐ','냄새를 맡다','v5g'],['誤魔化す|ごまかす','ごまかす','속이다, 얼버무리다','v5s'],['ほどける|解ける','ほどける','풀리다 (매듭 등)','v1'],['付く|つく','つく','붙다, 달리다','v5k'],['就く|つく','つく','자리나 직책에 들다','v5k'],['欲しい|ほしい','ほしい','갖고 싶다, 원하다','adj-i'],['飲む|のむ','のむ','마시다','v5m'],['染みる|しみる','しみる','스며들다, 쓰리다','v1'],['膝まずく|ひざまずく','ひざまずく','무릎을 꿇다','v5k'],['捧げる|ささげる','ささげる','바치다','v1'],['得る|える','える','얻다; ~할 수 있다','v1'],['止す|よす','よす','그만두다','v5s'],['歩き回る|あるきまわる','あるきまわる','걸어 돌아다니다','v5r'],['今|いま','いま','지금','n; adv'],['何|なに','なに','무엇','pn'],['君|きみ','きみ','너, 자네','pn'],['頃|ころ','ころ','무렵, 때','n'],['度|たび','たび','때, 번 (반복)','n'],['旅|たび','たび','여행','n'],['元|もと','もと','근원, 원래','n'],['下|もと','もと','아래, 영향 아래','n'],['叔父|伯父|おじ','おじ','삼촌, 아저씨','n'],['奴|やつ','やつ','녀석, 놈 (격식 없는 표현)','pn'],['まし','まし','그나마 낫다','adj-na'],['当て|あて','あて','기대, 의지할 대상','n'],['極|ごく','ごく','극히, 아주','adv'],['しみ|染み','しみ','얼룩','n'],['釣り|つり','つり','낚시; 거스름돈 (문맥에 따라)','n'],['お釣り|おつり','おつり','거스름돈','n'],['たま','たま','드물게, 이따금 (たまに)','adv'],['卵|たまご','たまご','달걀, 알','n'],['逆さま|さかさま','さかさま','거꾸로','adj-na; n'],['泥棒|どろぼう','どろぼう','도둑','n'],['こつ|コツ','こつ','요령, 비결','n'],['持ってこい|もってこい','もってこい','안성맞춤, 제격','exp'],['難しい|むずかしい','むずかしい','어렵다','adj-i'],['ちょっとした','ちょっとした','약간의, 사소한; 제법 괜찮은','adj-pn'],['お爺さん|おじいさん','おじいさん','할아버지','n'],['かろうじて','かろうじて','가까스로, 간신히','adv'],['相応しい|ふさわしい','ふさわしい','어울리다, 적합하다','adj-i'],['取り敢えず|とりあえず','とりあえず','우선, 일단','adv'],['すいません','すいません','죄송합니다 (すみません의 구어형)','int'],['遡る|さかのぼる','さかのぼる','거슬러 올라가다','v5r'],['ばあちゃん','ばあちゃん','할머니 (친근한 표현)','n'],['ぎこちない','ぎこちない','어색하다, 서투르다','adj-i'],['ちょっぴり','ちょっぴり','조금, 아주 약간','adv'],['いい加減|いいかげん','いいかげん','적당함; 무책임함, 대충','adj-na; n'],['うってつけ','うってつけ','안성맞춤, 제격','adj-na; n'],['そんなふうに','そんなふうに','그런 식으로','adv'],['あくまでも','あくまでも','어디까지나, 끝까지','adv'],['物凄い|ものすごい','ものすごい','굉장하다, 엄청나다','adj-i'],['あっけない','あっけない','싱겁다, 허무하다','adj-i'],['おのずから','おのずから','저절로, 자연히','adv'],['おびただしい','おびただしい','엄청나게 많다','adj-i'],['かわるがわる','かわるがわる','번갈아','adv'],['きらびやか','きらびやか','화려함, 찬란함','adj-na'],['おしなべて','おしなべて','대체로, 한결같이','adv'],['ことごとく','ことごとく','모두, 남김없이','adv'],

 ['いつ','いつ','언제','adv'],['捕まえる|つかまえる','つかまえる','잡다, 붙잡다','v1'],['間もなく|まもなく','まもなく','곧, 머지않아','adv'],['林檎|りんご|リンゴ','りんご','사과','n'],['薔薇|ばら|バラ','ばら','장미','n'],['更に|さらに','さらに','더욱, 더 나아가','adv'],['値段','ねだん','가격, 값','n'],['側','がわ','쪽, 측면','n'],['側','そば','곁, 옆','n'],['政策','せいさく','정책','n'],['御覧|ごらん','ごらん','보세요 (존경·권유 표현)','exp'],['僕|ぼく','ぼく','나 (주로 남성의 표현)','pn'],['どういう','どういう','어떤, 어떠한','adj-pn'],['辺り|あたり','あたり','주변, 부근','n'],['ボブ','ぼぶ','밥 (인명)','n'],['英国','えいこく','영국','n'],['ニューヨーク','にゅーよーく','뉴욕 (지명)','n'],
 ['作る|つくる','つくる','만들다, 제작하다','v5r'],['捜す|探す|さがす','さがす','찾다, 수색하다','v5s'],['諦める|あきらめる','あきらめる','포기하다, 단념하다','v1'],['洗う|あらう','あらう','씻다, 세척하다','v5u'],['取る|とる','とる','잡다, 취하다, 얻다','v5r'],['気付く|気づく|きづく','きづく','알아차리다, 깨닫다','v5k'],['出す|だす','だす','내다, 꺼내다','v5s'],['持つ|もつ','もつ','가지다, 들다, 지속되다','v5t'],['認める|みとめる','みとめる','인정하다, 승인하다','v1'],['致す|いたす','いたす','하다 (겸양 표현)','v5s'],['御座る|ござる','ござる','있다 (옛말·정중 표현)','v5aru'],['誰|だれ','だれ','누구','pn'],['皆|みな','みな','모두, 전부','n; adv'],['私|わたし','わたし','나, 저','pn'],['我々|われわれ','われわれ','우리','pn'],['本当|ほんとう','ほんとう','사실, 정말','n; adj-na'],['事業','じぎょう','사업','n'],['理論','りろん','이론','n'],['妻','つま','아내','n'],['野球','やきゅう','야구','n'],['ドイツ','どいつ','독일','n'],['イギリス','いぎりす','영국','n'],['ケン','けん','켄 (인명)','n'],['お前|おまえ','おまえ','너 (격식 없는 표현)','pn'],['あいつ','あいつ','저 녀석, 그 사람 (격식 없는 표현)','pn'],['まぬけ|間抜け','まぬけ','얼빠짐, 어리석음','n; adj-na'],['一つ|ひとつ','ひとつ','하나, 한 개','n'],['１つ|1つ','ひとつ','하나, 한 개','n'],['度','ど','~도, ~번, 정도','n-suf'],['力','りょく','~력, 능력 (접미사)','n-suf'],['力','ちから','힘, 능력','n'],['書','しょ','문서, 책 (복합어의 접미 성분)','n-suf'],
 ['人達|人たち|ひとたち','ひとたち','사람들','n'],['私たち|私達|わたしたち','わたしたち','우리','pn'],['僕たち|僕達|ぼくたち','ぼくたち','우리 (남성 중심의 표현)','pn'],['彼女たち|彼女達|かのじょたち','かのじょたち','그녀들','pn'],['下さい|ください','ください','주세요 (정중한 요청)','exp'],['前','まえ','앞, 이전','n'],['人','ひと','사람','n'],['人','にん','사람 수를 세는 단위','n-suf'],['人','じん','사람, ~인 (접미사)','n-suf'],['死','し','죽음','n'],['さん','さん','~씨, ~님 (호칭)','n-suf'],
 ['憧れる|あこがれる','あこがれる','동경하다, 선망하다','v1'],['彼ら|かれら','かれら','그들','pn'],['名声','めいせい','명성, 명예','n'],['たくさん|沢山','たくさん','많이, 많은','adv; n'],['嬉しい|うれしい','うれしい','기쁘다','adj-i'],['ここ','ここ','여기','pn'],['がっかり','がっかり','실망하다, 낙담하다','adv; vs'],['ぜひ|是非','ぜひ','꼭, 부디','adv'],['今後','こんご','앞으로, 향후','n; adv'],['旅行','りょこう','여행','n; vs'],['問題','もんだい','문제','n'],['全体','ぜんたい','전체','n'],['際','さい','때, 경우','n'],['当社','とうしゃ','당사, 저희 회사','n'],['検討','けんとう','검토','n; vs'],['検討する','けんとうする','검토하다','vs'],['ご検討','ごけんとう','검토 (공손한 표현)','n'],['ご検討ください','ごけんとうください','검토해 주세요 (정중한 요청)','exp'],['友達|友だち|ともだち','ともだち','친구','n'],['生徒','せいと','학생','n'],['この','この','이, 이곳의','adj-pn'],['よい','よい','좋다','adj-i'],
 ['物|もの','もの','물건, 것; 사람·사물의 일반화','n'],
 ['為|ため','ため','~을 위한 목적, 이유, 때문','n'],
 ['所|ところ','ところ','곳, 부분, 때, 상황','n'],
 ['時|とき','とき','때, 시간','n'],
 ['事|こと','こと','일, 사실, 것','n'],
 ['全て|すべて','すべて','전부, 모두','n; adv'],
 ['様|よう','よう','모양, 방식, ~와 같은 (문맥에 따라)','n'],
 ['方|ほう','ほう','방향, 쪽, 비교 대상','n'],
 ['前|まえ','まえ','앞, 이전','n'],
 ['顔|かお','かお','얼굴','n'],
 ['月','つき','달, 월','n'],['月','がつ','달력의 ~월','n-suf'],
 ['年','とし','해, 나이','n'],['年','ねん','연도 또는 기간의 ~년','n-suf'],
 ['日','ひ','날, 해','n'],['日','にち','날짜·일수의 ~일','n-suf'],
 ['ドル','どる','달러','n'],['セント','せんと','센트','n'],['ポンド','ぽんど','파운드 (화폐·무게 단위)','n'],
 ['東京','とうきょう','도쿄 (지명)','n'],['トム','とむ','톰 (인명)','n'],
 ['する','する','하다','vs'],['来る|くる','くる','오다','vk'],['行く|いく','いく','가다','v5k-s'],
 ['有る|ある','ある','있다 (사물·일 등)','v5r-i'],
 ['居る|いる','いる','있다 (사람·동물 등)','v1'],
 ['呉れる|くれる','くれる','주다 (나 또는 내 쪽 사람에게)','v1'],
 ['上げる|あげる','あげる','올리다, 높이다; 주다','v1'],
 ['下さる|くださる','くださる','주시다 (존경 표현)','v5aru'],
 ['貰う|もらう','もらう','받다','v5u'],
 ['仕舞う|しまう','しまう','넣어 두다, 끝내다; ~해 버리다 (보조동사)','v5u'],
 ['置く|おく','おく','놓다, 두다; 미리 ~해 두다','v5k'],
 ['見る|みる','みる','보다; 시험 삼아 ~해 보다','v1'],
 ['出来る|できる','できる','할 수 있다, 완성되다','v1'],
 ['分かる|わかる','わかる','알다, 이해하다','v5r'],
 ['使う|つかう','つかう','쓰다, 사용하다','v5u'],
 ['言う|いう','いう','말하다','v5u'],
 ['仰る|おっしゃる','おっしゃる','말씀하시다 (존경 표현)','v5aru'],
 ['居らっしゃる|いらっしゃる','いらっしゃる','계시다, 오시다, 가시다 (존경 표현)','v5aru'],
 ['成る|なる','なる','되다, 변하다','v5r'],
 ['掛ける|かける','かける','걸다, 전화하다, 시간 등을 들이다','v1'],
 ['過ぎる|すぎる','すぎる','지나가다, 지나치다, 너무 ~하다','v1'],
 ['終わる|おわる','おわる','끝나다','v5r'],
 ['始める|はじめる','はじめる','시작하다','v1'],
 ['続ける|つづける','つづける','계속하다','v1'],
 ['直す|なおす','なおす','고치다, 다시 ~하다','v5s'],
 ['なさる','なさる','하시다 (존경 표현)','v5aru'],
 ['なさい','なさい','~하세요 (지시)','exp'],
 ['お願い|おねがい','おねがい','부탁, 요청','n'],
 ['つい','つい','무심코, 그만; 바로 직전','adv'],
 ['ほっとく','ほっとく','내버려 두다 (放っておく의 구어형)','v5k'],
 ['赤い|あかい','あかい','빨갛다','adj-i'],['良い|よい','よい','좋다','adj-i'],
 ['可愛い|かわいい','かわいい','귀엽다','adj-i'],
 ['濡れる|ぬれる','ぬれる','젖다','v1'],['済む|すむ','すむ','끝나다, 해결되다, ~로 충분하다','v5m'],['なくなる|無くなる','なくなる','없어지다, 다 떨어지다','v5r'],['生える|はえる','はえる','나다, 자라다 (이·털·식물 등)','v1'],['くつろぐ','くつろぐ','편히 쉬다','v5g'],['ぶらつく','ぶらつく','어슬렁거리다, 돌아다니다','v5k'],['泳ぎ切る|泳ぎきる','およぎきる','끝까지 헤엄치다','v5r'],['載せる|のせる','のせる','올려놓다, 싣다, 게재하다','v1'],['閉める|しめる','しめる','닫다','v1'],['浴びる|あびる','あびる','뒤집어쓰다, 샤워하다','v1'],['止める|やめる','やめる','그만두다, 중단하다','v1'],['人々','ひとびと','사람들','n'],['一番|いちばん','いちばん','첫 번째, 가장','n; adv'],['まったく|全く','まったく','완전히, 전혀, 정말','adv'],['ついに|遂に','ついに','마침내','adv'],['ジョン','じょん','존 (인명)','n'],
 ['やる','やる','하다, 주다 (상황에 따라)','v5r'],['無くす|なくす','なくす','잃어버리다, 없애다','v5s'],['調べる|しらべる','しらべる','조사하다, 알아보다','v1'],['痩せる|やせる','やせる','살이 빠지다','v1'],['挿す|さす','さす','꽂다, 끼우다','v5s'],['指す|さす','さす','가리키다','v5s'],['曇り|くもり','くもり','흐림','n'],['間抜け|まぬけ','まぬけ','얼빠짐, 멍청함','n; adj-na'],['こねる','こねる','반죽하다, 억지를 부리다','v1'],['間違える|まちがえる','まちがえる','틀리다, 잘못하다','v1'],['逆さま|さかさま','さかさま','거꾸로','n; adj-na'],['詰める|つめる','つめる','채우다, 꽉 넣다, 줄이다','v1'],['くぼむ','くぼむ','움푹 들어가다','v5m'],['なびく','なびく','나부끼다, 따르다','v5k'],['どかす','どかす','치우다, 옮기다','v5s'],['閉じ込める|とじこめる','とじこめる','가두다','v1'],['食べ終わる|たべおわる','たべおわる','다 먹다','v5r'],['見下ろす|みおろす','みおろす','내려다보다','v5s'],['降りる|おりる','おりる','내리다','v1'],['すくむ','すくむ','움츠러들다, 몸이 굳다','v5m'],['引く|ひく','ひく','끌다, 당기다; 빼다','v5k'],['轢く|ひく','ひく','차량 등으로 치다','v5k'],['聞く|きく','きく','듣다, 묻다','v5k'],['着る|きる','きる','입다','v1'],['なる','なる','되다','v5r'],['日本語','にほんご','일본어','n'],['日本人','にほんじん','일본인','n'],['フランス語','ふらんすご','프랑스어','n'],['メアリー','めありー','메리 (인명)','n'],['ロンドン','ろんどん','런던 (지명)','n'],['マイル','まいる','마일 (거리 단위)','n'],['大変|たいへん','たいへん','매우, 몹시; 큰일, 힘듦','n; adv; adj-na'],['幾つか|いくつか','いくつか','몇 개, 몇 가지','n; adv'],['嫌|いや','いや','싫음, 싫다','adj-na'],['侭|まま','まま','그대로, ~한 상태','n'],['年前','ねんまえ','~년 전','n-suf'],['前','ぜん','이전, 앞 (복합어)','n-pref'],['時','じ','시각의 ~시','n-suf']
];
const EXAMPLE_EXTRA_GRAMMAR={
 'ですか':['ですか','정중한 질문 · ~입니까?'],'ですが':['ですが','정중한 역접·완곡 · ~입니다만'],'のです':['のです','설명·강조 · ~인 것입니다'],'のですか':['のですか','이유·상황을 묻는 정중한 질문'],'んです':['んです','설명·강조 (のです의 구어형)'],'んですか':['んですか','이유·상황을 묻는 구어형'],
 'ではない':['ではない','단정의 부정 · ~이 아니다'],'ではありません':['ではありません','정중한 단정의 부정 · ~이 아닙니다'],'じゃない':['じゃない','단정의 구어 부정 · ~이 아니다'],
 'べきだ':['べきだ','당위 · ~해야 한다'],'べき':['べき','당위 · ~해야 할'],'ほうが':['ほうが','비교·권고 표현의 일부 · ~쪽이, ~하는 편이'],'ように':['ように','방식·목적·기원 · ~하도록, ~처럼'],'ような':['ような','비유·예시 · ~같은'],'ことに':['ことに','사건·내용을 나타내는 こと와 조사 に의 결합 후보'],'これらの':['これらの','이것들의, 이러한'],'だけでなく':['だけでなく','~뿐만 아니라'],'でなく':['でなく','~이 아니라'],'さえ':['さえ','극단적 예시·최소 조건 · ~조차, ~만으로도'],'につき':['につき','단위·이유 · ~당, ~때문에'],'かもしれない':['かもしれない','가능성 · ~일지도 모른다']
};
Object.assign(EXAMPLE_GRAMMAR,EXAMPLE_EXTRA_GRAMMAR,{
 'に対する':['にたいする','~에 대한, ~에 대한 태도·관계'],'たよ':['たよ','과거·완료 + 알림·강조의 종조사'],'ますよ':['ますよ','정중 표현 + 알림·강조'],'んでしょう':['んでしょう','설명·추측·확인의 구어형'],'じゃなかった':['じゃなかった','구어 단정의 과거 부정 · ~이 아니었다'],'だったのです':['だったのです','과거 단정에 대한 설명'],'だったのですか':['だったのですか','과거 상황에 대한 정중한 질문'],'時に':['ときに','~할 때, 때로는'],'そうだ':['そうだ','전언 · ~라고 한다; 양태 · ~할 것 같다 (앞말에 따라 다름)'],'ばかり':['ばかり','한정·정도·직후 · ~만, ~정도, ~한 지 얼마 안 됨'],'ながら':['ながら','동시 동작·역접 · ~하면서, ~이면서도'],'たり':['たり','동작 예시 · ~하기도 하고'],'やすい':['やすい','~하기 쉽다 (동사 연용형 뒤)'],'にくい':['にくい','~하기 어렵다 (동사 연용형 뒤)'],'に対して':['にたいして','대상·대조 · ~에 대하여, ~에 반해'],'に関して':['にかんして','~에 관하여'],'なしに':['なしに','~없이'],'なし':['なし','없음, ~없이'],'わけ':['わけ','이유, 사정, 까닭; 논리적 귀결'],'わけではない':['わけではない','반드시 ~인 것은 아니다'],'かな':['かな','의문·추측 · ~일까'],'ぞ':['ぞ','강조·알림의 종조사'],'ぜ':['ぜ','강조·알림의 종조사'],'なん':['なん','무엇 (何의 읽기 또는 구어 표현 일부)'],'したら':['したら','する의 과거 조건형 · ~하면'],'たんです':['たんです','과거 설명 표현 · ~했던 것입니다'],'たんでしょう':['たんでしょう','과거 상황에 대한 추측·확인 후보']
});

Object.assign(EXAMPLE_GRAMMAR,{'だった':['だった','단정의 과거 · ~였다'],'だろう':['だろう','추측 · ~일 것이다'],'でしょう':['でしょう','정중한 추측·확인 · ~겠지요'],'でした':['でした','정중한 과거 단정 · ~였습니다'],'ではなかった':['ではなかった','단정의 과거 부정 · ~이 아니었다'],'でなければ':['でなければ','~이 아니라면'],'でしょうか':['でしょうか','정중한 추측·질문 · ~일까요?'],'かもしれない':['かもしれない','가능성 · ~일지도 모른다'],'なく':['なく','부정 연결 · ~하지 않고; ~이 없고'],'的':['てき','~적 (접미사)'],'者':['しゃ','~자, 사람 (접미사)'],'家':['か','~가, 전문가 (접미사)'],'員':['いん','~원, 구성원 (접미사)'],'歳':['さい','~세, 나이 단위']});
Object.assign(EXAMPLE_GRAMMAR,{'に関する':['にかんする','~에 관한'],'とも':['とも','~모두, ~함께 (앞말에 따라 다름)'],'なくちゃ':['なくちゃ','부정 조건의 구어형 · ~하지 않으면'],'せざるをえない':['せざるをえない','하지 않을 수 없다'],'べきだった':['べきだった','~했어야 했다'],'ございます':['ございます','있습니다 (정중 표현)'],'ございました':['ございました','있었습니다 (정중 표현)']});
Object.assign(EXAMPLE_GRAMMAR,{'つつ':['つつ','~하면서, ~하는 중 (동사 연용형 뒤)'],'らしい':['らしい','~인 듯하다, ~답다 (추정·특성)'],'第':['だい','제~ (순서 접두사)'],'新':['しん','새로운, 신~ (접두사)'],'室':['しつ','~실, 방 (접미사)']});
Object.assign(EXAMPLE_GRAMMAR,{'こそ':['こそ','강조 · 바로 ~야말로'],'のみ':['のみ','한정 · ~만, ~뿐'],'ごと':['ごと','~마다 (접미사)'],'ごとに':['ごとに','~마다, ~할 때마다'],'なあ':['なあ','감탄·소망의 종조사'],'ねえ':['ねえ','말을 건네거나 확인하는 구어 표현'],'だい':['だい','구어 질문 표현 · ~이니?'],'おいで':['おいで','오다·가다·있다의 존경 표현; 오라는 말'],'であろう':['であろう','추측 · ~일 것이다 (문어적 표현)'],'かもしれません':['かもしれません','정중한 가능성 표현 · ~일지도 모릅니다']});
Object.assign(EXAMPLE_GRAMMAR,{'ずつ':['ずつ','~씩 (균등 분배)'],'づつ':['づつ','~씩 (ずつ의 표기 변형)'],'なぁ':['なぁ','감탄·소망의 구어 종조사']});
Object.assign(EXAMPLE_GRAMMAR,{'にわたって':['にわたって','~에 걸쳐 (시간·범위)'],'どころか':['どころか','~은커녕, 오히려'],'せざるを得ない':['せざるをえない','하지 않을 수 없다'],'なかろう':['なかろう','~이 없을 것이다, ~이 아닐 것이다 (문어체)']});
function exampleGrammar(surface,reading){
 if(/^[0-9０-９]+(?:[.．][0-9０-９]+)?$/.test(surface))return ['', '숫자 · '+surface.normalize('NFKC')+' (읽기는 뒤의 단위와 문맥에 따라 달라짐)'];
 const v=Object.hasOwn(EXAMPLE_PARTICLES,surface)?EXAMPLE_PARTICLES[surface]:Object.hasOwn(EXAMPLE_GRAMMAR,surface)?EXAMPLE_GRAMMAR[surface]:null;
 if(!v)return null;
 if(reading&&exampleKana(reading)!==exampleKana(v[0])&&!['は','を','へ'].includes(surface))return null;
 return v;
}

const exampleKana=s=>s.replace(/[\u30a1-\u30f6]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
function exampleForms(w){
  const p=String(w.pos||'').split(';').map(s=>s.trim()), out=[];
  const add=(tail,suffix,label)=>{
    if(/^(ある|有る|在る)$/.test(w.word)&&/^(?:らな|られ|らせ|れ(?:る|た|ない)$)/.test(suffix))return;
    if(p.includes('v5aru')&&/^(?:れ(?:る|た|ない)|られ|らせ)/.test(suffix))return;
    if(w.word.endsWith(tail)&&w.reading.endsWith(tail))out.push({surface:w.word.slice(0,-tail.length)+suffix,reading:w.reading.slice(0,-tail.length)+suffix,form:label});
  };
  // Explicit irregular forms; do not guess the conjugation class of untagged cards.
  const irregular=(surface,reading,label)=>out.push({surface,reading,form:label});
  const suru=w.word.endsWith('する')&&w.reading.endsWith('する')&&(p.some(x=>/^vs/.test(x))||w.word==='する');
  if(suru){
    for(const [s,l] of [['し','연용형'],['しよう','의지형'],['すれば','조건형'],['される','수동형'],['された','수동 과거형'],['させる','사역형'],['したい','희망형'],['しなさい','지시형'],['してください','요청형'],['していました','정중 과거 진행형'],['してしまった','완료 과거형'],['してしまう','완료형'],['しなくて','부정 연결형'],['しなければ','부정 조건형'],['せよ','명령형'],['させたい','사역 희망형'],['させた','사역 과거형'],['させられる','사역 수동형'],['させよう','사역 의지형'],['すべき','당위형'],['すべきだった','과거 당위형'],['せざるをえない','불가피 표현'],['したくない','부정 희망형'],['したくなかった','과거 부정 희망형'],['せず','부정 연결형'],['しなきゃ','구어 부정 조건형'],['してる','구어 진행·상태형'],['してた','구어 과거 진행형'],['してます','구어 정중 진행형']])add('する',s,l);
    for(const [s,l] of [['した','과거형'],['して','て형'],['しない','부정형'],['しなかった','과거 부정형'],['します','정중형'],['しました','정중 과거형'],['しません','정중 부정형'],['しませんでした','정중 과거 부정형'],['している','ている형'],['していた','ていた형']])add('する',s,l);
  }
  if(suru)irregular(w.word.slice(0,-2)+'せざるを得ない',w.reading.slice(0,-2)+'せざるをえない','불가피 표현');
  if(w.word==='来る'||w.word==='くる'){
    for(const [s,r,l] of [['た','きた','과거형'],['て','きて','て형'],['ない','こない','부정형'],['なかった','こなかった','과거 부정형'],['ます','きます','정중형'],['ました','きました','정중 과거형'],['ません','きません','정중 부정형'],['ませんでした','きませんでした','정중 과거 부정형'],['ず','こず','부정 연결형'],['なきゃ','こなきゃ','구어 부정 조건형']])irregular(w.word==='来る'?'来'+s:r,r,l);
  }
  if(w.word==='ある'||w.word==='有る'||w.word==='在る'){
    irregular('ない','ない','부정형');irregular('なかった','なかった','과거 부정형');
  }
  if(p.includes('v1')){
    for(const [s,l] of [['','연용형'],['なさい','지시형'],['たい','희망형'],['たかった','과거 희망형'],['たくない','부정 희망형'],['たくなかった','과거 부정 희망형'],['なくちゃ','구어 부정 조건형'],['られる','가능·수동·존경형'],['られた','가능·수동·존경 과거형'],['られ','가능·수동·존경 연용형'],['られない','가능·수동 부정형'],['させる','사역형'],['させた','사역 과거형'],['よう','의지형'],['れば','조건형'],['たら','과거 조건형'],['なくて','부정 연결형'],['ないで','부정 연결형'],['なければ','부정 조건형'],['ず','부정 연결형'],['なきゃ','구어 부정 조건형'],['ぬ','문어 부정형'],['ざる','문어 부정 연체형'],['たく','희망 연용형'],['ている','진행·상태형'],['ていた','과거 진행·상태형'],['ています','정중 진행·상태형'],['ていました','정중 과거 진행형'],['ていない','부정 진행·상태형'],['ていなかった','과거 부정 진행형'],['てください','요청형'],['てしまう','완료형'],['てしまった','완료 과거형'],['てみる','시도형'],['てみた','시도 과거형']])add('る',s,l);
    for(const [s,l] of [['た','과거형'],['て','て형'],['ない','부정형'],['なかった','과거 부정형'],['ます','정중형'],['ました','정중 과거형'],['ません','정중 부정형'],['ませんでした','정중 과거 부정형']])add('る',s,l);
  }
  const godan={'う':['わ','い','って','った'],'く':['か','き','いて','いた'],'ぐ':['が','ぎ','いで','いだ'],'す':['さ','し','して','した'],'つ':['た','ち','って','った'],'ぬ':['な','に','んで','んだ'],'ぶ':['ば','び','んで','んだ'],'む':['ま','み','んで','んだ'],'る':['ら','り','って','った']};
  if(p.some(x=>/^v5/.test(x))){
    const tail=w.word.slice(-1),r=godan[tail];
    if(r){
      const [a,regularI,te,ta]=r,i=p.includes('v5aru')?'い':regularI,iku=p.includes('v5k-s')||w.word==='行く'||w.word==='いく';
      const e={'う':'え','く':'け','ぐ':'げ','す':'せ','つ':'て','ぬ':'ね','ぶ':'べ','む':'め','る':'れ'}[tail],o={'う':'お','く':'こ','ぐ':'ご','す':'そ','つ':'と','ぬ':'の','ぶ':'ぼ','む':'も','る':'ろ'}[tail],t=iku?'って':te,past=iku?'った':ta;
      for(const [s,l] of [[regularI,'연용형'],[regularI+'たい','희망형'],[regularI+'たかった','과거 희망형'],[regularI+'たくない','부정 희망형'],[regularI+'たくなかった','과거 부정 희망형'],[a+'なくちゃ','구어 부정 조건형'],[regularI+'なさい','지시형'],[e+'る','가능형'],[e+'た','가능 과거형'],[e+'ない','가능 부정형'],[e+'ば','조건형'],[o+'う','의지형'],[a+'れる','수동형'],[a+'れた','수동 과거형'],[a+'れ','수동 연용형'],[a+'れない','수동 부정형'],[a+'せる','사역형'],[a+'せた','사역 과거형'],[a+'せ','사역 연용형'],[a+'なくて','부정 연결형'],[a+'ないで','부정 연결형'],[a+'なければ','부정 조건형'],[a+'ず','부정 연결형'],[a+'なきゃ','구어 부정 조건형'],[a+'ん','구어 부정형'],[a+'ぬ','문어 부정형'],[a+'ざる','문어 부정 연체형'],[regularI+'たく','희망 연용형'],[past+'ら','과거 조건형'],[t+'いる','진행·상태형'],[t+'いた','과거 진행·상태형'],[t+'います','정중 진행·상태형'],[t+'いました','정중 과거 진행형'],[t+'いない','부정 진행·상태형'],[t+'ください','요청형'],[t+'しまう','완료형'],[t+'しまった','완료 과거형'],[t+'みる','시도형'],[t+'みた','시도 과거형']])add(tail,s,l);
      for(const [s,l] of [[a+'ない','부정형'],[a+'なかった','과거 부정형'],[i+'ます','정중형'],[i+'ました','정중 과거형'],[i+'ません','정중 부정형'],[i+'ませんでした','정중 과거 부정형'],[iku?'って':te,'て형'],[iku?'った':ta,'과거형']])add(tail,s,l);
    }
  }
  if(p.includes('adj-i')&&/^(いい|良い|かっこいい)$/.test(w.word)){
    const stem=w.word==='良い'?'良':w.word==='いい'?'よ':'かっこよ', reading=w.word==='かっこいい'?'かっこよ':'よ';
    for(const [s,l] of [['かった','과거형'],['くない','부정형'],['くなかった','과거 부정형'],['くて','연결형'],['く','부사형'],['ければ','조건형'],['さ','명사형'],['そう','추측·양태형']])irregular(stem+(s==='そう'?'さそう':s),reading+(s==='そう'?'さそう':s),l);
  }
  if(p.includes('adj-i')&&!/^(いい|良い|かっこいい)$/.test(w.word)){
    for(const [s,l] of [['かった','과거형'],['くない','부정형'],['くなかった','과거 부정형'],['くて','연결형'],['く','부사형'],['ければ','조건형'],['さ','명사형'],['そう','추측·양태형']])add('い',s,l);
  }
  // Extend already recognized passive / potential / causative forms as ichidan,
  // and add common polite/auxiliary continuations. Do not recurse.
  for(const f of [...out]){
    if(/^(?:가능|수동|사역)(?:·[가-힣]+)*형$/.test(f.form)&&f.surface.endsWith('る')&&f.reading.endsWith('る')){
      for(const [s,l] of [['ます','정중형'],['ました','정중 과거형'],['ません','정중 부정형'],['ませんでした','정중 과거 부정형'],['て','연결형'],['ている','진행·상태형'],['ています','정중 진행형'],['ていた','과거 진행형'],['たら','조건형'],['れば','조건형'],['なかった','과거 부정형'],['なくて','부정 연결형'],['ないで','부정 연결형'],['ず','부정 연결형'],['たい','희망형'],['よう','의지형'],['ろ','명령형'],['てしまった','완료 과거형'],['ちゃった','구어 완료 과거형'],['ちゃってる','구어 완료 상태형'],['ていない','부정 진행·상태형'],['ていました','정중 과거 진행형']])irregular(f.surface.slice(0,-1)+s,f.reading.slice(0,-1)+s,f.form+' · '+l);
    }
    if(/정중(?: 과거| 부정| 과거 부정)?형$/.test(f.form)&&/(?:ます|ました|ません|ませんでした)$/.test(f.surface))irregular(f.surface+'か',f.reading+'か',f.form+' · 질문형');
    if(f.form==='정중형'&&f.surface.endsWith('ます')&&f.reading.endsWith('ます'))irregular(f.surface.slice(0,-2)+'ましょう',f.reading.slice(0,-2)+'ましょう','정중 의지·권유형');
    if(f.form==='て형'){
      // ～ている→～てる; ～てしまう→～ちゃう / ～でしまう→～じゃう.
      const te=f.surface.slice(-1),tr=f.reading.slice(-1);
      if((te==='て'||te==='で')&&tr===te){
        for(const [s,l] of [['る','구어 진행·상태형'],['た','구어 과거 진행형'],['ます','구어 정중 진행형'],['ました','구어 정중 과거 진행형'],['ない','구어 부정 진행형'],['なかった','구어 과거 부정 진행형']])irregular(f.surface+s,f.reading+s,l);
        const contracted=te==='て'?'ちゃ':'じゃ',prep=te==='て'?'と':'ど';
        for(const [s,l] of [['う','구어 완료형'],['った','구어 완료 과거형'],['って','구어 완료 연결형'],['います','구어 정중 완료형'],['わない','구어 완료 부정형'],['ってる','구어 완료 상태형']])irregular(f.surface.slice(0,-1)+contracted+s,f.reading.slice(0,-1)+contracted+s,l);
        for(const [s,l] of [['く','구어 준비·유지형'],['いた','구어 준비·유지 과거형'],['いて','구어 준비·유지 연결형']])irregular(f.surface.slice(0,-1)+prep+s,f.reading.slice(0,-1)+prep+s,l);
      }
      for(const [s,l] of [['くれる','수혜 보조동사'],['くれた','수혜 과거형'],['くれない','수혜 부정형'],['くれます','정중 수혜형'],['あげる','수혜 보조동사'],['あげた','수혜 과거형'],['あげよう','수혜 의지형'],['あげましょう','정중 수혜 권유형'],['おく','준비·유지형'],['おいた','준비·유지 과거형'],['おきなさい','준비·유지 지시형'],['おきます','정중 준비·유지형'],['くる','이동·변화형'],['きた','이동·변화 과거형'],['いく','이동·변화형'],['いった','이동·변화 과거형'],['はいけない','금지형'],['はいない','진행·상태 부정 강조형'],['みました','정중 시도 과거형'],['くれませんか','정중 요청·수혜 질문형'],['くれて','수혜 연결형'],['下さって','존경 수혜 연결형'],['下さい','요청형']]){
        if(s==='下さい'||s==='下さって')irregular(f.surface+s,f.reading+(s==='下さい'?'ください':'くださって'),l);else irregular(f.surface+s,f.reading+s,l);
      }
    }
  }
  return out;
}
let exampleIndex=null,exampleCustomRef=null,exampleCustomLength=-1,exampleSegmenter;
function exampleDictionary(){
  if(exampleIndex&&exampleCustomRef===state.custom&&exampleCustomLength===state.custom.length)return exampleIndex;
  const index=new Map(),put=(surface,reading,w,form)=>{
    if(!surface||!reading)return;
    const a=index.get(surface)||[];
    if(!a.some(x=>x.w.word===w.word&&x.reading===reading&&x.w.meaning===w.meaning&&x.form===form))a.push({w,reading,form});
    index.set(surface,a);
  };
  for(const w of [...LOCAL_WORDS,...TRANSLATED_WORDS,...UNTRANSLATED_WORDS,...state.custom]){
    put(w.word,w.reading,w,'');
    for(const f of exampleForms(w))put(f.surface,f.reading,w,f.form);
    if(!w.word.endsWith('する')&&String(w.pos||'').split(';').some(p=>/^vs(?:-|$)/.test(p.trim()))){
      const verb={...w,word:w.word+'する',reading:w.reading+'する'};
      put(verb.word,verb.reading,verb,'');for(const f of exampleForms(verb))put(f.surface,f.reading,verb,f.form);
    }
  }
  for(const [spellings,reading,meaning,pos] of EXAMPLE_SUPPLEMENT){
    for(const word of spellings.split('|')){
      const w={word,reading,meaning,pos,lang:'ko',exampleSupplement:true};
      put(word,reading,w,'');for(const f of exampleForms(w))put(f.surface,f.reading,w,f.form);
    }
  }
  exampleCustomRef=state.custom;exampleCustomLength=state.custom.length;return exampleIndex=index;
}
function exampleCandidates(surface,reading,index){
  const a=index.get(surface)||[];
  return reading?a.filter(x=>exampleKana(x.reading)===exampleKana(reading)):a;
}
function exampleUnits(e){
  const units=[], re=/\{([^{}|]+)\|([^{}|]+)\}/g;
  let last=0,offset=0,m;
  const push=(s,r='')=>{if(s){units.push({s,r,start:offset,end:offset+s.length});offset+=s.length}};
  const plain=s=>{for(const c of s)push(c)};
  if(e.f){
    while((m=re.exec(e.f))){plain(e.f.slice(last,m.index));push(m[1],m[2]);last=re.lastIndex}
    plain(e.f.slice(last));
    if(units.map(u=>u.s).join('')===e.ja)return units;
    units.length=0;offset=0;
  }
  plain(e.ja);return units;
}
function exampleTokenReading(units){
  if(!units.every(u=>u.r||/^[\p{Script=Hiragana}\p{Script=Katakana}ー]+$/u.test(u.s)))return '';
  return units.map(u=>u.r||u.s).join('');
}

function exampleRepairUnmatched(token,index){
  if(!token.word||exampleCandidates(token.surface,token.reading,index).length||exampleGrammar(token.surface,token.reading)||token.units.length<2)return [token];
  const units=token.units,n=units.length;
  // Dynamic programming over original ruby units, retaining unknown text; prefer
  // fewer fragments and known multi-character words, never split a ruby span.
  const dp=Array(n+1);dp[n]={score:0,parts:[]};
  for(let i=n-1;i>=0;i--){
    let best={score:dp[i+1].score-1,parts:[{units:[units[i]],known:false},...dp[i+1].parts]};
    for(let j=i+1;j<=Math.min(n,i+16);j++){
      const us=units.slice(i,j),surface=us.map(u=>u.s).join(''),reading=exampleTokenReading(us);
      if(surface.length<2||!reading||!/[\p{Script=Han}]/u.test(surface))continue;
      const candidates=exampleCandidates(surface,reading,index).filter(x=>x.form!=='연용형');
      if(!candidates.length)continue;
      // Require the recognized portion to contain an explicit source ruby.
      if(!us.some(u=>u.r))continue;
      const score=dp[j].score+surface.length*3-2;
      if(score>best.score)best={score,parts:[{units:us,known:true},...dp[j].parts]};
    }
    dp[i]=best;
  }
  if(!dp[0].parts.some(p=>p.known))return [token];
  const merged=[];
  for(const p of dp[0].parts){const prev=merged.at(-1);if(!p.known&&prev&&!prev.known)prev.units.push(...p.units);else merged.push({known:p.known,units:[...p.units]});}
  return merged.map(p=>({surface:p.units.map(u=>u.s).join(''),reading:exampleTokenReading(p.units),units:p.units,word:true}));
}

function exampleTokens(e,index,segmenter){
  const units=exampleUnits(e),segments=[...segmenter.segment(e.ja)],chunks=[];
  let cursor=0;
  for(const s of segments){
    const end=s.index+s.segment.length, prev=chunks.at(-1);
    if(prev&&units.some(u=>u.start<s.index&&u.end>s.index)){prev.end=end;prev.word=prev.word||s.isWordLike}
    else chunks.push({start:s.index,end,word:s.isWordLike});
  }
  const make=(start,end,word)=>{
    while(cursor<units.length&&units[cursor].end<=start)cursor++;
    const us=[];for(let i=cursor;i<units.length&&units[i].start<end;i++)us.push(units[i]);
    return {surface:e.ja.slice(start,end),reading:exampleTokenReading(us),units:us,word};
  };
  const result=[];
  for(let i=0;i<chunks.length;i++){
    const c=chunks[i];let t=make(c.start,c.end,c.word),best=i;
    if(c.word){
      for(let j=i+1;j<Math.min(i+7,chunks.length)&&chunks[j].word;j++){
        const suffix=e.ja.slice(c.end,chunks[j].end);
        if(!/^[\p{Script=Han}ぁ-ゖ]+$/u.test(suffix))break;
        const next=make(c.start,chunks[j].end,true);
        if(exampleCandidates(next.surface,next.reading,index).some(x=>x.form&&x.form!=='연용형'||x.w.exampleSupplement&&next.surface.length>=2&&!exampleCandidates(t.surface,t.reading,index).length)||Object.hasOwn(EXAMPLE_GRAMMAR,next.surface)&&exampleGrammar(next.surface,next.reading)){t=next;best=j}
      }
    }
    result.push(...exampleRepairUnmatched(t,index));i=best;
  }
  return result;
}

function exampleApplyMorphology(e,tokens,index,hints){
 if(!Array.isArray(hints)||!hints.length)return tokens;
 const units=exampleUnits(e),boundaries=new Set([0,...units.map(u=>u.end)]);
 const spans=[];let off=0;
 for(const t of tokens){const start=off;off+=t.surface.length;spans.push({start,end:off,t,known:!t.word||!!(exampleCandidates(t.surface,t.reading,index).length||exampleGrammar(t.surface,t.reading))});}
 if(off!==e.ja.length)return tokens;
 const accepted=[];let previous=0;
 for(const h of hints){
  if(!Array.isArray(h)||h.length!==3)continue;
  const [start,end,surface]=h;
  if(!Number.isInteger(start)||!Number.isInteger(end)||start<previous||end<=start||end>e.ja.length||!boundaries.has(start)||!boundaries.has(end)||e.ja.slice(start,end)!==surface)continue;
  if(spans.some(s=>s.start<end&&s.end>start&&s.known))continue;
  const us=units.filter(u=>u.start>=start&&u.end<=end),reading=exampleTokenReading(us);
  const matches=exampleCandidates(surface,reading,index).filter(x=>x.w.lang!=='en'&&x.form!=='연용형');
  if(!matches.length||(!reading&&new Set(matches.map(x=>exampleKana(x.reading))).size!==1))continue;
  accepted.push({start,end,t:{surface,reading,units:us,word:true}});previous=end;
 }
 if(!accepted.length)return tokens;
 const result=[];
 const append=(start,end)=>{if(start===end)return;for(const s of spans){
  const a=Math.max(start,s.start),b=Math.min(end,s.end);if(a>=b)continue;
  if(a===s.start&&b===s.end){result.push(s.t);continue;}
  const us=units.filter(u=>u.start>=a&&u.end<=b);
  result.push({surface:e.ja.slice(a,b),reading:exampleTokenReading(us),units:us,word:s.t.word});
 }};
 let cursor=0;
 for(const a of accepted){append(cursor,a.start);result.push(a.t);cursor=a.end;}
 append(cursor,e.ja.length);
 if(result.map(t=>t.units.map(u=>u.s).join('')).join('')!==e.ja)return tokens;
 return result;
}

function exampleSourceKey(e){
 let h=2166136261;const s=e.ja+'\0'+(e.f||'');
 for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}
 return (h>>>0).toString(36);
}
function examplePrecomputedTokens(e,entry){
 if(!Array.isArray(entry)||entry[0]!==exampleSourceKey(e)||typeof entry[1]!=='string'||!/^[1-9a-z]+$/.test(entry[1]))return null;
 let units=exampleUnits(e);
 // A source ruby group may be split only when every original character and
 // every original reading character is preserved in order.
 if(entry[2]){
  if(!Array.isArray(entry[2]))return null;
  const splitMap=new Map();
  for(const s of entry[2]){
   if(!Array.isArray(s)||s.length!==2||!Number.isInteger(s[0])||!Array.isArray(s[1])||splitMap.has(s[0]))return null;
   splitMap.set(s[0],s[1]);
  }
  const next=[];
  for(const u of units){
   if(!splitMap.has(u.start)){next.push(u);continue;}
   const pieces=splitMap.get(u.start);let off=u.start,reading='';
   if(!u.r||pieces.length<2)return null;
   for(const p of pieces){
    if(!Array.isArray(p)||p.length!==2||!Number.isInteger(p[0])||p[0]<=0||typeof p[1]!=='string'||!p[1]||off+p[0]>u.end)return null;
    next.push({s:e.ja.slice(off,off+p[0]),r:p[1],start:off,end:off+p[0]});off+=p[0];reading+=p[1];
   }
   if(off!==u.end||reading!==u.r)return null;
   splitMap.delete(u.start);
  }
  if(splitMap.size)return null;units=next;
 }
 const tokens=[];let off=0,i=0;
 for(const n of entry[1]){
  const end=off+parseInt(n,36),us=[];
  while(i<units.length&&units[i].end<=end)us.push(units[i++]);
  if(!us.length||us[0].start!==off||us.at(-1).end!==end)return null;
  const surface=e.ja.slice(off,end);
  tokens.push({surface,reading:exampleTokenReading(us),units:us,word:/[\p{L}\p{N}]/u.test(surface)});off=end;
 }
 return off===e.ja.length&&i===units.length?tokens:null;
}

function exampleDisplayTokens(e,index,segmenter){
 if(typeof URARA_EXAMPLE_SEGMENTS!=='undefined'){
  const stable=examplePrecomputedTokens(e,URARA_EXAMPLE_SEGMENTS[e.id]);if(stable)return stable;
 }
 if(!segmenter)return null;
 const tokens=exampleTokens(e,index,segmenter);
 if(typeof URARA_MORPH_BOUNDARIES==='undefined')return tokens;
 return exampleApplyMorphology(e,tokens,index,URARA_MORPH_BOUNDARIES[e.id]);
}

// Context glosses are optional editorial drafts, never inferred at click time.
function exampleContextAt(id,key,start,surface){
 if(typeof URARA_EXAMPLE_CONTEXT==='undefined'||!Number.isInteger(start)||start<0||typeof surface!=='string'||!surface)return null;
 const entry=URARA_EXAMPLE_CONTEXT[id];
 if(!Array.isArray(entry)||entry[0]!==key||!Array.isArray(entry[1]))return null;
 const found=entry[1].filter(x=>Array.isArray(x)&&x.length===6&&x[0]===start&&x[1]===surface&&x.slice(2).every(v=>typeof v==='string'&&v.trim()));
 if(found.length!==1)return null;
 const [, ,base,reading,gloss,note]=found[0];return {base,reading,gloss,note};
}
function exampleContextGloss(e,t){
 if(!t.word||!t.units?.length)return null;
 const start=t.units[0].start;
 if(e.ja.slice(start,start+t.surface.length)!==t.surface)return null;
 return exampleContextAt(e.id,exampleSourceKey(e),start,t.surface);
}

function interactiveSentence(e){
  try{
    if(typeof Intl.Segmenter==='function')exampleSegmenter??=new Intl.Segmenter('ja',{granularity:'word'});
    const tokens=exampleDisplayTokens(e,exampleDictionary(),exampleSegmenter);
    if(!tokens)return rubySentence(e);
    return tokens.map(t=>{
      const html=t.units.map(u=>state.exampleFur&&u.r?'<ruby>'+esc(u.s)+'<rt>'+esc(u.r)+'</rt></ruby>':esc(u.s)).join('');
      const context=exampleContextGloss(e,t);
      const attrs=context?' data-example-context-id="'+esc(e.id)+'" data-example-context-key="'+esc(exampleSourceKey(e))+'" data-example-context-start="'+t.units[0].start+'"':'';
      return t.word?'<button type="button" class="example-token" data-example-token="'+esc(t.surface)+'" data-example-reading="'+esc(t.reading)+'"'+attrs+' aria-pressed="false" aria-label="'+esc(t.surface)+' 뜻 확인">'+html+'</button>':html;
    }).join('');
  }catch{return rubySentence(e)}
}
function exampleLookupAction(el){
  if(el.dataset.exampleToken===undefined&&el.dataset.exampleClose===undefined)return false;
  const article=el.closest('.example-item'),panel=article?.querySelector('.example-lookup');
  if(!panel)return true;
  const previous=article.querySelector('.example-token[aria-pressed="true"]');
  article.querySelectorAll('.example-token').forEach(b=>b.setAttribute('aria-pressed','false'));
  if(el.dataset.exampleClose!==undefined||previous===el){panel.hidden=true;previous?.focus();return true}
  el.setAttribute('aria-pressed','true');
  const surface=el.dataset.exampleToken,reading=el.dataset.exampleReading;
  const matches=exampleCandidates(surface,reading,exampleDictionary());
  const particle=exampleGrammar(surface,reading);
  const context=el.dataset.exampleContextId!==undefined?exampleContextAt(el.dataset.exampleContextId,el.dataset.exampleContextKey,Number(el.dataset.exampleContextStart),surface):null;
  panel.innerHTML='<div class="row"><div><b lang="ja">'+esc(surface)+'</b>'+(reading&&!particle?'<small lang="ja"> · '+esc(reading)+'</small>':'')+'</div><button type="button" class="alt" data-example-close>닫기</button></div>'+
    (context?'<section class="example-context-gloss"><small>이 문장에서의 의미 · AI 작성 초안</small><p><b>'+esc(context.gloss)+'</b></p><div><b lang="ja">'+esc(context.base)+'</b> <small lang="ja">'+esc(context.reading)+'</small></div><small>'+esc(context.note)+'</small></section><small class="example-dictionary-label">사전적 의미 후보</small>':'')+
    (particle?'<p><b>문법·조사 용법 후보</b> · '+esc(particle[0])+'<br>'+esc(particle[1])+'</p>':'')+
    matches.slice(0,8).map(x=>'<div class="example-lookup-entry"><b lang="ja">'+esc(x.w.word)+'</b> <small lang="ja">'+esc(x.w.reading)+'</small><p>'+esc(x.w.meaning)+'</p><small>'+esc([x.w.level,posText(x.w.pos),x.form,x.w.lang==='en'?'영어 뜻':x.w.exampleSupplement?'예문 보충 뜻 초안':x.w.translationDraft?'한국어 초안':''].filter(Boolean).join(' · '))+'</small></div>').join('')+
    (matches.length>8?'<small>후보 '+matches.length+'개 중 8개 표시</small>':'')+
    (!matches.length&&!particle?(context?'<small>별도의 사전 후보는 아직 등록되지 않았습니다.</small>':'<p class="notice">등록된 뜻을 찾지 못했습니다. 분리 또는 활용형 분석이 정확하지 않을 수 있습니다.</p>'):'<small>사전적 의미 후보입니다. 문맥상 의미 및 품사는 확정하지 않습니다.</small>');
  panel.hidden=false;return true;
}

function examplesPanel(w){const list=examplesFor(w);return '<section class="panel example-panel"><div class="row"><h3>예문</h3><small>'+list.length+'개 · Tatoeba</small></div><p class="notice">단어를 누르면 사전 뜻 후보를 확인할 수 있습니다. 일부 예문은 문맥에 맞춘 한국어 뜻 초안도 제공합니다.</p><div class="example-options">'+btn(state.exampleFur?'후리가나 ON':'후리가나 OFF','exampleFur','alt')+btn(state.exampleMeaning?'해석 ON':'해석 OFF','exampleMeaning','alt')+'</div>'+ (list.length?list.map((e,i)=>'<article class="example-item"><p class="example-ja" lang="ja">'+interactiveSentence(e)+'</p><div class="example-lookup" aria-live="polite" hidden></div>'+(state.exampleMeaning?'<p class="example-meaning">'+esc(e.ko||e.en||'해석 없음')+'</p><small>'+(e.ko?'한국어 번역 초안':'영어 해석 · 한국어 미번역')+'</small>':'')+'<div class="example-actions"><button class="alt" data-example-word="'+esc(w.id)+'" data-example-index="'+i+'">▶ 문장 듣기 (TTS)</button><a href="https://tatoeba.org/sentences/show/'+e.id+'" target="_blank" rel="noopener noreferrer">출처 · 녹음 확인 ↗</a></div></article>').join(''):'<p class="notice">연결된 원본 예문이 아직 없습니다.</p>')+'</section>'}
function wordDetail(){const w=all().find(x=>x.id===detailId);if(!w)return '<p>단어를 찾을 수 없습니다.</p>'+btn('단어장','words','alt');return '<div class="row">'+btn('← 단어장','words','alt')+'<small>'+esc(w.level)+' · '+esc(posText(w.pos)||'품사 미확인')+'</small></div><section class="panel flash"><div class="reading" lang="ja">'+esc(w.reading)+'</div><div class="jp" lang="ja">'+esc(w.word)+'</div><div class="meaning">'+esc(w.meaning)+'</div><small>'+(w.lang==='en'?'영어 원문 뜻 · 한국어 검수 보류':w.translationDraft?'한국어 번역 초안':'한국어 뜻')+'</small>'+(w.reviewNote?'<p class="notice">검수 메모: '+esc(w.reviewNote)+'</p>':'')+(w.meaningEn?'<details><summary>영어 원문 뜻'+(w.reviewNote?' (검수 전 자료)':'')+'</summary><p>'+esc(w.meaningEn)+'</p>'+(w.reviewNote?'<small>원문 품사: '+esc(w.sourcePos||'미확인')+'</small>':'')+'</details>':'')+'<button class="alt" data-speak="'+esc(w.id)+'">▶ 단어 듣기 (TTS)</button></section>'+examplesPanel(w)}

function goto(t){tab=t;render()}
function render(){document.querySelectorAll('nav button').forEach(b=>{const active=b.dataset.tab===tab||(b.dataset.tab==='words'&&['kanji','kanjiDetail','detail'].includes(tab));b.classList.toggle('active',active);b.setAttribute('aria-current',active?'page':'false')});const view=({home,words,study:studyView,stats,settings,detail:wordDetail,kanji:kanjiCatalog,kanjiDetail:kanjiDetailView}[tab])();$('#main').innerHTML=tab==='home'?view.replace('<div class="grid growth">',kanjiHome()+'<div class="grid growth">'):tab==='words'?kanjiSwitch('words')+view:view;}
function streak(){let d=new Date();if(!state.daily[dayKey(d)])d.setDate(d.getDate()-1);let n=0;while(state.daily[dayKey(d)]>0){n++;d.setDate(d.getDate()-1)}return n}
function xp(){return Object.values(state.daily).reduce((a,b)=>a+b,0)*10}
function home(){let total=all(), learned=total.filter(w=>known(w)).length;return `<section class="panel welcome"><div><small>SPRING TRAINING CLUB</small><h2>오늘도 달려볼까요? 🌸</h2><p>일본어 실력은 매일의 작은 걸음에서.</p></div><img src="urara-icon-192.webp" alt="우라라 앱 아이콘" width="66" height="66"></section><div class="grid growth"><section class="panel"><small>연속 학습</small><div class="big">${streak()}<small>일</small></div></section><section class="panel"><small>트레이너 Lv. ${Math.floor(xp()/200)+1}</small><div class="big">${xp()}<small> XP</small></div>${bar(xp()%200/2)}</section></div><section class="panel hero"><div class="row"><small>오늘의 학습 · 목표 N2</small><small>${dayKey()}</small></div><div class="big">${today()} <small>/ ${state.goal}회</small></div>${bar(today()/state.goal*100)}<p>何度でも、一歩ずつ。 몇 번이고, 한 걸음씩.</p>${btn('오늘의 트레이닝','startToday','full')}</section><div class="grid"><section class="panel"><small>복습 대기 (유형별)</small><div class="big">${countDue()}</div>${btn('복습 트레이닝','review','alt full')}</section><section class="panel"><small>한자 뜻 숙련 단어</small><div class="big">${learned}<small> / ${total.length}</small></div>${btn('단어장 열기','words','alt full')}</section></div><section class="panel" style="margin-top:13px"><h3>급수별 진도</h3>${levels.map(l=>{const a=total.filter(w=>w.level===l),n=a.filter(w=>known(w)).length;return `<div class="row"><b>${l}</b><small>${n} / ${a.length}</small></div>${bar(n/a.length*100||0)}`}).join('')}</section><p class="notice">V0.3.8-alpha.138 · 한국어 기본 7923개 · 검수 보류 2개는 영어 보충 설정에서 선택. 급수 분류는 추정입니다.</p>`}
function words(){const q=query.trim().toLowerCase();const list=all().filter(w=>(filter==='ALL'||(filter==='WEAK'?Object.keys(modes).some(m=>rec(w,m)&&rec(w,m).interval<1):w.level===filter))&&[w.word,w.reading,w.meaning].some(x=>x.toLowerCase().includes(q)));return `<h2>단어장</h2><input id="search" type="search" placeholder="한자, 히라가나, 뜻 검색" value="${esc(query)}"><div class="chips">${['ALL',...levels,'WEAK'].map(l=>`<button class="${filter===l?'active':''}" data-filter="${l}">${l==='ALL'?'전체':l==='WEAK'?'취약':l}</button>`).join('')}</div><div id="wordlist">${wordList(list)}</div>`}
function wordList(list){const size=50,pages=Math.max(1,Math.ceil(list.length/size));wordPage=Math.min(wordPage,pages-1);const page=list.slice(wordPage*size,(wordPage+1)*size);return `<section class="panel"><small>${list.length}개 단어</small>${list.length?page.map(w=>`<div class="entry row"><div><span class="badge">${w.level}</span> <b lang="ja">${esc(w.word)}</b><p lang="ja">${esc(w.reading)}</p><p>${w.lang==='en'?'[영어] ':''}${esc(w.meaning)}</p>${w.pos?`<small>품사: ${esc(posText(w.pos))}</small><br>`:''}<small>${known(w)?'한자 뜻 숙련':rec(w,'kanji')?'학습 중':'미학습'}</small></div><div class="word-actions"><button class="alt" data-speak="${esc(w.id)}" aria-label="${esc(w.word)} 발음 듣기">▶ 듣기</button><button class="out" data-detail="${esc(w.id)}">상세 · ${examplesFor(w).length} 예문</button></div></div>`).join(''):'<p>검색 결과가 없습니다.</p>'}${pages>1?`<div class="row" style="margin-top:12px"><button class="alt" data-action="wordPrev" ${wordPage===0?'disabled':''}>이전</button><small>${wordPage+1} / ${pages} 페이지</small><button class="alt" data-action="wordNext" ${wordPage>=pages-1?'disabled':''}>다음</button></div>`:''}</section>`}
function shuffle(a){const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
function begin(level,mode,source,count){let candidates=all().filter(w=>level==='ALL'||w.level===level);let queue=[];if(source==='review'){queue=shuffle(candidates.flatMap(w=>Object.keys(modes).filter(m=>(mode==='ALL'||m===mode)&&due(w,m)).map(m=>({w,m}))))}else{const m=mode==='ALL'?'kanji':mode;let a=shuffle(candidates.filter(w=>due(w,m))), b=shuffle(candidates.filter(w=>!rec(w,m))), c=shuffle(candidates.filter(w=>rec(w,m)&&!due(w,m)));queue=(source==='new'?b:[...a,...b,...c]).map(w=>({w,m}));}study={deck:queue.slice(0,count),i:0,reveal:false,results:[],choices:null,selected:null};tab='study';render()}
function studyView(){if(!study)return `<h2>학습 시작</h2><section class="panel stack"><label>학습 급수${select('studyLevel',{ALL:'전체',N5:'N5',N4:'N4',N3:'N3',N2:'N2',N1:'N1'},setupLevel)}</label><label>학습 유형${select('mode',modes,setupMode)}</label><label>학습 대상${select('source',{mixed:'복습 우선 + 새 단어',new:'새 단어만',review:'복습 예정 단어만'},setupSource)}</label><label>문항 수${select('count',{10:'10개',20:'20개',30:'30개',50:'50개'},setupCount)}</label>${btn('학습 시작','begin','full')}<p class="notice">학습 유형마다 별도로 기록됩니다. 먼저 후리가나로 의미를 익히고 한자만 보고 읽는 연습을 추천합니다.</p></section>`;
const s=study;if(s.i>=s.deck.length){const n=s.results.length;return `<section class="panel"><h2>${n?'트레이닝 완료!':'학습할 단어가 없습니다'}</h2><p>${n?'오늘도 한 걸음 나아갔습니다.':'다른 급수나 유형을 선택하거나 새 단어를 학습하세요.'}</p><div class="grid">${['good','hard','again'].map((v,i)=>`<div><small>${['알고 있음','애매함','모르겠음'][i]}</small><div class="big">${s.results.filter(r=>r===v).length}</div></div>`).join('')}</div><hr class="divider">${btn('다른 학습 시작','resetStudy','full')}<br><br>${btn('홈으로','home','out full')}</section>`}
const {w,m}=s.deck[s.i];let prompt=m==='kana'?w.reading:m==='audio'?'耳で覚える':w.word;let answer=m==='reading'?w.reading:w.meaning;if(m==='quiz'&&!s.choices){s.choices=shuffle([w.meaning,...shuffle([...new Set(all().filter(x=>x.id!==w.id&&x.meaning!==w.meaning&&(x.lang||'ko')===(w.lang||'ko')).map(x=>x.meaning))]).slice(0,3)])}return `<div class="row"><small>${w.level} · ${modes[m]}${w.lang==='en'?' · 영어 뜻':''}</small>${btn('나가기','exitStudy','out')}</div>${bar(s.i/s.deck.length*100)}<div class="row"><small>${s.i+1} / ${s.deck.length}</small>${btn(state.fur?'후리가나 ON':'후리가나 OFF','toggleFur','alt')}</div><section class="panel flash" ${m!=='quiz'&&!s.reveal&&m!=='audio'?'data-action="reveal" role="button" tabindex="0"':''}>${(state.fur&&['kanji','quiz'].includes(m)||s.reveal)&&m!=='kana'?`<div class="reading" lang="ja">${esc(w.reading)}</div>`:''}<div class="jp" lang="ja">${esc(prompt)}</div>${m==='audio'||s.reveal?btn('▶ 발음 듣기','speakCurrent','alt'):''}${s.reveal?`<div class="meaning">${esc(answer)}</div>${m==='reading'?`<small>${esc(w.meaning)}</small>`:m==='audio'||m==='kana'?`<small lang="ja">${esc(w.word)}</small>`:''}`:`<small>${m==='quiz'?'정답을 선택하세요':m==='audio'?'발음을 듣고 의미를 떠올리세요':'정답을 떠올려 보세요'}</small>`}</section>${s.reveal?examplesPanel(w):''}${m==='quiz'?`<div>${s.choices.map((c,i)=>`<button class="choice ${s.selected!==null?(c===w.meaning?'correct':s.selected===i?'wrong':''):''}" data-choice="${i}" ${s.selected!==null?'disabled':''}>${esc(c)}</button>`).join('')}</div>${s.selected!==null?btn('다음 문항','quizNext','full'):''}`:s.reveal?`<div class="rating">${[['again','모르겠음','10분 후'],['hard','애매함','짧게 복습'],['good','알고 있음','간격 늘리기']].map(([v,t,d])=>`<button class="${v}" data-rate="${v}">${t}<small>${d}</small></button>`).join('')}</div>`:btn('정답 확인','reveal','full')}`}
function rate(v){const s=study;if(!s||s.i>=s.deck.length)return;const {w,m}=s.deck[s.i],k=w.id+'|'+m,old=rec(w,m)||{interval:0,count:0,good:0};let interval=v==='again'?10/1440:v==='hard'?Math.max(.5,old.interval*1.2):Math.max(1,old.interval*2.5);interval=Math.min(365,interval);const t=now();state.records[k]={interval,due:t+interval*DAY,last:t,count:old.count+1,good:old.good+(v==='good'?1:0)};const date=dayKey();state.daily[date]=(state.daily[date]||0)+1;save();s.results.push(v);s.i++;s.reveal=false;s.choices=null;s.selected=null;render()}
function stats(){let entries=Object.values(state.records), attempted=entries.reduce((a,r)=>a+r.count,0), correct=entries.reduce((a,r)=>a+r.good,0);const recent=Array.from({length:7},(_,i)=>{const d=new Date();d.setDate(d.getDate()-6+i);return {k:dayKey(d),label:`${d.getMonth()+1}/${d.getDate()}`}});return `<h2>학습 통계</h2><div class="grid"><section class="panel"><small>전체 학습 횟수</small><div class="big">${attempted}</div></section><section class="panel"><small>알고 있음 비율</small><div class="big">${attempted?Math.round(correct/attempted*100):0}%</div></section></div><section class="panel" style="margin-top:13px"><h3>최근 7일</h3><div class="daygrid">${recent.map(d=>`<div><small>${d.label}</small><b>${state.daily[d.k]||0}</b></div>`).join('')}</div></section><section class="panel"><h3>학습 유형별 숙련도</h3>${Object.entries(modes).map(([m,label])=>{const total=all().length,n=all().filter(w=>known(w,m)).length;return `<div class="row"><span>${label}</span><small>${n}/${total}</small></div>${bar(n/total*100)}`}).join('')}<small>숙련 기준: 현재 복습 간격 3일 이상. 실제 시험 점수 예측이 아닙니다.</small></section>`}
function settings(){return `<h2>설정</h2><section class="panel stack"><label>일일 목표 (학습 횟수)${select('goal',{10:'10회',20:'20회',30:'30회',50:'50회',100:'100회'},state.goal)}</label><label>기본 급수${select('defaultLevel',Object.fromEntries(levels.map(l=>[l,l])),state.level)}</label><label><input style="width:auto" type="checkbox" id="furSetting" ${state.fur?'checked':''}> 후리가나 기본 표시 (한자 뜻 학습)</label><label><input style="width:auto" type="checkbox" id="englishSetting" ${state.english?'checked':''}> 검수 보류 영어 어휘 포함 (2개)</label><p class="notice">기본은 한국어만 학습합니다. N1 뜻 2개는 검수 보류 상태로 영어 원문만 선택적으로 표시합니다. 전체 번역은 학습용 초안이며 공식 급수 목록이 아닙니다. <a href="data-sources.html">데이터 출처 및 라이선스</a></p><label>일본어 음성 속도${select('ttsRate',{0.65:'0.65배 · 느리게',0.85:'0.85배 · 기본',1:'1배 · 보통',1.15:'1.15배 · 빠르게'},state.ttsRate)}</label><p class="notice">단어와 문장 모두 기기 TTS로 읽습니다. 원어민 녹음 파일은 아직 포함하지 않습니다.</p>${btn('일본어 음성 테스트','ttsTest','alt')}</section><section class="panel stack"><h3>학습 데이터 관리</h3>${btn('백업 내보내기 (JSON)','export','out')}${btn('백업 불러오기','import','out')}<input type="file" id="backupFile" accept=".json,application/json" hidden>${btn('단어 추가 (TSV 파일)','importWords','out')}<input type="file" id="wordsFile" accept=".tsv,.txt,text/plain" hidden><p class="notice">TSV 형식: 급수 탭 한자 탭 읽기 탭 한국어 뜻 (한 줄에 한 단어). 예: N3　希望　きぼう　희망. 실제 탭으로 구분하세요. 학습 기록은 이 기기/브라우저에 저장됩니다. APK로 옮길 때 백업을 이용하세요.</p>${btn('학습 기록 초기화','clear','out danger')}</section><p class="notice">Urara v0.3.8-alpha.138 · 한국어 기본 7923개 · 검수 보류 영어 어휘 2개 · 비공식 급수 분류 · 단순 간격 반복(아직 FSRS 아님) · 오프라인 음성은 기기 음성팩에 따라 달라집니다.</p>`}
function download(){const blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=`urara-${dayKey()}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
let installEvent;window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvent=e;$('#install').hidden=false});$('#install').onclick=async()=>{if(installEvent){await installEvent.prompt();installEvent=null;$('#install').hidden=true}};
document.addEventListener('click',e=>{const el=e.target.closest('button,[data-action]');if(!el)return;if(exampleLookupAction(el))return;if(kanjiAction(el))return;if(el.dataset.tab){goto(el.dataset.tab);return}if(el.dataset.filter){filter=el.dataset.filter;wordPage=0;render();return}if(el.dataset.detail){detailId=el.dataset.detail;goto('detail');return}if(el.dataset.exampleWord){const w=all().find(w=>w.id===el.dataset.exampleWord),ex=w&&examplesFor(w)[Number(el.dataset.exampleIndex)];if(ex)speak({reading:ex.ja});return}if(el.dataset.speak){const w=all().find(w=>w.id===el.dataset.speak);if(w)speak(w);return}if(el.dataset.rate){rate(el.dataset.rate);return}if(el.dataset.choice!==undefined&&study.selected===null){study.selected=Number(el.dataset.choice);study.reveal=true;render();return}const a=el.dataset.action;switch(a){case'exampleFur':state.exampleFur=!state.exampleFur;save();render();break;case'exampleMeaning':state.exampleMeaning=!state.exampleMeaning;save();render();break;case'wordPrev':wordPage=Math.max(0,wordPage-1);render();break;case'wordNext':wordPage++;render();break;case'home':goto('home');break;case'words':goto('words');break;case'startToday':begin(state.level,'kanji','mixed',state.goal);break;case'review':begin('ALL','ALL','review',state.goal);break;case'begin':begin(setupLevel,setupMode,setupSource,setupCount);break;case'resetStudy':study=null;render();break;case'exitStudy':if(confirm('학습을 종료하시겠습니까? 완료한 문항은 저장됩니다.')){study=null;render()}break;case'toggleFur':state.fur=!state.fur;save();render();break;case'reveal':study.reveal=true;render();break;case'speakCurrent':speak(study.deck[study.i].w);break;case'quizNext':rate(study.choices[study.selected]===study.deck[study.i].w.meaning?'good':'again');break;case'ttsTest':speak({reading:'こんにちは。日本語を勉強しましょう。'});break;case'export':download();break;case'import':$('#backupFile').click();break;case'importWords':$('#wordsFile').click();break;case'clear':if(confirm('모든 학습 기록을 지울까요? 추가 단어와 설정은 유지됩니다.')){state.records={};state.daily={};study=null;save();render()}break;}});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('.flash[data-action]')){e.preventDefault();study.reveal=true;render()}});
document.addEventListener('input',e=>{if(e.target.id==='kanjiSearch'){kanjiQuery=e.target.value;kanjiCatalogPage=0;kanjiRefreshGrid();return}if(e.target.id==='search'){query=e.target.value;wordPage=0;const q=query.trim().toLowerCase();$('#wordlist').innerHTML=wordList(all().filter(w=>(filter==='ALL'||(filter==='WEAK'?Object.keys(modes).some(m=>rec(w,m)&&rec(w,m).interval<1):w.level===filter))&&[w.word,w.reading,w.meaning].some(x=>x.toLowerCase().includes(q))))}});
document.addEventListener('change',async e=>{let t=e.target;switch(t.id){case'studyLevel':setupLevel=t.value;break;case'mode':setupMode=t.value;break;case'source':setupSource=t.value;break;case'count':setupCount=Number(t.value);break;case'ttsRate':state.ttsRate=Number(t.value);save();break;case'goal':state.goal=Number(t.value);save();break;case'defaultLevel':state.level=t.value;setupLevel=t.value;save();break;case'furSetting':state.fur=t.checked;save();break;case'englishSetting':state.english=t.checked;study=null;save();render();break;case'backupFile':if(t.files[0])try{let next=validate(JSON.parse(await t.files[0].text()));if(confirm('현재 기록을 백업 파일의 기록으로 교체할까요?')){state=next;study=null;setupLevel=state.level;save();render();toast('백업 복원 완료')}}catch{toast('백업 파일을 읽을 수 없습니다.')}finally{t.value=''}break;case'wordsFile':if(t.files[0])try{const lines=(await t.files[0].text()).replace(/^\uFEFF/,'').split(/\r?\n/);let n=0;const ids=importKeys();for(const l of lines){const [level,word,reading,meaning]=l.split('\t').map(x=>x.trim());if(!levels.includes(level)||!word||!reading||!meaning)continue;const k=level+'|'+word+'|'+reading;if(ids.has(k)||state.custom.length>=20000)continue;ids.add(k);state.custom.push({id:'custom-'+k,level,word,reading,meaning});n++;}save();render();toast(`${n}개 단어 추가`)}catch{toast('단어 파일을 읽을 수 없습니다.')}finally{t.value=''}break;}});
render();window.URARA_SPLASH?.ready();if(!window.URARA_SPLASH){document.getElementById?.('app-shell')?.removeAttribute('inert');const splash=document.getElementById?.('urara-splash');if(splash)splash.hidden=true;}if('serviceWorker'in navigator&&location.protocol!=='file:'&&!window.Capacitor?.isNativePlatform?.())window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>toast('오프라인 설치 실패: HTTPS 또는 localhost를 확인하세요.')));
