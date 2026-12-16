// Original editorial learning data. Selected readings and unofficial learning bands; not exhaustive. See KANJI-STUDY.md.
const URARA_KANJI = [
  {
    "char": "日",
    "level": "N5",
    "korean": "날 일",
    "meaning": "해, 날, 날짜",
    "on": [
      "にち",
      "じつ"
    ],
    "kun": [
      "ひ",
      "か"
    ],
    "examples": [
      {
        "type": "o",
        "key": "にち",
        "word": "日曜日",
        "reading": "にちようび",
        "meaning": "일요일"
      },
      {
        "type": "o",
        "key": "じつ",
        "word": "休日",
        "reading": "きゅうじつ",
        "meaning": "휴일"
      },
      {
        "type": "k",
        "key": "ひ",
        "word": "日",
        "reading": "ひ",
        "meaning": "날, 해"
      },
      {
        "type": "k",
        "key": "か",
        "word": "三日",
        "reading": "みっか",
        "meaning": "3일, 사흘 또는 매월 3일"
      },
      {
        "type": "o",
        "key": "にち",
        "word": "毎日",
        "reading": "まいにち",
        "meaning": "매일"
      },
      {
        "type": "o",
        "key": "じつ",
        "word": "本日",
        "reading": "ほんじつ",
        "meaning": "오늘"
      },
      {
        "type": "k",
        "key": "ひ",
        "word": "日帰り",
        "reading": "ひがえり",
        "meaning": "당일치기"
      },
      {
        "type": "k",
        "key": "か",
        "word": "十日",
        "reading": "とおか",
        "meaning": "열흘 또는 매월 10일"
      }
    ]
  },
  {
    "char": "一",
    "level": "N5",
    "korean": "한 일",
    "meaning": "하나, 첫째",
    "on": [
      "いち",
      "いつ"
    ],
    "kun": [
      "ひと",
      "ひと.つ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "いち",
        "word": "一年",
        "reading": "いちねん",
        "meaning": "1년"
      },
      {
        "type": "k",
        "key": "ひと",
        "word": "一つ",
        "reading": "ひとつ",
        "meaning": "하나"
      },
      {
        "type": "o",
        "key": "いつ",
        "word": "唯一",
        "reading": "ゆいいつ",
        "meaning": "유일"
      },
      {
        "type": "o",
        "key": "いち",
        "word": "一日",
        "reading": "いちにち",
        "meaning": "하루, 온종일"
      },
      {
        "type": "k",
        "key": "ひと",
        "word": "一人",
        "reading": "ひとり",
        "meaning": "한 사람"
      }
    ]
  },
  {
    "char": "二",
    "level": "N5",
    "korean": "두 이",
    "meaning": "둘",
    "on": [
      "に"
    ],
    "kun": [
      "ふた",
      "ふた.つ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "に",
        "word": "二月",
        "reading": "にがつ",
        "meaning": "2월"
      },
      {
        "type": "k",
        "key": "ふた",
        "word": "二つ",
        "reading": "ふたつ",
        "meaning": "둘"
      }
    ]
  },
  {
    "char": "三",
    "level": "N5",
    "korean": "석 삼",
    "meaning": "셋",
    "on": [
      "さん"
    ],
    "kun": [
      "み",
      "み.つ",
      "みっ.つ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "さん",
        "word": "三月",
        "reading": "さんがつ",
        "meaning": "3월"
      },
      {
        "type": "k",
        "key": "みっ",
        "word": "三つ",
        "reading": "みっつ",
        "meaning": "셋"
      },
      {
        "type": "k",
        "key": "みっ",
        "word": "三日",
        "reading": "みっか",
        "meaning": "3일"
      },
      {
        "type": "k",
        "key": "み",
        "word": "三日月",
        "reading": "みかづき",
        "meaning": "초승달"
      }
    ]
  },
  {
    "char": "四",
    "level": "N5",
    "korean": "넉 사",
    "meaning": "넷",
    "on": [
      "し"
    ],
    "kun": [
      "よ",
      "よ.つ",
      "よっ.つ",
      "よん"
    ],
    "examples": [
      {
        "type": "o",
        "key": "し",
        "word": "四月",
        "reading": "しがつ",
        "meaning": "4월"
      },
      {
        "type": "k",
        "key": "よっ",
        "word": "四つ",
        "reading": "よっつ",
        "meaning": "넷"
      },
      {
        "type": "k",
        "key": "よん",
        "word": "四",
        "reading": "よん",
        "meaning": "넷"
      },
      {
        "type": "k",
        "key": "よ",
        "word": "四つ角",
        "reading": "よつかど",
        "meaning": "네거리"
      }
    ]
  },
  {
    "char": "五",
    "level": "N5",
    "korean": "다섯 오",
    "meaning": "다섯",
    "on": [
      "ご"
    ],
    "kun": [
      "いつ",
      "いつ.つ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ご",
        "word": "五月",
        "reading": "ごがつ",
        "meaning": "5월"
      },
      {
        "type": "k",
        "key": "いつ",
        "word": "五つ",
        "reading": "いつつ",
        "meaning": "다섯"
      }
    ]
  },
  {
    "char": "六",
    "level": "N5",
    "korean": "여섯 륙",
    "meaning": "여섯",
    "on": [
      "ろく"
    ],
    "kun": [
      "む",
      "む.つ",
      "むっ.つ",
      "むい"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ろく",
        "word": "六月",
        "reading": "ろくがつ",
        "meaning": "6월"
      },
      {
        "type": "k",
        "key": "むっ",
        "word": "六つ",
        "reading": "むっつ",
        "meaning": "여섯"
      },
      {
        "type": "k",
        "key": "むい",
        "word": "六日",
        "reading": "むいか",
        "meaning": "6일"
      },
      {
        "type": "k",
        "key": "む",
        "word": "六つ切り",
        "reading": "むつぎり",
        "meaning": "육절판 사진, 여섯 조각으로 자름"
      }
    ]
  },
  {
    "char": "七",
    "level": "N5",
    "korean": "일곱 칠",
    "meaning": "일곱",
    "on": [
      "しち"
    ],
    "kun": [
      "なな",
      "なな.つ",
      "なの"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しち",
        "word": "七月",
        "reading": "しちがつ",
        "meaning": "7월"
      },
      {
        "type": "k",
        "key": "なな",
        "word": "七つ",
        "reading": "ななつ",
        "meaning": "일곱"
      },
      {
        "type": "k",
        "key": "なの",
        "word": "七日",
        "reading": "なのか",
        "meaning": "7일"
      }
    ]
  },
  {
    "char": "八",
    "level": "N5",
    "korean": "여덟 팔",
    "meaning": "여덟",
    "on": [
      "はち"
    ],
    "kun": [
      "や",
      "や.つ",
      "やっ.つ",
      "よう"
    ],
    "examples": [
      {
        "type": "o",
        "key": "はち",
        "word": "八月",
        "reading": "はちがつ",
        "meaning": "8월"
      },
      {
        "type": "k",
        "key": "やっ",
        "word": "八つ",
        "reading": "やっつ",
        "meaning": "여덟"
      },
      {
        "type": "k",
        "key": "よう",
        "word": "八日",
        "reading": "ようか",
        "meaning": "8일"
      },
      {
        "type": "k",
        "key": "や",
        "word": "八重",
        "reading": "やえ",
        "meaning": "여러 겹"
      }
    ]
  },
  {
    "char": "九",
    "level": "N5",
    "korean": "아홉 구",
    "meaning": "아홉",
    "on": [
      "きゅう",
      "く"
    ],
    "kun": [
      "ここの",
      "ここの.つ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "きゅう",
        "word": "九十",
        "reading": "きゅうじゅう",
        "meaning": "구십 (90)"
      },
      {
        "type": "o",
        "key": "く",
        "word": "九月",
        "reading": "くがつ",
        "meaning": "9월"
      },
      {
        "type": "k",
        "key": "ここの",
        "word": "九つ",
        "reading": "ここのつ",
        "meaning": "아홉"
      }
    ]
  },
  {
    "char": "十",
    "level": "N5",
    "korean": "열 십",
    "meaning": "열",
    "on": [
      "じゅう",
      "じっ"
    ],
    "kun": [
      "とお",
      "と"
    ],
    "examples": [
      {
        "type": "o",
        "key": "じゅう",
        "word": "十",
        "reading": "じゅう",
        "meaning": "열"
      },
      {
        "type": "o",
        "key": "じゅう",
        "word": "十円",
        "reading": "じゅうえん",
        "meaning": "10엔"
      },
      {
        "type": "k",
        "key": "とお",
        "word": "十",
        "reading": "とお",
        "meaning": "열"
      },
      {
        "type": "o",
        "key": "じっ",
        "word": "十回",
        "reading": "じっかい",
        "meaning": "열 번"
      },
      {
        "type": "k",
        "key": "と",
        "word": "十重",
        "reading": "とえ",
        "meaning": "열 겹"
      }
    ]
  },
  {
    "char": "百",
    "level": "N5",
    "korean": "일백 백",
    "meaning": "백",
    "on": [
      "ひゃく"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "ひゃく",
        "word": "百",
        "reading": "ひゃく",
        "meaning": "백"
      },
      {
        "type": "o",
        "key": "ひゃく",
        "word": "百円",
        "reading": "ひゃくえん",
        "meaning": "100엔"
      }
    ]
  },
  {
    "char": "千",
    "level": "N5",
    "korean": "일천 천",
    "meaning": "천",
    "on": [
      "せん"
    ],
    "kun": [
      "ち"
    ],
    "examples": [
      {
        "type": "o",
        "key": "せん",
        "word": "千",
        "reading": "せん",
        "meaning": "천"
      },
      {
        "type": "o",
        "key": "せん",
        "word": "千円",
        "reading": "せんえん",
        "meaning": "1000엔"
      },
      {
        "type": "k",
        "key": "ち",
        "word": "千鳥",
        "reading": "ちどり",
        "meaning": "물떼새"
      }
    ]
  },
  {
    "char": "万",
    "level": "N5",
    "korean": "일만 만",
    "meaning": "만",
    "on": [
      "まん",
      "ばん"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "まん",
        "word": "一万",
        "reading": "いちまん",
        "meaning": "1만"
      },
      {
        "type": "o",
        "key": "ばん",
        "word": "万歳",
        "reading": "ばんざい",
        "meaning": "만세"
      }
    ]
  },
  {
    "char": "円",
    "level": "N5",
    "korean": "둥글 원",
    "meaning": "원, 엔, 둥글다",
    "on": [
      "えん"
    ],
    "kun": [
      "まる.い"
    ],
    "examples": [
      {
        "type": "o",
        "key": "えん",
        "word": "百円",
        "reading": "ひゃくえん",
        "meaning": "100엔"
      },
      {
        "type": "k",
        "key": "まる",
        "word": "円い",
        "reading": "まるい",
        "meaning": "둥글다"
      }
    ]
  },
  {
    "char": "年",
    "level": "N5",
    "korean": "해 년",
    "meaning": "해, 나이",
    "on": [
      "ねん"
    ],
    "kun": [
      "とし"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ねん",
        "word": "来年",
        "reading": "らいねん",
        "meaning": "내년"
      },
      {
        "type": "k",
        "key": "とし",
        "word": "年",
        "reading": "とし",
        "meaning": "해, 나이"
      }
    ]
  },
  {
    "char": "月",
    "level": "N5",
    "korean": "달 월",
    "meaning": "달, 월",
    "on": [
      "げつ",
      "がつ"
    ],
    "kun": [
      "つき"
    ],
    "examples": [
      {
        "type": "o",
        "key": "げつ",
        "word": "月曜日",
        "reading": "げつようび",
        "meaning": "월요일"
      },
      {
        "type": "o",
        "key": "がつ",
        "word": "一月",
        "reading": "いちがつ",
        "meaning": "1월"
      },
      {
        "type": "k",
        "key": "つき",
        "word": "月",
        "reading": "つき",
        "meaning": "달"
      }
    ]
  },
  {
    "char": "火",
    "level": "N5",
    "korean": "불 화",
    "meaning": "불",
    "on": [
      "か"
    ],
    "kun": [
      "ひ",
      "ほ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "か",
        "word": "火曜日",
        "reading": "かようび",
        "meaning": "화요일"
      },
      {
        "type": "k",
        "key": "ひ",
        "word": "火",
        "reading": "ひ",
        "meaning": "불"
      },
      {
        "type": "k",
        "key": "ほ",
        "word": "火影",
        "reading": "ほかげ",
        "meaning": "불빛"
      }
    ]
  },
  {
    "char": "水",
    "level": "N5",
    "korean": "물 수",
    "meaning": "물",
    "on": [
      "すい"
    ],
    "kun": [
      "みず"
    ],
    "examples": [
      {
        "type": "o",
        "key": "すい",
        "word": "水曜日",
        "reading": "すいようび",
        "meaning": "수요일"
      },
      {
        "type": "k",
        "key": "みず",
        "word": "水",
        "reading": "みず",
        "meaning": "물"
      }
    ]
  },
  {
    "char": "木",
    "level": "N5",
    "korean": "나무 목",
    "meaning": "나무",
    "on": [
      "もく",
      "ぼく"
    ],
    "kun": [
      "き",
      "こ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "もく",
        "word": "木曜日",
        "reading": "もくようび",
        "meaning": "목요일"
      },
      {
        "type": "k",
        "key": "き",
        "word": "木",
        "reading": "き",
        "meaning": "나무"
      },
      {
        "type": "o",
        "key": "ぼく",
        "word": "木刀",
        "reading": "ぼくとう",
        "meaning": "목검"
      },
      {
        "type": "k",
        "key": "こ",
        "word": "木の葉",
        "reading": "このは",
        "meaning": "나뭇잎"
      }
    ]
  },
  {
    "char": "金",
    "level": "N5",
    "korean": "쇠 금",
    "meaning": "금, 돈",
    "on": [
      "きん",
      "こん"
    ],
    "kun": [
      "かね",
      "かな"
    ],
    "examples": [
      {
        "type": "o",
        "key": "きん",
        "word": "金曜日",
        "reading": "きんようび",
        "meaning": "금요일"
      },
      {
        "type": "k",
        "key": "かね",
        "word": "お金",
        "reading": "おかね",
        "meaning": "돈"
      },
      {
        "type": "o",
        "key": "こん",
        "word": "金色",
        "reading": "こんじき",
        "meaning": "금빛"
      },
      {
        "type": "k",
        "key": "かな",
        "word": "金物",
        "reading": "かなもの",
        "meaning": "금속 제품"
      }
    ]
  },
  {
    "char": "土",
    "level": "N5",
    "korean": "흙 토",
    "meaning": "흙, 땅",
    "on": [
      "ど",
      "と"
    ],
    "kun": [
      "つち"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ど",
        "word": "土曜日",
        "reading": "どようび",
        "meaning": "토요일"
      },
      {
        "type": "o",
        "key": "と",
        "word": "土地",
        "reading": "とち",
        "meaning": "토지"
      },
      {
        "type": "k",
        "key": "つち",
        "word": "土",
        "reading": "つち",
        "meaning": "흙"
      }
    ]
  },
  {
    "char": "人",
    "level": "N5",
    "korean": "사람 인",
    "meaning": "사람",
    "on": [
      "じん",
      "にん"
    ],
    "kun": [
      "ひと"
    ],
    "examples": [
      {
        "type": "o",
        "key": "じん",
        "word": "日本人",
        "reading": "にほんじん",
        "meaning": "일본인"
      },
      {
        "type": "o",
        "key": "にん",
        "word": "三人",
        "reading": "さんにん",
        "meaning": "세 사람"
      },
      {
        "type": "k",
        "key": "ひと",
        "word": "人",
        "reading": "ひと",
        "meaning": "사람"
      }
    ]
  },
  {
    "char": "男",
    "level": "N5",
    "korean": "사내 남",
    "meaning": "남자",
    "on": [
      "だん",
      "なん"
    ],
    "kun": [
      "おとこ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "だん",
        "word": "男性",
        "reading": "だんせい",
        "meaning": "남성"
      },
      {
        "type": "o",
        "key": "なん",
        "word": "長男",
        "reading": "ちょうなん",
        "meaning": "장남"
      },
      {
        "type": "k",
        "key": "おとこ",
        "word": "男",
        "reading": "おとこ",
        "meaning": "남자"
      }
    ]
  },
  {
    "char": "女",
    "level": "N5",
    "korean": "계집 녀(여)",
    "meaning": "여자",
    "on": [
      "じょ",
      "にょ",
      "にょう"
    ],
    "kun": [
      "おんな",
      "め"
    ],
    "examples": [
      {
        "type": "o",
        "key": "じょ",
        "word": "女性",
        "reading": "じょせい",
        "meaning": "여성"
      },
      {
        "type": "k",
        "key": "おんな",
        "word": "女の子",
        "reading": "おんなのこ",
        "meaning": "여자아이"
      },
      {
        "type": "o",
        "key": "にょ",
        "word": "天女",
        "reading": "てんにょ",
        "meaning": "선녀"
      },
      {
        "type": "k",
        "key": "め",
        "word": "女神",
        "reading": "めがみ",
        "meaning": "여신"
      },
      {
        "type": "o",
        "key": "にょう",
        "word": "女房",
        "reading": "にょうぼう",
        "meaning": "아내(자기 아내를 가리키는 구어적 표현)"
      }
    ]
  },
  {
    "char": "子",
    "level": "N5",
    "korean": "아들 자",
    "meaning": "아이, 자식",
    "on": [
      "し",
      "す"
    ],
    "kun": [
      "こ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "し",
        "word": "女子",
        "reading": "じょし",
        "meaning": "여자"
      },
      {
        "type": "k",
        "key": "こ",
        "word": "子供",
        "reading": "こども",
        "meaning": "아이"
      },
      {
        "type": "o",
        "key": "す",
        "word": "椅子",
        "reading": "いす",
        "meaning": "의자"
      },
      {
        "type": "k",
        "key": "こ",
        "word": "子犬",
        "reading": "こいぬ",
        "meaning": "강아지"
      }
    ]
  },
  {
    "char": "父",
    "level": "N5",
    "korean": "아비 부",
    "meaning": "아버지",
    "on": [
      "ふ"
    ],
    "kun": [
      "ちち"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ふ",
        "word": "父母",
        "reading": "ふぼ",
        "meaning": "부모"
      },
      {
        "type": "k",
        "key": "ちち",
        "word": "父",
        "reading": "ちち",
        "meaning": "아버지"
      }
    ]
  },
  {
    "char": "母",
    "level": "N5",
    "korean": "어미 모",
    "meaning": "어머니",
    "on": [
      "ぼ"
    ],
    "kun": [
      "はは"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ぼ",
        "word": "母国",
        "reading": "ぼこく",
        "meaning": "모국"
      },
      {
        "type": "k",
        "key": "はは",
        "word": "母",
        "reading": "はは",
        "meaning": "어머니"
      }
    ]
  },
  {
    "char": "友",
    "level": "N5",
    "korean": "벗 우",
    "meaning": "친구",
    "on": [
      "ゆう"
    ],
    "kun": [
      "とも"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ゆう",
        "word": "友人",
        "reading": "ゆうじん",
        "meaning": "친구"
      },
      {
        "type": "k",
        "key": "とも",
        "word": "友達",
        "reading": "ともだち",
        "meaning": "친구"
      }
    ]
  },
  {
    "char": "名",
    "level": "N5",
    "korean": "이름 명",
    "meaning": "이름",
    "on": [
      "めい",
      "みょう"
    ],
    "kun": [
      "な"
    ],
    "examples": [
      {
        "type": "o",
        "key": "めい",
        "word": "有名",
        "reading": "ゆうめい",
        "meaning": "유명함, 유명하다"
      },
      {
        "type": "o",
        "key": "みょう",
        "word": "名字",
        "reading": "みょうじ",
        "meaning": "성씨"
      },
      {
        "type": "k",
        "key": "な",
        "word": "名前",
        "reading": "なまえ",
        "meaning": "이름"
      },
      {
        "type": "o",
        "key": "めい",
        "word": "名刺",
        "reading": "めいし",
        "meaning": "명함"
      }
    ]
  },
  {
    "char": "本",
    "level": "N5",
    "korean": "근본 본",
    "meaning": "책, 근본",
    "on": [
      "ほん"
    ],
    "kun": [
      "もと"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ほん",
        "word": "本",
        "reading": "ほん",
        "meaning": "책"
      },
      {
        "type": "k",
        "key": "もと",
        "word": "本",
        "reading": "もと",
        "meaning": "근본"
      }
    ]
  },
  {
    "char": "国",
    "level": "N5",
    "korean": "나라 국",
    "meaning": "나라",
    "on": [
      "こく"
    ],
    "kun": [
      "くに"
    ],
    "examples": [
      {
        "type": "o",
        "key": "こく",
        "word": "外国",
        "reading": "がいこく",
        "meaning": "외국"
      },
      {
        "type": "k",
        "key": "くに",
        "word": "国",
        "reading": "くに",
        "meaning": "나라"
      }
    ]
  },
  {
    "char": "学",
    "level": "N5",
    "korean": "배울 학",
    "meaning": "배우다, 학문",
    "on": [
      "がく"
    ],
    "kun": [
      "まな.ぶ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "がく",
        "word": "学生",
        "reading": "がくせい",
        "meaning": "학생"
      },
      {
        "type": "k",
        "key": "まな",
        "word": "学ぶ",
        "reading": "まなぶ",
        "meaning": "배우다"
      }
    ]
  },
  {
    "char": "校",
    "level": "N5",
    "korean": "학교 교",
    "meaning": "학교",
    "on": [
      "こう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "こう",
        "word": "学校",
        "reading": "がっこう",
        "meaning": "학교"
      }
    ]
  },
  {
    "char": "先",
    "level": "N5",
    "korean": "먼저 선",
    "meaning": "앞, 먼저",
    "on": [
      "せん"
    ],
    "kun": [
      "さき"
    ],
    "examples": [
      {
        "type": "o",
        "key": "せん",
        "word": "先生",
        "reading": "せんせい",
        "meaning": "선생님"
      },
      {
        "type": "k",
        "key": "さき",
        "word": "先",
        "reading": "さき",
        "meaning": "앞"
      }
    ]
  },
  {
    "char": "生",
    "level": "N5",
    "korean": "날 생",
    "meaning": "살다, 태어나다, 생",
    "on": [
      "せい",
      "しょう"
    ],
    "kun": [
      "い.きる",
      "い.かす",
      "い.ける",
      "う.まれる",
      "う.む",
      "お.う",
      "は.える",
      "は.やす",
      "き",
      "なま"
    ],
    "examples": [
      {
        "type": "o",
        "key": "せい",
        "word": "学生",
        "reading": "がくせい",
        "meaning": "학생"
      },
      {
        "type": "o",
        "key": "しょう",
        "word": "一生",
        "reading": "いっしょう",
        "meaning": "일생"
      },
      {
        "type": "k",
        "key": "い",
        "word": "生きる",
        "reading": "いきる",
        "meaning": "살다"
      },
      {
        "type": "k",
        "key": "う",
        "word": "生まれる",
        "reading": "うまれる",
        "meaning": "태어나다"
      },
      {
        "type": "k",
        "key": "なま",
        "word": "生",
        "reading": "なま",
        "meaning": "날것"
      },
      {
        "type": "k",
        "key": "は",
        "word": "生える",
        "reading": "はえる",
        "meaning": "자라다, 나다"
      },
      {
        "type": "k",
        "key": "は",
        "word": "生やす",
        "reading": "はやす",
        "meaning": "자라게 하다"
      },
      {
        "type": "k",
        "key": "う",
        "word": "生む",
        "reading": "うむ",
        "meaning": "낳다"
      },
      {
        "type": "k",
        "key": "お",
        "word": "生い立ち",
        "reading": "おいたち",
        "meaning": "성장 과정, 자라 온 내력"
      },
      {
        "type": "k",
        "key": "き",
        "word": "生地",
        "reading": "きじ",
        "meaning": "옷감, 반죽"
      },
      {
        "type": "k",
        "key": "い",
        "word": "生かす",
        "reading": "いかす",
        "meaning": "살리다, 활용하다"
      },
      {
        "type": "k",
        "key": "い",
        "word": "生ける",
        "reading": "いける",
        "meaning": "꽃이나 가지를 꽃병에 꽂다"
      }
    ]
  },
  {
    "char": "語",
    "level": "N5",
    "korean": "말씀 어",
    "meaning": "말, 언어",
    "on": [
      "ご"
    ],
    "kun": [
      "かた.る",
      "かた.らう"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ご",
        "word": "日本語",
        "reading": "にほんご",
        "meaning": "일본어"
      },
      {
        "type": "k",
        "key": "かた",
        "word": "語る",
        "reading": "かたる",
        "meaning": "이야기하다"
      },
      {
        "type": "k",
        "key": "かた",
        "word": "語らう",
        "reading": "かたらう",
        "meaning": "서로 이야기를 나누다"
      }
    ]
  },
  {
    "char": "話",
    "level": "N5",
    "korean": "말씀 화",
    "meaning": "말, 이야기",
    "on": [
      "わ"
    ],
    "kun": [
      "はな.す",
      "はなし"
    ],
    "examples": [
      {
        "type": "o",
        "key": "わ",
        "word": "電話",
        "reading": "でんわ",
        "meaning": "전화"
      },
      {
        "type": "k",
        "key": "はな",
        "word": "話す",
        "reading": "はなす",
        "meaning": "말하다"
      },
      {
        "type": "k",
        "key": "はなし",
        "word": "話",
        "reading": "はなし",
        "meaning": "이야기"
      }
    ]
  },
  {
    "char": "読",
    "level": "N5",
    "korean": "읽을 독",
    "meaning": "읽다",
    "on": [
      "どく",
      "とく",
      "とう"
    ],
    "kun": [
      "よ.む"
    ],
    "examples": [
      {
        "type": "o",
        "key": "どく",
        "word": "読書",
        "reading": "どくしょ",
        "meaning": "독서"
      },
      {
        "type": "k",
        "key": "よ",
        "word": "読む",
        "reading": "よむ",
        "meaning": "읽다"
      },
      {
        "type": "o",
        "key": "とく",
        "word": "読本",
        "reading": "とくほん",
        "meaning": "독본, 읽기 교재"
      },
      {
        "type": "o",
        "key": "とう",
        "word": "読点",
        "reading": "とうてん",
        "meaning": "일본어 쉼표"
      }
    ]
  },
  {
    "char": "書",
    "level": "N5",
    "korean": "글 서",
    "meaning": "글, 쓰다",
    "on": [
      "しょ"
    ],
    "kun": [
      "か.く"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しょ",
        "word": "辞書",
        "reading": "じしょ",
        "meaning": "사전"
      },
      {
        "type": "k",
        "key": "か",
        "word": "書く",
        "reading": "かく",
        "meaning": "쓰다"
      }
    ]
  },
  {
    "char": "聞",
    "level": "N5",
    "korean": "들을 문",
    "meaning": "듣다, 묻다",
    "on": [
      "ぶん",
      "もん"
    ],
    "kun": [
      "き.く",
      "き.こえる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ぶん",
        "word": "新聞",
        "reading": "しんぶん",
        "meaning": "신문"
      },
      {
        "type": "k",
        "key": "き",
        "word": "聞く",
        "reading": "きく",
        "meaning": "듣다, 묻다"
      },
      {
        "type": "o",
        "key": "もん",
        "word": "前代未聞",
        "reading": "ぜんだいみもん",
        "meaning": "전대미문"
      },
      {
        "type": "k",
        "key": "き",
        "word": "聞こえる",
        "reading": "きこえる",
        "meaning": "들리다"
      }
    ]
  },
  {
    "char": "見",
    "level": "N5",
    "korean": "볼 견",
    "meaning": "보다, 보이다",
    "on": [
      "けん"
    ],
    "kun": [
      "み.る",
      "み.える",
      "み.せる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "けん",
        "word": "見学",
        "reading": "けんがく",
        "meaning": "견학"
      },
      {
        "type": "k",
        "key": "み",
        "word": "見る",
        "reading": "みる",
        "meaning": "보다"
      },
      {
        "type": "k",
        "key": "み",
        "word": "見える",
        "reading": "みえる",
        "meaning": "보이다"
      },
      {
        "type": "k",
        "key": "み",
        "word": "見せる",
        "reading": "みせる",
        "meaning": "보여 주다"
      }
    ]
  },
  {
    "char": "食",
    "level": "N5",
    "korean": "먹을 식",
    "meaning": "먹다, 식사",
    "on": [
      "しょく",
      "じき"
    ],
    "kun": [
      "く.う",
      "く.らう",
      "た.べる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しょく",
        "word": "食事",
        "reading": "しょくじ",
        "meaning": "식사"
      },
      {
        "type": "k",
        "key": "た",
        "word": "食べる",
        "reading": "たべる",
        "meaning": "먹다"
      },
      {
        "type": "k",
        "key": "く",
        "word": "食う",
        "reading": "くう",
        "meaning": "먹다"
      },
      {
        "type": "o",
        "key": "じき",
        "word": "断食",
        "reading": "だんじき",
        "meaning": "단식"
      },
      {
        "type": "k",
        "key": "く",
        "word": "食らう",
        "reading": "くらう",
        "meaning": "먹다(거친 표현), 타격 등을 당하다"
      }
    ]
  },
  {
    "char": "飲",
    "level": "N5",
    "korean": "마실 음",
    "meaning": "마시다",
    "on": [
      "いん"
    ],
    "kun": [
      "の.む"
    ],
    "examples": [
      {
        "type": "o",
        "key": "いん",
        "word": "飲食",
        "reading": "いんしょく",
        "meaning": "음식 섭취"
      },
      {
        "type": "k",
        "key": "の",
        "word": "飲む",
        "reading": "のむ",
        "meaning": "마시다"
      }
    ]
  },
  {
    "char": "行",
    "level": "N5",
    "korean": "다닐 행",
    "meaning": "가다, 행하다",
    "on": [
      "こう",
      "ぎょう",
      "あん"
    ],
    "kun": [
      "い.く",
      "ゆ.く",
      "おこな.う"
    ],
    "examples": [
      {
        "type": "o",
        "key": "こう",
        "word": "旅行",
        "reading": "りょこう",
        "meaning": "여행"
      },
      {
        "type": "o",
        "key": "ぎょう",
        "word": "行事",
        "reading": "ぎょうじ",
        "meaning": "행사"
      },
      {
        "type": "k",
        "key": "い",
        "word": "行く",
        "reading": "いく",
        "meaning": "가다"
      },
      {
        "type": "k",
        "key": "おこな",
        "word": "行う",
        "reading": "おこなう",
        "meaning": "행하다"
      },
      {
        "type": "k",
        "key": "ゆ",
        "word": "行く",
        "reading": "ゆく",
        "meaning": "가다"
      },
      {
        "type": "o",
        "key": "あん",
        "word": "行脚",
        "reading": "あんぎゃ",
        "meaning": "여행하며 돌아다님"
      },
      {
        "type": "o",
        "key": "こう",
        "word": "銀行",
        "reading": "ぎんこう",
        "meaning": "은행"
      }
    ]
  },
  {
    "char": "来",
    "level": "N5",
    "korean": "올 래(내)",
    "meaning": "오다",
    "on": [
      "らい"
    ],
    "kun": [
      "く.る",
      "きた.る",
      "きた.す"
    ],
    "examples": [
      {
        "type": "o",
        "key": "らい",
        "word": "来週",
        "reading": "らいしゅう",
        "meaning": "다음 주"
      },
      {
        "type": "k",
        "key": "く",
        "word": "来る",
        "reading": "くる",
        "meaning": "오다"
      },
      {
        "type": "k",
        "key": "きた",
        "word": "来る",
        "reading": "きたる",
        "meaning": "오다, 도래하다(문어적)"
      },
      {
        "type": "k",
        "key": "きた",
        "word": "来す",
        "reading": "きたす",
        "meaning": "어떤 결과나 상태를 초래하다"
      }
    ]
  },
  {
    "char": "入",
    "level": "N5",
    "korean": "들 입",
    "meaning": "들어가다, 넣다",
    "on": [
      "にゅう"
    ],
    "kun": [
      "い.る",
      "い.れる",
      "はい.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "にゅう",
        "word": "入学",
        "reading": "にゅうがく",
        "meaning": "입학"
      },
      {
        "type": "k",
        "key": "はい",
        "word": "入る",
        "reading": "はいる",
        "meaning": "들어가다"
      },
      {
        "type": "k",
        "key": "い",
        "word": "入れる",
        "reading": "いれる",
        "meaning": "넣다"
      },
      {
        "type": "k",
        "key": "い",
        "word": "入り口",
        "reading": "いりぐち",
        "meaning": "입구"
      },
      {
        "type": "k",
        "key": "い",
        "word": "入る",
        "reading": "いる",
        "meaning": "들어가다(문어 또는 일부 관용 표현)"
      }
    ]
  },
  {
    "char": "出",
    "level": "N5",
    "korean": "날 출",
    "meaning": "나가다, 내다",
    "on": [
      "しゅつ",
      "すい"
    ],
    "kun": [
      "で.る",
      "だ.す"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しゅつ",
        "word": "出発",
        "reading": "しゅっぱつ",
        "meaning": "출발"
      },
      {
        "type": "k",
        "key": "で",
        "word": "出る",
        "reading": "でる",
        "meaning": "나가다"
      },
      {
        "type": "k",
        "key": "だ",
        "word": "出す",
        "reading": "だす",
        "meaning": "내다"
      },
      {
        "type": "o",
        "key": "すい",
        "word": "出納",
        "reading": "すいとう",
        "meaning": "출납"
      }
    ]
  },
  {
    "char": "休",
    "level": "N5",
    "korean": "쉴 휴",
    "meaning": "쉬다",
    "on": [
      "きゅう"
    ],
    "kun": [
      "やす.む",
      "やす.まる",
      "やす.める"
    ],
    "examples": [
      {
        "type": "o",
        "key": "きゅう",
        "word": "休日",
        "reading": "きゅうじつ",
        "meaning": "휴일"
      },
      {
        "type": "k",
        "key": "やす",
        "word": "休む",
        "reading": "やすむ",
        "meaning": "쉬다"
      },
      {
        "type": "k",
        "key": "やす",
        "word": "休める",
        "reading": "やすめる",
        "meaning": "쉬게 하다"
      },
      {
        "type": "k",
        "key": "やす",
        "word": "休まる",
        "reading": "やすまる",
        "meaning": "몸이나 마음이 편히 쉬게 되다"
      }
    ]
  },
  {
    "char": "時",
    "level": "N5",
    "korean": "때 시",
    "meaning": "시간, 때",
    "on": [
      "じ"
    ],
    "kun": [
      "とき"
    ],
    "examples": [
      {
        "type": "o",
        "key": "じ",
        "word": "時間",
        "reading": "じかん",
        "meaning": "시간"
      },
      {
        "type": "k",
        "key": "とき",
        "word": "時",
        "reading": "とき",
        "meaning": "때"
      }
    ]
  },
  {
    "char": "間",
    "level": "N5",
    "korean": "사이 간",
    "meaning": "사이, 간격",
    "on": [
      "かん",
      "けん"
    ],
    "kun": [
      "あいだ",
      "ま"
    ],
    "examples": [
      {
        "type": "o",
        "key": "かん",
        "word": "時間",
        "reading": "じかん",
        "meaning": "시간"
      },
      {
        "type": "o",
        "key": "けん",
        "word": "人間",
        "reading": "にんげん",
        "meaning": "인간"
      },
      {
        "type": "k",
        "key": "あいだ",
        "word": "間",
        "reading": "あいだ",
        "meaning": "사이"
      },
      {
        "type": "k",
        "key": "ま",
        "word": "間",
        "reading": "ま",
        "meaning": "틈"
      },
      {
        "type": "k",
        "key": "ま",
        "word": "間に合う",
        "reading": "まにあう",
        "meaning": "시간에 맞다"
      }
    ]
  },
  {
    "char": "分",
    "level": "N5",
    "korean": "나눌 분",
    "meaning": "나누다, 분",
    "on": [
      "ぶん",
      "ふん",
      "ぶ"
    ],
    "kun": [
      "わ.ける",
      "わ.かれる",
      "わ.かる",
      "わ.かつ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ぶん",
        "word": "半分",
        "reading": "はんぶん",
        "meaning": "절반"
      },
      {
        "type": "o",
        "key": "ふん",
        "word": "五分",
        "reading": "ごふん",
        "meaning": "5분"
      },
      {
        "type": "k",
        "key": "わ",
        "word": "分かる",
        "reading": "わかる",
        "meaning": "알다"
      },
      {
        "type": "k",
        "key": "わ",
        "word": "分ける",
        "reading": "わける",
        "meaning": "나누다"
      },
      {
        "type": "o",
        "key": "ぶ",
        "word": "一分",
        "reading": "いちぶ",
        "meaning": "일부분, 1퍼센트(할·푼 단위)"
      },
      {
        "type": "k",
        "key": "わ",
        "word": "分かれる",
        "reading": "わかれる",
        "meaning": "나뉘다"
      },
      {
        "type": "k",
        "key": "わ",
        "word": "分かつ",
        "reading": "わかつ",
        "meaning": "나누다, 구분하다(문어적)"
      }
    ]
  },
  {
    "char": "半",
    "level": "N5",
    "korean": "반 반",
    "meaning": "절반",
    "on": [
      "はん"
    ],
    "kun": [
      "なか.ば"
    ],
    "examples": [
      {
        "type": "o",
        "key": "はん",
        "word": "半分",
        "reading": "はんぶん",
        "meaning": "절반"
      },
      {
        "type": "k",
        "key": "なか",
        "word": "半ば",
        "reading": "なかば",
        "meaning": "중간"
      }
    ]
  },
  {
    "char": "今",
    "level": "N5",
    "korean": "이제 금",
    "meaning": "지금",
    "on": [
      "こん",
      "きん"
    ],
    "kun": [
      "いま"
    ],
    "examples": [
      {
        "type": "o",
        "key": "こん",
        "word": "今月",
        "reading": "こんげつ",
        "meaning": "이번 달"
      },
      {
        "type": "k",
        "key": "いま",
        "word": "今",
        "reading": "いま",
        "meaning": "지금"
      },
      {
        "type": "o",
        "key": "きん",
        "word": "今上",
        "reading": "きんじょう",
        "meaning": "현재 재위 중인 천황"
      }
    ]
  },
  {
    "char": "毎",
    "level": "N5",
    "korean": "매양 매",
    "meaning": "매번, 매",
    "on": [
      "まい"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "まい",
        "word": "毎日",
        "reading": "まいにち",
        "meaning": "매일"
      }
    ]
  },
  {
    "char": "午",
    "level": "N5",
    "korean": "낮 오",
    "meaning": "정오",
    "on": [
      "ご"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "ご",
        "word": "午後",
        "reading": "ごご",
        "meaning": "오후"
      }
    ]
  },
  {
    "char": "前",
    "level": "N5",
    "korean": "앞 전",
    "meaning": "앞, 이전",
    "on": [
      "ぜん"
    ],
    "kun": [
      "まえ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ぜん",
        "word": "午前",
        "reading": "ごぜん",
        "meaning": "오전"
      },
      {
        "type": "k",
        "key": "まえ",
        "word": "前",
        "reading": "まえ",
        "meaning": "앞"
      }
    ]
  },
  {
    "char": "後",
    "level": "N5",
    "korean": "뒤 후",
    "meaning": "뒤, 이후",
    "on": [
      "ご",
      "こう"
    ],
    "kun": [
      "のち",
      "うし.ろ",
      "あと",
      "おく.れる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ご",
        "word": "午後",
        "reading": "ごご",
        "meaning": "오후"
      },
      {
        "type": "o",
        "key": "こう",
        "word": "後半",
        "reading": "こうはん",
        "meaning": "후반"
      },
      {
        "type": "k",
        "key": "うし",
        "word": "後ろ",
        "reading": "うしろ",
        "meaning": "뒤"
      },
      {
        "type": "k",
        "key": "あと",
        "word": "後",
        "reading": "あと",
        "meaning": "이후"
      },
      {
        "type": "k",
        "key": "のち",
        "word": "後",
        "reading": "のち",
        "meaning": "나중"
      },
      {
        "type": "k",
        "key": "おく",
        "word": "後れる",
        "reading": "おくれる",
        "meaning": "뒤처지다"
      }
    ]
  },
  {
    "char": "上",
    "level": "N5",
    "korean": "위 상",
    "meaning": "위, 올리다",
    "on": [
      "じょう",
      "しょう"
    ],
    "kun": [
      "うえ",
      "うわ",
      "かみ",
      "あ.げる",
      "あ.がる",
      "のぼ.る",
      "のぼ.せる",
      "のぼ.す"
    ],
    "examples": [
      {
        "type": "o",
        "key": "じょう",
        "word": "上手",
        "reading": "じょうず",
        "meaning": "잘함"
      },
      {
        "type": "k",
        "key": "うえ",
        "word": "上",
        "reading": "うえ",
        "meaning": "위"
      },
      {
        "type": "k",
        "key": "あ",
        "word": "上げる",
        "reading": "あげる",
        "meaning": "올리다"
      },
      {
        "type": "k",
        "key": "うわ",
        "word": "上着",
        "reading": "うわぎ",
        "meaning": "겉옷"
      },
      {
        "type": "k",
        "key": "のぼ",
        "word": "上る",
        "reading": "のぼる",
        "meaning": "오르다"
      },
      {
        "type": "o",
        "key": "しょう",
        "word": "上人",
        "reading": "しょうにん",
        "meaning": "고승에 대한 존칭"
      },
      {
        "type": "k",
        "key": "かみ",
        "word": "川上",
        "reading": "かわかみ",
        "meaning": "강 상류"
      },
      {
        "type": "k",
        "key": "あ",
        "word": "上がる",
        "reading": "あがる",
        "meaning": "올라가다"
      },
      {
        "type": "k",
        "key": "のぼ",
        "word": "上せる",
        "reading": "のぼせる",
        "meaning": "위로 올리다, 명단 등에 올리다"
      },
      {
        "type": "k",
        "key": "のぼ",
        "word": "上す",
        "reading": "のぼす",
        "meaning": "위로 올리다, 논의 대상으로 삼다(문어적)"
      }
    ]
  },
  {
    "char": "下",
    "level": "N5",
    "korean": "아래 하",
    "meaning": "아래, 내리다",
    "on": [
      "か",
      "げ"
    ],
    "kun": [
      "した",
      "しも",
      "もと",
      "さ.げる",
      "さ.がる",
      "くだ.る",
      "くだ.す",
      "くだ.さる",
      "お.ろす",
      "お.りる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "か",
        "word": "地下鉄",
        "reading": "ちかてつ",
        "meaning": "지하철"
      },
      {
        "type": "o",
        "key": "げ",
        "word": "下車",
        "reading": "げしゃ",
        "meaning": "하차"
      },
      {
        "type": "k",
        "key": "した",
        "word": "下",
        "reading": "した",
        "meaning": "아래"
      },
      {
        "type": "k",
        "key": "さ",
        "word": "下げる",
        "reading": "さげる",
        "meaning": "내리다"
      },
      {
        "type": "k",
        "key": "くだ",
        "word": "下る",
        "reading": "くだる",
        "meaning": "내려가다"
      },
      {
        "type": "k",
        "key": "お",
        "word": "下りる",
        "reading": "おりる",
        "meaning": "내리다"
      },
      {
        "type": "k",
        "key": "しも",
        "word": "川下",
        "reading": "かわしも",
        "meaning": "강 하류"
      },
      {
        "type": "k",
        "key": "もと",
        "word": "足下",
        "reading": "あしもと",
        "meaning": "발밑"
      },
      {
        "type": "k",
        "key": "さ",
        "word": "下がる",
        "reading": "さがる",
        "meaning": "내려가다"
      },
      {
        "type": "k",
        "key": "くだ",
        "word": "下さる",
        "reading": "くださる",
        "meaning": "주시다"
      },
      {
        "type": "k",
        "key": "くだ",
        "word": "下す",
        "reading": "くだす",
        "meaning": "판단이나 명령을 내리다"
      },
      {
        "type": "k",
        "key": "お",
        "word": "下ろす",
        "reading": "おろす",
        "meaning": "내리다, 내려놓다"
      }
    ]
  },
  {
    "char": "中",
    "level": "N5",
    "korean": "가운데 중",
    "meaning": "안, 가운데",
    "on": [
      "ちゅう",
      "じゅう"
    ],
    "kun": [
      "なか"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ちゅう",
        "word": "中学",
        "reading": "ちゅうがく",
        "meaning": "중학교"
      },
      {
        "type": "k",
        "key": "なか",
        "word": "中",
        "reading": "なか",
        "meaning": "안"
      },
      {
        "type": "o",
        "key": "じゅう",
        "word": "一年中",
        "reading": "いちねんじゅう",
        "meaning": "일 년 내내"
      }
    ]
  },
  {
    "char": "外",
    "level": "N5",
    "korean": "바깥 외",
    "meaning": "밖, 외부",
    "on": [
      "がい",
      "げ"
    ],
    "kun": [
      "そと",
      "ほか",
      "はず.す",
      "はず.れる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "がい",
        "word": "外国",
        "reading": "がいこく",
        "meaning": "외국"
      },
      {
        "type": "k",
        "key": "そと",
        "word": "外",
        "reading": "そと",
        "meaning": "밖"
      },
      {
        "type": "k",
        "key": "はず",
        "word": "外す",
        "reading": "はずす",
        "meaning": "빼다"
      },
      {
        "type": "o",
        "key": "げ",
        "word": "外科",
        "reading": "げか",
        "meaning": "외과"
      },
      {
        "type": "k",
        "key": "はず",
        "word": "外れる",
        "reading": "はずれる",
        "meaning": "빠지다"
      },
      {
        "type": "k",
        "key": "ほか",
        "word": "外",
        "reading": "ほか",
        "meaning": "그 밖, 그 외"
      }
    ]
  },
  {
    "char": "左",
    "level": "N5",
    "korean": "왼 좌",
    "meaning": "왼쪽",
    "on": [
      "さ"
    ],
    "kun": [
      "ひだり"
    ],
    "examples": [
      {
        "type": "o",
        "key": "さ",
        "word": "左右",
        "reading": "さゆう",
        "meaning": "좌우"
      },
      {
        "type": "k",
        "key": "ひだり",
        "word": "左",
        "reading": "ひだり",
        "meaning": "왼쪽"
      }
    ]
  },
  {
    "char": "右",
    "level": "N5",
    "korean": "오른 우",
    "meaning": "오른쪽",
    "on": [
      "う",
      "ゆう"
    ],
    "kun": [
      "みぎ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ゆう",
        "word": "左右",
        "reading": "さゆう",
        "meaning": "좌우"
      },
      {
        "type": "k",
        "key": "みぎ",
        "word": "右",
        "reading": "みぎ",
        "meaning": "오른쪽"
      },
      {
        "type": "o",
        "key": "う",
        "word": "右折",
        "reading": "うせつ",
        "meaning": "우회전"
      }
    ]
  },
  {
    "char": "東",
    "level": "N5",
    "korean": "동녘 동",
    "meaning": "동쪽",
    "on": [
      "とう"
    ],
    "kun": [
      "ひがし"
    ],
    "examples": [
      {
        "type": "o",
        "key": "とう",
        "word": "東京",
        "reading": "とうきょう",
        "meaning": "도쿄"
      },
      {
        "type": "k",
        "key": "ひがし",
        "word": "東",
        "reading": "ひがし",
        "meaning": "동쪽"
      }
    ]
  },
  {
    "char": "西",
    "level": "N5",
    "korean": "서녘 서",
    "meaning": "서쪽",
    "on": [
      "せい",
      "さい"
    ],
    "kun": [
      "にし"
    ],
    "examples": [
      {
        "type": "o",
        "key": "せい",
        "word": "西洋",
        "reading": "せいよう",
        "meaning": "서양"
      },
      {
        "type": "k",
        "key": "にし",
        "word": "西",
        "reading": "にし",
        "meaning": "서쪽"
      },
      {
        "type": "o",
        "key": "さい",
        "word": "関西",
        "reading": "かんさい",
        "meaning": "간사이 지방"
      }
    ]
  },
  {
    "char": "南",
    "level": "N5",
    "korean": "남녘 남",
    "meaning": "남쪽",
    "on": [
      "なん",
      "な"
    ],
    "kun": [
      "みなみ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "なん",
        "word": "南北",
        "reading": "なんぼく",
        "meaning": "남북"
      },
      {
        "type": "k",
        "key": "みなみ",
        "word": "南",
        "reading": "みなみ",
        "meaning": "남쪽"
      },
      {
        "type": "o",
        "key": "な",
        "word": "南無",
        "reading": "なむ",
        "meaning": "귀의함(불교 용어)"
      }
    ]
  },
  {
    "char": "北",
    "level": "N5",
    "korean": "북녘 북",
    "meaning": "북쪽",
    "on": [
      "ほく"
    ],
    "kun": [
      "きた"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ほく",
        "word": "北極",
        "reading": "ほっきょく",
        "meaning": "북극"
      },
      {
        "type": "k",
        "key": "きた",
        "word": "北",
        "reading": "きた",
        "meaning": "북쪽"
      }
    ]
  },
  {
    "char": "大",
    "level": "N5",
    "korean": "큰 대",
    "meaning": "크다",
    "on": [
      "だい",
      "たい"
    ],
    "kun": [
      "おお",
      "おお.きい",
      "おお.いに"
    ],
    "examples": [
      {
        "type": "o",
        "key": "だい",
        "word": "大学",
        "reading": "だいがく",
        "meaning": "대학교"
      },
      {
        "type": "o",
        "key": "たい",
        "word": "大切",
        "reading": "たいせつ",
        "meaning": "중요함"
      },
      {
        "type": "k",
        "key": "おお",
        "word": "大きい",
        "reading": "おおきい",
        "meaning": "크다"
      },
      {
        "type": "k",
        "key": "おお",
        "word": "大いに",
        "reading": "おおいに",
        "meaning": "크게, 매우, 마음껏"
      }
    ]
  },
  {
    "char": "小",
    "level": "N5",
    "korean": "작을 소",
    "meaning": "작다",
    "on": [
      "しょう"
    ],
    "kun": [
      "ちい.さい",
      "こ",
      "お"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しょう",
        "word": "小学校",
        "reading": "しょうがっこう",
        "meaning": "초등학교"
      },
      {
        "type": "k",
        "key": "ちい",
        "word": "小さい",
        "reading": "ちいさい",
        "meaning": "작다"
      },
      {
        "type": "k",
        "key": "こ",
        "word": "小鳥",
        "reading": "ことり",
        "meaning": "작은 새"
      },
      {
        "type": "k",
        "key": "お",
        "word": "小川",
        "reading": "おがわ",
        "meaning": "작은 개울"
      }
    ]
  },
  {
    "char": "高",
    "level": "N5",
    "korean": "높을 고",
    "meaning": "높다, 비싸다",
    "on": [
      "こう"
    ],
    "kun": [
      "たか.い",
      "たか",
      "たか.まる",
      "たか.める"
    ],
    "examples": [
      {
        "type": "o",
        "key": "こう",
        "word": "高校",
        "reading": "こうこう",
        "meaning": "고등학교"
      },
      {
        "type": "k",
        "key": "たか",
        "word": "高い",
        "reading": "たかい",
        "meaning": "높다, 비싸다"
      },
      {
        "type": "k",
        "key": "たか",
        "word": "高まる",
        "reading": "たかまる",
        "meaning": "높아지다, 고조되다"
      },
      {
        "type": "k",
        "key": "たか",
        "word": "高める",
        "reading": "たかめる",
        "meaning": "높이다, 향상시키다"
      }
    ]
  },
  {
    "char": "長",
    "level": "N5",
    "korean": "긴 장",
    "meaning": "길다, 우두머리",
    "on": [
      "ちょう"
    ],
    "kun": [
      "なが.い"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ちょう",
        "word": "社長",
        "reading": "しゃちょう",
        "meaning": "사장"
      },
      {
        "type": "k",
        "key": "なが",
        "word": "長い",
        "reading": "ながい",
        "meaning": "길다"
      }
    ]
  },
  {
    "char": "山",
    "level": "N5",
    "korean": "메 산",
    "meaning": "산",
    "on": [
      "さん"
    ],
    "kun": [
      "やま"
    ],
    "examples": [
      {
        "type": "o",
        "key": "さん",
        "word": "登山",
        "reading": "とざん",
        "meaning": "등산"
      },
      {
        "type": "k",
        "key": "やま",
        "word": "山",
        "reading": "やま",
        "meaning": "산"
      }
    ]
  },
  {
    "char": "川",
    "level": "N5",
    "korean": "내 천",
    "meaning": "강",
    "on": [
      "せん"
    ],
    "kun": [
      "かわ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "せん",
        "word": "河川",
        "reading": "かせん",
        "meaning": "하천"
      },
      {
        "type": "k",
        "key": "かわ",
        "word": "川",
        "reading": "かわ",
        "meaning": "강"
      }
    ]
  },
  {
    "char": "天",
    "level": "N5",
    "korean": "하늘 천",
    "meaning": "하늘",
    "on": [
      "てん"
    ],
    "kun": [
      "あめ",
      "あま"
    ],
    "examples": [
      {
        "type": "o",
        "key": "てん",
        "word": "天気",
        "reading": "てんき",
        "meaning": "날씨"
      },
      {
        "type": "k",
        "key": "あま",
        "word": "天の川",
        "reading": "あまのがわ",
        "meaning": "은하수"
      },
      {
        "type": "k",
        "key": "あめ",
        "word": "天",
        "reading": "あめ",
        "meaning": "하늘(문어적)"
      }
    ]
  },
  {
    "char": "気",
    "level": "N5",
    "korean": "기운 기",
    "meaning": "기운, 마음",
    "on": [
      "き",
      "け"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "き",
        "word": "元気",
        "reading": "げんき",
        "meaning": "건강, 기운"
      },
      {
        "type": "o",
        "key": "け",
        "word": "気配",
        "reading": "けはい",
        "meaning": "기척"
      }
    ]
  },
  {
    "char": "雨",
    "level": "N5",
    "korean": "비 우",
    "meaning": "비",
    "on": [
      "う"
    ],
    "kun": [
      "あめ",
      "あま"
    ],
    "examples": [
      {
        "type": "o",
        "key": "う",
        "word": "雨天",
        "reading": "うてん",
        "meaning": "비 오는 날"
      },
      {
        "type": "k",
        "key": "あめ",
        "word": "雨",
        "reading": "あめ",
        "meaning": "비"
      },
      {
        "type": "k",
        "key": "あま",
        "word": "雨具",
        "reading": "あまぐ",
        "meaning": "우비, 우산 등"
      }
    ]
  },
  {
    "char": "白",
    "level": "N5",
    "korean": "흰 백",
    "meaning": "희다",
    "on": [
      "はく",
      "びゃく"
    ],
    "kun": [
      "しろ",
      "しら",
      "しろ.い"
    ],
    "examples": [
      {
        "type": "o",
        "key": "はく",
        "word": "白紙",
        "reading": "はくし",
        "meaning": "백지"
      },
      {
        "type": "k",
        "key": "しろ",
        "word": "白い",
        "reading": "しろい",
        "meaning": "희다"
      },
      {
        "type": "o",
        "key": "びゃく",
        "word": "白夜",
        "reading": "びゃくや",
        "meaning": "백야"
      },
      {
        "type": "k",
        "key": "しら",
        "word": "白髪",
        "reading": "しらが",
        "meaning": "흰머리"
      }
    ]
  },
  {
    "char": "電",
    "level": "N5",
    "korean": "번개 전",
    "meaning": "전기",
    "on": [
      "でん"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "でん",
        "word": "電車",
        "reading": "でんしゃ",
        "meaning": "전철"
      },
      {
        "type": "o",
        "key": "でん",
        "word": "電話",
        "reading": "でんわ",
        "meaning": "전화"
      }
    ]
  },
  {
    "char": "車",
    "level": "N5",
    "korean": "수레 차",
    "meaning": "차",
    "on": [
      "しゃ"
    ],
    "kun": [
      "くるま"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しゃ",
        "word": "自動車",
        "reading": "じどうしゃ",
        "meaning": "자동차"
      },
      {
        "type": "k",
        "key": "くるま",
        "word": "車",
        "reading": "くるま",
        "meaning": "차"
      }
    ]
  },
  {
    "char": "何",
    "level": "N5",
    "korean": "어찌 하",
    "meaning": "무엇, 몇",
    "on": [
      "か"
    ],
    "kun": [
      "なに",
      "なん"
    ],
    "examples": [
      {
        "type": "k",
        "key": "なに",
        "word": "何",
        "reading": "なに",
        "meaning": "무엇"
      },
      {
        "type": "k",
        "key": "なん",
        "word": "何時",
        "reading": "なんじ",
        "meaning": "몇 시"
      },
      {
        "type": "o",
        "key": "か",
        "word": "幾何",
        "reading": "きか",
        "meaning": "기하"
      }
    ]
  },
  {
    "char": "早",
    "level": "N4",
    "korean": "일찍 조",
    "meaning": "시간이 이르다, 동작이나 진행이 빠르다",
    "on": [
      "そう",
      "さっ"
    ],
    "kun": [
      "はや.い",
      "はや.まる",
      "はや.める"
    ],
    "examples": [
      {
        "type": "o",
        "key": "そう",
        "word": "早春",
        "reading": "そうしゅん",
        "meaning": "초봄"
      },
      {
        "type": "o",
        "key": "そう",
        "word": "早退",
        "reading": "そうたい",
        "meaning": "조퇴"
      },
      {
        "type": "o",
        "key": "そう",
        "word": "早朝",
        "reading": "そうちょう",
        "meaning": "이른 아침"
      },
      {
        "type": "o",
        "key": "さっ",
        "word": "早速",
        "reading": "さっそく",
        "meaning": "곧바로"
      },
      {
        "type": "k",
        "key": "はや",
        "word": "早い",
        "reading": "はやい",
        "meaning": "(시간이) 이르다, 빠르다"
      },
      {
        "type": "k",
        "key": "はや",
        "word": "早口",
        "reading": "はやくち",
        "meaning": "빠른 말투"
      },
      {
        "type": "k",
        "key": "はや",
        "word": "早まる",
        "reading": "はやまる",
        "meaning": "시기나 시간이 앞당겨지다; 성급하게 행동하다"
      },
      {
        "type": "k",
        "key": "はや",
        "word": "早める",
        "reading": "はやめる",
        "meaning": "시기나 시간을 앞당기다"
      },
      {
        "type": "o",
        "key": "そう",
        "word": "早期",
        "reading": "そうき",
        "meaning": "조기"
      },
      {
        "type": "k",
        "key": "はや",
        "word": "早起き",
        "reading": "はやおき",
        "meaning": "일찍 일어남"
      }
    ]
  },
  {
    "char": "明",
    "level": "N4",
    "korean": "밝을 명",
    "meaning": "밝다, 분명하다",
    "on": [
      "めい",
      "みょう"
    ],
    "kun": [
      "あ.かり",
      "あか.るい",
      "あか.るむ",
      "あか.らむ",
      "あき.らか",
      "あ.ける",
      "あ.く",
      "あ.くる",
      "あ.かす"
    ],
    "examples": [
      {
        "type": "o",
        "key": "めい",
        "word": "説明",
        "reading": "せつめい",
        "meaning": "설명"
      },
      {
        "type": "k",
        "key": "あか",
        "word": "明るい",
        "reading": "あかるい",
        "meaning": "밝다"
      },
      {
        "type": "k",
        "key": "あ",
        "word": "明ける",
        "reading": "あける",
        "meaning": "날이 밝다"
      },
      {
        "type": "o",
        "key": "みょう",
        "word": "光明",
        "reading": "こうみょう",
        "meaning": "밝은 빛, 희망"
      },
      {
        "type": "k",
        "key": "あき",
        "word": "明らか",
        "reading": "あきらか",
        "meaning": "명백하다"
      },
      {
        "type": "k",
        "key": "あ",
        "word": "明かり",
        "reading": "あかり",
        "meaning": "빛, 조명"
      },
      {
        "type": "k",
        "key": "あか",
        "word": "明るむ",
        "reading": "あかるむ",
        "meaning": "밝아지다"
      },
      {
        "type": "k",
        "key": "あか",
        "word": "明らむ",
        "reading": "あからむ",
        "meaning": "날이 밝아 오다"
      },
      {
        "type": "k",
        "key": "あ",
        "word": "明く",
        "reading": "あく",
        "meaning": "날이 밝다, 기간이 끝나다(보통 明ける도 사용)"
      },
      {
        "type": "k",
        "key": "あ",
        "word": "明くる日",
        "reading": "あくるひ",
        "meaning": "이튿날, 다음 날"
      },
      {
        "type": "k",
        "key": "あ",
        "word": "明かす",
        "reading": "あかす",
        "meaning": "비밀을 밝히다, 밤을 새우다"
      }
    ]
  },
  {
    "char": "暗",
    "level": "N4",
    "korean": "어두울 암",
    "meaning": "어둡다",
    "on": [
      "あん"
    ],
    "kun": [
      "くら.い"
    ],
    "examples": [
      {
        "type": "o",
        "key": "あん",
        "word": "暗記",
        "reading": "あんき",
        "meaning": "암기"
      },
      {
        "type": "k",
        "key": "くら",
        "word": "暗い",
        "reading": "くらい",
        "meaning": "어둡다"
      }
    ]
  },
  {
    "char": "朝",
    "level": "N4",
    "korean": "아침 조",
    "meaning": "아침",
    "on": [
      "ちょう"
    ],
    "kun": [
      "あさ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ちょう",
        "word": "早朝",
        "reading": "そうちょう",
        "meaning": "이른 아침"
      },
      {
        "type": "k",
        "key": "あさ",
        "word": "朝",
        "reading": "あさ",
        "meaning": "아침"
      }
    ]
  },
  {
    "char": "夜",
    "level": "N4",
    "korean": "밤 야",
    "meaning": "밤",
    "on": [
      "や"
    ],
    "kun": [
      "よ",
      "よる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "や",
        "word": "深夜",
        "reading": "しんや",
        "meaning": "심야"
      },
      {
        "type": "k",
        "key": "よる",
        "word": "夜",
        "reading": "よる",
        "meaning": "밤"
      },
      {
        "type": "k",
        "key": "よ",
        "word": "夜中",
        "reading": "よなか",
        "meaning": "한밤중"
      }
    ]
  },
  {
    "char": "始",
    "level": "N4",
    "korean": "비로소 시",
    "meaning": "시작하다",
    "on": [
      "し"
    ],
    "kun": [
      "はじ.める",
      "はじ.まる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "し",
        "word": "開始",
        "reading": "かいし",
        "meaning": "개시"
      },
      {
        "type": "k",
        "key": "はじ",
        "word": "始まる",
        "reading": "はじまる",
        "meaning": "시작되다"
      },
      {
        "type": "k",
        "key": "はじ",
        "word": "始める",
        "reading": "はじめる",
        "meaning": "시작하다"
      }
    ]
  },
  {
    "char": "終",
    "level": "N4",
    "korean": "마칠 종",
    "meaning": "끝나다, 마치다",
    "on": [
      "しゅう"
    ],
    "kun": [
      "お.わる",
      "お.える"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しゅう",
        "word": "終了",
        "reading": "しゅうりょう",
        "meaning": "종료"
      },
      {
        "type": "k",
        "key": "お",
        "word": "終わる",
        "reading": "おわる",
        "meaning": "끝나다"
      },
      {
        "type": "k",
        "key": "お",
        "word": "終える",
        "reading": "おえる",
        "meaning": "끝내다, 마치다"
      }
    ]
  },
  {
    "char": "働",
    "level": "N4",
    "korean": "일할 동",
    "meaning": "일하다",
    "on": [
      "どう"
    ],
    "kun": [
      "はたら.く"
    ],
    "examples": [
      {
        "type": "o",
        "key": "どう",
        "word": "労働",
        "reading": "ろうどう",
        "meaning": "노동"
      },
      {
        "type": "k",
        "key": "はたら",
        "word": "働く",
        "reading": "はたらく",
        "meaning": "일하다"
      }
    ]
  },
  {
    "char": "買",
    "level": "N5",
    "korean": "살 매",
    "meaning": "사다",
    "on": [
      "ばい"
    ],
    "kun": [
      "か.う"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ばい",
        "word": "売買",
        "reading": "ばいばい",
        "meaning": "매매"
      },
      {
        "type": "k",
        "key": "か",
        "word": "買う",
        "reading": "かう",
        "meaning": "사다"
      }
    ]
  },
  {
    "char": "売",
    "level": "N4",
    "korean": "팔 매",
    "meaning": "팔다",
    "on": [
      "ばい"
    ],
    "kun": [
      "う.る",
      "う.れる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ばい",
        "word": "売店",
        "reading": "ばいてん",
        "meaning": "매점"
      },
      {
        "type": "k",
        "key": "う",
        "word": "売る",
        "reading": "うる",
        "meaning": "팔다"
      },
      {
        "type": "k",
        "key": "う",
        "word": "売れる",
        "reading": "うれる",
        "meaning": "팔리다, 잘 팔리다"
      }
    ]
  },
  {
    "char": "新",
    "level": "N5",
    "korean": "새 신",
    "meaning": "새롭다",
    "on": [
      "しん"
    ],
    "kun": [
      "あたら.しい",
      "あら.た",
      "にい"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しん",
        "word": "新聞",
        "reading": "しんぶん",
        "meaning": "신문"
      },
      {
        "type": "k",
        "key": "あたら",
        "word": "新しい",
        "reading": "あたらしい",
        "meaning": "새롭다"
      },
      {
        "type": "k",
        "key": "あら",
        "word": "新た",
        "reading": "あらた",
        "meaning": "새로운, 새로이"
      },
      {
        "type": "k",
        "key": "にい",
        "word": "新妻",
        "reading": "にいづま",
        "meaning": "새신부"
      },
      {
        "type": "o",
        "key": "しん",
        "word": "新年",
        "reading": "しんねん",
        "meaning": "새해"
      }
    ]
  },
  {
    "char": "古",
    "level": "N5",
    "korean": "옛 고",
    "meaning": "오래되다",
    "on": [
      "こ"
    ],
    "kun": [
      "ふる.い",
      "ふる.す"
    ],
    "examples": [
      {
        "type": "o",
        "key": "こ",
        "word": "中古",
        "reading": "ちゅうこ",
        "meaning": "중고"
      },
      {
        "type": "k",
        "key": "ふる",
        "word": "古い",
        "reading": "ふるい",
        "meaning": "오래되다"
      },
      {
        "type": "k",
        "key": "ふる",
        "word": "使い古す",
        "reading": "つかいふるす",
        "meaning": "오래 써서 낡게 하다"
      }
    ]
  },
  {
    "char": "多",
    "level": "N5",
    "korean": "많을 다",
    "meaning": "많다",
    "on": [
      "た"
    ],
    "kun": [
      "おお.い"
    ],
    "examples": [
      {
        "type": "o",
        "key": "た",
        "word": "多数",
        "reading": "たすう",
        "meaning": "다수"
      },
      {
        "type": "k",
        "key": "おお",
        "word": "多い",
        "reading": "おおい",
        "meaning": "많다"
      },
      {
        "type": "o",
        "key": "た",
        "word": "多分",
        "reading": "たぶん",
        "meaning": "아마, 십중팔구; 많음(명사 용법)"
      }
    ]
  },
  {
    "char": "少",
    "level": "N5",
    "korean": "적을 소",
    "meaning": "적다, 조금",
    "on": [
      "しょう"
    ],
    "kun": [
      "すく.ない",
      "すこ.し"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しょう",
        "word": "少数",
        "reading": "しょうすう",
        "meaning": "소수"
      },
      {
        "type": "k",
        "key": "すく",
        "word": "少ない",
        "reading": "すくない",
        "meaning": "적다"
      },
      {
        "type": "k",
        "key": "すこ",
        "word": "少し",
        "reading": "すこし",
        "meaning": "조금"
      }
    ]
  },
  {
    "char": "会",
    "level": "N5",
    "korean": "모일 회",
    "meaning": "만나다, 모임",
    "on": [
      "かい",
      "え"
    ],
    "kun": [
      "あ.う"
    ],
    "examples": [
      {
        "type": "o",
        "key": "かい",
        "word": "会社",
        "reading": "かいしゃ",
        "meaning": "회사"
      },
      {
        "type": "k",
        "key": "あ",
        "word": "会う",
        "reading": "あう",
        "meaning": "만나다"
      },
      {
        "type": "o",
        "key": "え",
        "word": "会釈",
        "reading": "えしゃく",
        "meaning": "가볍게 고개를 숙여 인사함"
      }
    ]
  },
  {
    "char": "社",
    "level": "N5",
    "korean": "모일 사",
    "meaning": "회사, 사회, 신사",
    "on": [
      "しゃ"
    ],
    "kun": [
      "やしろ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しゃ",
        "word": "会社",
        "reading": "かいしゃ",
        "meaning": "회사"
      },
      {
        "type": "k",
        "key": "やしろ",
        "word": "社",
        "reading": "やしろ",
        "meaning": "신사(신을 모신 사당)"
      }
    ]
  },
  {
    "char": "週",
    "level": "N5",
    "korean": "주일 주",
    "meaning": "주, 일주일",
    "on": [
      "しゅう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "しゅう",
        "word": "毎週",
        "reading": "まいしゅう",
        "meaning": "매주"
      }
    ]
  },
  {
    "char": "道",
    "level": "N5",
    "korean": "길 도",
    "meaning": "길, 방법",
    "on": [
      "どう",
      "とう"
    ],
    "kun": [
      "みち"
    ],
    "examples": [
      {
        "type": "o",
        "key": "どう",
        "word": "道路",
        "reading": "どうろ",
        "meaning": "도로"
      },
      {
        "type": "k",
        "key": "みち",
        "word": "道",
        "reading": "みち",
        "meaning": "길"
      },
      {
        "type": "o",
        "key": "とう",
        "word": "神道",
        "reading": "しんとう",
        "meaning": "신토"
      }
    ]
  },
  {
    "char": "駅",
    "level": "N5",
    "korean": "역 역",
    "meaning": "역",
    "on": [
      "えき"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "えき",
        "word": "駅",
        "reading": "えき",
        "meaning": "역"
      }
    ]
  },
  {
    "char": "近",
    "level": "N4",
    "korean": "가까울 근",
    "meaning": "가깝다",
    "on": [
      "きん"
    ],
    "kun": [
      "ちか.い"
    ],
    "examples": [
      {
        "type": "o",
        "key": "きん",
        "word": "近所",
        "reading": "きんじょ",
        "meaning": "근처"
      },
      {
        "type": "k",
        "key": "ちか",
        "word": "近い",
        "reading": "ちかい",
        "meaning": "가깝다"
      }
    ]
  },
  {
    "char": "遠",
    "level": "N4",
    "korean": "멀 원",
    "meaning": "멀다",
    "on": [
      "えん",
      "おん"
    ],
    "kun": [
      "とお.い"
    ],
    "examples": [
      {
        "type": "o",
        "key": "えん",
        "word": "遠足",
        "reading": "えんそく",
        "meaning": "소풍"
      },
      {
        "type": "k",
        "key": "とお",
        "word": "遠い",
        "reading": "とおい",
        "meaning": "멀다"
      },
      {
        "type": "o",
        "key": "おん",
        "word": "久遠",
        "reading": "くおん",
        "meaning": "영원, 아득한 옛날"
      }
    ]
  },
  {
    "char": "強",
    "level": "N4",
    "korean": "강할 강",
    "meaning": "강하다",
    "on": [
      "きょう",
      "ごう"
    ],
    "kun": [
      "つよ.い",
      "つよ.まる",
      "つよ.める",
      "し.いる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "きょう",
        "word": "勉強",
        "reading": "べんきょう",
        "meaning": "공부"
      },
      {
        "type": "k",
        "key": "つよ",
        "word": "強い",
        "reading": "つよい",
        "meaning": "강하다"
      },
      {
        "type": "o",
        "key": "ごう",
        "word": "強引",
        "reading": "ごういん",
        "meaning": "강압적임, 억지로 밀어붙임"
      },
      {
        "type": "k",
        "key": "し",
        "word": "強いる",
        "reading": "しいる",
        "meaning": "강요하다"
      },
      {
        "type": "k",
        "key": "つよ",
        "word": "強まる",
        "reading": "つよまる",
        "meaning": "강해지다"
      },
      {
        "type": "k",
        "key": "つよ",
        "word": "強める",
        "reading": "つよめる",
        "meaning": "강하게 하다"
      }
    ]
  },
  {
    "char": "弱",
    "level": "N4",
    "korean": "약할 약",
    "meaning": "약하다",
    "on": [
      "じゃく"
    ],
    "kun": [
      "よわ.い",
      "よわ.る",
      "よわ.まる",
      "よわ.める"
    ],
    "examples": [
      {
        "type": "o",
        "key": "じゃく",
        "word": "弱点",
        "reading": "じゃくてん",
        "meaning": "약점"
      },
      {
        "type": "k",
        "key": "よわ",
        "word": "弱い",
        "reading": "よわい",
        "meaning": "약하다"
      },
      {
        "type": "k",
        "key": "よわ",
        "word": "弱る",
        "reading": "よわる",
        "meaning": "약해지다, 곤란해지다"
      },
      {
        "type": "k",
        "key": "よわ",
        "word": "弱まる",
        "reading": "よわまる",
        "meaning": "약해지다, 약화되다"
      },
      {
        "type": "k",
        "key": "よわ",
        "word": "弱める",
        "reading": "よわめる",
        "meaning": "약하게 하다"
      }
    ]
  },
  {
    "char": "楽",
    "level": "N4",
    "korean": "즐길 락(낙), 풍류 악",
    "meaning": "즐겁다, 편하다, 음악",
    "on": [
      "がく",
      "らく"
    ],
    "kun": [
      "たの.しい",
      "たの.しむ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "がく",
        "word": "音楽",
        "reading": "おんがく",
        "meaning": "음악"
      },
      {
        "type": "o",
        "key": "らく",
        "word": "楽",
        "reading": "らく",
        "meaning": "편함"
      },
      {
        "type": "k",
        "key": "たの",
        "word": "楽しい",
        "reading": "たのしい",
        "meaning": "즐겁다"
      },
      {
        "type": "k",
        "key": "たの",
        "word": "楽しむ",
        "reading": "たのしむ",
        "meaning": "즐기다"
      }
    ]
  },
  {
    "char": "音",
    "level": "N4",
    "korean": "소리 음",
    "meaning": "소리",
    "on": [
      "おん",
      "いん"
    ],
    "kun": [
      "おと",
      "ね"
    ],
    "examples": [
      {
        "type": "o",
        "key": "おん",
        "word": "音楽",
        "reading": "おんがく",
        "meaning": "음악"
      },
      {
        "type": "k",
        "key": "おと",
        "word": "音",
        "reading": "おと",
        "meaning": "소리"
      },
      {
        "type": "o",
        "key": "いん",
        "word": "音信",
        "reading": "いんしん",
        "meaning": "소식, 연락"
      },
      {
        "type": "k",
        "key": "ね",
        "word": "音色",
        "reading": "ねいろ",
        "meaning": "음색"
      }
    ]
  },
  {
    "char": "速",
    "level": "N3",
    "korean": "빠를 속",
    "meaning": "속도가 빠르다",
    "on": [
      "そく"
    ],
    "kun": [
      "はや.い",
      "はや.める",
      "はや.まる",
      "すみ.やか"
    ],
    "examples": [
      {
        "type": "o",
        "key": "そく",
        "word": "速度",
        "reading": "そくど",
        "meaning": "속도"
      },
      {
        "type": "o",
        "key": "そく",
        "word": "早速",
        "reading": "さっそく",
        "meaning": "곧바로"
      },
      {
        "type": "k",
        "key": "はや",
        "word": "速い",
        "reading": "はやい",
        "meaning": "빠르다"
      },
      {
        "type": "k",
        "key": "すみ",
        "word": "速やか",
        "reading": "すみやか",
        "meaning": "신속하다"
      },
      {
        "type": "k",
        "key": "はや",
        "word": "速める",
        "reading": "はやめる",
        "meaning": "속도를 높이다"
      },
      {
        "type": "k",
        "key": "はや",
        "word": "速まる",
        "reading": "はやまる",
        "meaning": "속도가 빨라지다"
      }
    ]
  },
  {
    "char": "遅",
    "level": "N3",
    "korean": "늦을 지",
    "meaning": "늦다, 느리다",
    "on": [
      "ち"
    ],
    "kun": [
      "おく.れる",
      "おく.らす",
      "おそ.い"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ち",
        "word": "遅刻",
        "reading": "ちこく",
        "meaning": "지각"
      },
      {
        "type": "k",
        "key": "おそ",
        "word": "遅い",
        "reading": "おそい",
        "meaning": "늦다, 속도가 느리다"
      },
      {
        "type": "k",
        "key": "おく",
        "word": "遅れる",
        "reading": "おくれる",
        "meaning": "시간에 늦다, 뒤처지다"
      },
      {
        "type": "k",
        "key": "おく",
        "word": "遅らす",
        "reading": "おくらす",
        "meaning": "늦추다, 지연시키다(遅らせる도 흔히 사용)"
      }
    ]
  },
  {
    "char": "決",
    "level": "N3",
    "korean": "결단할 결",
    "meaning": "결정하다",
    "on": [
      "けつ"
    ],
    "kun": [
      "き.める",
      "き.まる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "けつ",
        "word": "決定",
        "reading": "けってい",
        "meaning": "결정"
      },
      {
        "type": "k",
        "key": "き",
        "word": "決める",
        "reading": "きめる",
        "meaning": "정하다"
      },
      {
        "type": "k",
        "key": "き",
        "word": "決まる",
        "reading": "きまる",
        "meaning": "결정되다, 정해지다"
      }
    ]
  },
  {
    "char": "定",
    "level": "N3",
    "korean": "정할 정",
    "meaning": "정하다",
    "on": [
      "てい",
      "じょう"
    ],
    "kun": [
      "さだ.める",
      "さだ.まる",
      "さだ.か"
    ],
    "examples": [
      {
        "type": "o",
        "key": "てい",
        "word": "予定",
        "reading": "よてい",
        "meaning": "예정"
      },
      {
        "type": "k",
        "key": "さだ",
        "word": "定める",
        "reading": "さだめる",
        "meaning": "정하다"
      },
      {
        "type": "o",
        "key": "じょう",
        "word": "定規",
        "reading": "じょうぎ",
        "meaning": "자(측정 도구)"
      },
      {
        "type": "k",
        "key": "さだ",
        "word": "定まる",
        "reading": "さだまる",
        "meaning": "정해지다, 안정되다"
      },
      {
        "type": "k",
        "key": "さだ",
        "word": "定か",
        "reading": "さだか",
        "meaning": "확실함, 분명함(定かではない 등)"
      }
    ]
  },
  {
    "char": "確",
    "level": "N3",
    "korean": "굳을 확",
    "meaning": "확실하다",
    "on": [
      "かく"
    ],
    "kun": [
      "たし.か",
      "たし.かめる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "かく",
        "word": "確認",
        "reading": "かくにん",
        "meaning": "확인"
      },
      {
        "type": "k",
        "key": "たし",
        "word": "確かめる",
        "reading": "たしかめる",
        "meaning": "확인하다"
      },
      {
        "type": "k",
        "key": "たし",
        "word": "確か",
        "reading": "たしか",
        "meaning": "확실하다; 아마 기억이 맞다면"
      }
    ]
  },
  {
    "char": "認",
    "level": "N3",
    "korean": "알 인",
    "meaning": "인정하다",
    "on": [
      "にん"
    ],
    "kun": [
      "みと.める"
    ],
    "examples": [
      {
        "type": "o",
        "key": "にん",
        "word": "確認",
        "reading": "かくにん",
        "meaning": "확인"
      },
      {
        "type": "k",
        "key": "みと",
        "word": "認める",
        "reading": "みとめる",
        "meaning": "인정하다"
      }
    ]
  },
  {
    "char": "選",
    "level": "N3",
    "korean": "가릴 선",
    "meaning": "고르다",
    "on": [
      "せん"
    ],
    "kun": [
      "えら.ぶ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "せん",
        "word": "選択",
        "reading": "せんたく",
        "meaning": "선택"
      },
      {
        "type": "k",
        "key": "えら",
        "word": "選ぶ",
        "reading": "えらぶ",
        "meaning": "고르다"
      }
    ]
  },
  {
    "char": "続",
    "level": "N3",
    "korean": "이을 속",
    "meaning": "계속하다",
    "on": [
      "ぞく"
    ],
    "kun": [
      "つづ.く",
      "つづ.ける"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ぞく",
        "word": "連続",
        "reading": "れんぞく",
        "meaning": "연속"
      },
      {
        "type": "k",
        "key": "つづ",
        "word": "続く",
        "reading": "つづく",
        "meaning": "계속되다"
      },
      {
        "type": "k",
        "key": "つづ",
        "word": "続ける",
        "reading": "つづける",
        "meaning": "계속하다, 이어가다"
      }
    ]
  },
  {
    "char": "変",
    "level": "N3",
    "korean": "변할 변",
    "meaning": "변하다",
    "on": [
      "へん"
    ],
    "kun": [
      "か.わる",
      "か.える"
    ],
    "examples": [
      {
        "type": "o",
        "key": "へん",
        "word": "変化",
        "reading": "へんか",
        "meaning": "변화"
      },
      {
        "type": "k",
        "key": "か",
        "word": "変わる",
        "reading": "かわる",
        "meaning": "변하다"
      },
      {
        "type": "k",
        "key": "か",
        "word": "変える",
        "reading": "かえる",
        "meaning": "바꾸다, 변화시키다"
      }
    ]
  },
  {
    "char": "感",
    "level": "N3",
    "korean": "느낄 감",
    "meaning": "느낌, 감정",
    "on": [
      "かん"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "かん",
        "word": "感情",
        "reading": "かんじょう",
        "meaning": "감정"
      },
      {
        "type": "o",
        "key": "かん",
        "word": "感謝",
        "reading": "かんしゃ",
        "meaning": "감사"
      }
    ]
  },
  {
    "char": "響",
    "level": "N2",
    "korean": "울릴 향",
    "meaning": "울리다, 영향",
    "on": [
      "きょう"
    ],
    "kun": [
      "ひび.く"
    ],
    "examples": [
      {
        "type": "o",
        "key": "きょう",
        "word": "影響",
        "reading": "えいきょう",
        "meaning": "영향"
      },
      {
        "type": "k",
        "key": "ひび",
        "word": "響く",
        "reading": "ひびく",
        "meaning": "울리다"
      }
    ]
  },
  {
    "char": "維",
    "level": "N2",
    "korean": "벼리 유",
    "meaning": "유지하다",
    "on": [
      "い"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "い",
        "word": "維持",
        "reading": "いじ",
        "meaning": "유지"
      }
    ]
  },
  {
    "char": "持",
    "level": "N4",
    "korean": "가질 지",
    "meaning": "가지다, 지니다",
    "on": [
      "じ"
    ],
    "kun": [
      "も.つ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "じ",
        "word": "維持",
        "reading": "いじ",
        "meaning": "유지"
      },
      {
        "type": "k",
        "key": "も",
        "word": "持つ",
        "reading": "もつ",
        "meaning": "가지다"
      }
    ]
  },
  {
    "char": "環",
    "level": "N2",
    "korean": "고리 환",
    "meaning": "고리, 둘레",
    "on": [
      "かん"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "かん",
        "word": "環境",
        "reading": "かんきょう",
        "meaning": "환경"
      }
    ]
  },
  {
    "char": "境",
    "level": "N2",
    "korean": "지경 경",
    "meaning": "경계, 환경",
    "on": [
      "きょう",
      "けい"
    ],
    "kun": [
      "さかい"
    ],
    "examples": [
      {
        "type": "o",
        "key": "きょう",
        "word": "環境",
        "reading": "かんきょう",
        "meaning": "환경"
      },
      {
        "type": "k",
        "key": "さかい",
        "word": "境",
        "reading": "さかい",
        "meaning": "경계"
      },
      {
        "type": "o",
        "key": "けい",
        "word": "境内",
        "reading": "けいだい",
        "meaning": "신사나 사찰 경내"
      }
    ]
  },
  {
    "char": "質",
    "level": "N4",
    "korean": "바탕 질",
    "meaning": "성질, 품질",
    "on": [
      "しつ",
      "しち",
      "ち"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "しつ",
        "word": "品質",
        "reading": "ひんしつ",
        "meaning": "품질"
      },
      {
        "type": "o",
        "key": "しつ",
        "word": "質問",
        "reading": "しつもん",
        "meaning": "질문"
      },
      {
        "type": "o",
        "key": "しち",
        "word": "質屋",
        "reading": "しちや",
        "meaning": "전당포"
      },
      {
        "type": "o",
        "key": "ち",
        "word": "人質",
        "reading": "ひとじち",
        "meaning": "인질"
      }
    ]
  },
  {
    "char": "憂",
    "level": "N1",
    "korean": "근심 우",
    "meaning": "근심하다",
    "on": [
      "ゆう"
    ],
    "kun": [
      "うれ.える",
      "うれ.い",
      "う.い"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ゆう",
        "word": "憂鬱",
        "reading": "ゆううつ",
        "meaning": "우울"
      },
      {
        "type": "k",
        "key": "うれ",
        "word": "憂い",
        "reading": "うれい",
        "meaning": "근심"
      },
      {
        "type": "k",
        "key": "う",
        "word": "憂き目",
        "reading": "うきめ",
        "meaning": "괴롭고 쓰라린 경험"
      }
    ]
  },
  {
    "char": "慮",
    "level": "N1",
    "korean": "생각할 려",
    "meaning": "고려하다",
    "on": [
      "りょ"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "りょ",
        "word": "考慮",
        "reading": "こうりょ",
        "meaning": "고려"
      }
    ]
  },
  {
    "char": "緩",
    "level": "N1",
    "korean": "느릴 완",
    "meaning": "느슨하다, 완만하다",
    "on": [
      "かん"
    ],
    "kun": [
      "ゆる.い",
      "ゆる.やか",
      "ゆる.む",
      "ゆる.める"
    ],
    "examples": [
      {
        "type": "o",
        "key": "かん",
        "word": "緩和",
        "reading": "かんわ",
        "meaning": "완화"
      },
      {
        "type": "k",
        "key": "ゆる",
        "word": "緩い",
        "reading": "ゆるい",
        "meaning": "느슨하다"
      }
    ]
  },
  {
    "char": "措",
    "level": "N1",
    "korean": "둘 조",
    "meaning": "조치하다",
    "on": [
      "そ"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "そ",
        "word": "措置",
        "reading": "そち",
        "meaning": "조치"
      }
    ]
  },
  {
    "char": "立",
    "level": "N5",
    "korean": "설 립",
    "meaning": "서다, 세우다",
    "on": [
      "りつ",
      "りゅう"
    ],
    "kun": [
      "た.つ",
      "た.てる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "りつ",
        "word": "独立",
        "reading": "どくりつ",
        "meaning": "독립"
      },
      {
        "type": "o",
        "key": "りゅう",
        "word": "建立",
        "reading": "こんりゅう",
        "meaning": "사찰이나 탑 등을 세움"
      },
      {
        "type": "k",
        "key": "た",
        "word": "立つ",
        "reading": "たつ",
        "meaning": "서다"
      },
      {
        "type": "k",
        "key": "た",
        "word": "立てる",
        "reading": "たてる",
        "meaning": "세우다"
      }
    ]
  },
  {
    "char": "手",
    "level": "N5",
    "korean": "손 수",
    "meaning": "손, 방법",
    "on": [
      "しゅ"
    ],
    "kun": [
      "て",
      "た"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しゅ",
        "word": "選手",
        "reading": "せんしゅ",
        "meaning": "선수"
      },
      {
        "type": "o",
        "key": "しゅ",
        "word": "拍手",
        "reading": "はくしゅ",
        "meaning": "박수"
      },
      {
        "type": "k",
        "key": "て",
        "word": "手",
        "reading": "て",
        "meaning": "손"
      },
      {
        "type": "k",
        "key": "た",
        "word": "手綱",
        "reading": "たづな",
        "meaning": "고삐"
      }
    ]
  },
  {
    "char": "目",
    "level": "N5",
    "korean": "눈 목",
    "meaning": "눈, 항목, 차례",
    "on": [
      "もく",
      "ぼく"
    ],
    "kun": [
      "め",
      "ま"
    ],
    "examples": [
      {
        "type": "o",
        "key": "もく",
        "word": "目標",
        "reading": "もくひょう",
        "meaning": "목표"
      },
      {
        "type": "o",
        "key": "もく",
        "word": "目的",
        "reading": "もくてき",
        "meaning": "목적"
      },
      {
        "type": "k",
        "key": "め",
        "word": "目",
        "reading": "め",
        "meaning": "눈"
      },
      {
        "type": "k",
        "key": "ま",
        "word": "目の当たり",
        "reading": "まのあたり",
        "meaning": "눈앞에서"
      },
      {
        "type": "o",
        "key": "ぼく",
        "word": "面目",
        "reading": "めんぼく",
        "meaning": "체면, 명예"
      }
    ]
  },
  {
    "char": "言",
    "level": "N5",
    "korean": "말씀 언",
    "meaning": "말하다, 말",
    "on": [
      "げん",
      "ごん"
    ],
    "kun": [
      "い.う",
      "こと"
    ],
    "examples": [
      {
        "type": "o",
        "key": "げん",
        "word": "言語",
        "reading": "げんご",
        "meaning": "언어"
      },
      {
        "type": "o",
        "key": "ごん",
        "word": "伝言",
        "reading": "でんごん",
        "meaning": "전언"
      },
      {
        "type": "k",
        "key": "い",
        "word": "言う",
        "reading": "いう",
        "meaning": "말하다"
      },
      {
        "type": "k",
        "key": "こと",
        "word": "言葉",
        "reading": "ことば",
        "meaning": "말"
      }
    ]
  },
  {
    "char": "安",
    "level": "N5",
    "korean": "편안할 안",
    "meaning": "편안하다, 싸다",
    "on": [
      "あん"
    ],
    "kun": [
      "やす.い"
    ],
    "examples": [
      {
        "type": "o",
        "key": "あん",
        "word": "安心",
        "reading": "あんしん",
        "meaning": "안심"
      },
      {
        "type": "o",
        "key": "あん",
        "word": "安全",
        "reading": "あんぜん",
        "meaning": "안전"
      },
      {
        "type": "k",
        "key": "やす",
        "word": "安い",
        "reading": "やすい",
        "meaning": "싸다"
      }
    ]
  },
  {
    "char": "口",
    "level": "N5",
    "korean": "입 구",
    "meaning": "입, 출입구",
    "on": [
      "こう",
      "く"
    ],
    "kun": [
      "くち"
    ],
    "examples": [
      {
        "type": "o",
        "key": "こう",
        "word": "人口",
        "reading": "じんこう",
        "meaning": "인구"
      },
      {
        "type": "o",
        "key": "く",
        "word": "口調",
        "reading": "くちょう",
        "meaning": "말투"
      },
      {
        "type": "k",
        "key": "くち",
        "word": "口",
        "reading": "くち",
        "meaning": "입"
      },
      {
        "type": "k",
        "key": "くち",
        "word": "入口",
        "reading": "いりぐち",
        "meaning": "입구"
      }
    ]
  },
  {
    "char": "空",
    "level": "N5",
    "korean": "빌 공",
    "meaning": "하늘, 비다",
    "on": [
      "くう"
    ],
    "kun": [
      "そら",
      "あ.く",
      "あ.ける",
      "から"
    ],
    "examples": [
      {
        "type": "o",
        "key": "くう",
        "word": "空気",
        "reading": "くうき",
        "meaning": "공기"
      },
      {
        "type": "o",
        "key": "くう",
        "word": "空港",
        "reading": "くうこう",
        "meaning": "공항"
      },
      {
        "type": "k",
        "key": "そら",
        "word": "空",
        "reading": "そら",
        "meaning": "하늘"
      },
      {
        "type": "k",
        "key": "あ",
        "word": "空く",
        "reading": "あく",
        "meaning": "비다"
      },
      {
        "type": "k",
        "key": "あ",
        "word": "空ける",
        "reading": "あける",
        "meaning": "비우다"
      },
      {
        "type": "k",
        "key": "から",
        "word": "空",
        "reading": "から",
        "meaning": "빈 상태"
      }
    ]
  },
  {
    "char": "足",
    "level": "N5",
    "korean": "발 족",
    "meaning": "발, 충분하다, 더하다",
    "on": [
      "そく"
    ],
    "kun": [
      "あし",
      "た.りる",
      "た.る",
      "た.す"
    ],
    "examples": [
      {
        "type": "o",
        "key": "そく",
        "word": "遠足",
        "reading": "えんそく",
        "meaning": "소풍"
      },
      {
        "type": "o",
        "key": "そく",
        "word": "不足",
        "reading": "ふそく",
        "meaning": "부족"
      },
      {
        "type": "k",
        "key": "あし",
        "word": "足",
        "reading": "あし",
        "meaning": "발, 다리"
      },
      {
        "type": "k",
        "key": "た",
        "word": "足りる",
        "reading": "たりる",
        "meaning": "충분하다"
      },
      {
        "type": "k",
        "key": "た",
        "word": "足す",
        "reading": "たす",
        "meaning": "더하다"
      },
      {
        "type": "k",
        "key": "た",
        "word": "足る",
        "reading": "たる",
        "meaning": "충분하다"
      }
    ]
  },
  {
    "char": "店",
    "level": "N5",
    "korean": "가게 점",
    "meaning": "가게",
    "on": [
      "てん"
    ],
    "kun": [
      "みせ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "てん",
        "word": "書店",
        "reading": "しょてん",
        "meaning": "서점"
      },
      {
        "type": "o",
        "key": "てん",
        "word": "店員",
        "reading": "てんいん",
        "meaning": "점원"
      },
      {
        "type": "k",
        "key": "みせ",
        "word": "店",
        "reading": "みせ",
        "meaning": "가게"
      }
    ]
  },
  {
    "char": "花",
    "level": "N5",
    "korean": "꽃 화",
    "meaning": "꽃",
    "on": [
      "か"
    ],
    "kun": [
      "はな"
    ],
    "examples": [
      {
        "type": "o",
        "key": "か",
        "word": "花瓶",
        "reading": "かびん",
        "meaning": "꽃병"
      },
      {
        "type": "o",
        "key": "か",
        "word": "開花",
        "reading": "かいか",
        "meaning": "개화"
      },
      {
        "type": "k",
        "key": "はな",
        "word": "花",
        "reading": "はな",
        "meaning": "꽃"
      },
      {
        "type": "k",
        "key": "はな",
        "word": "花見",
        "reading": "はなみ",
        "meaning": "꽃구경"
      }
    ]
  },
  {
    "char": "魚",
    "level": "N5",
    "korean": "물고기 어",
    "meaning": "물고기, 생선",
    "on": [
      "ぎょ"
    ],
    "kun": [
      "うお",
      "さかな"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ぎょ",
        "word": "金魚",
        "reading": "きんぎょ",
        "meaning": "금붕어"
      },
      {
        "type": "o",
        "key": "ぎょ",
        "word": "魚介",
        "reading": "ぎょかい",
        "meaning": "어패류, 물고기와 조개류"
      },
      {
        "type": "k",
        "key": "うお",
        "word": "魚市場",
        "reading": "うおいちば",
        "meaning": "어시장"
      },
      {
        "type": "k",
        "key": "さかな",
        "word": "魚",
        "reading": "さかな",
        "meaning": "물고기"
      }
    ]
  },
  {
    "char": "耳",
    "level": "N5",
    "korean": "귀 이",
    "meaning": "귀",
    "on": [
      "じ"
    ],
    "kun": [
      "みみ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "じ",
        "word": "耳鼻科",
        "reading": "じびか",
        "meaning": "이비인후과"
      },
      {
        "type": "k",
        "key": "みみ",
        "word": "耳",
        "reading": "みみ",
        "meaning": "귀"
      },
      {
        "type": "k",
        "key": "みみ",
        "word": "耳元",
        "reading": "みみもと",
        "meaning": "귓가"
      }
    ]
  },
  {
    "char": "同",
    "level": "N4",
    "korean": "한가지 동",
    "meaning": "같다, 함께",
    "on": [
      "どう"
    ],
    "kun": [
      "おな.じ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "どう",
        "word": "同時",
        "reading": "どうじ",
        "meaning": "동시에"
      },
      {
        "type": "k",
        "key": "おな",
        "word": "同じ",
        "reading": "おなじ",
        "meaning": "같다"
      }
    ]
  },
  {
    "char": "事",
    "level": "N4",
    "korean": "일 사",
    "meaning": "일, 사건",
    "on": [
      "じ",
      "ず"
    ],
    "kun": [
      "こと"
    ],
    "examples": [
      {
        "type": "o",
        "key": "じ",
        "word": "仕事",
        "reading": "しごと",
        "meaning": "일"
      },
      {
        "type": "o",
        "key": "じ",
        "word": "事故",
        "reading": "じこ",
        "meaning": "사고"
      },
      {
        "type": "k",
        "key": "こと",
        "word": "事",
        "reading": "こと",
        "meaning": "일, 사항"
      },
      {
        "type": "o",
        "key": "ず",
        "word": "好事家",
        "reading": "こうずか",
        "meaning": "특이한 취미나 사물에 관심이 많은 사람"
      }
    ]
  },
  {
    "char": "自",
    "level": "N4",
    "korean": "스스로 자",
    "meaning": "스스로, 자기",
    "on": [
      "じ",
      "し"
    ],
    "kun": [
      "みずか.ら"
    ],
    "examples": [
      {
        "type": "o",
        "key": "じ",
        "word": "自分",
        "reading": "じぶん",
        "meaning": "자기 자신"
      },
      {
        "type": "o",
        "key": "し",
        "word": "自然",
        "reading": "しぜん",
        "meaning": "자연"
      },
      {
        "type": "k",
        "key": "みずか",
        "word": "自ら",
        "reading": "みずから",
        "meaning": "스스로"
      }
    ]
  },
  {
    "char": "民",
    "level": "N4",
    "korean": "백성 민",
    "meaning": "백성, 국민",
    "on": [
      "みん"
    ],
    "kun": [
      "たみ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "みん",
        "word": "国民",
        "reading": "こくみん",
        "meaning": "국민"
      },
      {
        "type": "o",
        "key": "みん",
        "word": "市民",
        "reading": "しみん",
        "meaning": "시민"
      },
      {
        "type": "k",
        "key": "たみ",
        "word": "民",
        "reading": "たみ",
        "meaning": "백성"
      }
    ]
  },
  {
    "char": "発",
    "level": "N4",
    "korean": "필 발",
    "meaning": "일으키다, 나오다, 출발하다",
    "on": [
      "はつ",
      "ほつ"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "はつ",
        "word": "発音",
        "reading": "はつおん",
        "meaning": "발음"
      },
      {
        "type": "o",
        "key": "はつ",
        "word": "出発",
        "reading": "しゅっぱつ",
        "meaning": "출발"
      },
      {
        "type": "o",
        "key": "ほつ",
        "word": "発作",
        "reading": "ほっさ",
        "meaning": "발작"
      }
    ]
  },
  {
    "char": "者",
    "level": "N4",
    "korean": "놈 자",
    "meaning": "사람, ~하는 사람",
    "on": [
      "しゃ"
    ],
    "kun": [
      "もの"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しゃ",
        "word": "医者",
        "reading": "いしゃ",
        "meaning": "의사"
      },
      {
        "type": "o",
        "key": "しゃ",
        "word": "記者",
        "reading": "きしゃ",
        "meaning": "기자"
      },
      {
        "type": "k",
        "key": "もの",
        "word": "若者",
        "reading": "わかもの",
        "meaning": "젊은이"
      }
    ]
  },
  {
    "char": "地",
    "level": "N4",
    "korean": "땅 지",
    "meaning": "땅, 지역",
    "on": [
      "ち",
      "じ"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "ち",
        "word": "地図",
        "reading": "ちず",
        "meaning": "지도"
      },
      {
        "type": "o",
        "key": "ち",
        "word": "地下鉄",
        "reading": "ちかてつ",
        "meaning": "지하철"
      },
      {
        "type": "o",
        "key": "じ",
        "word": "地震",
        "reading": "じしん",
        "meaning": "지진"
      }
    ]
  },
  {
    "char": "合",
    "level": "N4",
    "korean": "합할 합",
    "meaning": "맞다, 합치다",
    "on": [
      "ごう",
      "がっ",
      "かっ"
    ],
    "kun": [
      "あ.う",
      "あ.わす",
      "あ.わせる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ごう",
        "word": "合計",
        "reading": "ごうけい",
        "meaning": "합계"
      },
      {
        "type": "o",
        "key": "がっ",
        "word": "合唱",
        "reading": "がっしょう",
        "meaning": "합창"
      },
      {
        "type": "o",
        "key": "かっ",
        "word": "合戦",
        "reading": "かっせん",
        "meaning": "싸움"
      },
      {
        "type": "k",
        "key": "あ",
        "word": "合う",
        "reading": "あう",
        "meaning": "맞다"
      },
      {
        "type": "k",
        "key": "あ",
        "word": "合わせる",
        "reading": "あわせる",
        "meaning": "맞추다"
      },
      {
        "type": "k",
        "key": "あ",
        "word": "合わす",
        "reading": "あわす",
        "meaning": "맞추다, 합치다"
      }
    ]
  },
  {
    "char": "市",
    "level": "N4",
    "korean": "저자 시",
    "meaning": "도시, 시장",
    "on": [
      "し"
    ],
    "kun": [
      "いち"
    ],
    "examples": [
      {
        "type": "o",
        "key": "し",
        "word": "市民",
        "reading": "しみん",
        "meaning": "시민"
      },
      {
        "type": "o",
        "key": "し",
        "word": "市役所",
        "reading": "しやくしょ",
        "meaning": "시청"
      },
      {
        "type": "k",
        "key": "いち",
        "word": "市",
        "reading": "いち",
        "meaning": "시장"
      }
    ]
  },
  {
    "char": "業",
    "level": "N4",
    "korean": "업 업",
    "meaning": "일, 직업, 기술",
    "on": [
      "ぎょう",
      "ごう"
    ],
    "kun": [
      "わざ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ぎょう",
        "word": "授業",
        "reading": "じゅぎょう",
        "meaning": "수업"
      },
      {
        "type": "o",
        "key": "ごう",
        "word": "業",
        "reading": "ごう",
        "meaning": "업, 업보"
      },
      {
        "type": "k",
        "key": "わざ",
        "word": "業",
        "reading": "わざ",
        "meaning": "기예"
      }
    ]
  },
  {
    "char": "方",
    "level": "N4",
    "korean": "모 방",
    "meaning": "방향, 방법, 사람",
    "on": [
      "ほう"
    ],
    "kun": [
      "かた"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ほう",
        "word": "方法",
        "reading": "ほうほう",
        "meaning": "방법"
      },
      {
        "type": "o",
        "key": "ほう",
        "word": "方向",
        "reading": "ほうこう",
        "meaning": "방향"
      },
      {
        "type": "k",
        "key": "かた",
        "word": "方",
        "reading": "かた",
        "meaning": "분"
      },
      {
        "type": "k",
        "key": "かた",
        "word": "読み方",
        "reading": "よみかた",
        "meaning": "읽는 법"
      }
    ]
  },
  {
    "char": "回",
    "level": "N4",
    "korean": "돌 회",
    "meaning": "돌다, 횟수",
    "on": [
      "かい",
      "え"
    ],
    "kun": [
      "まわ.る",
      "まわ.す"
    ],
    "examples": [
      {
        "type": "o",
        "key": "かい",
        "word": "今回",
        "reading": "こんかい",
        "meaning": "이번"
      },
      {
        "type": "o",
        "key": "かい",
        "word": "回数",
        "reading": "かいすう",
        "meaning": "횟수"
      },
      {
        "type": "k",
        "key": "まわ",
        "word": "回る",
        "reading": "まわる",
        "meaning": "돌다"
      },
      {
        "type": "k",
        "key": "まわ",
        "word": "回す",
        "reading": "まわす",
        "meaning": "돌리다"
      },
      {
        "type": "o",
        "key": "え",
        "word": "回向",
        "reading": "えこう",
        "meaning": "공덕을 다른 이에게 돌림(불교)"
      }
    ]
  },
  {
    "char": "場",
    "level": "N4",
    "korean": "마당 장",
    "meaning": "장소, 상황",
    "on": [
      "じょう"
    ],
    "kun": [
      "ば"
    ],
    "examples": [
      {
        "type": "o",
        "key": "じょう",
        "word": "工場",
        "reading": "こうじょう",
        "meaning": "공장"
      },
      {
        "type": "o",
        "key": "じょう",
        "word": "会場",
        "reading": "かいじょう",
        "meaning": "행사장, 모임이 열리는 장소"
      },
      {
        "type": "k",
        "key": "ば",
        "word": "場所",
        "reading": "ばしょ",
        "meaning": "장소"
      },
      {
        "type": "k",
        "key": "ば",
        "word": "場合",
        "reading": "ばあい",
        "meaning": "경우"
      }
    ]
  },
  {
    "char": "員",
    "level": "N4",
    "korean": "인원 원",
    "meaning": "구성원, 직원",
    "on": [
      "いん"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "いん",
        "word": "店員",
        "reading": "てんいん",
        "meaning": "점원"
      },
      {
        "type": "o",
        "key": "いん",
        "word": "会社員",
        "reading": "かいしゃいん",
        "meaning": "회사원"
      },
      {
        "type": "o",
        "key": "いん",
        "word": "駅員",
        "reading": "えきいん",
        "meaning": "역무원"
      }
    ]
  },
  {
    "char": "開",
    "level": "N4",
    "korean": "열 개",
    "meaning": "열다, 열리다",
    "on": [
      "かい"
    ],
    "kun": [
      "ひら.く",
      "ひら.ける",
      "あ.く",
      "あ.ける"
    ],
    "examples": [
      {
        "type": "o",
        "key": "かい",
        "word": "開始",
        "reading": "かいし",
        "meaning": "개시"
      },
      {
        "type": "o",
        "key": "かい",
        "word": "開店",
        "reading": "かいてん",
        "meaning": "개점"
      },
      {
        "type": "k",
        "key": "ひら",
        "word": "開く",
        "reading": "ひらく",
        "meaning": "열다"
      },
      {
        "type": "k",
        "key": "あ",
        "word": "開く",
        "reading": "あく",
        "meaning": "열리다"
      },
      {
        "type": "k",
        "key": "あ",
        "word": "開ける",
        "reading": "あける",
        "meaning": "열다"
      },
      {
        "type": "k",
        "key": "ひら",
        "word": "開ける",
        "reading": "ひらける",
        "meaning": "시야가 트이다, 발전하다"
      }
    ]
  },
  {
    "char": "力",
    "level": "N4",
    "korean": "힘 력",
    "meaning": "힘, 능력",
    "on": [
      "りょく",
      "りき"
    ],
    "kun": [
      "ちから"
    ],
    "examples": [
      {
        "type": "o",
        "key": "りょく",
        "word": "能力",
        "reading": "のうりょく",
        "meaning": "능력"
      },
      {
        "type": "o",
        "key": "りょく",
        "word": "努力",
        "reading": "どりょく",
        "meaning": "노력"
      },
      {
        "type": "o",
        "key": "りき",
        "word": "力士",
        "reading": "りきし",
        "meaning": "스모 선수"
      },
      {
        "type": "k",
        "key": "ちから",
        "word": "力",
        "reading": "ちから",
        "meaning": "힘"
      }
    ]
  },
  {
    "char": "問",
    "level": "N4",
    "korean": "물을 문",
    "meaning": "묻다, 질문",
    "on": [
      "もん"
    ],
    "kun": [
      "と.う",
      "と.い"
    ],
    "examples": [
      {
        "type": "o",
        "key": "もん",
        "word": "質問",
        "reading": "しつもん",
        "meaning": "질문"
      },
      {
        "type": "o",
        "key": "もん",
        "word": "問題",
        "reading": "もんだい",
        "meaning": "문제"
      },
      {
        "type": "k",
        "key": "と",
        "word": "問う",
        "reading": "とう",
        "meaning": "묻다"
      },
      {
        "type": "k",
        "key": "と",
        "word": "問い",
        "reading": "とい",
        "meaning": "질문"
      }
    ]
  },
  {
    "char": "代",
    "level": "N4",
    "korean": "대신할 대",
    "meaning": "대신하다, 시대, 대금",
    "on": [
      "だい",
      "たい"
    ],
    "kun": [
      "か.わる",
      "か.える",
      "よ",
      "しろ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "だい",
        "word": "時代",
        "reading": "じだい",
        "meaning": "시대"
      },
      {
        "type": "o",
        "key": "だい",
        "word": "代金",
        "reading": "だいきん",
        "meaning": "대금"
      },
      {
        "type": "o",
        "key": "たい",
        "word": "交代",
        "reading": "こうたい",
        "meaning": "교대"
      },
      {
        "type": "k",
        "key": "か",
        "word": "代わる",
        "reading": "かわる",
        "meaning": "대신하다"
      },
      {
        "type": "k",
        "key": "か",
        "word": "代える",
        "reading": "かえる",
        "meaning": "대체하다"
      },
      {
        "type": "k",
        "key": "よ",
        "word": "御代",
        "reading": "みよ",
        "meaning": "임금의 통치 시대"
      },
      {
        "type": "k",
        "key": "しろ",
        "word": "代物",
        "reading": "しろもの",
        "meaning": "물건, 물품"
      }
    ]
  },
  {
    "char": "動",
    "level": "N4",
    "korean": "움직일 동",
    "meaning": "움직이다",
    "on": [
      "どう"
    ],
    "kun": [
      "うご.く",
      "うご.かす"
    ],
    "examples": [
      {
        "type": "o",
        "key": "どう",
        "word": "動物",
        "reading": "どうぶつ",
        "meaning": "동물"
      },
      {
        "type": "o",
        "key": "どう",
        "word": "運動",
        "reading": "うんどう",
        "meaning": "운동"
      },
      {
        "type": "k",
        "key": "うご",
        "word": "動く",
        "reading": "うごく",
        "meaning": "움직이다"
      },
      {
        "type": "k",
        "key": "うご",
        "word": "動かす",
        "reading": "うごかす",
        "meaning": "움직이게 하다"
      }
    ]
  },
  {
    "char": "京",
    "level": "N4",
    "korean": "서울 경",
    "meaning": "수도",
    "on": [
      "きょう",
      "けい"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "きょう",
        "word": "東京",
        "reading": "とうきょう",
        "meaning": "도쿄"
      },
      {
        "type": "o",
        "key": "きょう",
        "word": "京都",
        "reading": "きょうと",
        "meaning": "교토"
      },
      {
        "type": "o",
        "key": "けい",
        "word": "京浜",
        "reading": "けいひん",
        "meaning": "도쿄·요코하마 지역"
      },
      {
        "type": "o",
        "key": "きょう",
        "word": "上京",
        "reading": "じょうきょう",
        "meaning": "상경하다, 도쿄로 가다"
      },
      {
        "type": "o",
        "key": "きょう",
        "word": "帰京",
        "reading": "ききょう",
        "meaning": "도쿄로 돌아가다"
      }
    ]
  },
  {
    "char": "通",
    "level": "N4",
    "korean": "통할 통",
    "meaning": "통하다, 다니다",
    "on": [
      "つう",
      "つ"
    ],
    "kun": [
      "とお.る",
      "とお.す",
      "かよ.う"
    ],
    "examples": [
      {
        "type": "o",
        "key": "つう",
        "word": "交通",
        "reading": "こうつう",
        "meaning": "교통"
      },
      {
        "type": "o",
        "key": "つう",
        "word": "通勤",
        "reading": "つうきん",
        "meaning": "통근"
      },
      {
        "type": "k",
        "key": "とお",
        "word": "通る",
        "reading": "とおる",
        "meaning": "지나다"
      },
      {
        "type": "k",
        "key": "かよ",
        "word": "通う",
        "reading": "かよう",
        "meaning": "다니다"
      },
      {
        "type": "o",
        "key": "つ",
        "word": "通夜",
        "reading": "つや",
        "meaning": "장례 전날 밤의 추모 의식"
      },
      {
        "type": "k",
        "key": "とお",
        "word": "通す",
        "reading": "とおす",
        "meaning": "통과시키다, 관철하다"
      }
    ]
  },
  {
    "char": "理",
    "level": "N4",
    "korean": "다스릴 리",
    "meaning": "이치, 원리",
    "on": [
      "り"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "り",
        "word": "理由",
        "reading": "りゆう",
        "meaning": "이유"
      },
      {
        "type": "o",
        "key": "り",
        "word": "料理",
        "reading": "りょうり",
        "meaning": "요리"
      },
      {
        "type": "o",
        "key": "り",
        "word": "理解",
        "reading": "りかい",
        "meaning": "이해"
      }
    ]
  },
  {
    "char": "体",
    "level": "N4",
    "korean": "몸 체",
    "meaning": "몸, 형태",
    "on": [
      "たい",
      "てい"
    ],
    "kun": [
      "からだ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "たい",
        "word": "体重",
        "reading": "たいじゅう",
        "meaning": "체중"
      },
      {
        "type": "o",
        "key": "たい",
        "word": "体育",
        "reading": "たいいく",
        "meaning": "체육"
      },
      {
        "type": "o",
        "key": "てい",
        "word": "体裁",
        "reading": "ていさい",
        "meaning": "겉모양"
      },
      {
        "type": "k",
        "key": "からだ",
        "word": "体",
        "reading": "からだ",
        "meaning": "몸"
      }
    ]
  },
  {
    "char": "田",
    "level": "N4",
    "korean": "밭 전",
    "meaning": "논",
    "on": [
      "でん"
    ],
    "kun": [
      "た"
    ],
    "examples": [
      {
        "type": "o",
        "key": "でん",
        "word": "水田",
        "reading": "すいでん",
        "meaning": "논"
      },
      {
        "type": "k",
        "key": "た",
        "word": "田",
        "reading": "た",
        "meaning": "논"
      }
    ]
  },
  {
    "char": "主",
    "level": "N4",
    "korean": "주인 주",
    "meaning": "주인, 주요하다",
    "on": [
      "しゅ",
      "す"
    ],
    "kun": [
      "ぬし",
      "おも"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しゅ",
        "word": "主人",
        "reading": "しゅじん",
        "meaning": "주인, 남편"
      },
      {
        "type": "o",
        "key": "しゅ",
        "word": "主題",
        "reading": "しゅだい",
        "meaning": "주제"
      },
      {
        "type": "k",
        "key": "ぬし",
        "word": "持ち主",
        "reading": "もちぬし",
        "meaning": "소유자"
      },
      {
        "type": "k",
        "key": "おも",
        "word": "主な",
        "reading": "おもな",
        "meaning": "주된"
      },
      {
        "type": "k",
        "key": "おも",
        "word": "主に",
        "reading": "おもに",
        "meaning": "주로"
      },
      {
        "type": "o",
        "key": "しゅ",
        "word": "御主人",
        "reading": "ごしゅじん",
        "meaning": "남편(상대방에 대한 존칭)"
      },
      {
        "type": "o",
        "key": "す",
        "word": "坊主",
        "reading": "ぼうず",
        "meaning": "승려, 삭발한 사람"
      }
    ]
  },
  {
    "char": "題",
    "level": "N4",
    "korean": "제목 제",
    "meaning": "제목, 문제",
    "on": [
      "だい"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "だい",
        "word": "問題",
        "reading": "もんだい",
        "meaning": "문제"
      },
      {
        "type": "o",
        "key": "だい",
        "word": "宿題",
        "reading": "しゅくだい",
        "meaning": "숙제"
      },
      {
        "type": "o",
        "key": "だい",
        "word": "題名",
        "reading": "だいめい",
        "meaning": "제목"
      }
    ]
  },
  {
    "char": "首",
    "level": "N4",
    "korean": "머리 수",
    "meaning": "목, 우두머리",
    "on": [
      "しゅ"
    ],
    "kun": [
      "くび"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しゅ",
        "word": "首都",
        "reading": "しゅと",
        "meaning": "수도"
      },
      {
        "type": "o",
        "key": "しゅ",
        "word": "首相",
        "reading": "しゅしょう",
        "meaning": "총리"
      },
      {
        "type": "k",
        "key": "くび",
        "word": "首",
        "reading": "くび",
        "meaning": "목"
      }
    ]
  },
  {
    "char": "意",
    "level": "N4",
    "korean": "뜻 의",
    "meaning": "뜻, 생각",
    "on": [
      "い"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "い",
        "word": "意味",
        "reading": "いみ",
        "meaning": "의미"
      },
      {
        "type": "o",
        "key": "い",
        "word": "意見",
        "reading": "いけん",
        "meaning": "의견"
      },
      {
        "type": "o",
        "key": "い",
        "word": "注意",
        "reading": "ちゅうい",
        "meaning": "주의"
      }
    ]
  },
  {
    "char": "不",
    "level": "N4",
    "korean": "아닐 불",
    "meaning": "아니다, 부정",
    "on": [
      "ふ",
      "ぶ"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "ふ",
        "word": "不便",
        "reading": "ふべん",
        "meaning": "불편함"
      },
      {
        "type": "o",
        "key": "ふ",
        "word": "不足",
        "reading": "ふそく",
        "meaning": "부족"
      },
      {
        "type": "o",
        "key": "ぶ",
        "word": "不器用",
        "reading": "ぶきよう",
        "meaning": "서투름"
      }
    ]
  },
  {
    "char": "作",
    "level": "N4",
    "korean": "지을 작",
    "meaning": "만들다, 작품",
    "on": [
      "さく",
      "さ"
    ],
    "kun": [
      "つく.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "さく",
        "word": "作文",
        "reading": "さくぶん",
        "meaning": "작문"
      },
      {
        "type": "o",
        "key": "さく",
        "word": "作品",
        "reading": "さくひん",
        "meaning": "작품"
      },
      {
        "type": "o",
        "key": "さ",
        "word": "作業",
        "reading": "さぎょう",
        "meaning": "작업"
      },
      {
        "type": "k",
        "key": "つく",
        "word": "作る",
        "reading": "つくる",
        "meaning": "만들다"
      }
    ]
  },
  {
    "char": "用",
    "level": "N4",
    "korean": "쓸 용",
    "meaning": "쓰다, 용도",
    "on": [
      "よう"
    ],
    "kun": [
      "もち.いる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "よう",
        "word": "用事",
        "reading": "ようじ",
        "meaning": "볼일"
      },
      {
        "type": "o",
        "key": "よう",
        "word": "利用",
        "reading": "りよう",
        "meaning": "이용"
      },
      {
        "type": "k",
        "key": "もち",
        "word": "用いる",
        "reading": "もちいる",
        "meaning": "사용하다"
      }
    ]
  },
  {
    "char": "度",
    "level": "N4",
    "korean": "법도 도",
    "meaning": "정도, 횟수",
    "on": [
      "ど",
      "と",
      "たく"
    ],
    "kun": [
      "たび"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ど",
        "word": "温度",
        "reading": "おんど",
        "meaning": "온도"
      },
      {
        "type": "o",
        "key": "ど",
        "word": "今度",
        "reading": "こんど",
        "meaning": "이번, 다음번"
      },
      {
        "type": "k",
        "key": "たび",
        "word": "度々",
        "reading": "たびたび",
        "meaning": "자주"
      },
      {
        "type": "o",
        "key": "と",
        "word": "法度",
        "reading": "はっと",
        "meaning": "법도, 금지 규정"
      },
      {
        "type": "o",
        "key": "たく",
        "word": "支度",
        "reading": "したく",
        "meaning": "준비, 채비"
      }
    ]
  },
  {
    "char": "野",
    "level": "N4",
    "korean": "들 야",
    "meaning": "들, 영역",
    "on": [
      "や"
    ],
    "kun": [
      "の"
    ],
    "examples": [
      {
        "type": "o",
        "key": "や",
        "word": "野菜",
        "reading": "やさい",
        "meaning": "채소"
      },
      {
        "type": "o",
        "key": "や",
        "word": "分野",
        "reading": "ぶんや",
        "meaning": "분야"
      },
      {
        "type": "k",
        "key": "の",
        "word": "野原",
        "reading": "のはら",
        "meaning": "들판"
      }
    ]
  },
  {
    "char": "都",
    "level": "N4",
    "korean": "도읍 도",
    "meaning": "도시, 수도",
    "on": [
      "と",
      "つ"
    ],
    "kun": [
      "みやこ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "と",
        "word": "都市",
        "reading": "とし",
        "meaning": "도시"
      },
      {
        "type": "o",
        "key": "つ",
        "word": "都合",
        "reading": "つごう",
        "meaning": "사정, 형편"
      },
      {
        "type": "k",
        "key": "みやこ",
        "word": "都",
        "reading": "みやこ",
        "meaning": "도읍"
      }
    ]
  },
  {
    "char": "以",
    "level": "N4",
    "korean": "써 이",
    "meaning": "~부터, ~이상",
    "on": [
      "い"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "い",
        "word": "以上",
        "reading": "いじょう",
        "meaning": "이상"
      },
      {
        "type": "o",
        "key": "い",
        "word": "以下",
        "reading": "いか",
        "meaning": "이하"
      },
      {
        "type": "o",
        "key": "い",
        "word": "以前",
        "reading": "いぜん",
        "meaning": "이전"
      }
    ]
  },
  {
    "char": "思",
    "level": "N4",
    "korean": "생각 사",
    "meaning": "생각하다",
    "on": [
      "し"
    ],
    "kun": [
      "おも.う"
    ],
    "examples": [
      {
        "type": "o",
        "key": "し",
        "word": "思想",
        "reading": "しそう",
        "meaning": "사상"
      },
      {
        "type": "o",
        "key": "し",
        "word": "思考",
        "reading": "しこう",
        "meaning": "사고"
      },
      {
        "type": "k",
        "key": "おも",
        "word": "思う",
        "reading": "おもう",
        "meaning": "생각하다"
      }
    ]
  },
  {
    "char": "家",
    "level": "N4",
    "korean": "집 가",
    "meaning": "집, 가정, 전문가",
    "on": [
      "か",
      "け"
    ],
    "kun": [
      "いえ",
      "や"
    ],
    "examples": [
      {
        "type": "o",
        "key": "か",
        "word": "家族",
        "reading": "かぞく",
        "meaning": "가족"
      },
      {
        "type": "o",
        "key": "か",
        "word": "作家",
        "reading": "さっか",
        "meaning": "작가"
      },
      {
        "type": "k",
        "key": "いえ",
        "word": "家",
        "reading": "いえ",
        "meaning": "집"
      },
      {
        "type": "k",
        "key": "や",
        "word": "家賃",
        "reading": "やちん",
        "meaning": "집세"
      },
      {
        "type": "o",
        "key": "か",
        "word": "家庭",
        "reading": "かてい",
        "meaning": "가정"
      },
      {
        "type": "o",
        "key": "け",
        "word": "家来",
        "reading": "けらい",
        "meaning": "가신, 부하"
      }
    ]
  },
  {
    "char": "世",
    "level": "N4",
    "korean": "세상 세",
    "meaning": "세상, 세대",
    "on": [
      "せい",
      "せ"
    ],
    "kun": [
      "よ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "せい",
        "word": "世紀",
        "reading": "せいき",
        "meaning": "세기"
      },
      {
        "type": "o",
        "key": "せ",
        "word": "世界",
        "reading": "せかい",
        "meaning": "세계"
      },
      {
        "type": "k",
        "key": "よ",
        "word": "世の中",
        "reading": "よのなか",
        "meaning": "세상"
      }
    ]
  },
  {
    "char": "区",
    "level": "N4",
    "korean": "구분할 구",
    "meaning": "구역, 구분",
    "on": [
      "く"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "く",
        "word": "区別",
        "reading": "くべつ",
        "meaning": "구별"
      },
      {
        "type": "o",
        "key": "く",
        "word": "地区",
        "reading": "ちく",
        "meaning": "지구"
      },
      {
        "type": "o",
        "key": "く",
        "word": "区間",
        "reading": "くかん",
        "meaning": "구간"
      }
    ]
  },
  {
    "char": "県",
    "level": "N4",
    "korean": "고을 현",
    "meaning": "현, 행정구역",
    "on": [
      "けん"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "けん",
        "word": "県",
        "reading": "けん",
        "meaning": "현"
      },
      {
        "type": "o",
        "key": "けん",
        "word": "県庁",
        "reading": "けんちょう",
        "meaning": "현청"
      },
      {
        "type": "o",
        "key": "けん",
        "word": "県内",
        "reading": "けんない",
        "meaning": "현내"
      }
    ]
  },
  {
    "char": "進",
    "level": "N4",
    "korean": "나아갈 진",
    "meaning": "나아가다, 진행하다",
    "on": [
      "しん"
    ],
    "kun": [
      "すす.む",
      "すす.める"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しん",
        "word": "進学",
        "reading": "しんがく",
        "meaning": "진학"
      },
      {
        "type": "o",
        "key": "しん",
        "word": "進歩",
        "reading": "しんぽ",
        "meaning": "진보"
      },
      {
        "type": "k",
        "key": "すす",
        "word": "進む",
        "reading": "すすむ",
        "meaning": "나아가다"
      },
      {
        "type": "k",
        "key": "すす",
        "word": "進める",
        "reading": "すすめる",
        "meaning": "진행하다"
      }
    ]
  },
  {
    "char": "正",
    "level": "N4",
    "korean": "바를 정",
    "meaning": "바르다, 올바르다",
    "on": [
      "せい",
      "しょう"
    ],
    "kun": [
      "ただ.しい",
      "ただ.す",
      "まさ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "せい",
        "word": "正解",
        "reading": "せいかい",
        "meaning": "정답"
      },
      {
        "type": "o",
        "key": "しょう",
        "word": "正月",
        "reading": "しょうがつ",
        "meaning": "정월"
      },
      {
        "type": "k",
        "key": "ただ",
        "word": "正しい",
        "reading": "ただしい",
        "meaning": "올바르다"
      },
      {
        "type": "k",
        "key": "ただ",
        "word": "正す",
        "reading": "ただす",
        "meaning": "바로잡다"
      },
      {
        "type": "k",
        "key": "まさ",
        "word": "正に",
        "reading": "まさに",
        "meaning": "바로, 틀림없이"
      }
    ]
  },
  {
    "char": "院",
    "level": "N4",
    "korean": "집 원",
    "meaning": "기관, 시설",
    "on": [
      "いん"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "いん",
        "word": "病院",
        "reading": "びょういん",
        "meaning": "병원"
      },
      {
        "type": "o",
        "key": "いん",
        "word": "大学院",
        "reading": "だいがくいん",
        "meaning": "대학원"
      },
      {
        "type": "o",
        "key": "いん",
        "word": "入院",
        "reading": "にゅういん",
        "meaning": "입원"
      }
    ]
  },
  {
    "char": "心",
    "level": "N4",
    "korean": "마음 심",
    "meaning": "마음, 중심",
    "on": [
      "しん"
    ],
    "kun": [
      "こころ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しん",
        "word": "心配",
        "reading": "しんぱい",
        "meaning": "걱정"
      },
      {
        "type": "o",
        "key": "しん",
        "word": "安心",
        "reading": "あんしん",
        "meaning": "안심"
      },
      {
        "type": "k",
        "key": "こころ",
        "word": "心",
        "reading": "こころ",
        "meaning": "마음"
      }
    ]
  },
  {
    "char": "界",
    "level": "N4",
    "korean": "지경 계",
    "meaning": "경계, 세계, 분야",
    "on": [
      "かい"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "かい",
        "word": "世界",
        "reading": "せかい",
        "meaning": "세계"
      },
      {
        "type": "o",
        "key": "かい",
        "word": "業界",
        "reading": "ぎょうかい",
        "meaning": "업계"
      },
      {
        "type": "o",
        "key": "かい",
        "word": "限界",
        "reading": "げんかい",
        "meaning": "한계"
      }
    ]
  },
  {
    "char": "産",
    "level": "N4",
    "korean": "낳을 산",
    "meaning": "낳다, 생산하다",
    "on": [
      "さん"
    ],
    "kun": [
      "う.む",
      "う.まれる",
      "うぶ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "さん",
        "word": "生産",
        "reading": "せいさん",
        "meaning": "생산"
      },
      {
        "type": "o",
        "key": "さん",
        "word": "産業",
        "reading": "さんぎょう",
        "meaning": "산업"
      },
      {
        "type": "k",
        "key": "う",
        "word": "産む",
        "reading": "うむ",
        "meaning": "낳다"
      },
      {
        "type": "k",
        "key": "うぶ",
        "word": "産声",
        "reading": "うぶごえ",
        "meaning": "갓난아이의 첫 울음"
      },
      {
        "type": "k",
        "key": "う",
        "word": "産まれる",
        "reading": "うまれる",
        "meaning": "태어나다(출산의 의미를 강조하는 표기)"
      }
    ]
  },
  {
    "char": "教",
    "level": "N4",
    "korean": "가르칠 교",
    "meaning": "가르치다, 가르침",
    "on": [
      "きょう"
    ],
    "kun": [
      "おし.える",
      "おそ.わる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "きょう",
        "word": "教室",
        "reading": "きょうしつ",
        "meaning": "교실"
      },
      {
        "type": "o",
        "key": "きょう",
        "word": "教育",
        "reading": "きょういく",
        "meaning": "교육"
      },
      {
        "type": "k",
        "key": "おし",
        "word": "教える",
        "reading": "おしえる",
        "meaning": "가르치다"
      },
      {
        "type": "k",
        "key": "おそ",
        "word": "教わる",
        "reading": "おそわる",
        "meaning": "배우다"
      }
    ]
  },
  {
    "char": "文",
    "level": "N4",
    "korean": "글월 문",
    "meaning": "글, 문장",
    "on": [
      "ぶん",
      "もん"
    ],
    "kun": [
      "ふみ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ぶん",
        "word": "作文",
        "reading": "さくぶん",
        "meaning": "작문"
      },
      {
        "type": "o",
        "key": "ぶん",
        "word": "文章",
        "reading": "ぶんしょう",
        "meaning": "문장"
      },
      {
        "type": "o",
        "key": "もん",
        "word": "文句",
        "reading": "もんく",
        "meaning": "불평, 문구"
      },
      {
        "type": "k",
        "key": "ふみ",
        "word": "文",
        "reading": "ふみ",
        "meaning": "글, 편지"
      }
    ]
  },
  {
    "char": "元",
    "level": "N4",
    "korean": "으뜸 원",
    "meaning": "근원, 처음",
    "on": [
      "げん",
      "がん"
    ],
    "kun": [
      "もと"
    ],
    "examples": [
      {
        "type": "o",
        "key": "げん",
        "word": "元気",
        "reading": "げんき",
        "meaning": "기운, 건강"
      },
      {
        "type": "o",
        "key": "がん",
        "word": "元日",
        "reading": "がんじつ",
        "meaning": "새해 첫날"
      },
      {
        "type": "k",
        "key": "もと",
        "word": "元",
        "reading": "もと",
        "meaning": "근원"
      }
    ]
  },
  {
    "char": "重",
    "level": "N4",
    "korean": "무거울 중",
    "meaning": "무겁다, 겹치다",
    "on": [
      "じゅう",
      "ちょう"
    ],
    "kun": [
      "おも.い",
      "かさ.ねる",
      "かさ.なる",
      "え"
    ],
    "examples": [
      {
        "type": "o",
        "key": "じゅう",
        "word": "重要",
        "reading": "じゅうよう",
        "meaning": "중요함"
      },
      {
        "type": "o",
        "key": "じゅう",
        "word": "体重",
        "reading": "たいじゅう",
        "meaning": "체중"
      },
      {
        "type": "o",
        "key": "ちょう",
        "word": "貴重",
        "reading": "きちょう",
        "meaning": "귀중함"
      },
      {
        "type": "k",
        "key": "おも",
        "word": "重い",
        "reading": "おもい",
        "meaning": "무겁다"
      },
      {
        "type": "k",
        "key": "かさ",
        "word": "重ねる",
        "reading": "かさねる",
        "meaning": "겹치다"
      },
      {
        "type": "k",
        "key": "え",
        "word": "二重",
        "reading": "ふたえ",
        "meaning": "두 겹"
      },
      {
        "type": "k",
        "key": "かさ",
        "word": "重なる",
        "reading": "かさなる",
        "meaning": "겹치다, 포개지다"
      }
    ]
  },
  {
    "char": "考",
    "level": "N4",
    "korean": "생각할 고",
    "meaning": "생각하다, 고려하다",
    "on": [
      "こう"
    ],
    "kun": [
      "かんが.える"
    ],
    "examples": [
      {
        "type": "o",
        "key": "こう",
        "word": "参考",
        "reading": "さんこう",
        "meaning": "참고"
      },
      {
        "type": "o",
        "key": "こう",
        "word": "考慮",
        "reading": "こうりょ",
        "meaning": "고려"
      },
      {
        "type": "k",
        "key": "かんが",
        "word": "考える",
        "reading": "かんがえる",
        "meaning": "생각하다"
      }
    ]
  },
  {
    "char": "画",
    "level": "N4",
    "korean": "그림 화, 그을 획",
    "meaning": "그림, 계획, 획",
    "on": [
      "が",
      "かく"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "が",
        "word": "映画",
        "reading": "えいが",
        "meaning": "영화"
      },
      {
        "type": "o",
        "key": "が",
        "word": "漫画",
        "reading": "まんが",
        "meaning": "만화"
      },
      {
        "type": "o",
        "key": "かく",
        "word": "計画",
        "reading": "けいかく",
        "meaning": "계획"
      }
    ]
  },
  {
    "char": "海",
    "level": "N4",
    "korean": "바다 해",
    "meaning": "바다",
    "on": [
      "かい"
    ],
    "kun": [
      "うみ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "かい",
        "word": "海外",
        "reading": "かいがい",
        "meaning": "해외"
      },
      {
        "type": "o",
        "key": "かい",
        "word": "海岸",
        "reading": "かいがん",
        "meaning": "해안"
      },
      {
        "type": "k",
        "key": "うみ",
        "word": "海",
        "reading": "うみ",
        "meaning": "바다"
      }
    ]
  },
  {
    "char": "知",
    "level": "N4",
    "korean": "알 지",
    "meaning": "알다, 지식",
    "on": [
      "ち"
    ],
    "kun": [
      "し.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ち",
        "word": "知識",
        "reading": "ちしき",
        "meaning": "지식"
      },
      {
        "type": "o",
        "key": "ち",
        "word": "知人",
        "reading": "ちじん",
        "meaning": "지인"
      },
      {
        "type": "k",
        "key": "し",
        "word": "知る",
        "reading": "しる",
        "meaning": "알다"
      }
    ]
  },
  {
    "char": "集",
    "level": "N4",
    "korean": "모을 집",
    "meaning": "모이다, 모으다",
    "on": [
      "しゅう"
    ],
    "kun": [
      "あつ.まる",
      "あつ.める",
      "つど.う"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しゅう",
        "word": "集合",
        "reading": "しゅうごう",
        "meaning": "집합"
      },
      {
        "type": "o",
        "key": "しゅう",
        "word": "集中",
        "reading": "しゅうちゅう",
        "meaning": "집중"
      },
      {
        "type": "k",
        "key": "あつ",
        "word": "集まる",
        "reading": "あつまる",
        "meaning": "모이다"
      },
      {
        "type": "k",
        "key": "あつ",
        "word": "集める",
        "reading": "あつめる",
        "meaning": "모으다"
      },
      {
        "type": "k",
        "key": "つど",
        "word": "集う",
        "reading": "つどう",
        "meaning": "모이다"
      }
    ]
  },
  {
    "char": "別",
    "level": "N4",
    "korean": "나눌 별",
    "meaning": "구별하다, 헤어지다",
    "on": [
      "べつ"
    ],
    "kun": [
      "わか.れる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "べつ",
        "word": "特別",
        "reading": "とくべつ",
        "meaning": "특별함"
      },
      {
        "type": "o",
        "key": "べつ",
        "word": "区別",
        "reading": "くべつ",
        "meaning": "구별"
      },
      {
        "type": "k",
        "key": "わか",
        "word": "別れる",
        "reading": "わかれる",
        "meaning": "헤어지다"
      }
    ]
  },
  {
    "char": "物",
    "level": "N4",
    "korean": "물건 물",
    "meaning": "물건, 사물",
    "on": [
      "ぶつ",
      "もつ"
    ],
    "kun": [
      "もの"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ぶつ",
        "word": "動物",
        "reading": "どうぶつ",
        "meaning": "동물"
      },
      {
        "type": "o",
        "key": "もつ",
        "word": "荷物",
        "reading": "にもつ",
        "meaning": "짐"
      },
      {
        "type": "k",
        "key": "もの",
        "word": "食べ物",
        "reading": "たべもの",
        "meaning": "음식"
      },
      {
        "type": "k",
        "key": "もの",
        "word": "物",
        "reading": "もの",
        "meaning": "물건"
      }
    ]
  },
  {
    "char": "引",
    "level": "N4",
    "korean": "끌 인",
    "meaning": "끌다, 당기다",
    "on": [
      "いん"
    ],
    "kun": [
      "ひ.く",
      "ひ.ける"
    ],
    "examples": [
      {
        "type": "o",
        "key": "いん",
        "word": "引力",
        "reading": "いんりょく",
        "meaning": "인력"
      },
      {
        "type": "o",
        "key": "いん",
        "word": "引用",
        "reading": "いんよう",
        "meaning": "인용"
      },
      {
        "type": "k",
        "key": "ひ",
        "word": "引く",
        "reading": "ひく",
        "meaning": "당기다"
      },
      {
        "type": "k",
        "key": "ひ",
        "word": "引き出す",
        "reading": "ひきだす",
        "meaning": "끌어내다"
      },
      {
        "type": "k",
        "key": "ひ",
        "word": "引ける",
        "reading": "ひける",
        "meaning": "물러나다, 일이 끝나다; 気が引ける: 마음이 걸리다"
      }
    ]
  },
  {
    "char": "使",
    "level": "N4",
    "korean": "부릴 사",
    "meaning": "사용하다, 부리다",
    "on": [
      "し"
    ],
    "kun": [
      "つか.う"
    ],
    "examples": [
      {
        "type": "o",
        "key": "し",
        "word": "使用",
        "reading": "しよう",
        "meaning": "사용"
      },
      {
        "type": "o",
        "key": "し",
        "word": "大使",
        "reading": "たいし",
        "meaning": "대사"
      },
      {
        "type": "k",
        "key": "つか",
        "word": "使う",
        "reading": "つかう",
        "meaning": "사용하다"
      }
    ]
  },
  {
    "char": "所",
    "level": "N4",
    "korean": "바 소",
    "meaning": "장소, 곳",
    "on": [
      "しょ"
    ],
    "kun": [
      "ところ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しょ",
        "word": "場所",
        "reading": "ばしょ",
        "meaning": "장소"
      },
      {
        "type": "o",
        "key": "しょ",
        "word": "住所",
        "reading": "じゅうしょ",
        "meaning": "주소"
      },
      {
        "type": "k",
        "key": "ところ",
        "word": "所",
        "reading": "ところ",
        "meaning": "곳"
      }
    ]
  },
  {
    "char": "品",
    "level": "N4",
    "korean": "물건 품",
    "meaning": "물품, 품격",
    "on": [
      "ひん"
    ],
    "kun": [
      "しな"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ひん",
        "word": "商品",
        "reading": "しょうひん",
        "meaning": "상품"
      },
      {
        "type": "o",
        "key": "ひん",
        "word": "作品",
        "reading": "さくひん",
        "meaning": "작품"
      },
      {
        "type": "k",
        "key": "しな",
        "word": "品物",
        "reading": "しなもの",
        "meaning": "물품"
      }
    ]
  },
  {
    "char": "計",
    "level": "N4",
    "korean": "셀 계",
    "meaning": "계산하다, 재다",
    "on": [
      "けい"
    ],
    "kun": [
      "はか.る",
      "はか.らう"
    ],
    "examples": [
      {
        "type": "o",
        "key": "けい",
        "word": "時計",
        "reading": "とけい",
        "meaning": "시계"
      },
      {
        "type": "o",
        "key": "けい",
        "word": "計画",
        "reading": "けいかく",
        "meaning": "계획"
      },
      {
        "type": "k",
        "key": "はか",
        "word": "計る",
        "reading": "はかる",
        "meaning": "재다, 측정하다"
      },
      {
        "type": "k",
        "key": "はか",
        "word": "計らう",
        "reading": "はからう",
        "meaning": "적절히 처리하다, 주선하다"
      }
    ]
  },
  {
    "char": "死",
    "level": "N4",
    "korean": "죽을 사",
    "meaning": "죽다, 죽음",
    "on": [
      "し"
    ],
    "kun": [
      "し.ぬ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "し",
        "word": "死亡",
        "reading": "しぼう",
        "meaning": "사망"
      },
      {
        "type": "o",
        "key": "し",
        "word": "死体",
        "reading": "したい",
        "meaning": "시신"
      },
      {
        "type": "k",
        "key": "し",
        "word": "死ぬ",
        "reading": "しぬ",
        "meaning": "죽다"
      }
    ]
  },
  {
    "char": "特",
    "level": "N4",
    "korean": "특별할 특",
    "meaning": "특별하다",
    "on": [
      "とく"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "とく",
        "word": "特別",
        "reading": "とくべつ",
        "meaning": "특별함"
      },
      {
        "type": "o",
        "key": "とく",
        "word": "特に",
        "reading": "とくに",
        "meaning": "특히"
      },
      {
        "type": "o",
        "key": "とく",
        "word": "特徴",
        "reading": "とくちょう",
        "meaning": "특징"
      }
    ]
  },
  {
    "char": "私",
    "level": "N4",
    "korean": "사사로울 사",
    "meaning": "나, 사적이다",
    "on": [
      "し"
    ],
    "kun": [
      "わたくし",
      "わたし"
    ],
    "examples": [
      {
        "type": "o",
        "key": "し",
        "word": "私立",
        "reading": "しりつ",
        "meaning": "사립"
      },
      {
        "type": "o",
        "key": "し",
        "word": "私生活",
        "reading": "しせいかつ",
        "meaning": "사생활"
      },
      {
        "type": "k",
        "key": "わたし",
        "word": "私",
        "reading": "わたし",
        "meaning": "나"
      },
      {
        "type": "k",
        "key": "わたくし",
        "word": "私",
        "reading": "わたくし",
        "meaning": "저"
      }
    ]
  },
  {
    "char": "村",
    "level": "N4",
    "korean": "마을 촌",
    "meaning": "마을",
    "on": [
      "そん"
    ],
    "kun": [
      "むら"
    ],
    "examples": [
      {
        "type": "o",
        "key": "そん",
        "word": "農村",
        "reading": "のうそん",
        "meaning": "농촌"
      },
      {
        "type": "o",
        "key": "そん",
        "word": "村長",
        "reading": "そんちょう",
        "meaning": "촌장"
      },
      {
        "type": "k",
        "key": "むら",
        "word": "村",
        "reading": "むら",
        "meaning": "마을"
      }
    ]
  },
  {
    "char": "運",
    "level": "N4",
    "korean": "옮길 운",
    "meaning": "운반하다, 운",
    "on": [
      "うん"
    ],
    "kun": [
      "はこ.ぶ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "うん",
        "word": "運動",
        "reading": "うんどう",
        "meaning": "운동"
      },
      {
        "type": "o",
        "key": "うん",
        "word": "運転",
        "reading": "うんてん",
        "meaning": "운전"
      },
      {
        "type": "k",
        "key": "はこ",
        "word": "運ぶ",
        "reading": "はこぶ",
        "meaning": "운반하다"
      }
    ]
  },
  {
    "char": "台",
    "level": "N4",
    "korean": "대 대",
    "meaning": "받침대, 기계·차량 세는 단위",
    "on": [
      "だい",
      "たい"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "だい",
        "word": "台所",
        "reading": "だいどころ",
        "meaning": "부엌"
      },
      {
        "type": "o",
        "key": "だい",
        "word": "一台",
        "reading": "いちだい",
        "meaning": "한 대"
      },
      {
        "type": "o",
        "key": "たい",
        "word": "台風",
        "reading": "たいふう",
        "meaning": "태풍"
      }
    ]
  },
  {
    "char": "広",
    "level": "N4",
    "korean": "넓을 광",
    "meaning": "넓다, 펼치다",
    "on": [
      "こう"
    ],
    "kun": [
      "ひろ.い",
      "ひろ.まる",
      "ひろ.める",
      "ひろ.がる",
      "ひろ.げる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "こう",
        "word": "広告",
        "reading": "こうこく",
        "meaning": "광고"
      },
      {
        "type": "k",
        "key": "ひろ",
        "word": "広い",
        "reading": "ひろい",
        "meaning": "넓다"
      },
      {
        "type": "k",
        "key": "ひろ",
        "word": "広がる",
        "reading": "ひろがる",
        "meaning": "펼쳐지다"
      },
      {
        "type": "k",
        "key": "ひろ",
        "word": "広げる",
        "reading": "ひろげる",
        "meaning": "펼치다"
      },
      {
        "type": "k",
        "key": "ひろ",
        "word": "広場",
        "reading": "ひろば",
        "meaning": "광장"
      },
      {
        "type": "k",
        "key": "ひろ",
        "word": "広まる",
        "reading": "ひろまる",
        "meaning": "널리 퍼지다"
      },
      {
        "type": "k",
        "key": "ひろ",
        "word": "広める",
        "reading": "ひろめる",
        "meaning": "널리 퍼뜨리다"
      }
    ]
  },
  {
    "char": "住",
    "level": "N4",
    "korean": "살 주",
    "meaning": "살다, 거주하다",
    "on": [
      "じゅう"
    ],
    "kun": [
      "す.む",
      "す.まう"
    ],
    "examples": [
      {
        "type": "o",
        "key": "じゅう",
        "word": "住所",
        "reading": "じゅうしょ",
        "meaning": "주소"
      },
      {
        "type": "o",
        "key": "じゅう",
        "word": "住宅",
        "reading": "じゅうたく",
        "meaning": "주택"
      },
      {
        "type": "k",
        "key": "す",
        "word": "住む",
        "reading": "すむ",
        "meaning": "살다"
      },
      {
        "type": "k",
        "key": "す",
        "word": "住まう",
        "reading": "すまう",
        "meaning": "살다, 거주하다"
      }
    ]
  },
  {
    "char": "真",
    "level": "N4",
    "korean": "참 진",
    "meaning": "참, 진실",
    "on": [
      "しん"
    ],
    "kun": [
      "ま"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しん",
        "word": "写真",
        "reading": "しゃしん",
        "meaning": "사진"
      },
      {
        "type": "o",
        "key": "しん",
        "word": "真実",
        "reading": "しんじつ",
        "meaning": "진실"
      },
      {
        "type": "k",
        "key": "ま",
        "word": "真ん中",
        "reading": "まんなか",
        "meaning": "한가운데"
      },
      {
        "type": "k",
        "key": "ま",
        "word": "真っ白",
        "reading": "まっしろ",
        "meaning": "새하얗다"
      }
    ]
  },
  {
    "char": "有",
    "level": "N4",
    "korean": "있을 유",
    "meaning": "있다, 소유하다",
    "on": [
      "ゆう",
      "う"
    ],
    "kun": [
      "あ.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ゆう",
        "word": "有名",
        "reading": "ゆうめい",
        "meaning": "유명함"
      },
      {
        "type": "o",
        "key": "ゆう",
        "word": "有料",
        "reading": "ゆうりょう",
        "meaning": "유료"
      },
      {
        "type": "o",
        "key": "う",
        "word": "有無",
        "reading": "うむ",
        "meaning": "유무"
      },
      {
        "type": "k",
        "key": "あ",
        "word": "有る",
        "reading": "ある",
        "meaning": "있다"
      }
    ]
  },
  {
    "char": "町",
    "level": "N4",
    "korean": "밭두둑 정",
    "meaning": "마을, 거리",
    "on": [
      "ちょう"
    ],
    "kun": [
      "まち"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ちょう",
        "word": "町内",
        "reading": "ちょうない",
        "meaning": "동네 안"
      },
      {
        "type": "k",
        "key": "まち",
        "word": "町",
        "reading": "まち",
        "meaning": "마을, 거리"
      }
    ]
  },
  {
    "char": "料",
    "level": "N4",
    "korean": "헤아릴 료",
    "meaning": "재료, 요금",
    "on": [
      "りょう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "りょう",
        "word": "料理",
        "reading": "りょうり",
        "meaning": "요리"
      },
      {
        "type": "o",
        "key": "りょう",
        "word": "料金",
        "reading": "りょうきん",
        "meaning": "요금"
      },
      {
        "type": "o",
        "key": "りょう",
        "word": "材料",
        "reading": "ざいりょう",
        "meaning": "재료"
      }
    ]
  },
  {
    "char": "工",
    "level": "N4",
    "korean": "장인 공",
    "meaning": "기술, 공업",
    "on": [
      "こう",
      "く"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "こう",
        "word": "工場",
        "reading": "こうじょう",
        "meaning": "공장"
      },
      {
        "type": "o",
        "key": "こう",
        "word": "工事",
        "reading": "こうじ",
        "meaning": "공사"
      },
      {
        "type": "o",
        "key": "く",
        "word": "大工",
        "reading": "だいく",
        "meaning": "목수"
      }
    ]
  },
  {
    "char": "建",
    "level": "N4",
    "korean": "세울 건",
    "meaning": "세우다, 짓다",
    "on": [
      "けん",
      "こん"
    ],
    "kun": [
      "た.てる",
      "た.つ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "けん",
        "word": "建設",
        "reading": "けんせつ",
        "meaning": "건설"
      },
      {
        "type": "o",
        "key": "こん",
        "word": "建立",
        "reading": "こんりゅう",
        "meaning": "사찰 등을 세움"
      },
      {
        "type": "k",
        "key": "た",
        "word": "建てる",
        "reading": "たてる",
        "meaning": "짓다"
      },
      {
        "type": "k",
        "key": "た",
        "word": "建物",
        "reading": "たてもの",
        "meaning": "건물"
      },
      {
        "type": "k",
        "key": "た",
        "word": "建つ",
        "reading": "たつ",
        "meaning": "건물이 세워지다"
      }
    ]
  },
  {
    "char": "急",
    "level": "N4",
    "korean": "급할 급",
    "meaning": "급하다, 서두르다",
    "on": [
      "きゅう"
    ],
    "kun": [
      "いそ.ぐ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "きゅう",
        "word": "急行",
        "reading": "きゅうこう",
        "meaning": "급행"
      },
      {
        "type": "o",
        "key": "きゅう",
        "word": "急に",
        "reading": "きゅうに",
        "meaning": "갑자기"
      },
      {
        "type": "k",
        "key": "いそ",
        "word": "急ぐ",
        "reading": "いそぐ",
        "meaning": "서두르다"
      }
    ]
  },
  {
    "char": "止",
    "level": "N4",
    "korean": "그칠 지",
    "meaning": "멈추다",
    "on": [
      "し"
    ],
    "kun": [
      "と.まる",
      "と.める"
    ],
    "examples": [
      {
        "type": "o",
        "key": "し",
        "word": "禁止",
        "reading": "きんし",
        "meaning": "금지"
      },
      {
        "type": "o",
        "key": "し",
        "word": "中止",
        "reading": "ちゅうし",
        "meaning": "중지"
      },
      {
        "type": "k",
        "key": "と",
        "word": "止まる",
        "reading": "とまる",
        "meaning": "멈추다"
      },
      {
        "type": "k",
        "key": "と",
        "word": "止める",
        "reading": "とめる",
        "meaning": "멈추게 하다"
      }
    ]
  },
  {
    "char": "送",
    "level": "N4",
    "korean": "보낼 송",
    "meaning": "보내다, 배웅하다",
    "on": [
      "そう"
    ],
    "kun": [
      "おく.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "そう",
        "word": "放送",
        "reading": "ほうそう",
        "meaning": "방송"
      },
      {
        "type": "o",
        "key": "そう",
        "word": "送信",
        "reading": "そうしん",
        "meaning": "송신"
      },
      {
        "type": "k",
        "key": "おく",
        "word": "送る",
        "reading": "おくる",
        "meaning": "보내다"
      }
    ]
  },
  {
    "char": "切",
    "level": "N4",
    "korean": "끊을 절",
    "meaning": "자르다, 끊다",
    "on": [
      "せつ",
      "さい"
    ],
    "kun": [
      "き.る",
      "き.れる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "せつ",
        "word": "大切",
        "reading": "たいせつ",
        "meaning": "소중함"
      },
      {
        "type": "o",
        "key": "さい",
        "word": "一切",
        "reading": "いっさい",
        "meaning": "일체"
      },
      {
        "type": "k",
        "key": "き",
        "word": "切る",
        "reading": "きる",
        "meaning": "자르다"
      },
      {
        "type": "k",
        "key": "き",
        "word": "切れる",
        "reading": "きれる",
        "meaning": "끊어지다"
      }
    ]
  },
  {
    "char": "説",
    "level": "N4",
    "korean": "말씀 설",
    "meaning": "설명, 이론",
    "on": [
      "せつ",
      "ぜい"
    ],
    "kun": [
      "と.く"
    ],
    "examples": [
      {
        "type": "o",
        "key": "せつ",
        "word": "説明",
        "reading": "せつめい",
        "meaning": "설명"
      },
      {
        "type": "o",
        "key": "せつ",
        "word": "小説",
        "reading": "しょうせつ",
        "meaning": "소설"
      },
      {
        "type": "o",
        "key": "ぜい",
        "word": "遊説",
        "reading": "ゆうぜい",
        "meaning": "유세"
      },
      {
        "type": "k",
        "key": "と",
        "word": "説く",
        "reading": "とく",
        "meaning": "설명하다, 설득하다"
      }
    ]
  },
  {
    "char": "転",
    "level": "N4",
    "korean": "구를 전",
    "meaning": "구르다, 바뀌다",
    "on": [
      "てん"
    ],
    "kun": [
      "ころ.がる",
      "ころ.げる",
      "ころ.がす",
      "ころ.ぶ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "てん",
        "word": "運転",
        "reading": "うんてん",
        "meaning": "운전"
      },
      {
        "type": "o",
        "key": "てん",
        "word": "自転車",
        "reading": "じてんしゃ",
        "meaning": "자전거"
      },
      {
        "type": "k",
        "key": "ころ",
        "word": "転ぶ",
        "reading": "ころぶ",
        "meaning": "넘어지다"
      },
      {
        "type": "k",
        "key": "ころ",
        "word": "転がる",
        "reading": "ころがる",
        "meaning": "구르다"
      },
      {
        "type": "k",
        "key": "ころ",
        "word": "転げる",
        "reading": "ころげる",
        "meaning": "굴러가다, 나뒹굴다"
      },
      {
        "type": "k",
        "key": "ころ",
        "word": "転がす",
        "reading": "ころがす",
        "meaning": "굴리다"
      }
    ]
  },
  {
    "char": "研",
    "level": "N4",
    "korean": "갈 연",
    "meaning": "갈다, 연구하다",
    "on": [
      "けん"
    ],
    "kun": [
      "と.ぐ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "けん",
        "word": "研究",
        "reading": "けんきゅう",
        "meaning": "연구"
      },
      {
        "type": "o",
        "key": "けん",
        "word": "研修",
        "reading": "けんしゅう",
        "meaning": "연수"
      },
      {
        "type": "k",
        "key": "と",
        "word": "研ぐ",
        "reading": "とぐ",
        "meaning": "갈다"
      }
    ]
  },
  {
    "char": "究",
    "level": "N4",
    "korean": "궁구할 구",
    "meaning": "깊이 연구하다",
    "on": [
      "きゅう"
    ],
    "kun": [
      "きわ.める"
    ],
    "examples": [
      {
        "type": "o",
        "key": "きゅう",
        "word": "研究",
        "reading": "けんきゅう",
        "meaning": "연구"
      },
      {
        "type": "o",
        "key": "きゅう",
        "word": "追究",
        "reading": "ついきゅう",
        "meaning": "추구"
      },
      {
        "type": "k",
        "key": "きわ",
        "word": "究める",
        "reading": "きわめる",
        "meaning": "깊이 연구하다"
      }
    ]
  },
  {
    "char": "起",
    "level": "N4",
    "korean": "일어날 기",
    "meaning": "일어나다, 일으키다",
    "on": [
      "き"
    ],
    "kun": [
      "お.きる",
      "お.こる",
      "お.こす"
    ],
    "examples": [
      {
        "type": "o",
        "key": "き",
        "word": "起床",
        "reading": "きしょう",
        "meaning": "기상"
      },
      {
        "type": "o",
        "key": "き",
        "word": "起点",
        "reading": "きてん",
        "meaning": "기점"
      },
      {
        "type": "k",
        "key": "お",
        "word": "起きる",
        "reading": "おきる",
        "meaning": "일어나다"
      },
      {
        "type": "k",
        "key": "お",
        "word": "起こす",
        "reading": "おこす",
        "meaning": "일으키다"
      },
      {
        "type": "k",
        "key": "お",
        "word": "起こる",
        "reading": "おこる",
        "meaning": "일어나다, 발생하다"
      }
    ]
  },
  {
    "char": "着",
    "level": "N4",
    "korean": "붙을 착",
    "meaning": "도착하다, 입다",
    "on": [
      "ちゃく",
      "じゃく"
    ],
    "kun": [
      "き.る",
      "き.せる",
      "つ.く",
      "つ.ける"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ちゃく",
        "word": "到着",
        "reading": "とうちゃく",
        "meaning": "도착"
      },
      {
        "type": "o",
        "key": "ちゃく",
        "word": "愛着",
        "reading": "あいちゃく",
        "meaning": "애착"
      },
      {
        "type": "k",
        "key": "き",
        "word": "着る",
        "reading": "きる",
        "meaning": "입다"
      },
      {
        "type": "k",
        "key": "つ",
        "word": "着く",
        "reading": "つく",
        "meaning": "도착하다"
      },
      {
        "type": "k",
        "key": "き",
        "word": "着せる",
        "reading": "きせる",
        "meaning": "입히다"
      },
      {
        "type": "o",
        "key": "じゃく",
        "word": "執着",
        "reading": "しゅうじゃく",
        "meaning": "집착"
      },
      {
        "type": "k",
        "key": "つ",
        "word": "着ける",
        "reading": "つける",
        "meaning": "몸에 착용하다, 배 등을 도착시키다"
      }
    ]
  },
  {
    "char": "乗",
    "level": "N4",
    "korean": "탈 승",
    "meaning": "타다, 태우다",
    "on": [
      "じょう"
    ],
    "kun": [
      "の.る",
      "の.せる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "じょう",
        "word": "乗車",
        "reading": "じょうしゃ",
        "meaning": "승차"
      },
      {
        "type": "o",
        "key": "じょう",
        "word": "乗客",
        "reading": "じょうきゃく",
        "meaning": "승객"
      },
      {
        "type": "k",
        "key": "の",
        "word": "乗る",
        "reading": "のる",
        "meaning": "타다"
      },
      {
        "type": "k",
        "key": "の",
        "word": "乗せる",
        "reading": "のせる",
        "meaning": "태우다"
      }
    ]
  },
  {
    "char": "病",
    "level": "N4",
    "korean": "병들 병",
    "meaning": "병, 앓다",
    "on": [
      "びょう",
      "へい"
    ],
    "kun": [
      "や.む",
      "やまい"
    ],
    "examples": [
      {
        "type": "o",
        "key": "びょう",
        "word": "病院",
        "reading": "びょういん",
        "meaning": "병원"
      },
      {
        "type": "o",
        "key": "びょう",
        "word": "病気",
        "reading": "びょうき",
        "meaning": "질병"
      },
      {
        "type": "k",
        "key": "や",
        "word": "病む",
        "reading": "やむ",
        "meaning": "앓다"
      },
      {
        "type": "k",
        "key": "やまい",
        "word": "病",
        "reading": "やまい",
        "meaning": "병"
      },
      {
        "type": "o",
        "key": "へい",
        "word": "疾病",
        "reading": "しっぺい",
        "meaning": "질병"
      }
    ]
  },
  {
    "char": "声",
    "level": "N4",
    "korean": "소리 성",
    "meaning": "목소리, 소리",
    "on": [
      "せい",
      "しょう"
    ],
    "kun": [
      "こえ",
      "こわ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "せい",
        "word": "声優",
        "reading": "せいゆう",
        "meaning": "성우"
      },
      {
        "type": "o",
        "key": "せい",
        "word": "音声",
        "reading": "おんせい",
        "meaning": "음성"
      },
      {
        "type": "k",
        "key": "こえ",
        "word": "声",
        "reading": "こえ",
        "meaning": "목소리"
      },
      {
        "type": "k",
        "key": "こわ",
        "word": "声色",
        "reading": "こわいろ",
        "meaning": "목소리의 빛깔, 말투"
      },
      {
        "type": "o",
        "key": "しょう",
        "word": "大音声",
        "reading": "だいおんじょう",
        "meaning": "매우 큰 목소리"
      }
    ]
  },
  {
    "char": "待",
    "level": "N4",
    "korean": "기다릴 대",
    "meaning": "기다리다",
    "on": [
      "たい"
    ],
    "kun": [
      "ま.つ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "たい",
        "word": "期待",
        "reading": "きたい",
        "meaning": "기대"
      },
      {
        "type": "o",
        "key": "たい",
        "word": "招待",
        "reading": "しょうたい",
        "meaning": "초대"
      },
      {
        "type": "k",
        "key": "ま",
        "word": "待つ",
        "reading": "まつ",
        "meaning": "기다리다"
      }
    ]
  },
  {
    "char": "試",
    "level": "N4",
    "korean": "시험 시",
    "meaning": "시험하다, 시도하다",
    "on": [
      "し"
    ],
    "kun": [
      "こころ.みる",
      "ため.す"
    ],
    "examples": [
      {
        "type": "o",
        "key": "し",
        "word": "試験",
        "reading": "しけん",
        "meaning": "시험"
      },
      {
        "type": "o",
        "key": "し",
        "word": "試合",
        "reading": "しあい",
        "meaning": "시합"
      },
      {
        "type": "k",
        "key": "ため",
        "word": "試す",
        "reading": "ためす",
        "meaning": "시험하다"
      },
      {
        "type": "k",
        "key": "こころ",
        "word": "試みる",
        "reading": "こころみる",
        "meaning": "시도하다"
      }
    ]
  },
  {
    "char": "族",
    "level": "N4",
    "korean": "겨레 족",
    "meaning": "가족, 집단",
    "on": [
      "ぞく"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "ぞく",
        "word": "家族",
        "reading": "かぞく",
        "meaning": "가족"
      },
      {
        "type": "o",
        "key": "ぞく",
        "word": "民族",
        "reading": "みんぞく",
        "meaning": "민족"
      },
      {
        "type": "o",
        "key": "ぞく",
        "word": "水族館",
        "reading": "すいぞくかん",
        "meaning": "수족관"
      }
    ]
  },
  {
    "char": "銀",
    "level": "N4",
    "korean": "은 은",
    "meaning": "은",
    "on": [
      "ぎん"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "ぎん",
        "word": "銀行",
        "reading": "ぎんこう",
        "meaning": "은행"
      },
      {
        "type": "o",
        "key": "ぎん",
        "word": "銀",
        "reading": "ぎん",
        "meaning": "은"
      },
      {
        "type": "o",
        "key": "ぎん",
        "word": "銀色",
        "reading": "ぎんいろ",
        "meaning": "은색"
      }
    ]
  },
  {
    "char": "映",
    "level": "N4",
    "korean": "비칠 영",
    "meaning": "비치다, 비추다",
    "on": [
      "えい"
    ],
    "kun": [
      "うつ.る",
      "うつ.す",
      "は.える"
    ],
    "examples": [
      {
        "type": "o",
        "key": "えい",
        "word": "映画",
        "reading": "えいが",
        "meaning": "영화"
      },
      {
        "type": "o",
        "key": "えい",
        "word": "映像",
        "reading": "えいぞう",
        "meaning": "영상"
      },
      {
        "type": "k",
        "key": "うつ",
        "word": "映る",
        "reading": "うつる",
        "meaning": "비치다"
      },
      {
        "type": "k",
        "key": "うつ",
        "word": "映す",
        "reading": "うつす",
        "meaning": "비추다"
      },
      {
        "type": "k",
        "key": "は",
        "word": "映える",
        "reading": "はえる",
        "meaning": "돋보이다, 빛나다"
      }
    ]
  },
  {
    "char": "親",
    "level": "N4",
    "korean": "친할 친",
    "meaning": "부모, 친하다",
    "on": [
      "しん"
    ],
    "kun": [
      "おや",
      "した.しい",
      "した.しむ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しん",
        "word": "両親",
        "reading": "りょうしん",
        "meaning": "부모님"
      },
      {
        "type": "o",
        "key": "しん",
        "word": "親切",
        "reading": "しんせつ",
        "meaning": "친절함"
      },
      {
        "type": "k",
        "key": "おや",
        "word": "親",
        "reading": "おや",
        "meaning": "부모"
      },
      {
        "type": "k",
        "key": "した",
        "word": "親しい",
        "reading": "したしい",
        "meaning": "친하다"
      },
      {
        "type": "k",
        "key": "した",
        "word": "親しむ",
        "reading": "したしむ",
        "meaning": "친하게 지내다, 가까이하며 즐기다"
      }
    ]
  },
  {
    "char": "験",
    "level": "N4",
    "korean": "시험 험",
    "meaning": "시험, 경험",
    "on": [
      "けん",
      "げん"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "けん",
        "word": "試験",
        "reading": "しけん",
        "meaning": "시험"
      },
      {
        "type": "o",
        "key": "けん",
        "word": "経験",
        "reading": "けいけん",
        "meaning": "경험"
      },
      {
        "type": "o",
        "key": "けん",
        "word": "実験",
        "reading": "じっけん",
        "meaning": "실험"
      },
      {
        "type": "o",
        "key": "げん",
        "word": "霊験",
        "reading": "れいげん",
        "meaning": "신령한 효험"
      }
    ]
  },
  {
    "char": "好",
    "level": "N4",
    "korean": "좋을 호",
    "meaning": "좋아하다, 기호",
    "on": [
      "こう"
    ],
    "kun": [
      "この.む",
      "す.く"
    ],
    "examples": [
      {
        "type": "o",
        "key": "こう",
        "word": "好物",
        "reading": "こうぶつ",
        "meaning": "좋아하는 음식이나 물건"
      },
      {
        "type": "o",
        "key": "こう",
        "word": "好意",
        "reading": "こうい",
        "meaning": "호의"
      },
      {
        "type": "k",
        "key": "この",
        "word": "好む",
        "reading": "このむ",
        "meaning": "좋아하다"
      },
      {
        "type": "k",
        "key": "す",
        "word": "好き",
        "reading": "すき",
        "meaning": "좋아함"
      },
      {
        "type": "k",
        "key": "す",
        "word": "好く",
        "reading": "すく",
        "meaning": "좋아하다, 호감을 가지다"
      }
    ]
  },
  {
    "char": "英",
    "level": "N4",
    "korean": "꽃부리 영",
    "meaning": "영국, 영어, 뛰어남",
    "on": [
      "えい"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "えい",
        "word": "英語",
        "reading": "えいご",
        "meaning": "영어"
      },
      {
        "type": "o",
        "key": "えい",
        "word": "英国",
        "reading": "えいこく",
        "meaning": "영국"
      },
      {
        "type": "o",
        "key": "えい",
        "word": "英雄",
        "reading": "えいゆう",
        "meaning": "영웅"
      }
    ]
  },
  {
    "char": "頭",
    "level": "N4",
    "korean": "머리 두",
    "meaning": "머리, 우두머리",
    "on": [
      "とう",
      "ず",
      "と"
    ],
    "kun": [
      "あたま",
      "かしら"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ず",
        "word": "頭痛",
        "reading": "ずつう",
        "meaning": "두통"
      },
      {
        "type": "o",
        "key": "ず",
        "word": "頭脳",
        "reading": "ずのう",
        "meaning": "두뇌"
      },
      {
        "type": "k",
        "key": "あたま",
        "word": "頭",
        "reading": "あたま",
        "meaning": "머리"
      },
      {
        "type": "o",
        "key": "とう",
        "word": "頭部",
        "reading": "とうぶ",
        "meaning": "머리 부분"
      },
      {
        "type": "k",
        "key": "かしら",
        "word": "頭",
        "reading": "かしら",
        "meaning": "우두머리, 머리"
      },
      {
        "type": "o",
        "key": "と",
        "word": "音頭",
        "reading": "おんど",
        "meaning": "선창, 노래나 춤의 장단"
      }
    ]
  },
  {
    "char": "低",
    "level": "N4",
    "korean": "낮을 저",
    "meaning": "낮다, 낮추다",
    "on": [
      "てい"
    ],
    "kun": [
      "ひく.い",
      "ひく.める",
      "ひく.まる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "てい",
        "word": "最低",
        "reading": "さいてい",
        "meaning": "최저"
      },
      {
        "type": "k",
        "key": "ひく",
        "word": "低い",
        "reading": "ひくい",
        "meaning": "낮다"
      },
      {
        "type": "k",
        "key": "ひく",
        "word": "低める",
        "reading": "ひくめる",
        "meaning": "낮추다"
      },
      {
        "type": "k",
        "key": "ひく",
        "word": "低まる",
        "reading": "ひくまる",
        "meaning": "낮아지다"
      }
    ]
  },
  {
    "char": "医",
    "level": "N4",
    "korean": "의원 의",
    "meaning": "의료, 의사",
    "on": [
      "い"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "い",
        "word": "医者",
        "reading": "いしゃ",
        "meaning": "의사"
      },
      {
        "type": "o",
        "key": "い",
        "word": "医学",
        "reading": "いがく",
        "meaning": "의학"
      },
      {
        "type": "o",
        "key": "い",
        "word": "医院",
        "reading": "いいん",
        "meaning": "의원"
      }
    ]
  },
  {
    "char": "仕",
    "level": "N4",
    "korean": "섬길 사",
    "meaning": "섬기다, 일하다",
    "on": [
      "し",
      "じ"
    ],
    "kun": [
      "つか.える"
    ],
    "examples": [
      {
        "type": "o",
        "key": "し",
        "word": "仕事",
        "reading": "しごと",
        "meaning": "일"
      },
      {
        "type": "o",
        "key": "し",
        "word": "仕方",
        "reading": "しかた",
        "meaning": "방법"
      },
      {
        "type": "k",
        "key": "つか",
        "word": "仕える",
        "reading": "つかえる",
        "meaning": "섬기다"
      },
      {
        "type": "o",
        "key": "じ",
        "word": "給仕",
        "reading": "きゅうじ",
        "meaning": "음식 등을 차려 내는 일"
      }
    ]
  },
  {
    "char": "去",
    "level": "N4",
    "korean": "갈 거",
    "meaning": "떠나다, 지나가다",
    "on": [
      "きょ",
      "こ"
    ],
    "kun": [
      "さ.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "きょ",
        "word": "去年",
        "reading": "きょねん",
        "meaning": "작년"
      },
      {
        "type": "o",
        "key": "こ",
        "word": "過去",
        "reading": "かこ",
        "meaning": "과거"
      },
      {
        "type": "k",
        "key": "さ",
        "word": "去る",
        "reading": "さる",
        "meaning": "떠나다"
      }
    ]
  },
  {
    "char": "味",
    "level": "N4",
    "korean": "맛 미",
    "meaning": "맛, 의미",
    "on": [
      "み"
    ],
    "kun": [
      "あじ",
      "あじ.わう"
    ],
    "examples": [
      {
        "type": "o",
        "key": "み",
        "word": "意味",
        "reading": "いみ",
        "meaning": "의미"
      },
      {
        "type": "o",
        "key": "み",
        "word": "趣味",
        "reading": "しゅみ",
        "meaning": "취미"
      },
      {
        "type": "k",
        "key": "あじ",
        "word": "味",
        "reading": "あじ",
        "meaning": "맛"
      },
      {
        "type": "k",
        "key": "あじ",
        "word": "味わう",
        "reading": "あじわう",
        "meaning": "맛보다, 음미하다"
      }
    ]
  },
  {
    "char": "門",
    "level": "N4",
    "korean": "문 문",
    "meaning": "문, 분야",
    "on": [
      "もん"
    ],
    "kun": [
      "かど"
    ],
    "examples": [
      {
        "type": "o",
        "key": "もん",
        "word": "専門",
        "reading": "せんもん",
        "meaning": "전문"
      },
      {
        "type": "o",
        "key": "もん",
        "word": "正門",
        "reading": "せいもん",
        "meaning": "정문"
      },
      {
        "type": "k",
        "key": "かど",
        "word": "門",
        "reading": "かど",
        "meaning": "대문"
      }
    ]
  },
  {
    "char": "写",
    "level": "N4",
    "korean": "베낄 사",
    "meaning": "옮겨 그리다, 찍다",
    "on": [
      "しゃ"
    ],
    "kun": [
      "うつ.す",
      "うつ.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しゃ",
        "word": "写真",
        "reading": "しゃしん",
        "meaning": "사진"
      },
      {
        "type": "k",
        "key": "うつ",
        "word": "写す",
        "reading": "うつす",
        "meaning": "베끼다, 찍다"
      },
      {
        "type": "k",
        "key": "うつ",
        "word": "写る",
        "reading": "うつる",
        "meaning": "사진에 찍히다"
      }
    ]
  },
  {
    "char": "字",
    "level": "N4",
    "korean": "글자 자",
    "meaning": "글자",
    "on": [
      "じ"
    ],
    "kun": [
      "あざ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "じ",
        "word": "漢字",
        "reading": "かんじ",
        "meaning": "한자"
      },
      {
        "type": "o",
        "key": "じ",
        "word": "文字",
        "reading": "もじ",
        "meaning": "문자"
      },
      {
        "type": "k",
        "key": "あざ",
        "word": "字",
        "reading": "あざ",
        "meaning": "작은 행정 지명 단위"
      }
    ]
  },
  {
    "char": "答",
    "level": "N4",
    "korean": "대답 답",
    "meaning": "답, 대답하다",
    "on": [
      "とう"
    ],
    "kun": [
      "こた.える",
      "こた.え"
    ],
    "examples": [
      {
        "type": "o",
        "key": "とう",
        "word": "回答",
        "reading": "かいとう",
        "meaning": "회답"
      },
      {
        "type": "o",
        "key": "とう",
        "word": "解答",
        "reading": "かいとう",
        "meaning": "해답"
      },
      {
        "type": "k",
        "key": "こた",
        "word": "答える",
        "reading": "こたえる",
        "meaning": "대답하다"
      },
      {
        "type": "k",
        "key": "こた",
        "word": "答え",
        "reading": "こたえ",
        "meaning": "답"
      }
    ]
  },
  {
    "char": "注",
    "level": "N4",
    "korean": "부을 주",
    "meaning": "붓다, 집중하다",
    "on": [
      "ちゅう"
    ],
    "kun": [
      "そそ.ぐ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ちゅう",
        "word": "注意",
        "reading": "ちゅうい",
        "meaning": "주의"
      },
      {
        "type": "o",
        "key": "ちゅう",
        "word": "注文",
        "reading": "ちゅうもん",
        "meaning": "주문"
      },
      {
        "type": "k",
        "key": "そそ",
        "word": "注ぐ",
        "reading": "そそぐ",
        "meaning": "붓다"
      }
    ]
  },
  {
    "char": "帰",
    "level": "N4",
    "korean": "돌아갈 귀",
    "meaning": "돌아가다, 돌려보내다",
    "on": [
      "き"
    ],
    "kun": [
      "かえ.る",
      "かえ.す"
    ],
    "examples": [
      {
        "type": "o",
        "key": "き",
        "word": "帰国",
        "reading": "きこく",
        "meaning": "귀국"
      },
      {
        "type": "o",
        "key": "き",
        "word": "帰宅",
        "reading": "きたく",
        "meaning": "귀가"
      },
      {
        "type": "k",
        "key": "かえ",
        "word": "帰る",
        "reading": "かえる",
        "meaning": "돌아가다"
      },
      {
        "type": "k",
        "key": "かえ",
        "word": "帰す",
        "reading": "かえす",
        "meaning": "돌아가게 하다, 돌려보내다"
      }
    ]
  },
  {
    "char": "歌",
    "level": "N4",
    "korean": "노래 가",
    "meaning": "노래, 노래하다",
    "on": [
      "か"
    ],
    "kun": [
      "うた",
      "うた.う"
    ],
    "examples": [
      {
        "type": "o",
        "key": "か",
        "word": "歌手",
        "reading": "かしゅ",
        "meaning": "가수"
      },
      {
        "type": "o",
        "key": "か",
        "word": "歌曲",
        "reading": "かきょく",
        "meaning": "가곡"
      },
      {
        "type": "k",
        "key": "うた",
        "word": "歌",
        "reading": "うた",
        "meaning": "노래"
      },
      {
        "type": "k",
        "key": "うた",
        "word": "歌う",
        "reading": "うたう",
        "meaning": "노래하다"
      }
    ]
  },
  {
    "char": "光",
    "level": "N4",
    "korean": "빛 광",
    "meaning": "빛, 빛나다",
    "on": [
      "こう"
    ],
    "kun": [
      "ひか.る",
      "ひかり"
    ],
    "examples": [
      {
        "type": "o",
        "key": "こう",
        "word": "観光",
        "reading": "かんこう",
        "meaning": "관광"
      },
      {
        "type": "o",
        "key": "こう",
        "word": "日光",
        "reading": "にっこう",
        "meaning": "햇빛"
      },
      {
        "type": "k",
        "key": "ひか",
        "word": "光る",
        "reading": "ひかる",
        "meaning": "빛나다"
      },
      {
        "type": "k",
        "key": "ひかり",
        "word": "光",
        "reading": "ひかり",
        "meaning": "빛"
      }
    ]
  },
  {
    "char": "悪",
    "level": "N4",
    "korean": "악할 악",
    "meaning": "나쁘다, 악",
    "on": [
      "あく",
      "お"
    ],
    "kun": [
      "わる.い"
    ],
    "examples": [
      {
        "type": "o",
        "key": "あく",
        "word": "悪人",
        "reading": "あくにん",
        "meaning": "악인"
      },
      {
        "type": "o",
        "key": "お",
        "word": "嫌悪",
        "reading": "けんお",
        "meaning": "혐오"
      },
      {
        "type": "k",
        "key": "わる",
        "word": "悪い",
        "reading": "わるい",
        "meaning": "나쁘다"
      }
    ]
  },
  {
    "char": "図",
    "level": "N4",
    "korean": "그림 도",
    "meaning": "그림, 도면, 계획하다",
    "on": [
      "ず",
      "と"
    ],
    "kun": [
      "はか.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ず",
        "word": "地図",
        "reading": "ちず",
        "meaning": "지도"
      },
      {
        "type": "o",
        "key": "と",
        "word": "図書館",
        "reading": "としょかん",
        "meaning": "도서관"
      },
      {
        "type": "k",
        "key": "はか",
        "word": "図る",
        "reading": "はかる",
        "meaning": "도모하다"
      }
    ]
  },
  {
    "char": "室",
    "level": "N4",
    "korean": "집 실",
    "meaning": "방, 실내",
    "on": [
      "しつ"
    ],
    "kun": [
      "むろ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しつ",
        "word": "教室",
        "reading": "きょうしつ",
        "meaning": "교실"
      },
      {
        "type": "o",
        "key": "しつ",
        "word": "室内",
        "reading": "しつない",
        "meaning": "실내"
      },
      {
        "type": "k",
        "key": "むろ",
        "word": "室",
        "reading": "むろ",
        "meaning": "방, 저장용 움"
      }
    ]
  },
  {
    "char": "太",
    "level": "N4",
    "korean": "클 태",
    "meaning": "굵다, 살찌다",
    "on": [
      "たい",
      "た"
    ],
    "kun": [
      "ふと.い",
      "ふと.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "たい",
        "word": "太陽",
        "reading": "たいよう",
        "meaning": "태양"
      },
      {
        "type": "o",
        "key": "た",
        "word": "丸太",
        "reading": "まるた",
        "meaning": "통나무"
      },
      {
        "type": "k",
        "key": "ふと",
        "word": "太い",
        "reading": "ふとい",
        "meaning": "굵다"
      },
      {
        "type": "k",
        "key": "ふと",
        "word": "太る",
        "reading": "ふとる",
        "meaning": "살찌다"
      }
    ]
  },
  {
    "char": "歩",
    "level": "N4",
    "korean": "걸음 보",
    "meaning": "걷다, 걸음",
    "on": [
      "ほ",
      "ぶ",
      "ふ"
    ],
    "kun": [
      "ある.く",
      "あゆ.む"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ほ",
        "word": "散歩",
        "reading": "さんぽ",
        "meaning": "산책"
      },
      {
        "type": "o",
        "key": "ぶ",
        "word": "歩合",
        "reading": "ぶあい",
        "meaning": "비율, 성과급 비율"
      },
      {
        "type": "o",
        "key": "ふ",
        "word": "歩",
        "reading": "ふ",
        "meaning": "장기 졸"
      },
      {
        "type": "k",
        "key": "ある",
        "word": "歩く",
        "reading": "あるく",
        "meaning": "걷다"
      },
      {
        "type": "k",
        "key": "あゆ",
        "word": "歩む",
        "reading": "あゆむ",
        "meaning": "걸어가다"
      }
    ]
  },
  {
    "char": "風",
    "level": "N4",
    "korean": "바람 풍",
    "meaning": "바람, 방식",
    "on": [
      "ふう",
      "ふ"
    ],
    "kun": [
      "かぜ",
      "かざ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ふう",
        "word": "台風",
        "reading": "たいふう",
        "meaning": "태풍"
      },
      {
        "type": "o",
        "key": "ふ",
        "word": "風情",
        "reading": "ふぜい",
        "meaning": "정취"
      },
      {
        "type": "k",
        "key": "かぜ",
        "word": "風",
        "reading": "かぜ",
        "meaning": "바람"
      },
      {
        "type": "k",
        "key": "かざ",
        "word": "風上",
        "reading": "かざかみ",
        "meaning": "바람이 불어오는 쪽"
      }
    ]
  },
  {
    "char": "紙",
    "level": "N4",
    "korean": "종이 지",
    "meaning": "종이",
    "on": [
      "し"
    ],
    "kun": [
      "かみ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "し",
        "word": "用紙",
        "reading": "ようし",
        "meaning": "용지"
      },
      {
        "type": "o",
        "key": "し",
        "word": "新聞紙",
        "reading": "しんぶんし",
        "meaning": "신문지"
      },
      {
        "type": "k",
        "key": "かみ",
        "word": "紙",
        "reading": "かみ",
        "meaning": "종이"
      },
      {
        "type": "k",
        "key": "かみ",
        "word": "手紙",
        "reading": "てがみ",
        "meaning": "편지"
      }
    ]
  },
  {
    "char": "黒",
    "level": "N4",
    "korean": "검을 흑",
    "meaning": "검다, 검은색",
    "on": [
      "こく"
    ],
    "kun": [
      "くろ",
      "くろ.い"
    ],
    "examples": [
      {
        "type": "o",
        "key": "こく",
        "word": "黒板",
        "reading": "こくばん",
        "meaning": "칠판"
      },
      {
        "type": "k",
        "key": "くろ",
        "word": "黒",
        "reading": "くろ",
        "meaning": "검은색"
      },
      {
        "type": "k",
        "key": "くろ",
        "word": "黒い",
        "reading": "くろい",
        "meaning": "검다"
      }
    ]
  },
  {
    "char": "春",
    "level": "N4",
    "korean": "봄 춘",
    "meaning": "봄",
    "on": [
      "しゅん"
    ],
    "kun": [
      "はる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しゅん",
        "word": "青春",
        "reading": "せいしゅん",
        "meaning": "청춘"
      },
      {
        "type": "o",
        "key": "しゅん",
        "word": "早春",
        "reading": "そうしゅん",
        "meaning": "초봄"
      },
      {
        "type": "k",
        "key": "はる",
        "word": "春",
        "reading": "はる",
        "meaning": "봄"
      }
    ]
  },
  {
    "char": "赤",
    "level": "N4",
    "korean": "붉을 적",
    "meaning": "붉다, 빨간색",
    "on": [
      "せき",
      "しゃく"
    ],
    "kun": [
      "あか",
      "あか.い",
      "あか.らむ",
      "あか.らめる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "せき",
        "word": "赤道",
        "reading": "せきどう",
        "meaning": "적도"
      },
      {
        "type": "o",
        "key": "しゃく",
        "word": "赤銅",
        "reading": "しゃくどう",
        "meaning": "구리와 금의 합금"
      },
      {
        "type": "k",
        "key": "あか",
        "word": "赤い",
        "reading": "あかい",
        "meaning": "붉다"
      },
      {
        "type": "k",
        "key": "あか",
        "word": "赤ちゃん",
        "reading": "あかちゃん",
        "meaning": "아기"
      },
      {
        "type": "k",
        "key": "あか",
        "word": "赤らむ",
        "reading": "あからむ",
        "meaning": "붉어지다"
      },
      {
        "type": "k",
        "key": "あか",
        "word": "赤らめる",
        "reading": "あからめる",
        "meaning": "얼굴 등을 붉히다"
      }
    ]
  },
  {
    "char": "青",
    "level": "N4",
    "korean": "푸를 청",
    "meaning": "푸르다, 파란색",
    "on": [
      "せい",
      "しょう"
    ],
    "kun": [
      "あお",
      "あお.い"
    ],
    "examples": [
      {
        "type": "o",
        "key": "せい",
        "word": "青年",
        "reading": "せいねん",
        "meaning": "청년"
      },
      {
        "type": "o",
        "key": "しょう",
        "word": "緑青",
        "reading": "ろくしょう",
        "meaning": "녹청"
      },
      {
        "type": "k",
        "key": "あお",
        "word": "青い",
        "reading": "あおい",
        "meaning": "푸르다"
      },
      {
        "type": "k",
        "key": "あお",
        "word": "青空",
        "reading": "あおぞら",
        "meaning": "푸른 하늘"
      }
    ]
  },
  {
    "char": "森",
    "level": "N4",
    "korean": "수풀 삼",
    "meaning": "숲",
    "on": [
      "しん"
    ],
    "kun": [
      "もり"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しん",
        "word": "森林",
        "reading": "しんりん",
        "meaning": "삼림"
      },
      {
        "type": "k",
        "key": "もり",
        "word": "森",
        "reading": "もり",
        "meaning": "숲"
      }
    ]
  },
  {
    "char": "館",
    "level": "N4",
    "korean": "집 관",
    "meaning": "시설, 건물",
    "on": [
      "かん"
    ],
    "kun": [
      "やかた"
    ],
    "examples": [
      {
        "type": "o",
        "key": "かん",
        "word": "映画館",
        "reading": "えいがかん",
        "meaning": "영화관"
      },
      {
        "type": "o",
        "key": "かん",
        "word": "図書館",
        "reading": "としょかん",
        "meaning": "도서관"
      },
      {
        "type": "k",
        "key": "やかた",
        "word": "館",
        "reading": "やかた",
        "meaning": "저택"
      }
    ]
  },
  {
    "char": "屋",
    "level": "N4",
    "korean": "집 옥",
    "meaning": "집, 가게",
    "on": [
      "おく"
    ],
    "kun": [
      "や"
    ],
    "examples": [
      {
        "type": "o",
        "key": "おく",
        "word": "屋上",
        "reading": "おくじょう",
        "meaning": "옥상"
      },
      {
        "type": "o",
        "key": "おく",
        "word": "屋内",
        "reading": "おくない",
        "meaning": "실내"
      },
      {
        "type": "k",
        "key": "や",
        "word": "本屋",
        "reading": "ほんや",
        "meaning": "서점"
      },
      {
        "type": "k",
        "key": "や",
        "word": "部屋",
        "reading": "へや",
        "meaning": "방"
      }
    ]
  },
  {
    "char": "色",
    "level": "N4",
    "korean": "빛 색",
    "meaning": "색, 빛깔",
    "on": [
      "しょく",
      "しき"
    ],
    "kun": [
      "いろ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しょく",
        "word": "特色",
        "reading": "とくしょく",
        "meaning": "특색"
      },
      {
        "type": "o",
        "key": "しき",
        "word": "景色",
        "reading": "けしき",
        "meaning": "경치"
      },
      {
        "type": "k",
        "key": "いろ",
        "word": "色",
        "reading": "いろ",
        "meaning": "색"
      },
      {
        "type": "k",
        "key": "いろ",
        "word": "色々",
        "reading": "いろいろ",
        "meaning": "여러 가지"
      }
    ]
  },
  {
    "char": "走",
    "level": "N4",
    "korean": "달릴 주",
    "meaning": "달리다",
    "on": [
      "そう"
    ],
    "kun": [
      "はし.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "そう",
        "word": "競走",
        "reading": "きょうそう",
        "meaning": "경주"
      },
      {
        "type": "o",
        "key": "そう",
        "word": "走行",
        "reading": "そうこう",
        "meaning": "주행"
      },
      {
        "type": "k",
        "key": "はし",
        "word": "走る",
        "reading": "はしる",
        "meaning": "달리다"
      }
    ]
  },
  {
    "char": "秋",
    "level": "N4",
    "korean": "가을 추",
    "meaning": "가을",
    "on": [
      "しゅう"
    ],
    "kun": [
      "あき"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しゅう",
        "word": "秋分",
        "reading": "しゅうぶん",
        "meaning": "추분"
      },
      {
        "type": "k",
        "key": "あき",
        "word": "秋",
        "reading": "あき",
        "meaning": "가을"
      }
    ]
  },
  {
    "char": "林",
    "level": "N4",
    "korean": "수풀 림",
    "meaning": "수풀",
    "on": [
      "りん"
    ],
    "kun": [
      "はやし"
    ],
    "examples": [
      {
        "type": "o",
        "key": "りん",
        "word": "森林",
        "reading": "しんりん",
        "meaning": "삼림"
      },
      {
        "type": "o",
        "key": "りん",
        "word": "林業",
        "reading": "りんぎょう",
        "meaning": "임업"
      },
      {
        "type": "k",
        "key": "はやし",
        "word": "林",
        "reading": "はやし",
        "meaning": "수풀"
      }
    ]
  },
  {
    "char": "夏",
    "level": "N4",
    "korean": "여름 하",
    "meaning": "여름",
    "on": [
      "か",
      "げ"
    ],
    "kun": [
      "なつ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "か",
        "word": "夏季",
        "reading": "かき",
        "meaning": "하계"
      },
      {
        "type": "o",
        "key": "げ",
        "word": "夏至",
        "reading": "げし",
        "meaning": "하지"
      },
      {
        "type": "k",
        "key": "なつ",
        "word": "夏",
        "reading": "なつ",
        "meaning": "여름"
      },
      {
        "type": "k",
        "key": "なつ",
        "word": "夏休み",
        "reading": "なつやすみ",
        "meaning": "여름 방학"
      }
    ]
  },
  {
    "char": "顔",
    "level": "N4",
    "korean": "낯 안",
    "meaning": "얼굴, 표정",
    "on": [
      "がん"
    ],
    "kun": [
      "かお"
    ],
    "examples": [
      {
        "type": "o",
        "key": "がん",
        "word": "洗顔",
        "reading": "せんがん",
        "meaning": "세안"
      },
      {
        "type": "k",
        "key": "かお",
        "word": "顔",
        "reading": "かお",
        "meaning": "얼굴"
      },
      {
        "type": "k",
        "key": "かお",
        "word": "笑顔",
        "reading": "えがお",
        "meaning": "웃는 얼굴"
      }
    ]
  },
  {
    "char": "短",
    "level": "N4",
    "korean": "짧을 단",
    "meaning": "짧다",
    "on": [
      "たん"
    ],
    "kun": [
      "みじか.い"
    ],
    "examples": [
      {
        "type": "o",
        "key": "たん",
        "word": "短期",
        "reading": "たんき",
        "meaning": "단기"
      },
      {
        "type": "o",
        "key": "たん",
        "word": "短所",
        "reading": "たんしょ",
        "meaning": "단점"
      },
      {
        "type": "k",
        "key": "みじか",
        "word": "短い",
        "reading": "みじかい",
        "meaning": "짧다"
      }
    ]
  },
  {
    "char": "薬",
    "level": "N4",
    "korean": "약 약",
    "meaning": "약, 약품",
    "on": [
      "やく"
    ],
    "kun": [
      "くすり"
    ],
    "examples": [
      {
        "type": "o",
        "key": "やく",
        "word": "薬品",
        "reading": "やくひん",
        "meaning": "약품"
      },
      {
        "type": "o",
        "key": "やく",
        "word": "薬局",
        "reading": "やっきょく",
        "meaning": "약국"
      },
      {
        "type": "k",
        "key": "くすり",
        "word": "薬",
        "reading": "くすり",
        "meaning": "약"
      }
    ]
  },
  {
    "char": "習",
    "level": "N4",
    "korean": "익힐 습",
    "meaning": "배우다, 익히다",
    "on": [
      "しゅう"
    ],
    "kun": [
      "なら.う"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しゅう",
        "word": "練習",
        "reading": "れんしゅう",
        "meaning": "연습"
      },
      {
        "type": "o",
        "key": "しゅう",
        "word": "復習",
        "reading": "ふくしゅう",
        "meaning": "복습"
      },
      {
        "type": "k",
        "key": "なら",
        "word": "習う",
        "reading": "ならう",
        "meaning": "배우다"
      }
    ]
  },
  {
    "char": "便",
    "level": "N4",
    "korean": "편할 편, 똥 변",
    "meaning": "편리함, 소식, 배설물",
    "on": [
      "べん",
      "びん"
    ],
    "kun": [
      "たよ.り"
    ],
    "examples": [
      {
        "type": "o",
        "key": "べん",
        "word": "便利",
        "reading": "べんり",
        "meaning": "편리함"
      },
      {
        "type": "o",
        "key": "びん",
        "word": "郵便",
        "reading": "ゆうびん",
        "meaning": "우편"
      },
      {
        "type": "k",
        "key": "たよ",
        "word": "便り",
        "reading": "たより",
        "meaning": "소식"
      }
    ]
  },
  {
    "char": "洋",
    "level": "N4",
    "korean": "큰바다 양",
    "meaning": "대양, 서양",
    "on": [
      "よう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "よう",
        "word": "西洋",
        "reading": "せいよう",
        "meaning": "서양"
      },
      {
        "type": "o",
        "key": "よう",
        "word": "洋服",
        "reading": "ようふく",
        "meaning": "서양식 옷, 일반적인 의복"
      },
      {
        "type": "o",
        "key": "よう",
        "word": "太平洋",
        "reading": "たいへいよう",
        "meaning": "태평양"
      }
    ]
  },
  {
    "char": "旅",
    "level": "N4",
    "korean": "나그네 려",
    "meaning": "여행",
    "on": [
      "りょ"
    ],
    "kun": [
      "たび"
    ],
    "examples": [
      {
        "type": "o",
        "key": "りょ",
        "word": "旅行",
        "reading": "りょこう",
        "meaning": "여행"
      },
      {
        "type": "o",
        "key": "りょ",
        "word": "旅館",
        "reading": "りょかん",
        "meaning": "일본식 숙소"
      },
      {
        "type": "k",
        "key": "たび",
        "word": "旅",
        "reading": "たび",
        "meaning": "여행"
      }
    ]
  },
  {
    "char": "軽",
    "level": "N4",
    "korean": "가벼울 경",
    "meaning": "가볍다, 경미하다",
    "on": [
      "けい"
    ],
    "kun": [
      "かる.い",
      "かろ.やか"
    ],
    "examples": [
      {
        "type": "o",
        "key": "けい",
        "word": "軽食",
        "reading": "けいしょく",
        "meaning": "간단한 식사"
      },
      {
        "type": "o",
        "key": "けい",
        "word": "軽減",
        "reading": "けいげん",
        "meaning": "경감"
      },
      {
        "type": "k",
        "key": "かる",
        "word": "軽い",
        "reading": "かるい",
        "meaning": "가볍다"
      },
      {
        "type": "k",
        "key": "かろ",
        "word": "軽やか",
        "reading": "かろやか",
        "meaning": "경쾌하다"
      }
    ]
  },
  {
    "char": "池",
    "level": "N4",
    "korean": "못 지",
    "meaning": "연못",
    "on": [
      "ち"
    ],
    "kun": [
      "いけ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ち",
        "word": "電池",
        "reading": "でんち",
        "meaning": "전지"
      },
      {
        "type": "o",
        "key": "ち",
        "word": "貯水池",
        "reading": "ちょすいち",
        "meaning": "저수지"
      },
      {
        "type": "k",
        "key": "いけ",
        "word": "池",
        "reading": "いけ",
        "meaning": "연못"
      }
    ]
  },
  {
    "char": "服",
    "level": "N4",
    "korean": "옷 복",
    "meaning": "옷, 복종, 복용",
    "on": [
      "ふく"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "ふく",
        "word": "洋服",
        "reading": "ようふく",
        "meaning": "서양식 옷"
      },
      {
        "type": "o",
        "key": "ふく",
        "word": "制服",
        "reading": "せいふく",
        "meaning": "제복"
      },
      {
        "type": "o",
        "key": "ふく",
        "word": "服",
        "reading": "ふく",
        "meaning": "옷"
      }
    ]
  },
  {
    "char": "夕",
    "level": "N4",
    "korean": "저녁 석",
    "meaning": "저녁",
    "on": [
      "せき"
    ],
    "kun": [
      "ゆう"
    ],
    "examples": [
      {
        "type": "o",
        "key": "せき",
        "word": "一朝一夕",
        "reading": "いっちょういっせき",
        "meaning": "아주 짧은 시간"
      },
      {
        "type": "k",
        "key": "ゆう",
        "word": "夕方",
        "reading": "ゆうがた",
        "meaning": "해 질 무렵"
      },
      {
        "type": "k",
        "key": "ゆう",
        "word": "夕食",
        "reading": "ゆうしょく",
        "meaning": "저녁 식사"
      }
    ]
  },
  {
    "char": "借",
    "level": "N4",
    "korean": "빌릴 차",
    "meaning": "빌리다",
    "on": [
      "しゃく"
    ],
    "kun": [
      "か.りる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しゃく",
        "word": "借金",
        "reading": "しゃっきん",
        "meaning": "빚"
      },
      {
        "type": "k",
        "key": "か",
        "word": "借りる",
        "reading": "かりる",
        "meaning": "빌리다"
      }
    ]
  },
  {
    "char": "曜",
    "level": "N4",
    "korean": "빛날 요",
    "meaning": "요일",
    "on": [
      "よう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "よう",
        "word": "曜日",
        "reading": "ようび",
        "meaning": "요일"
      },
      {
        "type": "o",
        "key": "よう",
        "word": "日曜日",
        "reading": "にちようび",
        "meaning": "일요일"
      }
    ]
  },
  {
    "char": "肉",
    "level": "N4",
    "korean": "고기 육",
    "meaning": "고기, 살",
    "on": [
      "にく"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "にく",
        "word": "肉",
        "reading": "にく",
        "meaning": "고기"
      },
      {
        "type": "o",
        "key": "にく",
        "word": "牛肉",
        "reading": "ぎゅうにく",
        "meaning": "쇠고기"
      },
      {
        "type": "o",
        "key": "にく",
        "word": "筋肉",
        "reading": "きんにく",
        "meaning": "근육"
      }
    ]
  },
  {
    "char": "貸",
    "level": "N4",
    "korean": "빌려줄 대",
    "meaning": "빌려주다",
    "on": [
      "たい"
    ],
    "kun": [
      "か.す"
    ],
    "examples": [
      {
        "type": "o",
        "key": "たい",
        "word": "賃貸",
        "reading": "ちんたい",
        "meaning": "임대"
      },
      {
        "type": "k",
        "key": "か",
        "word": "貸す",
        "reading": "かす",
        "meaning": "빌려주다"
      },
      {
        "type": "k",
        "key": "か",
        "word": "貸し出し",
        "reading": "かしだし",
        "meaning": "대출, 대여"
      }
    ]
  },
  {
    "char": "堂",
    "level": "N4",
    "korean": "집 당",
    "meaning": "전각, 큰 건물",
    "on": [
      "どう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "どう",
        "word": "食堂",
        "reading": "しょくどう",
        "meaning": "식당"
      },
      {
        "type": "o",
        "key": "どう",
        "word": "講堂",
        "reading": "こうどう",
        "meaning": "강당"
      },
      {
        "type": "o",
        "key": "どう",
        "word": "堂々",
        "reading": "どうどう",
        "meaning": "당당함"
      }
    ]
  },
  {
    "char": "鳥",
    "level": "N4",
    "korean": "새 조",
    "meaning": "새",
    "on": [
      "ちょう"
    ],
    "kun": [
      "とり"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ちょう",
        "word": "野鳥",
        "reading": "やちょう",
        "meaning": "야생 조류"
      },
      {
        "type": "o",
        "key": "ちょう",
        "word": "白鳥",
        "reading": "はくちょう",
        "meaning": "백조"
      },
      {
        "type": "k",
        "key": "とり",
        "word": "鳥",
        "reading": "とり",
        "meaning": "새"
      },
      {
        "type": "k",
        "key": "とり",
        "word": "小鳥",
        "reading": "ことり",
        "meaning": "작은 새"
      }
    ]
  },
  {
    "char": "飯",
    "level": "N4",
    "korean": "밥 반",
    "meaning": "밥, 식사",
    "on": [
      "はん"
    ],
    "kun": [
      "めし"
    ],
    "examples": [
      {
        "type": "o",
        "key": "はん",
        "word": "御飯",
        "reading": "ごはん",
        "meaning": "밥"
      },
      {
        "type": "o",
        "key": "はん",
        "word": "炊飯",
        "reading": "すいはん",
        "meaning": "밥을 지음"
      },
      {
        "type": "k",
        "key": "めし",
        "word": "飯",
        "reading": "めし",
        "meaning": "밥"
      },
      {
        "type": "k",
        "key": "めし",
        "word": "昼飯",
        "reading": "ひるめし",
        "meaning": "점심밥"
      }
    ]
  },
  {
    "char": "勉",
    "level": "N4",
    "korean": "힘쓸 면",
    "meaning": "힘쓰다, 노력하다",
    "on": [
      "べん"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "べん",
        "word": "勉強",
        "reading": "べんきょう",
        "meaning": "공부"
      },
      {
        "type": "o",
        "key": "べん",
        "word": "勤勉",
        "reading": "きんべん",
        "meaning": "근면함"
      }
    ]
  },
  {
    "char": "冬",
    "level": "N4",
    "korean": "겨울 동",
    "meaning": "겨울",
    "on": [
      "とう"
    ],
    "kun": [
      "ふゆ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "とう",
        "word": "冬季",
        "reading": "とうき",
        "meaning": "동계"
      },
      {
        "type": "o",
        "key": "とう",
        "word": "冬至",
        "reading": "とうじ",
        "meaning": "동지"
      },
      {
        "type": "k",
        "key": "ふゆ",
        "word": "冬",
        "reading": "ふゆ",
        "meaning": "겨울"
      },
      {
        "type": "k",
        "key": "ふゆ",
        "word": "冬休み",
        "reading": "ふゆやすみ",
        "meaning": "겨울 방학"
      }
    ]
  },
  {
    "char": "昼",
    "level": "N4",
    "korean": "낮 주",
    "meaning": "낮, 한낮",
    "on": [
      "ちゅう"
    ],
    "kun": [
      "ひる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ちゅう",
        "word": "昼食",
        "reading": "ちゅうしょく",
        "meaning": "점심 식사"
      },
      {
        "type": "o",
        "key": "ちゅう",
        "word": "昼夜",
        "reading": "ちゅうや",
        "meaning": "낮과 밤"
      },
      {
        "type": "k",
        "key": "ひる",
        "word": "昼",
        "reading": "ひる",
        "meaning": "낮"
      },
      {
        "type": "k",
        "key": "ひる",
        "word": "昼休み",
        "reading": "ひるやすみ",
        "meaning": "점심시간"
      }
    ]
  },
  {
    "char": "茶",
    "level": "N4",
    "korean": "차 다, 차 차",
    "meaning": "차, 찻잎",
    "on": [
      "ちゃ",
      "さ"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "ちゃ",
        "word": "お茶",
        "reading": "おちゃ",
        "meaning": "차"
      },
      {
        "type": "o",
        "key": "ちゃ",
        "word": "紅茶",
        "reading": "こうちゃ",
        "meaning": "홍차"
      },
      {
        "type": "o",
        "key": "さ",
        "word": "喫茶店",
        "reading": "きっさてん",
        "meaning": "찻집, 다방"
      },
      {
        "type": "o",
        "key": "ちゃ",
        "word": "茶色",
        "reading": "ちゃいろ",
        "meaning": "갈색"
      }
    ]
  },
  {
    "char": "弟",
    "level": "N4",
    "korean": "아우 제",
    "meaning": "남동생, 제자",
    "on": [
      "てい",
      "だい",
      "で"
    ],
    "kun": [
      "おとうと"
    ],
    "examples": [
      {
        "type": "o",
        "key": "で",
        "word": "弟子",
        "reading": "でし",
        "meaning": "제자"
      },
      {
        "type": "o",
        "key": "だい",
        "word": "兄弟",
        "reading": "きょうだい",
        "meaning": "형제자매"
      },
      {
        "type": "k",
        "key": "おとうと",
        "word": "弟",
        "reading": "おとうと",
        "meaning": "남동생"
      },
      {
        "type": "o",
        "key": "てい",
        "word": "師弟",
        "reading": "してい",
        "meaning": "스승과 제자"
      }
    ]
  },
  {
    "char": "洗",
    "level": "N4",
    "korean": "씻을 세",
    "meaning": "씻다",
    "on": [
      "せん"
    ],
    "kun": [
      "あら.う"
    ],
    "examples": [
      {
        "type": "o",
        "key": "せん",
        "word": "洗濯",
        "reading": "せんたく",
        "meaning": "세탁"
      },
      {
        "type": "o",
        "key": "せん",
        "word": "洗面",
        "reading": "せんめん",
        "meaning": "세면"
      },
      {
        "type": "k",
        "key": "あら",
        "word": "洗う",
        "reading": "あらう",
        "meaning": "씻다"
      }
    ]
  },
  {
    "char": "牛",
    "level": "N4",
    "korean": "소 우",
    "meaning": "소",
    "on": [
      "ぎゅう"
    ],
    "kun": [
      "うし"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ぎゅう",
        "word": "牛肉",
        "reading": "ぎゅうにく",
        "meaning": "쇠고기"
      },
      {
        "type": "o",
        "key": "ぎゅう",
        "word": "牛乳",
        "reading": "ぎゅうにゅう",
        "meaning": "우유"
      },
      {
        "type": "k",
        "key": "うし",
        "word": "牛",
        "reading": "うし",
        "meaning": "소"
      }
    ]
  },
  {
    "char": "兄",
    "level": "N4",
    "korean": "형 형",
    "meaning": "형, 오빠",
    "on": [
      "けい",
      "きょう"
    ],
    "kun": [
      "あに"
    ],
    "examples": [
      {
        "type": "o",
        "key": "きょう",
        "word": "兄弟",
        "reading": "きょうだい",
        "meaning": "형제자매"
      },
      {
        "type": "o",
        "key": "けい",
        "word": "父兄",
        "reading": "ふけい",
        "meaning": "아버지와 형, 보호자"
      },
      {
        "type": "k",
        "key": "あに",
        "word": "兄",
        "reading": "あに",
        "meaning": "형, 오빠"
      }
    ]
  },
  {
    "char": "犬",
    "level": "N4",
    "korean": "개 견",
    "meaning": "개",
    "on": [
      "けん"
    ],
    "kun": [
      "いぬ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "けん",
        "word": "愛犬",
        "reading": "あいけん",
        "meaning": "반려견"
      },
      {
        "type": "o",
        "key": "けん",
        "word": "番犬",
        "reading": "ばんけん",
        "meaning": "집 지키는 개"
      },
      {
        "type": "k",
        "key": "いぬ",
        "word": "犬",
        "reading": "いぬ",
        "meaning": "개"
      },
      {
        "type": "k",
        "key": "いぬ",
        "word": "子犬",
        "reading": "こいぬ",
        "meaning": "강아지"
      }
    ]
  },
  {
    "char": "菜",
    "level": "N4",
    "korean": "나물 채",
    "meaning": "채소, 나물",
    "on": [
      "さい"
    ],
    "kun": [
      "な"
    ],
    "examples": [
      {
        "type": "o",
        "key": "さい",
        "word": "野菜",
        "reading": "やさい",
        "meaning": "채소"
      },
      {
        "type": "o",
        "key": "さい",
        "word": "菜食",
        "reading": "さいしょく",
        "meaning": "채식"
      },
      {
        "type": "k",
        "key": "な",
        "word": "菜の花",
        "reading": "なのはな",
        "meaning": "유채꽃"
      }
    ]
  },
  {
    "char": "暑",
    "level": "N4",
    "korean": "더울 서",
    "meaning": "날씨가 덥다",
    "on": [
      "しょ"
    ],
    "kun": [
      "あつ.い"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しょ",
        "word": "残暑",
        "reading": "ざんしょ",
        "meaning": "늦더위"
      },
      {
        "type": "o",
        "key": "しょ",
        "word": "避暑",
        "reading": "ひしょ",
        "meaning": "피서"
      },
      {
        "type": "k",
        "key": "あつ",
        "word": "暑い",
        "reading": "あつい",
        "meaning": "덥다"
      }
    ]
  },
  {
    "char": "妹",
    "level": "N4",
    "korean": "누이 매",
    "meaning": "여동생",
    "on": [
      "まい"
    ],
    "kun": [
      "いもうと"
    ],
    "examples": [
      {
        "type": "o",
        "key": "まい",
        "word": "姉妹",
        "reading": "しまい",
        "meaning": "자매"
      },
      {
        "type": "k",
        "key": "いもうと",
        "word": "妹",
        "reading": "いもうと",
        "meaning": "여동생"
      }
    ]
  },
  {
    "char": "寒",
    "level": "N4",
    "korean": "찰 한",
    "meaning": "춥다, 추위",
    "on": [
      "かん"
    ],
    "kun": [
      "さむ.い"
    ],
    "examples": [
      {
        "type": "o",
        "key": "かん",
        "word": "寒波",
        "reading": "かんぱ",
        "meaning": "한파"
      },
      {
        "type": "o",
        "key": "かん",
        "word": "寒冷",
        "reading": "かんれい",
        "meaning": "한랭함"
      },
      {
        "type": "k",
        "key": "さむ",
        "word": "寒い",
        "reading": "さむい",
        "meaning": "춥다"
      },
      {
        "type": "k",
        "key": "さむ",
        "word": "寒気",
        "reading": "さむけ",
        "meaning": "오한"
      }
    ]
  },
  {
    "char": "姉",
    "level": "N4",
    "korean": "손윗누이 자",
    "meaning": "누나, 언니",
    "on": [
      "し"
    ],
    "kun": [
      "あね"
    ],
    "examples": [
      {
        "type": "o",
        "key": "し",
        "word": "姉妹",
        "reading": "しまい",
        "meaning": "자매"
      },
      {
        "type": "k",
        "key": "あね",
        "word": "姉",
        "reading": "あね",
        "meaning": "누나, 언니"
      },
      {
        "type": "k",
        "key": "あね",
        "word": "姉上",
        "reading": "あねうえ",
        "meaning": "누님"
      }
    ]
  },
  {
    "char": "漢",
    "level": "N4",
    "korean": "한나라 한",
    "meaning": "한나라, 중국, 한자",
    "on": [
      "かん"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "かん",
        "word": "漢字",
        "reading": "かんじ",
        "meaning": "한자"
      },
      {
        "type": "o",
        "key": "かん",
        "word": "漢語",
        "reading": "かんご",
        "meaning": "한자어"
      },
      {
        "type": "o",
        "key": "かん",
        "word": "漢方",
        "reading": "かんぽう",
        "meaning": "한방"
      }
    ]
  },
  {
    "char": "政",
    "level": "N3",
    "korean": "정사 정",
    "meaning": "정치, 정사",
    "on": [
      "せい",
      "しょう"
    ],
    "kun": [
      "まつりごと"
    ],
    "examples": [
      {
        "type": "o",
        "key": "せい",
        "word": "政治",
        "reading": "せいじ",
        "meaning": "정치"
      },
      {
        "type": "o",
        "key": "せい",
        "word": "政府",
        "reading": "せいふ",
        "meaning": "정부"
      },
      {
        "type": "o",
        "key": "しょう",
        "word": "摂政",
        "reading": "せっしょう",
        "meaning": "섭정"
      },
      {
        "type": "k",
        "key": "まつりごと",
        "word": "政",
        "reading": "まつりごと",
        "meaning": "정치, 통치(문어적)"
      }
    ]
  },
  {
    "char": "議",
    "level": "N3",
    "korean": "의논할 의",
    "meaning": "의논, 토의",
    "on": [
      "ぎ"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "ぎ",
        "word": "会議",
        "reading": "かいぎ",
        "meaning": "회의"
      },
      {
        "type": "o",
        "key": "ぎ",
        "word": "議論",
        "reading": "ぎろん",
        "meaning": "논의"
      },
      {
        "type": "o",
        "key": "ぎ",
        "word": "議員",
        "reading": "ぎいん",
        "meaning": "의원"
      }
    ]
  },
  {
    "char": "連",
    "level": "N3",
    "korean": "이을 련",
    "meaning": "잇다, 동반하다",
    "on": [
      "れん"
    ],
    "kun": [
      "つら.なる",
      "つら.ねる",
      "つ.れる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "れん",
        "word": "連絡",
        "reading": "れんらく",
        "meaning": "연락"
      },
      {
        "type": "o",
        "key": "れん",
        "word": "連続",
        "reading": "れんぞく",
        "meaning": "연속"
      },
      {
        "type": "k",
        "key": "つ",
        "word": "連れる",
        "reading": "つれる",
        "meaning": "데리고 가다"
      },
      {
        "type": "k",
        "key": "つら",
        "word": "連なる",
        "reading": "つらなる",
        "meaning": "이어지다"
      },
      {
        "type": "k",
        "key": "つら",
        "word": "連ねる",
        "reading": "つらねる",
        "meaning": "늘어놓다, 이어 나열하다"
      }
    ]
  },
  {
    "char": "対",
    "level": "N3",
    "korean": "대할 대",
    "meaning": "대하다, 상대, 대조",
    "on": [
      "たい",
      "つい"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "たい",
        "word": "反対",
        "reading": "はんたい",
        "meaning": "반대"
      },
      {
        "type": "o",
        "key": "たい",
        "word": "対策",
        "reading": "たいさく",
        "meaning": "대책"
      },
      {
        "type": "o",
        "key": "たい",
        "word": "対象",
        "reading": "たいしょう",
        "meaning": "대상"
      },
      {
        "type": "o",
        "key": "つい",
        "word": "一対",
        "reading": "いっつい",
        "meaning": "한 쌍"
      }
    ]
  },
  {
    "char": "部",
    "level": "N3",
    "korean": "떼 부",
    "meaning": "부분, 부서",
    "on": [
      "ぶ"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "ぶ",
        "word": "部長",
        "reading": "ぶちょう",
        "meaning": "부장"
      },
      {
        "type": "o",
        "key": "ぶ",
        "word": "部分",
        "reading": "ぶぶん",
        "meaning": "부분"
      }
    ]
  },
  {
    "char": "内",
    "level": "N3",
    "korean": "안 내",
    "meaning": "안, 내부",
    "on": [
      "ない",
      "だい"
    ],
    "kun": [
      "うち"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ない",
        "word": "内容",
        "reading": "ないよう",
        "meaning": "내용"
      },
      {
        "type": "o",
        "key": "ない",
        "word": "国内",
        "reading": "こくない",
        "meaning": "국내"
      },
      {
        "type": "k",
        "key": "うち",
        "word": "内",
        "reading": "うち",
        "meaning": "안, 내부"
      },
      {
        "type": "o",
        "key": "だい",
        "word": "内裏",
        "reading": "だいり",
        "meaning": "천황의 거처(역사 용어)"
      }
    ]
  },
  {
    "char": "相",
    "level": "N3",
    "korean": "서로 상",
    "meaning": "서로, 모습, 상대",
    "on": [
      "そう",
      "しょう"
    ],
    "kun": [
      "あい"
    ],
    "examples": [
      {
        "type": "o",
        "key": "そう",
        "word": "相談",
        "reading": "そうだん",
        "meaning": "상담"
      },
      {
        "type": "o",
        "key": "しょう",
        "word": "首相",
        "reading": "しゅしょう",
        "meaning": "총리"
      },
      {
        "type": "k",
        "key": "あい",
        "word": "相手",
        "reading": "あいて",
        "meaning": "상대"
      }
    ]
  },
  {
    "char": "米",
    "level": "N3",
    "korean": "쌀 미",
    "meaning": "쌀, 미국",
    "on": [
      "べい",
      "まい"
    ],
    "kun": [
      "こめ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "べい",
        "word": "米国",
        "reading": "べいこく",
        "meaning": "미국"
      },
      {
        "type": "o",
        "key": "まい",
        "word": "玄米",
        "reading": "げんまい",
        "meaning": "현미"
      },
      {
        "type": "k",
        "key": "こめ",
        "word": "米",
        "reading": "こめ",
        "meaning": "쌀"
      }
    ]
  },
  {
    "char": "実",
    "level": "N3",
    "korean": "열매 실",
    "meaning": "열매, 실제, 진실",
    "on": [
      "じつ"
    ],
    "kun": [
      "み",
      "みの.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "じつ",
        "word": "実際",
        "reading": "じっさい",
        "meaning": "실제"
      },
      {
        "type": "o",
        "key": "じつ",
        "word": "実験",
        "reading": "じっけん",
        "meaning": "실험"
      },
      {
        "type": "k",
        "key": "み",
        "word": "実",
        "reading": "み",
        "meaning": "열매"
      },
      {
        "type": "k",
        "key": "みの",
        "word": "実る",
        "reading": "みのる",
        "meaning": "열매를 맺다"
      }
    ]
  },
  {
    "char": "関",
    "level": "N3",
    "korean": "빗장 관",
    "meaning": "관계, 관문",
    "on": [
      "かん"
    ],
    "kun": [
      "せき",
      "かか.わる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "かん",
        "word": "関係",
        "reading": "かんけい",
        "meaning": "관계"
      },
      {
        "type": "o",
        "key": "かん",
        "word": "関心",
        "reading": "かんしん",
        "meaning": "관심"
      },
      {
        "type": "k",
        "key": "かか",
        "word": "関わる",
        "reading": "かかわる",
        "meaning": "관련되다"
      },
      {
        "type": "k",
        "key": "せき",
        "word": "関所",
        "reading": "せきしょ",
        "meaning": "옛날의 통행 검문소"
      }
    ]
  },
  {
    "char": "全",
    "level": "N3",
    "korean": "온전할 전",
    "meaning": "전부, 온전히",
    "on": [
      "ぜん"
    ],
    "kun": [
      "まった.く",
      "すべ.て"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ぜん",
        "word": "全部",
        "reading": "ぜんぶ",
        "meaning": "전부"
      },
      {
        "type": "o",
        "key": "ぜん",
        "word": "安全",
        "reading": "あんぜん",
        "meaning": "안전"
      },
      {
        "type": "k",
        "key": "まった",
        "word": "全く",
        "reading": "まったく",
        "meaning": "완전히, 전혀"
      },
      {
        "type": "k",
        "key": "すべ",
        "word": "全て",
        "reading": "すべて",
        "meaning": "모두"
      }
    ]
  },
  {
    "char": "表",
    "level": "N3",
    "korean": "겉 표",
    "meaning": "겉, 표, 나타내다",
    "on": [
      "ひょう"
    ],
    "kun": [
      "おもて",
      "あらわ.す",
      "あらわ.れる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ひょう",
        "word": "発表",
        "reading": "はっぴょう",
        "meaning": "발표"
      },
      {
        "type": "o",
        "key": "ひょう",
        "word": "表現",
        "reading": "ひょうげん",
        "meaning": "표현"
      },
      {
        "type": "k",
        "key": "おもて",
        "word": "表",
        "reading": "おもて",
        "meaning": "겉, 앞면"
      },
      {
        "type": "k",
        "key": "あらわ",
        "word": "表す",
        "reading": "あらわす",
        "meaning": "감정·생각·의미 등을 표현하다"
      },
      {
        "type": "k",
        "key": "あらわ",
        "word": "表れる",
        "reading": "あらわれる",
        "meaning": "감정이나 특징이 겉으로 드러나다"
      }
    ]
  },
  {
    "char": "戦",
    "level": "N3",
    "korean": "싸움 전",
    "meaning": "싸우다, 전쟁, 경기",
    "on": [
      "せん"
    ],
    "kun": [
      "いくさ",
      "たたか.う"
    ],
    "examples": [
      {
        "type": "o",
        "key": "せん",
        "word": "戦争",
        "reading": "せんそう",
        "meaning": "전쟁"
      },
      {
        "type": "o",
        "key": "せん",
        "word": "作戦",
        "reading": "さくせん",
        "meaning": "작전"
      },
      {
        "type": "k",
        "key": "たたか",
        "word": "戦う",
        "reading": "たたかう",
        "meaning": "싸우다"
      },
      {
        "type": "k",
        "key": "いくさ",
        "word": "戦",
        "reading": "いくさ",
        "meaning": "전쟁, 싸움"
      }
    ]
  },
  {
    "char": "経",
    "level": "N3",
    "korean": "지날 경",
    "meaning": "지나다, 경영, 경전",
    "on": [
      "けい",
      "きょう"
    ],
    "kun": [
      "へ.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "けい",
        "word": "経済",
        "reading": "けいざい",
        "meaning": "경제"
      },
      {
        "type": "o",
        "key": "けい",
        "word": "経験",
        "reading": "けいけん",
        "meaning": "경험"
      },
      {
        "type": "o",
        "key": "きょう",
        "word": "経典",
        "reading": "きょうてん",
        "meaning": "경전"
      },
      {
        "type": "k",
        "key": "へ",
        "word": "経る",
        "reading": "へる",
        "meaning": "거치다"
      }
    ]
  },
  {
    "char": "最",
    "level": "N3",
    "korean": "가장 최",
    "meaning": "가장, 최고",
    "on": [
      "さい"
    ],
    "kun": [
      "もっと.も"
    ],
    "examples": [
      {
        "type": "o",
        "key": "さい",
        "word": "最近",
        "reading": "さいきん",
        "meaning": "최근"
      },
      {
        "type": "o",
        "key": "さい",
        "word": "最後",
        "reading": "さいご",
        "meaning": "마지막"
      },
      {
        "type": "o",
        "key": "さい",
        "word": "最高",
        "reading": "さいこう",
        "meaning": "최고"
      },
      {
        "type": "k",
        "key": "もっと",
        "word": "最も",
        "reading": "もっとも",
        "meaning": "가장"
      }
    ]
  },
  {
    "char": "現",
    "level": "N3",
    "korean": "나타날 현",
    "meaning": "나타나다, 현재",
    "on": [
      "げん"
    ],
    "kun": [
      "あらわ.れる",
      "あらわ.す"
    ],
    "examples": [
      {
        "type": "o",
        "key": "げん",
        "word": "現在",
        "reading": "げんざい",
        "meaning": "현재"
      },
      {
        "type": "o",
        "key": "げん",
        "word": "現実",
        "reading": "げんじつ",
        "meaning": "현실"
      },
      {
        "type": "k",
        "key": "あらわ",
        "word": "現れる",
        "reading": "あらわれる",
        "meaning": "모습이 나타나다, 현상이 발생하다"
      },
      {
        "type": "k",
        "key": "あらわ",
        "word": "現す",
        "reading": "あらわす",
        "meaning": "모습이나 정체 등을 드러내다"
      }
    ]
  },
  {
    "char": "調",
    "level": "N3",
    "korean": "고를 조",
    "meaning": "조사하다, 조정하다, 상태",
    "on": [
      "ちょう"
    ],
    "kun": [
      "しら.べる",
      "ととの.う",
      "ととの.える"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ちょう",
        "word": "調査",
        "reading": "ちょうさ",
        "meaning": "조사"
      },
      {
        "type": "o",
        "key": "ちょう",
        "word": "調子",
        "reading": "ちょうし",
        "meaning": "상태, 가락"
      },
      {
        "type": "k",
        "key": "しら",
        "word": "調べる",
        "reading": "しらべる",
        "meaning": "조사하다"
      },
      {
        "type": "k",
        "key": "ととの",
        "word": "調える",
        "reading": "ととのえる",
        "meaning": "정돈하다"
      },
      {
        "type": "k",
        "key": "ととの",
        "word": "調う",
        "reading": "ととのう",
        "meaning": "준비가 갖추어지다, 협의가 성립되다"
      }
    ]
  },
  {
    "char": "化",
    "level": "N3",
    "korean": "될 화",
    "meaning": "변하다, 변하게 하다",
    "on": [
      "か",
      "け"
    ],
    "kun": [
      "ば.ける",
      "ば.かす"
    ],
    "examples": [
      {
        "type": "o",
        "key": "か",
        "word": "変化",
        "reading": "へんか",
        "meaning": "변화"
      },
      {
        "type": "o",
        "key": "か",
        "word": "文化",
        "reading": "ぶんか",
        "meaning": "문화"
      },
      {
        "type": "o",
        "key": "け",
        "word": "化粧",
        "reading": "けしょう",
        "meaning": "화장"
      },
      {
        "type": "k",
        "key": "ば",
        "word": "化ける",
        "reading": "ばける",
        "meaning": "다른 모습으로 변하다, 둔갑하다"
      },
      {
        "type": "k",
        "key": "ば",
        "word": "化かす",
        "reading": "ばかす",
        "meaning": "요술 등으로 홀리다, 속이다"
      }
    ]
  },
  {
    "char": "当",
    "level": "N3",
    "korean": "마땅 당",
    "meaning": "해당하다, 맞다, 당하다",
    "on": [
      "とう"
    ],
    "kun": [
      "あ.たる",
      "あ.てる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "とう",
        "word": "本当",
        "reading": "ほんとう",
        "meaning": "사실, 정말"
      },
      {
        "type": "o",
        "key": "とう",
        "word": "担当",
        "reading": "たんとう",
        "meaning": "담당"
      },
      {
        "type": "k",
        "key": "あ",
        "word": "当たる",
        "reading": "あたる",
        "meaning": "맞다"
      },
      {
        "type": "k",
        "key": "あ",
        "word": "当てる",
        "reading": "あてる",
        "meaning": "맞히다"
      }
    ]
  },
  {
    "char": "約",
    "level": "N3",
    "korean": "맺을 약",
    "meaning": "약속, 대략",
    "on": [
      "やく"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "やく",
        "word": "約束",
        "reading": "やくそく",
        "meaning": "약속"
      },
      {
        "type": "o",
        "key": "やく",
        "word": "予約",
        "reading": "よやく",
        "meaning": "예약"
      },
      {
        "type": "o",
        "key": "やく",
        "word": "節約",
        "reading": "せつやく",
        "meaning": "절약"
      }
    ]
  },
  {
    "char": "法",
    "level": "N3",
    "korean": "법 법",
    "meaning": "법, 방법",
    "on": [
      "ほう",
      "はっ",
      "ほっ"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "ほう",
        "word": "法律",
        "reading": "ほうりつ",
        "meaning": "법률"
      },
      {
        "type": "o",
        "key": "ほう",
        "word": "方法",
        "reading": "ほうほう",
        "meaning": "방법"
      },
      {
        "type": "o",
        "key": "はっ",
        "word": "法度",
        "reading": "はっと",
        "meaning": "금지 규정"
      },
      {
        "type": "o",
        "key": "ほっ",
        "word": "法界",
        "reading": "ほっかい",
        "meaning": "불교에서 모든 존재의 세계"
      }
    ]
  },
  {
    "char": "性",
    "level": "N3",
    "korean": "성품 성",
    "meaning": "성질, 성별, 성향",
    "on": [
      "せい",
      "しょう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "せい",
        "word": "性格",
        "reading": "せいかく",
        "meaning": "성격"
      },
      {
        "type": "o",
        "key": "せい",
        "word": "女性",
        "reading": "じょせい",
        "meaning": "여성"
      },
      {
        "type": "o",
        "key": "しょう",
        "word": "性分",
        "reading": "しょうぶん",
        "meaning": "타고난 성질"
      }
    ]
  },
  {
    "char": "要",
    "level": "N3",
    "korean": "요긴할 요",
    "meaning": "필요하다, 요점",
    "on": [
      "よう"
    ],
    "kun": [
      "い.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "よう",
        "word": "必要",
        "reading": "ひつよう",
        "meaning": "필요"
      },
      {
        "type": "o",
        "key": "よう",
        "word": "重要",
        "reading": "じゅうよう",
        "meaning": "중요함"
      },
      {
        "type": "k",
        "key": "い",
        "word": "要る",
        "reading": "いる",
        "meaning": "필요하다"
      }
    ]
  },
  {
    "char": "制",
    "level": "N3",
    "korean": "절제할 제",
    "meaning": "제도, 제한, 통제",
    "on": [
      "せい"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "せい",
        "word": "制度",
        "reading": "せいど",
        "meaning": "제도"
      },
      {
        "type": "o",
        "key": "せい",
        "word": "制限",
        "reading": "せいげん",
        "meaning": "제한"
      },
      {
        "type": "o",
        "key": "せい",
        "word": "制服",
        "reading": "せいふく",
        "meaning": "제복"
      }
    ]
  },
  {
    "char": "治",
    "level": "N3",
    "korean": "다스릴 치",
    "meaning": "다스리다, 낫다, 고치다",
    "on": [
      "じ",
      "ち"
    ],
    "kun": [
      "おさ.める",
      "おさ.まる",
      "なお.る",
      "なお.す"
    ],
    "examples": [
      {
        "type": "o",
        "key": "じ",
        "word": "政治",
        "reading": "せいじ",
        "meaning": "정치"
      },
      {
        "type": "o",
        "key": "ち",
        "word": "治療",
        "reading": "ちりょう",
        "meaning": "치료"
      },
      {
        "type": "k",
        "key": "なお",
        "word": "治る",
        "reading": "なおる",
        "meaning": "낫다"
      },
      {
        "type": "k",
        "key": "なお",
        "word": "治す",
        "reading": "なおす",
        "meaning": "치료하다"
      },
      {
        "type": "k",
        "key": "おさ",
        "word": "治める",
        "reading": "おさめる",
        "meaning": "다스리다"
      },
      {
        "type": "k",
        "key": "おさ",
        "word": "治まる",
        "reading": "おさまる",
        "meaning": "혼란이나 증상이 가라앉다"
      }
    ]
  },
  {
    "char": "務",
    "level": "N3",
    "korean": "힘쓸 무",
    "meaning": "업무, 맡다",
    "on": [
      "む"
    ],
    "kun": [
      "つと.める",
      "つと.まる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "む",
        "word": "事務",
        "reading": "じむ",
        "meaning": "사무"
      },
      {
        "type": "o",
        "key": "む",
        "word": "勤務",
        "reading": "きんむ",
        "meaning": "근무"
      },
      {
        "type": "k",
        "key": "つと",
        "word": "務める",
        "reading": "つとめる",
        "meaning": "직무를 맡다"
      },
      {
        "type": "k",
        "key": "つと",
        "word": "務まる",
        "reading": "つとまる",
        "meaning": "직무나 역할을 감당할 수 있다"
      }
    ]
  },
  {
    "char": "成",
    "level": "N3",
    "korean": "이룰 성",
    "meaning": "이루다, 되다",
    "on": [
      "せい",
      "じょう"
    ],
    "kun": [
      "な.る",
      "な.す"
    ],
    "examples": [
      {
        "type": "o",
        "key": "せい",
        "word": "成功",
        "reading": "せいこう",
        "meaning": "성공"
      },
      {
        "type": "o",
        "key": "せい",
        "word": "成長",
        "reading": "せいちょう",
        "meaning": "성장"
      },
      {
        "type": "o",
        "key": "じょう",
        "word": "成就",
        "reading": "じょうじゅ",
        "meaning": "성취"
      },
      {
        "type": "k",
        "key": "な",
        "word": "成る",
        "reading": "なる",
        "meaning": "이루어지다"
      },
      {
        "type": "k",
        "key": "な",
        "word": "成す",
        "reading": "なす",
        "meaning": "이루다, 성취하다"
      }
    ]
  },
  {
    "char": "期",
    "level": "N3",
    "korean": "기약할 기",
    "meaning": "기간, 시기, 기대",
    "on": [
      "き",
      "ご"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "き",
        "word": "期間",
        "reading": "きかん",
        "meaning": "기간"
      },
      {
        "type": "o",
        "key": "き",
        "word": "期待",
        "reading": "きたい",
        "meaning": "기대"
      },
      {
        "type": "o",
        "key": "ご",
        "word": "一期",
        "reading": "いちご",
        "meaning": "한평생"
      }
    ]
  },
  {
    "char": "取",
    "level": "N3",
    "korean": "가질 취",
    "meaning": "취하다, 받다, 잡다",
    "on": [
      "しゅ"
    ],
    "kun": [
      "と.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しゅ",
        "word": "取得",
        "reading": "しゅとく",
        "meaning": "취득"
      },
      {
        "type": "o",
        "key": "しゅ",
        "word": "取材",
        "reading": "しゅざい",
        "meaning": "취재"
      },
      {
        "type": "k",
        "key": "と",
        "word": "取る",
        "reading": "とる",
        "meaning": "잡다, 취하다"
      },
      {
        "type": "k",
        "key": "と",
        "word": "取り消す",
        "reading": "とりけす",
        "meaning": "취소하다"
      }
    ]
  },
  {
    "char": "和",
    "level": "N3",
    "korean": "화할 화",
    "meaning": "조화, 평화, 일본식",
    "on": [
      "わ",
      "お"
    ],
    "kun": [
      "やわ.らぐ",
      "やわ.らげる",
      "なご.む",
      "なご.やか"
    ],
    "examples": [
      {
        "type": "o",
        "key": "わ",
        "word": "平和",
        "reading": "へいわ",
        "meaning": "평화"
      },
      {
        "type": "o",
        "key": "わ",
        "word": "和食",
        "reading": "わしょく",
        "meaning": "일식"
      },
      {
        "type": "o",
        "key": "お",
        "word": "和尚",
        "reading": "おしょう",
        "meaning": "스님"
      },
      {
        "type": "k",
        "key": "やわ",
        "word": "和らぐ",
        "reading": "やわらぐ",
        "meaning": "강도나 긴장이 누그러지다"
      },
      {
        "type": "k",
        "key": "なご",
        "word": "和む",
        "reading": "なごむ",
        "meaning": "마음이 편안해지다"
      },
      {
        "type": "k",
        "key": "やわ",
        "word": "和らげる",
        "reading": "やわらげる",
        "meaning": "완화하다, 누그러뜨리다"
      },
      {
        "type": "k",
        "key": "なご",
        "word": "和やか",
        "reading": "なごやか",
        "meaning": "분위기가 화기애애하다, 온화하다"
      }
    ]
  },
  {
    "char": "機",
    "level": "N3",
    "korean": "틀 기",
    "meaning": "기계, 기회",
    "on": [
      "き"
    ],
    "kun": [
      "はた"
    ],
    "examples": [
      {
        "type": "o",
        "key": "き",
        "word": "機械",
        "reading": "きかい",
        "meaning": "기계"
      },
      {
        "type": "o",
        "key": "き",
        "word": "機会",
        "reading": "きかい",
        "meaning": "기회"
      },
      {
        "type": "o",
        "key": "き",
        "word": "飛行機",
        "reading": "ひこうき",
        "meaning": "비행기"
      },
      {
        "type": "k",
        "key": "はた",
        "word": "機",
        "reading": "はた",
        "meaning": "베틀"
      }
    ]
  },
  {
    "char": "平",
    "level": "N3",
    "korean": "평평할 평",
    "meaning": "평평하다, 평온하다",
    "on": [
      "へい",
      "びょう"
    ],
    "kun": [
      "たい.ら",
      "ひら"
    ],
    "examples": [
      {
        "type": "o",
        "key": "へい",
        "word": "平和",
        "reading": "へいわ",
        "meaning": "평화"
      },
      {
        "type": "o",
        "key": "へい",
        "word": "平均",
        "reading": "へいきん",
        "meaning": "평균"
      },
      {
        "type": "o",
        "key": "びょう",
        "word": "平等",
        "reading": "びょうどう",
        "meaning": "평등"
      },
      {
        "type": "k",
        "key": "たい",
        "word": "平ら",
        "reading": "たいら",
        "meaning": "평평함"
      },
      {
        "type": "k",
        "key": "ひら",
        "word": "平仮名",
        "reading": "ひらがな",
        "meaning": "히라가나"
      }
    ]
  },
  {
    "char": "加",
    "level": "N3",
    "korean": "더할 가",
    "meaning": "더하다, 참가하다",
    "on": [
      "か"
    ],
    "kun": [
      "くわ.える",
      "くわ.わる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "か",
        "word": "参加",
        "reading": "さんか",
        "meaning": "참가"
      },
      {
        "type": "o",
        "key": "か",
        "word": "追加",
        "reading": "ついか",
        "meaning": "추가"
      },
      {
        "type": "k",
        "key": "くわ",
        "word": "加える",
        "reading": "くわえる",
        "meaning": "더하다"
      },
      {
        "type": "k",
        "key": "くわ",
        "word": "加わる",
        "reading": "くわわる",
        "meaning": "가세하다"
      }
    ]
  },
  {
    "char": "受",
    "level": "N3",
    "korean": "받을 수",
    "meaning": "받다, 받아들이다",
    "on": [
      "じゅ"
    ],
    "kun": [
      "う.ける",
      "う.かる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "じゅ",
        "word": "受験",
        "reading": "じゅけん",
        "meaning": "수험"
      },
      {
        "type": "k",
        "key": "う",
        "word": "受ける",
        "reading": "うける",
        "meaning": "받다"
      },
      {
        "type": "k",
        "key": "う",
        "word": "受かる",
        "reading": "うかる",
        "meaning": "합격하다"
      },
      {
        "type": "k",
        "key": "う",
        "word": "受付",
        "reading": "うけつけ",
        "meaning": "접수"
      }
    ]
  },
  {
    "char": "数",
    "level": "N3",
    "korean": "셀 수",
    "meaning": "수, 세다",
    "on": [
      "すう",
      "す"
    ],
    "kun": [
      "かず",
      "かぞ.える"
    ],
    "examples": [
      {
        "type": "o",
        "key": "すう",
        "word": "数字",
        "reading": "すうじ",
        "meaning": "숫자"
      },
      {
        "type": "o",
        "key": "すう",
        "word": "数学",
        "reading": "すうがく",
        "meaning": "수학"
      },
      {
        "type": "k",
        "key": "かず",
        "word": "数",
        "reading": "かず",
        "meaning": "수, 개수"
      },
      {
        "type": "k",
        "key": "かぞ",
        "word": "数える",
        "reading": "かぞえる",
        "meaning": "세다"
      },
      {
        "type": "o",
        "key": "す",
        "word": "人数",
        "reading": "にんず",
        "meaning": "인원수(일반적으로 にんずう라고 읽음)"
      }
    ]
  },
  {
    "char": "記",
    "level": "N3",
    "korean": "기록할 기",
    "meaning": "기록하다, 적다",
    "on": [
      "き"
    ],
    "kun": [
      "しる.す"
    ],
    "examples": [
      {
        "type": "o",
        "key": "き",
        "word": "記事",
        "reading": "きじ",
        "meaning": "기사"
      },
      {
        "type": "o",
        "key": "き",
        "word": "日記",
        "reading": "にっき",
        "meaning": "일기"
      },
      {
        "type": "o",
        "key": "き",
        "word": "記憶",
        "reading": "きおく",
        "meaning": "기억"
      },
      {
        "type": "k",
        "key": "しる",
        "word": "記す",
        "reading": "しるす",
        "meaning": "기록하다"
      }
    ]
  },
  {
    "char": "初",
    "level": "N3",
    "korean": "처음 초",
    "meaning": "처음, 시작",
    "on": [
      "しょ"
    ],
    "kun": [
      "はじ.め",
      "はじ.めて",
      "はつ",
      "うい",
      "そ.める"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しょ",
        "word": "最初",
        "reading": "さいしょ",
        "meaning": "최초"
      },
      {
        "type": "o",
        "key": "しょ",
        "word": "初心者",
        "reading": "しょしんしゃ",
        "meaning": "초보자"
      },
      {
        "type": "k",
        "key": "はじ",
        "word": "初めて",
        "reading": "はじめて",
        "meaning": "처음으로"
      },
      {
        "type": "k",
        "key": "はつ",
        "word": "初恋",
        "reading": "はつこい",
        "meaning": "첫사랑"
      },
      {
        "type": "k",
        "key": "うい",
        "word": "初陣",
        "reading": "ういじん",
        "meaning": "첫 출전, 첫 도전"
      },
      {
        "type": "k",
        "key": "そ",
        "word": "書き初め",
        "reading": "かきぞめ",
        "meaning": "새해 첫 붓글씨"
      },
      {
        "type": "k",
        "key": "はじ",
        "word": "初め",
        "reading": "はじめ",
        "meaning": "처음, 초기"
      },
      {
        "type": "k",
        "key": "そ",
        "word": "咲き初める",
        "reading": "さきそめる",
        "meaning": "꽃이 피기 시작하다(문어적)"
      }
    ]
  },
  {
    "char": "指",
    "level": "N3",
    "korean": "가리킬 지",
    "meaning": "손가락, 가리키다",
    "on": [
      "し"
    ],
    "kun": [
      "ゆび",
      "さ.す"
    ],
    "examples": [
      {
        "type": "o",
        "key": "し",
        "word": "指示",
        "reading": "しじ",
        "meaning": "지시"
      },
      {
        "type": "o",
        "key": "し",
        "word": "指導",
        "reading": "しどう",
        "meaning": "지도"
      },
      {
        "type": "k",
        "key": "ゆび",
        "word": "指",
        "reading": "ゆび",
        "meaning": "손가락"
      },
      {
        "type": "k",
        "key": "さ",
        "word": "指す",
        "reading": "さす",
        "meaning": "가리키다"
      }
    ]
  },
  {
    "char": "権",
    "level": "N3",
    "korean": "권세 권",
    "meaning": "권리, 권한",
    "on": [
      "けん",
      "ごん"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "けん",
        "word": "権利",
        "reading": "けんり",
        "meaning": "권리"
      },
      {
        "type": "o",
        "key": "けん",
        "word": "権限",
        "reading": "けんげん",
        "meaning": "권한"
      },
      {
        "type": "o",
        "key": "ごん",
        "word": "権現",
        "reading": "ごんげん",
        "meaning": "신불이 모습을 드러냄"
      }
    ]
  },
  {
    "char": "支",
    "level": "N3",
    "korean": "지탱할 지",
    "meaning": "지탱하다, 지원, 가지",
    "on": [
      "し"
    ],
    "kun": [
      "ささ.える"
    ],
    "examples": [
      {
        "type": "o",
        "key": "し",
        "word": "支援",
        "reading": "しえん",
        "meaning": "지원"
      },
      {
        "type": "o",
        "key": "し",
        "word": "支店",
        "reading": "してん",
        "meaning": "지점"
      },
      {
        "type": "k",
        "key": "ささ",
        "word": "支える",
        "reading": "ささえる",
        "meaning": "지탱하다"
      }
    ]
  },
  {
    "char": "点",
    "level": "N3",
    "korean": "점 점",
    "meaning": "점, 점수, 항목",
    "on": [
      "てん"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "てん",
        "word": "点数",
        "reading": "てんすう",
        "meaning": "점수"
      },
      {
        "type": "o",
        "key": "てん",
        "word": "欠点",
        "reading": "けってん",
        "meaning": "결점"
      },
      {
        "type": "o",
        "key": "てん",
        "word": "点",
        "reading": "てん",
        "meaning": "점"
      }
    ]
  },
  {
    "char": "報",
    "level": "N3",
    "korean": "갚을 보",
    "meaning": "알리다, 보답하다",
    "on": [
      "ほう"
    ],
    "kun": [
      "むく.いる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ほう",
        "word": "情報",
        "reading": "じょうほう",
        "meaning": "정보"
      },
      {
        "type": "o",
        "key": "ほう",
        "word": "報告",
        "reading": "ほうこく",
        "meaning": "보고"
      },
      {
        "type": "k",
        "key": "むく",
        "word": "報いる",
        "reading": "むくいる",
        "meaning": "보답하다"
      }
    ]
  },
  {
    "char": "済",
    "level": "N3",
    "korean": "건널 제",
    "meaning": "끝나다, 해결하다",
    "on": [
      "さい"
    ],
    "kun": [
      "す.む",
      "す.ます"
    ],
    "examples": [
      {
        "type": "o",
        "key": "さい",
        "word": "経済",
        "reading": "けいざい",
        "meaning": "경제"
      },
      {
        "type": "o",
        "key": "さい",
        "word": "救済",
        "reading": "きゅうさい",
        "meaning": "구제"
      },
      {
        "type": "k",
        "key": "す",
        "word": "済む",
        "reading": "すむ",
        "meaning": "끝나다"
      },
      {
        "type": "k",
        "key": "す",
        "word": "済ます",
        "reading": "すます",
        "meaning": "끝내다"
      }
    ]
  },
  {
    "char": "活",
    "level": "N3",
    "korean": "살 활",
    "meaning": "활동, 생기, 활용",
    "on": [
      "かつ"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "かつ",
        "word": "生活",
        "reading": "せいかつ",
        "meaning": "생활"
      },
      {
        "type": "o",
        "key": "かつ",
        "word": "活動",
        "reading": "かつどう",
        "meaning": "활동"
      },
      {
        "type": "o",
        "key": "かつ",
        "word": "活用",
        "reading": "かつよう",
        "meaning": "활용"
      }
    ]
  },
  {
    "char": "原",
    "level": "N3",
    "korean": "근원 원",
    "meaning": "근원, 원래, 들판",
    "on": [
      "げん"
    ],
    "kun": [
      "はら"
    ],
    "examples": [
      {
        "type": "o",
        "key": "げん",
        "word": "原因",
        "reading": "げんいん",
        "meaning": "원인"
      },
      {
        "type": "o",
        "key": "げん",
        "word": "原料",
        "reading": "げんりょう",
        "meaning": "원료"
      },
      {
        "type": "k",
        "key": "はら",
        "word": "野原",
        "reading": "のはら",
        "meaning": "들판"
      }
    ]
  },
  {
    "char": "共",
    "level": "N3",
    "korean": "함께 공",
    "meaning": "함께, 공동",
    "on": [
      "きょう"
    ],
    "kun": [
      "とも"
    ],
    "examples": [
      {
        "type": "o",
        "key": "きょう",
        "word": "共同",
        "reading": "きょうどう",
        "meaning": "공동"
      },
      {
        "type": "o",
        "key": "きょう",
        "word": "共通",
        "reading": "きょうつう",
        "meaning": "공통"
      },
      {
        "type": "k",
        "key": "とも",
        "word": "共に",
        "reading": "ともに",
        "meaning": "함께"
      }
    ]
  },
  {
    "char": "得",
    "level": "N3",
    "korean": "얻을 득",
    "meaning": "얻다, 이득, 가능하다",
    "on": [
      "とく"
    ],
    "kun": [
      "え.る",
      "う.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "とく",
        "word": "得意",
        "reading": "とくい",
        "meaning": "잘함, 자신 있음"
      },
      {
        "type": "o",
        "key": "とく",
        "word": "納得",
        "reading": "なっとく",
        "meaning": "납득"
      },
      {
        "type": "k",
        "key": "え",
        "word": "得る",
        "reading": "える",
        "meaning": "얻다"
      },
      {
        "type": "k",
        "key": "う",
        "word": "あり得る",
        "reading": "ありうる",
        "meaning": "있을 수 있다"
      }
    ]
  },
  {
    "char": "解",
    "level": "N3",
    "korean": "풀 해",
    "meaning": "풀다, 이해하다",
    "on": [
      "かい",
      "げ"
    ],
    "kun": [
      "と.く",
      "と.かす",
      "と.ける"
    ],
    "examples": [
      {
        "type": "o",
        "key": "かい",
        "word": "理解",
        "reading": "りかい",
        "meaning": "이해"
      },
      {
        "type": "o",
        "key": "かい",
        "word": "解決",
        "reading": "かいけつ",
        "meaning": "해결"
      },
      {
        "type": "o",
        "key": "げ",
        "word": "解脱",
        "reading": "げだつ",
        "meaning": "해탈"
      },
      {
        "type": "k",
        "key": "と",
        "word": "解く",
        "reading": "とく",
        "meaning": "풀다"
      },
      {
        "type": "k",
        "key": "と",
        "word": "解ける",
        "reading": "とける",
        "meaning": "풀리다"
      },
      {
        "type": "k",
        "key": "と",
        "word": "解かす",
        "reading": "とかす",
        "meaning": "엉킨 머리카락을 풀어 빗다; 얼음 등을 녹이다"
      }
    ]
  },
  {
    "char": "交",
    "level": "N3",
    "korean": "사귈 교",
    "meaning": "교류하다, 섞이다, 교차하다",
    "on": [
      "こう"
    ],
    "kun": [
      "まじ.わる",
      "まじ.える",
      "ま.じる",
      "ま.ざる",
      "ま.ぜる",
      "か.う",
      "か.わす"
    ],
    "examples": [
      {
        "type": "o",
        "key": "こう",
        "word": "交通",
        "reading": "こうつう",
        "meaning": "교통"
      },
      {
        "type": "o",
        "key": "こう",
        "word": "交換",
        "reading": "こうかん",
        "meaning": "교환"
      },
      {
        "type": "k",
        "key": "まじ",
        "word": "交わる",
        "reading": "まじわる",
        "meaning": "교차하다"
      },
      {
        "type": "k",
        "key": "か",
        "word": "交わす",
        "reading": "かわす",
        "meaning": "주고받다"
      },
      {
        "type": "k",
        "key": "ま",
        "word": "交じる",
        "reading": "まじる",
        "meaning": "섞이다"
      },
      {
        "type": "k",
        "key": "まじ",
        "word": "交える",
        "reading": "まじえる",
        "meaning": "섞다, 말을 주고받다"
      },
      {
        "type": "k",
        "key": "ま",
        "word": "交ざる",
        "reading": "まざる",
        "meaning": "다른 종류의 것이 섞이다"
      },
      {
        "type": "k",
        "key": "ま",
        "word": "交ぜる",
        "reading": "まぜる",
        "meaning": "다른 종류의 것을 섞다"
      },
      {
        "type": "k",
        "key": "か",
        "word": "行き交う",
        "reading": "ゆきかう",
        "meaning": "서로 오가다(いきかう로도 읽음)"
      }
    ]
  },
  {
    "char": "資",
    "level": "N3",
    "korean": "재물 자",
    "meaning": "자원, 자본, 자격",
    "on": [
      "し"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "し",
        "word": "資料",
        "reading": "しりょう",
        "meaning": "자료"
      },
      {
        "type": "o",
        "key": "し",
        "word": "資格",
        "reading": "しかく",
        "meaning": "자격"
      },
      {
        "type": "o",
        "key": "し",
        "word": "資源",
        "reading": "しげん",
        "meaning": "자원"
      }
    ]
  },
  {
    "char": "予",
    "level": "N3",
    "korean": "미리 예",
    "meaning": "미리, 사전에",
    "on": [
      "よ"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "よ",
        "word": "予定",
        "reading": "よてい",
        "meaning": "예정"
      },
      {
        "type": "o",
        "key": "よ",
        "word": "予習",
        "reading": "よしゅう",
        "meaning": "예습"
      },
      {
        "type": "o",
        "key": "よ",
        "word": "予想",
        "reading": "よそう",
        "meaning": "예상"
      }
    ]
  },
  {
    "char": "向",
    "level": "N3",
    "korean": "향할 향",
    "meaning": "향하다, 방향",
    "on": [
      "こう"
    ],
    "kun": [
      "む.く",
      "む.ける",
      "む.かう",
      "む.こう"
    ],
    "examples": [
      {
        "type": "o",
        "key": "こう",
        "word": "方向",
        "reading": "ほうこう",
        "meaning": "방향"
      },
      {
        "type": "o",
        "key": "こう",
        "word": "傾向",
        "reading": "けいこう",
        "meaning": "경향"
      },
      {
        "type": "k",
        "key": "む",
        "word": "向く",
        "reading": "むく",
        "meaning": "향하다"
      },
      {
        "type": "k",
        "key": "む",
        "word": "向かう",
        "reading": "むかう",
        "meaning": "향해 가다"
      },
      {
        "type": "k",
        "key": "む",
        "word": "向こう",
        "reading": "むこう",
        "meaning": "저쪽"
      },
      {
        "type": "k",
        "key": "む",
        "word": "向ける",
        "reading": "むける",
        "meaning": "방향을 돌리다, 향하게 하다"
      }
    ]
  },
  {
    "char": "際",
    "level": "N3",
    "korean": "즈음 제",
    "meaning": "때, 가장자리, 경계",
    "on": [
      "さい"
    ],
    "kun": [
      "きわ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "さい",
        "word": "実際",
        "reading": "じっさい",
        "meaning": "실제"
      },
      {
        "type": "o",
        "key": "さい",
        "word": "国際",
        "reading": "こくさい",
        "meaning": "국제"
      },
      {
        "type": "k",
        "key": "きわ",
        "word": "窓際",
        "reading": "まどぎわ",
        "meaning": "창가"
      }
    ]
  },
  {
    "char": "勝",
    "level": "N3",
    "korean": "이길 승",
    "meaning": "이기다, 뛰어나다",
    "on": [
      "しょう"
    ],
    "kun": [
      "か.つ",
      "まさ.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しょう",
        "word": "勝利",
        "reading": "しょうり",
        "meaning": "승리"
      },
      {
        "type": "o",
        "key": "しょう",
        "word": "優勝",
        "reading": "ゆうしょう",
        "meaning": "우승"
      },
      {
        "type": "k",
        "key": "か",
        "word": "勝つ",
        "reading": "かつ",
        "meaning": "이기다"
      },
      {
        "type": "k",
        "key": "まさ",
        "word": "勝る",
        "reading": "まさる",
        "meaning": "뛰어나다"
      }
    ]
  },
  {
    "char": "面",
    "level": "N3",
    "korean": "낯 면",
    "meaning": "얼굴, 표면, 측면",
    "on": [
      "めん"
    ],
    "kun": [
      "おも",
      "おもて",
      "つら"
    ],
    "examples": [
      {
        "type": "o",
        "key": "めん",
        "word": "画面",
        "reading": "がめん",
        "meaning": "화면"
      },
      {
        "type": "o",
        "key": "めん",
        "word": "面接",
        "reading": "めんせつ",
        "meaning": "면접"
      },
      {
        "type": "o",
        "key": "めん",
        "word": "方面",
        "reading": "ほうめん",
        "meaning": "방면"
      },
      {
        "type": "k",
        "key": "つら",
        "word": "面",
        "reading": "つら",
        "meaning": "낯, 얼굴"
      },
      {
        "type": "k",
        "key": "おも",
        "word": "面影",
        "reading": "おもかげ",
        "meaning": "옛 모습, 기억 속 모습"
      },
      {
        "type": "k",
        "key": "おもて",
        "word": "面",
        "reading": "おもて",
        "meaning": "겉면, 얼굴"
      }
    ]
  },
  {
    "char": "告",
    "level": "N3",
    "korean": "고할 고",
    "meaning": "알리다, 고하다",
    "on": [
      "こく"
    ],
    "kun": [
      "つ.げる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "こく",
        "word": "広告",
        "reading": "こうこく",
        "meaning": "광고"
      },
      {
        "type": "o",
        "key": "こく",
        "word": "報告",
        "reading": "ほうこく",
        "meaning": "보고"
      },
      {
        "type": "k",
        "key": "つ",
        "word": "告げる",
        "reading": "つげる",
        "meaning": "알리다"
      }
    ]
  },
  {
    "char": "反",
    "level": "N3",
    "korean": "돌이킬 반",
    "meaning": "반대, 뒤집다",
    "on": [
      "はん",
      "ほん",
      "たん"
    ],
    "kun": [
      "そ.る",
      "そ.らす"
    ],
    "examples": [
      {
        "type": "o",
        "key": "はん",
        "word": "反対",
        "reading": "はんたい",
        "meaning": "반대"
      },
      {
        "type": "o",
        "key": "はん",
        "word": "反省",
        "reading": "はんせい",
        "meaning": "반성"
      },
      {
        "type": "o",
        "key": "ほん",
        "word": "謀反",
        "reading": "むほん",
        "meaning": "모반"
      },
      {
        "type": "k",
        "key": "そ",
        "word": "反る",
        "reading": "そる",
        "meaning": "뒤로 휘다"
      },
      {
        "type": "k",
        "key": "そ",
        "word": "反らす",
        "reading": "そらす",
        "meaning": "뒤로 젖히다"
      },
      {
        "type": "o",
        "key": "たん",
        "word": "反物",
        "reading": "たんもの",
        "meaning": "기모노용 천"
      }
    ]
  },
  {
    "char": "判",
    "level": "N3",
    "korean": "판단할 판",
    "meaning": "판단하다, 판정, 도장",
    "on": [
      "はん",
      "ばん"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "はん",
        "word": "判断",
        "reading": "はんだん",
        "meaning": "판단"
      },
      {
        "type": "o",
        "key": "はん",
        "word": "判決",
        "reading": "はんけつ",
        "meaning": "판결"
      },
      {
        "type": "o",
        "key": "ばん",
        "word": "裁判",
        "reading": "さいばん",
        "meaning": "재판"
      }
    ]
  },
  {
    "char": "参",
    "level": "N3",
    "korean": "참여할 참",
    "meaning": "참여하다, 가다의 겸양",
    "on": [
      "さん"
    ],
    "kun": [
      "まい.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "さん",
        "word": "参加",
        "reading": "さんか",
        "meaning": "참가"
      },
      {
        "type": "o",
        "key": "さん",
        "word": "参考",
        "reading": "さんこう",
        "meaning": "참고"
      },
      {
        "type": "k",
        "key": "まい",
        "word": "参る",
        "reading": "まいる",
        "meaning": "가다, 오다의 겸양 표현"
      }
    ]
  },
  {
    "char": "利",
    "level": "N3",
    "korean": "이로울 리",
    "meaning": "이익, 이롭다, 효과가 있다",
    "on": [
      "り"
    ],
    "kun": [
      "き.く"
    ],
    "examples": [
      {
        "type": "o",
        "key": "り",
        "word": "利益",
        "reading": "りえき",
        "meaning": "이익"
      },
      {
        "type": "o",
        "key": "り",
        "word": "利用",
        "reading": "りよう",
        "meaning": "이용"
      },
      {
        "type": "o",
        "key": "り",
        "word": "便利",
        "reading": "べんり",
        "meaning": "편리함"
      },
      {
        "type": "k",
        "key": "き",
        "word": "利く",
        "reading": "きく",
        "meaning": "효과가 있다"
      }
    ]
  },
  {
    "char": "組",
    "level": "N3",
    "korean": "짤 조",
    "meaning": "짜다, 조, 집단",
    "on": [
      "そ"
    ],
    "kun": [
      "く.む",
      "くみ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "そ",
        "word": "組織",
        "reading": "そしき",
        "meaning": "조직"
      },
      {
        "type": "k",
        "key": "く",
        "word": "組む",
        "reading": "くむ",
        "meaning": "짜다, 조를 이루다"
      },
      {
        "type": "k",
        "key": "くみ",
        "word": "組",
        "reading": "くみ",
        "meaning": "조, 반"
      },
      {
        "type": "k",
        "key": "くみ",
        "word": "組合",
        "reading": "くみあい",
        "meaning": "조합"
      }
    ]
  },
  {
    "char": "信",
    "level": "N3",
    "korean": "믿을 신",
    "meaning": "믿음, 신뢰, 소식",
    "on": [
      "しん"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "しん",
        "word": "信用",
        "reading": "しんよう",
        "meaning": "신용"
      },
      {
        "type": "o",
        "key": "しん",
        "word": "信号",
        "reading": "しんごう",
        "meaning": "신호"
      },
      {
        "type": "o",
        "key": "しん",
        "word": "信じる",
        "reading": "しんじる",
        "meaning": "믿다"
      }
    ]
  },
  {
    "char": "在",
    "level": "N3",
    "korean": "있을 재",
    "meaning": "존재하다, 있다",
    "on": [
      "ざい"
    ],
    "kun": [
      "あ.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ざい",
        "word": "現在",
        "reading": "げんざい",
        "meaning": "현재"
      },
      {
        "type": "o",
        "key": "ざい",
        "word": "存在",
        "reading": "そんざい",
        "meaning": "존재"
      },
      {
        "type": "o",
        "key": "ざい",
        "word": "不在",
        "reading": "ふざい",
        "meaning": "부재"
      },
      {
        "type": "k",
        "key": "あ",
        "word": "在る",
        "reading": "ある",
        "meaning": "존재하다"
      }
    ]
  },
  {
    "char": "件",
    "level": "N3",
    "korean": "물건 건",
    "meaning": "사건, 일, 건수",
    "on": [
      "けん"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "けん",
        "word": "事件",
        "reading": "じけん",
        "meaning": "사건"
      },
      {
        "type": "o",
        "key": "けん",
        "word": "条件",
        "reading": "じょうけん",
        "meaning": "조건"
      },
      {
        "type": "o",
        "key": "けん",
        "word": "件数",
        "reading": "けんすう",
        "meaning": "건수"
      }
    ]
  },
  {
    "char": "側",
    "level": "N3",
    "korean": "곁 측",
    "meaning": "옆, 측면, 쪽",
    "on": [
      "そく"
    ],
    "kun": [
      "かわ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "そく",
        "word": "側面",
        "reading": "そくめん",
        "meaning": "측면"
      },
      {
        "type": "o",
        "key": "そく",
        "word": "側近",
        "reading": "そっきん",
        "meaning": "측근"
      },
      {
        "type": "k",
        "key": "かわ",
        "word": "側",
        "reading": "かわ",
        "meaning": "쪽"
      },
      {
        "type": "k",
        "key": "かわ",
        "word": "右側",
        "reading": "みぎがわ",
        "meaning": "오른쪽"
      },
      {
        "type": "k",
        "key": "かわ",
        "word": "両側",
        "reading": "りょうがわ",
        "meaning": "양쪽"
      }
    ]
  },
  {
    "char": "任",
    "level": "N3",
    "korean": "맡길 임",
    "meaning": "맡기다, 책임, 임무",
    "on": [
      "にん"
    ],
    "kun": [
      "まか.せる",
      "まか.す"
    ],
    "examples": [
      {
        "type": "o",
        "key": "にん",
        "word": "責任",
        "reading": "せきにん",
        "meaning": "책임"
      },
      {
        "type": "o",
        "key": "にん",
        "word": "任務",
        "reading": "にんむ",
        "meaning": "임무"
      },
      {
        "type": "k",
        "key": "まか",
        "word": "任せる",
        "reading": "まかせる",
        "meaning": "맡기다"
      },
      {
        "type": "k",
        "key": "まか",
        "word": "任す",
        "reading": "まかす",
        "meaning": "맡기다, 위임하다"
      }
    ]
  },
  {
    "char": "求",
    "level": "N3",
    "korean": "구할 구",
    "meaning": "구하다, 요구하다",
    "on": [
      "きゅう"
    ],
    "kun": [
      "もと.める"
    ],
    "examples": [
      {
        "type": "o",
        "key": "きゅう",
        "word": "要求",
        "reading": "ようきゅう",
        "meaning": "요구"
      },
      {
        "type": "o",
        "key": "きゅう",
        "word": "求人",
        "reading": "きゅうじん",
        "meaning": "구인"
      },
      {
        "type": "k",
        "key": "もと",
        "word": "求める",
        "reading": "もとめる",
        "meaning": "구하다, 요구하다"
      }
    ]
  },
  {
    "char": "次",
    "level": "N3",
    "korean": "버금 차",
    "meaning": "다음, 차례",
    "on": [
      "じ",
      "し"
    ],
    "kun": [
      "つ.ぐ",
      "つぎ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "じ",
        "word": "次回",
        "reading": "じかい",
        "meaning": "다음 회차"
      },
      {
        "type": "o",
        "key": "じ",
        "word": "目次",
        "reading": "もくじ",
        "meaning": "목차"
      },
      {
        "type": "o",
        "key": "し",
        "word": "次第",
        "reading": "しだい",
        "meaning": "차례, 경위"
      },
      {
        "type": "k",
        "key": "つぎ",
        "word": "次",
        "reading": "つぎ",
        "meaning": "다음"
      },
      {
        "type": "k",
        "key": "つ",
        "word": "次ぐ",
        "reading": "つぐ",
        "meaning": "뒤를 잇다"
      }
    ]
  },
  {
    "char": "昨",
    "level": "N3",
    "korean": "어제 작",
    "meaning": "어제, 지난",
    "on": [
      "さく"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "さく",
        "word": "昨年",
        "reading": "さくねん",
        "meaning": "작년"
      },
      {
        "type": "o",
        "key": "さく",
        "word": "昨夜",
        "reading": "さくや",
        "meaning": "어젯밤"
      },
      {
        "type": "o",
        "key": "さく",
        "word": "昨日",
        "reading": "さくじつ",
        "meaning": "어제"
      },
      {
        "type": "o",
        "key": "さく",
        "word": "一昨年",
        "reading": "いっさくねん",
        "meaning": "재작년"
      },
      {
        "type": "o",
        "key": "さく",
        "word": "昨",
        "reading": "さく",
        "meaning": "지난, 전의"
      }
    ]
  },
  {
    "char": "論",
    "level": "N3",
    "korean": "논할 론",
    "meaning": "논하다, 논의",
    "on": [
      "ろん"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "ろん",
        "word": "議論",
        "reading": "ぎろん",
        "meaning": "논의"
      },
      {
        "type": "o",
        "key": "ろん",
        "word": "論文",
        "reading": "ろんぶん",
        "meaning": "논문"
      },
      {
        "type": "o",
        "key": "ろん",
        "word": "結論",
        "reading": "けつろん",
        "meaning": "결론"
      }
    ]
  },
  {
    "char": "官",
    "level": "N3",
    "korean": "벼슬 관",
    "meaning": "관직, 공무, 관청",
    "on": [
      "かん"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "かん",
        "word": "警官",
        "reading": "けいかん",
        "meaning": "경찰관"
      },
      {
        "type": "o",
        "key": "かん",
        "word": "官庁",
        "reading": "かんちょう",
        "meaning": "관청"
      },
      {
        "type": "o",
        "key": "かん",
        "word": "外交官",
        "reading": "がいこうかん",
        "meaning": "외교관"
      }
    ]
  },
  {
    "char": "増",
    "level": "N3",
    "korean": "더할 증",
    "meaning": "늘다, 늘리다",
    "on": [
      "ぞう"
    ],
    "kun": [
      "ま.す",
      "ふ.える",
      "ふ.やす"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ぞう",
        "word": "増加",
        "reading": "ぞうか",
        "meaning": "증가"
      },
      {
        "type": "o",
        "key": "ぞう",
        "word": "増減",
        "reading": "ぞうげん",
        "meaning": "증감"
      },
      {
        "type": "k",
        "key": "ま",
        "word": "増す",
        "reading": "ます",
        "meaning": "늘다, 늘리다"
      },
      {
        "type": "k",
        "key": "ふ",
        "word": "増える",
        "reading": "ふえる",
        "meaning": "늘다"
      },
      {
        "type": "k",
        "key": "ふ",
        "word": "増やす",
        "reading": "ふやす",
        "meaning": "늘리다"
      }
    ]
  },
  {
    "char": "係",
    "level": "N3",
    "korean": "맬 계",
    "meaning": "관계, 담당, 관련되다",
    "on": [
      "けい"
    ],
    "kun": [
      "かか.る",
      "かかり"
    ],
    "examples": [
      {
        "type": "o",
        "key": "けい",
        "word": "関係",
        "reading": "かんけい",
        "meaning": "관계"
      },
      {
        "type": "o",
        "key": "けい",
        "word": "係数",
        "reading": "けいすう",
        "meaning": "계수"
      },
      {
        "type": "k",
        "key": "かかり",
        "word": "係",
        "reading": "かかり",
        "meaning": "담당자"
      },
      {
        "type": "k",
        "key": "かか",
        "word": "係る",
        "reading": "かかる",
        "meaning": "관련되다"
      }
    ]
  },
  {
    "char": "情",
    "level": "N3",
    "korean": "뜻 정",
    "meaning": "감정, 정, 사정",
    "on": [
      "じょう",
      "せい"
    ],
    "kun": [
      "なさ.け"
    ],
    "examples": [
      {
        "type": "o",
        "key": "じょう",
        "word": "感情",
        "reading": "かんじょう",
        "meaning": "감정"
      },
      {
        "type": "o",
        "key": "じょう",
        "word": "情報",
        "reading": "じょうほう",
        "meaning": "정보"
      },
      {
        "type": "o",
        "key": "せい",
        "word": "風情",
        "reading": "ふぜい",
        "meaning": "정취"
      },
      {
        "type": "k",
        "key": "なさ",
        "word": "情け",
        "reading": "なさけ",
        "meaning": "정, 인정"
      }
    ]
  },
  {
    "char": "投",
    "level": "N3",
    "korean": "던질 투",
    "meaning": "던지다, 투자하다",
    "on": [
      "とう"
    ],
    "kun": [
      "な.げる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "とう",
        "word": "投票",
        "reading": "とうひょう",
        "meaning": "투표"
      },
      {
        "type": "o",
        "key": "とう",
        "word": "投資",
        "reading": "とうし",
        "meaning": "투자"
      },
      {
        "type": "k",
        "key": "な",
        "word": "投げる",
        "reading": "なげる",
        "meaning": "던지다"
      }
    ]
  },
  {
    "char": "示",
    "level": "N3",
    "korean": "보일 시",
    "meaning": "보이다, 나타내다",
    "on": [
      "じ",
      "し"
    ],
    "kun": [
      "しめ.す"
    ],
    "examples": [
      {
        "type": "o",
        "key": "じ",
        "word": "指示",
        "reading": "しじ",
        "meaning": "지시"
      },
      {
        "type": "o",
        "key": "じ",
        "word": "表示",
        "reading": "ひょうじ",
        "meaning": "표시"
      },
      {
        "type": "o",
        "key": "し",
        "word": "示唆",
        "reading": "しさ",
        "meaning": "시사"
      },
      {
        "type": "k",
        "key": "しめ",
        "word": "示す",
        "reading": "しめす",
        "meaning": "나타내다"
      }
    ]
  },
  {
    "char": "打",
    "level": "N3",
    "korean": "칠 타",
    "meaning": "치다, 두드리다",
    "on": [
      "だ"
    ],
    "kun": [
      "う.つ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "だ",
        "word": "打撃",
        "reading": "だげき",
        "meaning": "타격"
      },
      {
        "type": "o",
        "key": "だ",
        "word": "打者",
        "reading": "だしゃ",
        "meaning": "타자"
      },
      {
        "type": "k",
        "key": "う",
        "word": "打つ",
        "reading": "うつ",
        "meaning": "치다"
      }
    ]
  },
  {
    "char": "直",
    "level": "N3",
    "korean": "곧을 직",
    "meaning": "곧다, 바로잡다, 직접",
    "on": [
      "ちょく",
      "じき"
    ],
    "kun": [
      "ただ.ちに",
      "なお.す",
      "なお.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ちょく",
        "word": "直接",
        "reading": "ちょくせつ",
        "meaning": "직접"
      },
      {
        "type": "o",
        "key": "じき",
        "word": "正直",
        "reading": "しょうじき",
        "meaning": "정직"
      },
      {
        "type": "o",
        "key": "じき",
        "word": "直に",
        "reading": "じきに",
        "meaning": "곧"
      },
      {
        "type": "k",
        "key": "ただ",
        "word": "直ちに",
        "reading": "ただちに",
        "meaning": "즉시"
      },
      {
        "type": "k",
        "key": "なお",
        "word": "直す",
        "reading": "なおす",
        "meaning": "고치다"
      },
      {
        "type": "k",
        "key": "なお",
        "word": "直る",
        "reading": "なおる",
        "meaning": "고쳐지다"
      }
    ]
  },
  {
    "char": "両",
    "level": "N3",
    "korean": "두 량",
    "meaning": "둘, 양쪽",
    "on": [
      "りょう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "りょう",
        "word": "両方",
        "reading": "りょうほう",
        "meaning": "양쪽"
      },
      {
        "type": "o",
        "key": "りょう",
        "word": "両親",
        "reading": "りょうしん",
        "meaning": "부모님"
      },
      {
        "type": "o",
        "key": "りょう",
        "word": "両替",
        "reading": "りょうがえ",
        "meaning": "환전"
      }
    ]
  },
  {
    "char": "式",
    "level": "N3",
    "korean": "법 식",
    "meaning": "형식, 의식, 방식",
    "on": [
      "しき"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "しき",
        "word": "方式",
        "reading": "ほうしき",
        "meaning": "방식"
      },
      {
        "type": "o",
        "key": "しき",
        "word": "式",
        "reading": "しき",
        "meaning": "식, 의식"
      },
      {
        "type": "o",
        "key": "しき",
        "word": "卒業式",
        "reading": "そつぎょうしき",
        "meaning": "졸업식"
      }
    ]
  },
  {
    "char": "果",
    "level": "N3",
    "korean": "실과 과",
    "meaning": "결과, 열매, 이루다",
    "on": [
      "か"
    ],
    "kun": [
      "は.たす",
      "は.てる",
      "は.て"
    ],
    "examples": [
      {
        "type": "o",
        "key": "か",
        "word": "結果",
        "reading": "けっか",
        "meaning": "결과"
      },
      {
        "type": "o",
        "key": "か",
        "word": "効果",
        "reading": "こうか",
        "meaning": "효과"
      },
      {
        "type": "k",
        "key": "は",
        "word": "果たす",
        "reading": "はたす",
        "meaning": "완수하다"
      },
      {
        "type": "k",
        "key": "は",
        "word": "果てる",
        "reading": "はてる",
        "meaning": "끝나다"
      },
      {
        "type": "k",
        "key": "は",
        "word": "果て",
        "reading": "はて",
        "meaning": "끝, 마지막, 결과"
      }
    ]
  },
  {
    "char": "容",
    "level": "N3",
    "korean": "얼굴 용",
    "meaning": "내용, 모양, 받아들임",
    "on": [
      "よう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "よう",
        "word": "内容",
        "reading": "ないよう",
        "meaning": "내용"
      },
      {
        "type": "o",
        "key": "よう",
        "word": "容易",
        "reading": "ようい",
        "meaning": "쉬움"
      },
      {
        "type": "o",
        "key": "よう",
        "word": "容器",
        "reading": "ようき",
        "meaning": "용기"
      }
    ]
  },
  {
    "char": "必",
    "level": "N3",
    "korean": "반드시 필",
    "meaning": "반드시, 필요",
    "on": [
      "ひつ"
    ],
    "kun": [
      "かなら.ず"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ひつ",
        "word": "必要",
        "reading": "ひつよう",
        "meaning": "필요"
      },
      {
        "type": "o",
        "key": "ひつ",
        "word": "必死",
        "reading": "ひっし",
        "meaning": "필사적임"
      },
      {
        "type": "k",
        "key": "かなら",
        "word": "必ず",
        "reading": "かならず",
        "meaning": "반드시"
      }
    ]
  },
  {
    "char": "演",
    "level": "N3",
    "korean": "펼 연",
    "meaning": "공연, 연기, 연설",
    "on": [
      "えん"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "えん",
        "word": "演技",
        "reading": "えんぎ",
        "meaning": "연기"
      },
      {
        "type": "o",
        "key": "えん",
        "word": "演奏",
        "reading": "えんそう",
        "meaning": "연주"
      },
      {
        "type": "o",
        "key": "えん",
        "word": "講演",
        "reading": "こうえん",
        "meaning": "강연"
      }
    ]
  },
  {
    "char": "歳",
    "level": "N3",
    "korean": "해 세",
    "meaning": "나이, 해",
    "on": [
      "さい",
      "せい"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "さい",
        "word": "歳",
        "reading": "さい",
        "meaning": "살, 나이"
      },
      {
        "type": "o",
        "key": "さい",
        "word": "万歳",
        "reading": "ばんざい",
        "meaning": "만세"
      },
      {
        "type": "o",
        "key": "さい",
        "word": "歳末",
        "reading": "さいまつ",
        "meaning": "연말"
      },
      {
        "type": "o",
        "key": "せい",
        "word": "歳暮",
        "reading": "せいぼ",
        "meaning": "연말, 연말 선물"
      }
    ]
  },
  {
    "char": "争",
    "level": "N3",
    "korean": "다툴 쟁",
    "meaning": "다투다, 경쟁하다",
    "on": [
      "そう"
    ],
    "kun": [
      "あらそ.う"
    ],
    "examples": [
      {
        "type": "o",
        "key": "そう",
        "word": "戦争",
        "reading": "せんそう",
        "meaning": "전쟁"
      },
      {
        "type": "o",
        "key": "そう",
        "word": "競争",
        "reading": "きょうそう",
        "meaning": "경쟁"
      },
      {
        "type": "k",
        "key": "あらそ",
        "word": "争う",
        "reading": "あらそう",
        "meaning": "다투다"
      }
    ]
  },
  {
    "char": "談",
    "level": "N3",
    "korean": "말씀 담",
    "meaning": "이야기, 대화",
    "on": [
      "だん"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "だん",
        "word": "相談",
        "reading": "そうだん",
        "meaning": "상담"
      },
      {
        "type": "o",
        "key": "だん",
        "word": "会談",
        "reading": "かいだん",
        "meaning": "회담"
      },
      {
        "type": "o",
        "key": "だん",
        "word": "冗談",
        "reading": "じょうだん",
        "meaning": "농담"
      }
    ]
  },
  {
    "char": "能",
    "level": "N3",
    "korean": "능할 능",
    "meaning": "능력, 재능",
    "on": [
      "のう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "のう",
        "word": "能力",
        "reading": "のうりょく",
        "meaning": "능력"
      },
      {
        "type": "o",
        "key": "のう",
        "word": "可能",
        "reading": "かのう",
        "meaning": "가능"
      },
      {
        "type": "o",
        "key": "のう",
        "word": "才能",
        "reading": "さいのう",
        "meaning": "재능"
      }
    ]
  },
  {
    "char": "位",
    "level": "N3",
    "korean": "자리 위",
    "meaning": "자리, 지위, 정도",
    "on": [
      "い"
    ],
    "kun": [
      "くらい"
    ],
    "examples": [
      {
        "type": "o",
        "key": "い",
        "word": "位置",
        "reading": "いち",
        "meaning": "위치"
      },
      {
        "type": "o",
        "key": "い",
        "word": "地位",
        "reading": "ちい",
        "meaning": "지위"
      },
      {
        "type": "k",
        "key": "くらい",
        "word": "位",
        "reading": "くらい",
        "meaning": "지위, 정도"
      }
    ]
  },
  {
    "char": "置",
    "level": "N3",
    "korean": "둘 치",
    "meaning": "두다, 설치하다",
    "on": [
      "ち"
    ],
    "kun": [
      "お.く"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ち",
        "word": "位置",
        "reading": "いち",
        "meaning": "위치"
      },
      {
        "type": "o",
        "key": "ち",
        "word": "設置",
        "reading": "せっち",
        "meaning": "설치"
      },
      {
        "type": "k",
        "key": "お",
        "word": "置く",
        "reading": "おく",
        "meaning": "놓다"
      }
    ]
  },
  {
    "char": "流",
    "level": "N3",
    "korean": "흐를 류",
    "meaning": "흐르다, 흐름, 유파",
    "on": [
      "りゅう",
      "る"
    ],
    "kun": [
      "なが.れる",
      "なが.す"
    ],
    "examples": [
      {
        "type": "o",
        "key": "りゅう",
        "word": "流行",
        "reading": "りゅうこう",
        "meaning": "유행"
      },
      {
        "type": "o",
        "key": "りゅう",
        "word": "交流",
        "reading": "こうりゅう",
        "meaning": "교류"
      },
      {
        "type": "o",
        "key": "る",
        "word": "流布",
        "reading": "るふ",
        "meaning": "널리 퍼짐"
      },
      {
        "type": "k",
        "key": "なが",
        "word": "流れる",
        "reading": "ながれる",
        "meaning": "흐르다"
      },
      {
        "type": "k",
        "key": "なが",
        "word": "流す",
        "reading": "ながす",
        "meaning": "흘려보내다"
      }
    ]
  },
  {
    "char": "格",
    "level": "N3",
    "korean": "격식 격",
    "meaning": "격식, 자격, 지위",
    "on": [
      "かく",
      "こう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "かく",
        "word": "性格",
        "reading": "せいかく",
        "meaning": "성격"
      },
      {
        "type": "o",
        "key": "かく",
        "word": "資格",
        "reading": "しかく",
        "meaning": "자격"
      },
      {
        "type": "o",
        "key": "かく",
        "word": "合格",
        "reading": "ごうかく",
        "meaning": "합격"
      },
      {
        "type": "o",
        "key": "こう",
        "word": "格子",
        "reading": "こうし",
        "meaning": "격자"
      }
    ]
  },
  {
    "char": "疑",
    "level": "N3",
    "korean": "의심할 의",
    "meaning": "의심하다",
    "on": [
      "ぎ"
    ],
    "kun": [
      "うたが.う"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ぎ",
        "word": "疑問",
        "reading": "ぎもん",
        "meaning": "의문"
      },
      {
        "type": "o",
        "key": "ぎ",
        "word": "疑惑",
        "reading": "ぎわく",
        "meaning": "의혹"
      },
      {
        "type": "k",
        "key": "うたが",
        "word": "疑う",
        "reading": "うたがう",
        "meaning": "의심하다"
      }
    ]
  },
  {
    "char": "過",
    "level": "N3",
    "korean": "지날 과",
    "meaning": "지나다, 지나치다, 잘못",
    "on": [
      "か"
    ],
    "kun": [
      "す.ぎる",
      "す.ごす",
      "あやま.つ",
      "あやま.ち"
    ],
    "examples": [
      {
        "type": "o",
        "key": "か",
        "word": "過去",
        "reading": "かこ",
        "meaning": "과거"
      },
      {
        "type": "o",
        "key": "か",
        "word": "通過",
        "reading": "つうか",
        "meaning": "통과"
      },
      {
        "type": "k",
        "key": "す",
        "word": "過ぎる",
        "reading": "すぎる",
        "meaning": "지나다, 지나치다"
      },
      {
        "type": "k",
        "key": "す",
        "word": "過ごす",
        "reading": "すごす",
        "meaning": "보내다"
      },
      {
        "type": "k",
        "key": "あやま",
        "word": "過ち",
        "reading": "あやまち",
        "meaning": "잘못"
      },
      {
        "type": "k",
        "key": "あやま",
        "word": "過つ",
        "reading": "あやまつ",
        "meaning": "잘못을 저지르다, 실수하다(문어적)"
      }
    ]
  },
  {
    "char": "局",
    "level": "N3",
    "korean": "판 국",
    "meaning": "국, 기관, 국면",
    "on": [
      "きょく"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "きょく",
        "word": "郵便局",
        "reading": "ゆうびんきょく",
        "meaning": "우체국"
      },
      {
        "type": "o",
        "key": "きょく",
        "word": "薬局",
        "reading": "やっきょく",
        "meaning": "약국"
      },
      {
        "type": "o",
        "key": "きょく",
        "word": "結局",
        "reading": "けっきょく",
        "meaning": "결국"
      }
    ]
  },
  {
    "char": "放",
    "level": "N3",
    "korean": "놓을 방",
    "meaning": "놓다, 풀어주다, 내보내다",
    "on": [
      "ほう"
    ],
    "kun": [
      "はな.す",
      "はな.つ",
      "はな.れる",
      "ほう.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ほう",
        "word": "放送",
        "reading": "ほうそう",
        "meaning": "방송"
      },
      {
        "type": "o",
        "key": "ほう",
        "word": "解放",
        "reading": "かいほう",
        "meaning": "해방"
      },
      {
        "type": "k",
        "key": "はな",
        "word": "放す",
        "reading": "はなす",
        "meaning": "놓아주다"
      },
      {
        "type": "k",
        "key": "はな",
        "word": "放つ",
        "reading": "はなつ",
        "meaning": "쏘다, 내보내다"
      },
      {
        "type": "k",
        "key": "ほう",
        "word": "放る",
        "reading": "ほうる",
        "meaning": "내버리다"
      },
      {
        "type": "k",
        "key": "はな",
        "word": "放れる",
        "reading": "はなれる",
        "meaning": "풀려나다, 매인 곳에서 벗어나다"
      }
    ]
  },
  {
    "char": "常",
    "level": "N3",
    "korean": "항상 상",
    "meaning": "항상, 평상시",
    "on": [
      "じょう"
    ],
    "kun": [
      "つね",
      "とこ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "じょう",
        "word": "日常",
        "reading": "にちじょう",
        "meaning": "일상"
      },
      {
        "type": "o",
        "key": "じょう",
        "word": "通常",
        "reading": "つうじょう",
        "meaning": "통상"
      },
      {
        "type": "k",
        "key": "つね",
        "word": "常に",
        "reading": "つねに",
        "meaning": "항상"
      },
      {
        "type": "k",
        "key": "とこ",
        "word": "常夏",
        "reading": "とこなつ",
        "meaning": "늘 여름인 기후"
      }
    ]
  },
  {
    "char": "状",
    "level": "N3",
    "korean": "형상 상",
    "meaning": "상태, 모양, 문서",
    "on": [
      "じょう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "じょう",
        "word": "状態",
        "reading": "じょうたい",
        "meaning": "상태"
      },
      {
        "type": "o",
        "key": "じょう",
        "word": "状況",
        "reading": "じょうきょう",
        "meaning": "상황"
      },
      {
        "type": "o",
        "key": "じょう",
        "word": "症状",
        "reading": "しょうじょう",
        "meaning": "증상"
      }
    ]
  },
  {
    "char": "球",
    "level": "N3",
    "korean": "공 구",
    "meaning": "공, 구체",
    "on": [
      "きゅう"
    ],
    "kun": [
      "たま"
    ],
    "examples": [
      {
        "type": "o",
        "key": "きゅう",
        "word": "野球",
        "reading": "やきゅう",
        "meaning": "야구"
      },
      {
        "type": "o",
        "key": "きゅう",
        "word": "地球",
        "reading": "ちきゅう",
        "meaning": "지구"
      },
      {
        "type": "k",
        "key": "たま",
        "word": "球",
        "reading": "たま",
        "meaning": "공"
      }
    ]
  },
  {
    "char": "職",
    "level": "N3",
    "korean": "직분 직",
    "meaning": "직업, 직무",
    "on": [
      "しょく"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "しょく",
        "word": "職業",
        "reading": "しょくぎょう",
        "meaning": "직업"
      },
      {
        "type": "o",
        "key": "しょく",
        "word": "就職",
        "reading": "しゅうしょく",
        "meaning": "취직"
      },
      {
        "type": "o",
        "key": "しょく",
        "word": "職場",
        "reading": "しょくば",
        "meaning": "직장"
      }
    ]
  },
  {
    "char": "与",
    "level": "N3",
    "korean": "줄 여",
    "meaning": "주다, 부여하다",
    "on": [
      "よ"
    ],
    "kun": [
      "あた.える"
    ],
    "examples": [
      {
        "type": "o",
        "key": "よ",
        "word": "給与",
        "reading": "きゅうよ",
        "meaning": "급여"
      },
      {
        "type": "o",
        "key": "よ",
        "word": "関与",
        "reading": "かんよ",
        "meaning": "관여"
      },
      {
        "type": "k",
        "key": "あた",
        "word": "与える",
        "reading": "あたえる",
        "meaning": "주다"
      }
    ]
  },
  {
    "char": "供",
    "level": "N3",
    "korean": "이바지할 공",
    "meaning": "제공하다, 함께하다",
    "on": [
      "きょう",
      "く"
    ],
    "kun": [
      "そな.える",
      "とも"
    ],
    "examples": [
      {
        "type": "o",
        "key": "きょう",
        "word": "提供",
        "reading": "ていきょう",
        "meaning": "제공"
      },
      {
        "type": "o",
        "key": "きょう",
        "word": "供給",
        "reading": "きょうきゅう",
        "meaning": "공급"
      },
      {
        "type": "o",
        "key": "く",
        "word": "供養",
        "reading": "くよう",
        "meaning": "공양, 추모"
      },
      {
        "type": "k",
        "key": "そな",
        "word": "供える",
        "reading": "そなえる",
        "meaning": "바치다"
      },
      {
        "type": "k",
        "key": "とも",
        "word": "供",
        "reading": "とも",
        "meaning": "동행하는 사람"
      }
    ]
  },
  {
    "char": "役",
    "level": "N3",
    "korean": "부릴 역",
    "meaning": "역할, 직무",
    "on": [
      "やく",
      "えき"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "やく",
        "word": "役割",
        "reading": "やくわり",
        "meaning": "역할"
      },
      {
        "type": "o",
        "key": "やく",
        "word": "役所",
        "reading": "やくしょ",
        "meaning": "관공서"
      },
      {
        "type": "o",
        "key": "えき",
        "word": "兵役",
        "reading": "へいえき",
        "meaning": "병역"
      }
    ]
  },
  {
    "char": "構",
    "level": "N3",
    "korean": "얽을 구",
    "meaning": "구성하다, 신경 쓰다",
    "on": [
      "こう"
    ],
    "kun": [
      "かま.える",
      "かま.う"
    ],
    "examples": [
      {
        "type": "o",
        "key": "こう",
        "word": "構造",
        "reading": "こうぞう",
        "meaning": "구조"
      },
      {
        "type": "o",
        "key": "こう",
        "word": "結構",
        "reading": "けっこう",
        "meaning": "상당히, 괜찮음"
      },
      {
        "type": "k",
        "key": "かま",
        "word": "構える",
        "reading": "かまえる",
        "meaning": "자세를 취하다"
      },
      {
        "type": "k",
        "key": "かま",
        "word": "構う",
        "reading": "かまう",
        "meaning": "상관하다"
      }
    ]
  },
  {
    "char": "割",
    "level": "N3",
    "korean": "벨 할",
    "meaning": "나누다, 비율, 깨지다",
    "on": [
      "かつ"
    ],
    "kun": [
      "わ.る",
      "わり",
      "わ.れる",
      "さ.く"
    ],
    "examples": [
      {
        "type": "o",
        "key": "かつ",
        "word": "分割",
        "reading": "ぶんかつ",
        "meaning": "분할"
      },
      {
        "type": "k",
        "key": "わ",
        "word": "割る",
        "reading": "わる",
        "meaning": "나누다, 깨다"
      },
      {
        "type": "k",
        "key": "わ",
        "word": "割れる",
        "reading": "われる",
        "meaning": "깨지다"
      },
      {
        "type": "k",
        "key": "わり",
        "word": "割合",
        "reading": "わりあい",
        "meaning": "비율"
      },
      {
        "type": "k",
        "key": "さ",
        "word": "割く",
        "reading": "さく",
        "meaning": "시간이나 인력 등을 할애하다"
      }
    ]
  },
  {
    "char": "費",
    "level": "N3",
    "korean": "쓸 비",
    "meaning": "비용, 쓰다",
    "on": [
      "ひ"
    ],
    "kun": [
      "つい.やす",
      "つい.える"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ひ",
        "word": "費用",
        "reading": "ひよう",
        "meaning": "비용"
      },
      {
        "type": "o",
        "key": "ひ",
        "word": "消費",
        "reading": "しょうひ",
        "meaning": "소비"
      },
      {
        "type": "k",
        "key": "つい",
        "word": "費やす",
        "reading": "ついやす",
        "meaning": "소비하다, 들이다"
      },
      {
        "type": "k",
        "key": "つい",
        "word": "費える",
        "reading": "ついえる",
        "meaning": "돈이나 시간 등이 소모되다(드문 표현)"
      }
    ]
  },
  {
    "char": "付",
    "level": "N3",
    "korean": "부칠 부",
    "meaning": "붙이다, 붙다",
    "on": [
      "ふ"
    ],
    "kun": [
      "つ.ける",
      "つ.く"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ふ",
        "word": "付近",
        "reading": "ふきん",
        "meaning": "부근"
      },
      {
        "type": "o",
        "key": "ふ",
        "word": "付属",
        "reading": "ふぞく",
        "meaning": "부속"
      },
      {
        "type": "k",
        "key": "つ",
        "word": "付ける",
        "reading": "つける",
        "meaning": "붙이다"
      },
      {
        "type": "k",
        "key": "つ",
        "word": "付く",
        "reading": "つく",
        "meaning": "붙다"
      }
    ]
  },
  {
    "char": "由",
    "level": "N3",
    "korean": "말미암을 유",
    "meaning": "이유, 유래",
    "on": [
      "ゆ",
      "ゆう",
      "ゆい"
    ],
    "kun": [
      "よし"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ゆう",
        "word": "理由",
        "reading": "りゆう",
        "meaning": "이유"
      },
      {
        "type": "o",
        "key": "ゆう",
        "word": "自由",
        "reading": "じゆう",
        "meaning": "자유"
      },
      {
        "type": "o",
        "key": "ゆい",
        "word": "由緒",
        "reading": "ゆいしょ",
        "meaning": "유서, 유래"
      },
      {
        "type": "o",
        "key": "ゆ",
        "word": "由来",
        "reading": "ゆらい",
        "meaning": "유래"
      },
      {
        "type": "k",
        "key": "よし",
        "word": "由",
        "reading": "よし",
        "meaning": "까닭, 사연"
      }
    ]
  },
  {
    "char": "難",
    "level": "N3",
    "korean": "어려울 난",
    "meaning": "어렵다, 곤란",
    "on": [
      "なん"
    ],
    "kun": [
      "かた.い",
      "むずか.しい"
    ],
    "examples": [
      {
        "type": "o",
        "key": "なん",
        "word": "困難",
        "reading": "こんなん",
        "meaning": "곤란"
      },
      {
        "type": "o",
        "key": "なん",
        "word": "難問",
        "reading": "なんもん",
        "meaning": "난제"
      },
      {
        "type": "k",
        "key": "むずか",
        "word": "難しい",
        "reading": "むずかしい",
        "meaning": "어렵다"
      },
      {
        "type": "k",
        "key": "かた",
        "word": "有り難い",
        "reading": "ありがたい",
        "meaning": "고맙다, 감사하다"
      },
      {
        "type": "k",
        "key": "かた",
        "word": "難い",
        "reading": "かたい",
        "meaning": "하기 어렵다(주로 동사 뒤에 붙는 문어적 표현)"
      }
    ]
  },
  {
    "char": "優",
    "level": "N3",
    "korean": "넉넉할 우",
    "meaning": "우수하다, 상냥하다",
    "on": [
      "ゆう"
    ],
    "kun": [
      "やさ.しい",
      "すぐ.れる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ゆう",
        "word": "優勝",
        "reading": "ゆうしょう",
        "meaning": "우승"
      },
      {
        "type": "o",
        "key": "ゆう",
        "word": "優秀",
        "reading": "ゆうしゅう",
        "meaning": "우수함"
      },
      {
        "type": "k",
        "key": "やさ",
        "word": "優しい",
        "reading": "やさしい",
        "meaning": "상냥하다"
      },
      {
        "type": "k",
        "key": "すぐ",
        "word": "優れる",
        "reading": "すぐれる",
        "meaning": "뛰어나다"
      }
    ]
  },
  {
    "char": "夫",
    "level": "N3",
    "korean": "지아비 부",
    "meaning": "남편, 성인 남자",
    "on": [
      "ふ",
      "ふう"
    ],
    "kun": [
      "おっと"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ふ",
        "word": "夫人",
        "reading": "ふじん",
        "meaning": "부인"
      },
      {
        "type": "o",
        "key": "ふう",
        "word": "夫婦",
        "reading": "ふうふ",
        "meaning": "부부"
      },
      {
        "type": "k",
        "key": "おっと",
        "word": "夫",
        "reading": "おっと",
        "meaning": "남편"
      }
    ]
  },
  {
    "char": "収",
    "level": "N3",
    "korean": "거둘 수",
    "meaning": "거두다, 수입",
    "on": [
      "しゅう"
    ],
    "kun": [
      "おさ.める",
      "おさ.まる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しゅう",
        "word": "収入",
        "reading": "しゅうにゅう",
        "meaning": "수입"
      },
      {
        "type": "o",
        "key": "しゅう",
        "word": "収集",
        "reading": "しゅうしゅう",
        "meaning": "수집"
      },
      {
        "type": "k",
        "key": "おさ",
        "word": "収める",
        "reading": "おさめる",
        "meaning": "거두다"
      },
      {
        "type": "k",
        "key": "おさ",
        "word": "収まる",
        "reading": "おさまる",
        "meaning": "정해진 곳에 들어가다, 수습되다"
      }
    ]
  },
  {
    "char": "断",
    "level": "N3",
    "korean": "끊을 단",
    "meaning": "끊다, 거절하다, 판단하다",
    "on": [
      "だん"
    ],
    "kun": [
      "た.つ",
      "ことわ.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "だん",
        "word": "判断",
        "reading": "はんだん",
        "meaning": "판단"
      },
      {
        "type": "o",
        "key": "だん",
        "word": "断水",
        "reading": "だんすい",
        "meaning": "단수"
      },
      {
        "type": "k",
        "key": "た",
        "word": "断つ",
        "reading": "たつ",
        "meaning": "끊다"
      },
      {
        "type": "k",
        "key": "ことわ",
        "word": "断る",
        "reading": "ことわる",
        "meaning": "거절하다"
      }
    ]
  },
  {
    "char": "石",
    "level": "N3",
    "korean": "돌 석",
    "meaning": "돌",
    "on": [
      "せき",
      "しゃく",
      "こく"
    ],
    "kun": [
      "いし"
    ],
    "examples": [
      {
        "type": "o",
        "key": "せき",
        "word": "石油",
        "reading": "せきゆ",
        "meaning": "석유"
      },
      {
        "type": "o",
        "key": "せき",
        "word": "宝石",
        "reading": "ほうせき",
        "meaning": "보석"
      },
      {
        "type": "k",
        "key": "いし",
        "word": "石",
        "reading": "いし",
        "meaning": "돌"
      },
      {
        "type": "o",
        "key": "しゃく",
        "word": "磁石",
        "reading": "じしゃく",
        "meaning": "자석"
      },
      {
        "type": "o",
        "key": "こく",
        "word": "石高",
        "reading": "こくだか",
        "meaning": "쌀 생산량을 석 단위로 나타낸 수치"
      }
    ]
  },
  {
    "char": "違",
    "level": "N3",
    "korean": "어긋날 위",
    "meaning": "다르다, 어기다",
    "on": [
      "い"
    ],
    "kun": [
      "ちが.う",
      "ちが.える"
    ],
    "examples": [
      {
        "type": "o",
        "key": "い",
        "word": "違反",
        "reading": "いはん",
        "meaning": "위반"
      },
      {
        "type": "o",
        "key": "い",
        "word": "相違",
        "reading": "そうい",
        "meaning": "차이"
      },
      {
        "type": "k",
        "key": "ちが",
        "word": "違う",
        "reading": "ちがう",
        "meaning": "다르다"
      },
      {
        "type": "k",
        "key": "ちが",
        "word": "間違える",
        "reading": "まちがえる",
        "meaning": "틀리다"
      },
      {
        "type": "k",
        "key": "ちが",
        "word": "違える",
        "reading": "ちがえる",
        "meaning": "잘못하다, 약속 등을 어기다"
      }
    ]
  },
  {
    "char": "消",
    "level": "N3",
    "korean": "사라질 소",
    "meaning": "사라지다, 끄다",
    "on": [
      "しょう"
    ],
    "kun": [
      "き.える",
      "け.す"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しょう",
        "word": "消費",
        "reading": "しょうひ",
        "meaning": "소비"
      },
      {
        "type": "o",
        "key": "しょう",
        "word": "消火",
        "reading": "しょうか",
        "meaning": "소화, 불을 끔"
      },
      {
        "type": "k",
        "key": "き",
        "word": "消える",
        "reading": "きえる",
        "meaning": "사라지다"
      },
      {
        "type": "k",
        "key": "け",
        "word": "消す",
        "reading": "けす",
        "meaning": "끄다, 지우다"
      }
    ]
  },
  {
    "char": "神",
    "level": "N3",
    "korean": "귀신 신",
    "meaning": "신, 정신",
    "on": [
      "しん",
      "じん"
    ],
    "kun": [
      "かみ",
      "かん",
      "こう"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しん",
        "word": "神経",
        "reading": "しんけい",
        "meaning": "신경"
      },
      {
        "type": "o",
        "key": "じん",
        "word": "神社",
        "reading": "じんじゃ",
        "meaning": "신사"
      },
      {
        "type": "k",
        "key": "かみ",
        "word": "神",
        "reading": "かみ",
        "meaning": "신"
      },
      {
        "type": "k",
        "key": "かん",
        "word": "神主",
        "reading": "かんぬし",
        "meaning": "신사의 신관"
      },
      {
        "type": "k",
        "key": "こう",
        "word": "神々しい",
        "reading": "こうごうしい",
        "meaning": "신성하다, 거룩하다"
      }
    ]
  },
  {
    "char": "番",
    "level": "N3",
    "korean": "차례 번",
    "meaning": "차례, 번호, 당번",
    "on": [
      "ばん"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "ばん",
        "word": "番号",
        "reading": "ばんごう",
        "meaning": "번호"
      },
      {
        "type": "o",
        "key": "ばん",
        "word": "番組",
        "reading": "ばんぐみ",
        "meaning": "방송 프로그램"
      },
      {
        "type": "o",
        "key": "ばん",
        "word": "一番",
        "reading": "いちばん",
        "meaning": "첫째, 가장"
      }
    ]
  },
  {
    "char": "規",
    "level": "N3",
    "korean": "법 규",
    "meaning": "규칙, 기준",
    "on": [
      "き"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "き",
        "word": "規則",
        "reading": "きそく",
        "meaning": "규칙"
      },
      {
        "type": "o",
        "key": "き",
        "word": "規模",
        "reading": "きぼ",
        "meaning": "규모"
      },
      {
        "type": "o",
        "key": "き",
        "word": "定規",
        "reading": "じょうぎ",
        "meaning": "자, 잣대"
      }
    ]
  },
  {
    "char": "術",
    "level": "N3",
    "korean": "재주 술",
    "meaning": "기술, 방법",
    "on": [
      "じゅつ"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "じゅつ",
        "word": "技術",
        "reading": "ぎじゅつ",
        "meaning": "기술"
      },
      {
        "type": "o",
        "key": "じゅつ",
        "word": "芸術",
        "reading": "げいじゅつ",
        "meaning": "예술"
      },
      {
        "type": "o",
        "key": "じゅつ",
        "word": "手術",
        "reading": "しゅじゅつ",
        "meaning": "수술"
      }
    ]
  },
  {
    "char": "備",
    "level": "N3",
    "korean": "갖출 비",
    "meaning": "준비하다, 갖추다",
    "on": [
      "び"
    ],
    "kun": [
      "そな.える",
      "そな.わる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "び",
        "word": "準備",
        "reading": "じゅんび",
        "meaning": "준비"
      },
      {
        "type": "o",
        "key": "び",
        "word": "設備",
        "reading": "せつび",
        "meaning": "설비"
      },
      {
        "type": "k",
        "key": "そな",
        "word": "備える",
        "reading": "そなえる",
        "meaning": "갖추다, 대비하다"
      },
      {
        "type": "k",
        "key": "そな",
        "word": "備わる",
        "reading": "そなわる",
        "meaning": "갖추어져 있다"
      }
    ]
  },
  {
    "char": "宅",
    "level": "N3",
    "korean": "집 택",
    "meaning": "집, 거처",
    "on": [
      "たく"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "たく",
        "word": "住宅",
        "reading": "じゅうたく",
        "meaning": "주택"
      },
      {
        "type": "o",
        "key": "たく",
        "word": "自宅",
        "reading": "じたく",
        "meaning": "자택"
      },
      {
        "type": "o",
        "key": "たく",
        "word": "帰宅",
        "reading": "きたく",
        "meaning": "귀가"
      }
    ]
  },
  {
    "char": "害",
    "level": "N3",
    "korean": "해칠 해",
    "meaning": "해, 피해",
    "on": [
      "がい"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "がい",
        "word": "被害",
        "reading": "ひがい",
        "meaning": "피해"
      },
      {
        "type": "o",
        "key": "がい",
        "word": "障害",
        "reading": "しょうがい",
        "meaning": "장애"
      },
      {
        "type": "o",
        "key": "がい",
        "word": "害",
        "reading": "がい",
        "meaning": "해"
      }
    ]
  },
  {
    "char": "配",
    "level": "N3",
    "korean": "나눌 배",
    "meaning": "나누다, 배치하다",
    "on": [
      "はい"
    ],
    "kun": [
      "くば.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "はい",
        "word": "心配",
        "reading": "しんぱい",
        "meaning": "걱정"
      },
      {
        "type": "o",
        "key": "はい",
        "word": "配達",
        "reading": "はいたつ",
        "meaning": "배달"
      },
      {
        "type": "o",
        "key": "はい",
        "word": "配置",
        "reading": "はいち",
        "meaning": "배치"
      },
      {
        "type": "k",
        "key": "くば",
        "word": "配る",
        "reading": "くばる",
        "meaning": "나누어 주다"
      }
    ]
  },
  {
    "char": "警",
    "level": "N3",
    "korean": "깨우칠 경",
    "meaning": "경계, 경고",
    "on": [
      "けい"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "けい",
        "word": "警察",
        "reading": "けいさつ",
        "meaning": "경찰"
      },
      {
        "type": "o",
        "key": "けい",
        "word": "警告",
        "reading": "けいこく",
        "meaning": "경고"
      },
      {
        "type": "o",
        "key": "けい",
        "word": "警備",
        "reading": "けいび",
        "meaning": "경비"
      }
    ]
  },
  {
    "char": "育",
    "level": "N3",
    "korean": "기를 육",
    "meaning": "기르다, 자라다",
    "on": [
      "いく"
    ],
    "kun": [
      "そだ.つ",
      "そだ.てる",
      "はぐく.む"
    ],
    "examples": [
      {
        "type": "o",
        "key": "いく",
        "word": "教育",
        "reading": "きょういく",
        "meaning": "교육"
      },
      {
        "type": "o",
        "key": "いく",
        "word": "体育",
        "reading": "たいいく",
        "meaning": "체육"
      },
      {
        "type": "k",
        "key": "そだ",
        "word": "育つ",
        "reading": "そだつ",
        "meaning": "자라다"
      },
      {
        "type": "k",
        "key": "そだ",
        "word": "育てる",
        "reading": "そだてる",
        "meaning": "기르다"
      },
      {
        "type": "k",
        "key": "はぐく",
        "word": "育む",
        "reading": "はぐくむ",
        "meaning": "길러 내다"
      }
    ]
  },
  {
    "char": "席",
    "level": "N3",
    "korean": "자리 석",
    "meaning": "자리, 좌석",
    "on": [
      "せき"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "せき",
        "word": "席",
        "reading": "せき",
        "meaning": "자리"
      },
      {
        "type": "o",
        "key": "せき",
        "word": "出席",
        "reading": "しゅっせき",
        "meaning": "출석"
      },
      {
        "type": "o",
        "key": "せき",
        "word": "欠席",
        "reading": "けっせき",
        "meaning": "결석"
      }
    ]
  },
  {
    "char": "訪",
    "level": "N3",
    "korean": "찾을 방",
    "meaning": "방문하다, 찾아오다",
    "on": [
      "ほう"
    ],
    "kun": [
      "おとず.れる",
      "たず.ねる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ほう",
        "word": "訪問",
        "reading": "ほうもん",
        "meaning": "방문"
      },
      {
        "type": "o",
        "key": "ほう",
        "word": "来訪",
        "reading": "らいほう",
        "meaning": "찾아옴"
      },
      {
        "type": "k",
        "key": "おとず",
        "word": "訪れる",
        "reading": "おとずれる",
        "meaning": "찾아오다"
      },
      {
        "type": "k",
        "key": "たず",
        "word": "訪ねる",
        "reading": "たずねる",
        "meaning": "방문하다"
      }
    ]
  },
  {
    "char": "残",
    "level": "N3",
    "korean": "남을 잔",
    "meaning": "남다, 남기다",
    "on": [
      "ざん"
    ],
    "kun": [
      "のこ.る",
      "のこ.す"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ざん",
        "word": "残念",
        "reading": "ざんねん",
        "meaning": "아쉬움"
      },
      {
        "type": "o",
        "key": "ざん",
        "word": "残業",
        "reading": "ざんぎょう",
        "meaning": "초과 근무"
      },
      {
        "type": "k",
        "key": "のこ",
        "word": "残る",
        "reading": "のこる",
        "meaning": "남다"
      },
      {
        "type": "k",
        "key": "のこ",
        "word": "残す",
        "reading": "のこす",
        "meaning": "남기다"
      }
    ]
  },
  {
    "char": "想",
    "level": "N3",
    "korean": "생각 상",
    "meaning": "생각, 상상",
    "on": [
      "そう",
      "そ"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "そう",
        "word": "想像",
        "reading": "そうぞう",
        "meaning": "상상"
      },
      {
        "type": "o",
        "key": "そう",
        "word": "感想",
        "reading": "かんそう",
        "meaning": "감상"
      },
      {
        "type": "o",
        "key": "そう",
        "word": "予想",
        "reading": "よそう",
        "meaning": "예상"
      },
      {
        "type": "o",
        "key": "そ",
        "word": "愛想",
        "reading": "あいそ",
        "meaning": "붙임성"
      }
    ]
  },
  {
    "char": "念",
    "level": "N3",
    "korean": "생각 념",
    "meaning": "생각, 마음, 염원",
    "on": [
      "ねん"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "ねん",
        "word": "残念",
        "reading": "ざんねん",
        "meaning": "아쉬움"
      },
      {
        "type": "o",
        "key": "ねん",
        "word": "記念",
        "reading": "きねん",
        "meaning": "기념"
      },
      {
        "type": "o",
        "key": "ねん",
        "word": "念",
        "reading": "ねん",
        "meaning": "생각, 마음"
      }
    ]
  },
  {
    "char": "助",
    "level": "N3",
    "korean": "도울 조",
    "meaning": "돕다, 구하다",
    "on": [
      "じょ"
    ],
    "kun": [
      "たす.ける",
      "たす.かる",
      "すけ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "じょ",
        "word": "援助",
        "reading": "えんじょ",
        "meaning": "원조"
      },
      {
        "type": "o",
        "key": "じょ",
        "word": "助手",
        "reading": "じょしゅ",
        "meaning": "조수"
      },
      {
        "type": "k",
        "key": "たす",
        "word": "助ける",
        "reading": "たすける",
        "meaning": "돕다, 구하다"
      },
      {
        "type": "k",
        "key": "たす",
        "word": "助かる",
        "reading": "たすかる",
        "meaning": "구조되다, 도움이 되다"
      },
      {
        "type": "k",
        "key": "すけ",
        "word": "助太刀",
        "reading": "すけだち",
        "meaning": "싸움이나 일을 거드는 것"
      }
    ]
  },
  {
    "char": "労",
    "level": "N3",
    "korean": "수고로울 로",
    "meaning": "수고, 노동",
    "on": [
      "ろう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "ろう",
        "word": "労働",
        "reading": "ろうどう",
        "meaning": "노동"
      },
      {
        "type": "o",
        "key": "ろう",
        "word": "苦労",
        "reading": "くろう",
        "meaning": "고생"
      },
      {
        "type": "o",
        "key": "ろう",
        "word": "疲労",
        "reading": "ひろう",
        "meaning": "피로"
      }
    ]
  },
  {
    "char": "例",
    "level": "N3",
    "korean": "법식 례",
    "meaning": "예, 사례, 관례",
    "on": [
      "れい"
    ],
    "kun": [
      "たと.える"
    ],
    "examples": [
      {
        "type": "o",
        "key": "れい",
        "word": "例",
        "reading": "れい",
        "meaning": "예"
      },
      {
        "type": "o",
        "key": "れい",
        "word": "例外",
        "reading": "れいがい",
        "meaning": "예외"
      },
      {
        "type": "k",
        "key": "たと",
        "word": "例える",
        "reading": "たとえる",
        "meaning": "비유하다"
      },
      {
        "type": "k",
        "key": "たと",
        "word": "例えば",
        "reading": "たとえば",
        "meaning": "예를 들면"
      }
    ]
  },
  {
    "char": "然",
    "level": "N3",
    "korean": "그럴 연",
    "meaning": "그러함, 상태",
    "on": [
      "ぜん",
      "ねん"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "ぜん",
        "word": "自然",
        "reading": "しぜん",
        "meaning": "자연"
      },
      {
        "type": "o",
        "key": "ぜん",
        "word": "当然",
        "reading": "とうぜん",
        "meaning": "당연"
      },
      {
        "type": "o",
        "key": "ねん",
        "word": "天然",
        "reading": "てんねん",
        "meaning": "천연"
      }
    ]
  },
  {
    "char": "限",
    "level": "N3",
    "korean": "한할 한",
    "meaning": "한계, 제한하다",
    "on": [
      "げん"
    ],
    "kun": [
      "かぎ.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "げん",
        "word": "限界",
        "reading": "げんかい",
        "meaning": "한계"
      },
      {
        "type": "o",
        "key": "げん",
        "word": "制限",
        "reading": "せいげん",
        "meaning": "제한"
      },
      {
        "type": "k",
        "key": "かぎ",
        "word": "限る",
        "reading": "かぎる",
        "meaning": "한정하다"
      },
      {
        "type": "k",
        "key": "かぎ",
        "word": "限り",
        "reading": "かぎり",
        "meaning": "한도, 범위"
      }
    ]
  },
  {
    "char": "追",
    "level": "N3",
    "korean": "쫓을 추",
    "meaning": "쫓다, 뒤따르다",
    "on": [
      "つい"
    ],
    "kun": [
      "お.う"
    ],
    "examples": [
      {
        "type": "o",
        "key": "つい",
        "word": "追加",
        "reading": "ついか",
        "meaning": "추가"
      },
      {
        "type": "o",
        "key": "つい",
        "word": "追求",
        "reading": "ついきゅう",
        "meaning": "추구"
      },
      {
        "type": "k",
        "key": "お",
        "word": "追う",
        "reading": "おう",
        "meaning": "쫓다"
      }
    ]
  },
  {
    "char": "商",
    "level": "N3",
    "korean": "장사 상",
    "meaning": "장사, 거래",
    "on": [
      "しょう"
    ],
    "kun": [
      "あきな.う"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しょう",
        "word": "商品",
        "reading": "しょうひん",
        "meaning": "상품"
      },
      {
        "type": "o",
        "key": "しょう",
        "word": "商店",
        "reading": "しょうてん",
        "meaning": "상점"
      },
      {
        "type": "k",
        "key": "あきな",
        "word": "商う",
        "reading": "あきなう",
        "meaning": "장사하다"
      }
    ]
  },
  {
    "char": "葉",
    "level": "N3",
    "korean": "잎 엽",
    "meaning": "잎, 말",
    "on": [
      "よう"
    ],
    "kun": [
      "は"
    ],
    "examples": [
      {
        "type": "o",
        "key": "よう",
        "word": "紅葉",
        "reading": "こうよう",
        "meaning": "단풍"
      },
      {
        "type": "o",
        "key": "よう",
        "word": "落葉",
        "reading": "らくよう",
        "meaning": "낙엽"
      },
      {
        "type": "k",
        "key": "は",
        "word": "葉",
        "reading": "は",
        "meaning": "잎"
      },
      {
        "type": "k",
        "key": "は",
        "word": "言葉",
        "reading": "ことば",
        "meaning": "말"
      }
    ]
  },
  {
    "char": "伝",
    "level": "N3",
    "korean": "전할 전",
    "meaning": "전하다, 전해지다",
    "on": [
      "でん"
    ],
    "kun": [
      "つた.わる",
      "つた.える",
      "つた.う"
    ],
    "examples": [
      {
        "type": "o",
        "key": "でん",
        "word": "伝言",
        "reading": "でんごん",
        "meaning": "전언"
      },
      {
        "type": "o",
        "key": "でん",
        "word": "伝統",
        "reading": "でんとう",
        "meaning": "전통"
      },
      {
        "type": "k",
        "key": "つた",
        "word": "伝える",
        "reading": "つたえる",
        "meaning": "전하다"
      },
      {
        "type": "k",
        "key": "つた",
        "word": "伝わる",
        "reading": "つたわる",
        "meaning": "전해지다"
      },
      {
        "type": "k",
        "key": "つた",
        "word": "伝う",
        "reading": "つたう",
        "meaning": "무엇을 따라 이동하거나 흐르다"
      }
    ]
  },
  {
    "char": "形",
    "level": "N3",
    "korean": "모양 형",
    "meaning": "모양, 형태",
    "on": [
      "けい",
      "ぎょう"
    ],
    "kun": [
      "かた",
      "かたち"
    ],
    "examples": [
      {
        "type": "o",
        "key": "けい",
        "word": "形式",
        "reading": "けいしき",
        "meaning": "형식"
      },
      {
        "type": "o",
        "key": "ぎょう",
        "word": "人形",
        "reading": "にんぎょう",
        "meaning": "인형"
      },
      {
        "type": "k",
        "key": "かた",
        "word": "形見",
        "reading": "かたみ",
        "meaning": "유품"
      },
      {
        "type": "k",
        "key": "かたち",
        "word": "形",
        "reading": "かたち",
        "meaning": "모양"
      }
    ]
  },
  {
    "char": "景",
    "level": "N3",
    "korean": "볕 경",
    "meaning": "경치, 경관",
    "on": [
      "けい"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "けい",
        "word": "風景",
        "reading": "ふうけい",
        "meaning": "풍경"
      },
      {
        "type": "o",
        "key": "けい",
        "word": "景気",
        "reading": "けいき",
        "meaning": "경기"
      }
    ]
  },
  {
    "char": "落",
    "level": "N3",
    "korean": "떨어질 락",
    "meaning": "떨어지다, 떨어뜨리다",
    "on": [
      "らく"
    ],
    "kun": [
      "お.ちる",
      "お.とす"
    ],
    "examples": [
      {
        "type": "o",
        "key": "らく",
        "word": "落第",
        "reading": "らくだい",
        "meaning": "낙제"
      },
      {
        "type": "o",
        "key": "らく",
        "word": "落下",
        "reading": "らっか",
        "meaning": "낙하"
      },
      {
        "type": "k",
        "key": "お",
        "word": "落ちる",
        "reading": "おちる",
        "meaning": "떨어지다"
      },
      {
        "type": "k",
        "key": "お",
        "word": "落とす",
        "reading": "おとす",
        "meaning": "떨어뜨리다"
      }
    ]
  },
  {
    "char": "退",
    "level": "N3",
    "korean": "물러날 퇴",
    "meaning": "물러나다, 그만두다",
    "on": [
      "たい"
    ],
    "kun": [
      "しりぞ.く",
      "しりぞ.ける"
    ],
    "examples": [
      {
        "type": "o",
        "key": "たい",
        "word": "退院",
        "reading": "たいいん",
        "meaning": "퇴원"
      },
      {
        "type": "o",
        "key": "たい",
        "word": "退職",
        "reading": "たいしょく",
        "meaning": "퇴직"
      },
      {
        "type": "k",
        "key": "しりぞ",
        "word": "退く",
        "reading": "しりぞく",
        "meaning": "물러나다"
      },
      {
        "type": "k",
        "key": "しりぞ",
        "word": "退ける",
        "reading": "しりぞける",
        "meaning": "물리치다, 거절하다"
      }
    ]
  },
  {
    "char": "負",
    "level": "N3",
    "korean": "질 부",
    "meaning": "지다, 짊어지다",
    "on": [
      "ふ"
    ],
    "kun": [
      "ま.ける",
      "ま.かす",
      "お.う"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ふ",
        "word": "負担",
        "reading": "ふたん",
        "meaning": "부담"
      },
      {
        "type": "o",
        "key": "ふ",
        "word": "勝負",
        "reading": "しょうぶ",
        "meaning": "승부"
      },
      {
        "type": "k",
        "key": "ま",
        "word": "負ける",
        "reading": "まける",
        "meaning": "지다"
      },
      {
        "type": "k",
        "key": "ま",
        "word": "負かす",
        "reading": "まかす",
        "meaning": "이기다"
      },
      {
        "type": "k",
        "key": "お",
        "word": "負う",
        "reading": "おう",
        "meaning": "짊어지다"
      }
    ]
  },
  {
    "char": "渡",
    "level": "N3",
    "korean": "건널 도",
    "meaning": "건너다, 건네다",
    "on": [
      "と"
    ],
    "kun": [
      "わた.る",
      "わた.す"
    ],
    "examples": [
      {
        "type": "o",
        "key": "と",
        "word": "渡航",
        "reading": "とこう",
        "meaning": "해외로 건너감"
      },
      {
        "type": "k",
        "key": "わた",
        "word": "渡る",
        "reading": "わたる",
        "meaning": "건너다"
      },
      {
        "type": "k",
        "key": "わた",
        "word": "渡す",
        "reading": "わたす",
        "meaning": "건네다"
      }
    ]
  },
  {
    "char": "失",
    "level": "N3",
    "korean": "잃을 실",
    "meaning": "잃다, 잘못하다",
    "on": [
      "しつ"
    ],
    "kun": [
      "うしな.う"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しつ",
        "word": "失敗",
        "reading": "しっぱい",
        "meaning": "실패"
      },
      {
        "type": "o",
        "key": "しつ",
        "word": "失礼",
        "reading": "しつれい",
        "meaning": "실례"
      },
      {
        "type": "k",
        "key": "うしな",
        "word": "失う",
        "reading": "うしなう",
        "meaning": "잃다"
      }
    ]
  },
  {
    "char": "差",
    "level": "N3",
    "korean": "다를 차",
    "meaning": "차이, 내밀다",
    "on": [
      "さ"
    ],
    "kun": [
      "さ.す"
    ],
    "examples": [
      {
        "type": "o",
        "key": "さ",
        "word": "差",
        "reading": "さ",
        "meaning": "차이"
      },
      {
        "type": "o",
        "key": "さ",
        "word": "差別",
        "reading": "さべつ",
        "meaning": "차별"
      },
      {
        "type": "k",
        "key": "さ",
        "word": "差す",
        "reading": "さす",
        "meaning": "내밀다, 햇빛이 비치다"
      }
    ]
  },
  {
    "char": "末",
    "level": "N3",
    "korean": "끝 말",
    "meaning": "끝, 말기",
    "on": [
      "まつ",
      "ばつ"
    ],
    "kun": [
      "すえ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "まつ",
        "word": "週末",
        "reading": "しゅうまつ",
        "meaning": "주말"
      },
      {
        "type": "o",
        "key": "まつ",
        "word": "年末",
        "reading": "ねんまつ",
        "meaning": "연말"
      },
      {
        "type": "k",
        "key": "すえ",
        "word": "末",
        "reading": "すえ",
        "meaning": "끝"
      },
      {
        "type": "o",
        "key": "ばつ",
        "word": "末子",
        "reading": "ばっし",
        "meaning": "막내 자녀"
      }
    ]
  },
  {
    "char": "守",
    "level": "N3",
    "korean": "지킬 수",
    "meaning": "지키다, 보호하다",
    "on": [
      "しゅ",
      "す"
    ],
    "kun": [
      "まも.る",
      "も.り"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しゅ",
        "word": "守備",
        "reading": "しゅび",
        "meaning": "수비"
      },
      {
        "type": "o",
        "key": "す",
        "word": "留守",
        "reading": "るす",
        "meaning": "부재중"
      },
      {
        "type": "k",
        "key": "まも",
        "word": "守る",
        "reading": "まもる",
        "meaning": "지키다"
      },
      {
        "type": "k",
        "key": "も",
        "word": "子守",
        "reading": "こもり",
        "meaning": "아이 돌봄"
      }
    ]
  },
  {
    "char": "若",
    "level": "N3",
    "korean": "젊을 약",
    "meaning": "젊다, 나이가 적다",
    "on": [
      "じゃく",
      "にゃく"
    ],
    "kun": [
      "わか.い"
    ],
    "examples": [
      {
        "type": "o",
        "key": "じゃく",
        "word": "若年",
        "reading": "じゃくねん",
        "meaning": "젊은 나이"
      },
      {
        "type": "o",
        "key": "にゃく",
        "word": "老若",
        "reading": "ろうにゃく",
        "meaning": "늙은이와 젊은이"
      },
      {
        "type": "k",
        "key": "わか",
        "word": "若い",
        "reading": "わかい",
        "meaning": "젊다"
      },
      {
        "type": "k",
        "key": "わか",
        "word": "若者",
        "reading": "わかもの",
        "meaning": "젊은이"
      }
    ]
  },
  {
    "char": "種",
    "level": "N3",
    "korean": "씨 종",
    "meaning": "씨앗, 종류",
    "on": [
      "しゅ"
    ],
    "kun": [
      "たね"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しゅ",
        "word": "種類",
        "reading": "しゅるい",
        "meaning": "종류"
      },
      {
        "type": "o",
        "key": "しゅ",
        "word": "品種",
        "reading": "ひんしゅ",
        "meaning": "품종"
      },
      {
        "type": "k",
        "key": "たね",
        "word": "種",
        "reading": "たね",
        "meaning": "씨앗"
      }
    ]
  },
  {
    "char": "美",
    "level": "N3",
    "korean": "아름다울 미",
    "meaning": "아름답다",
    "on": [
      "び"
    ],
    "kun": [
      "うつく.しい"
    ],
    "examples": [
      {
        "type": "o",
        "key": "び",
        "word": "美術",
        "reading": "びじゅつ",
        "meaning": "미술"
      },
      {
        "type": "o",
        "key": "び",
        "word": "美容",
        "reading": "びよう",
        "meaning": "미용"
      },
      {
        "type": "k",
        "key": "うつく",
        "word": "美しい",
        "reading": "うつくしい",
        "meaning": "아름답다"
      }
    ]
  },
  {
    "char": "命",
    "level": "N3",
    "korean": "목숨 명",
    "meaning": "목숨, 명령",
    "on": [
      "めい",
      "みょう"
    ],
    "kun": [
      "いのち"
    ],
    "examples": [
      {
        "type": "o",
        "key": "めい",
        "word": "生命",
        "reading": "せいめい",
        "meaning": "생명"
      },
      {
        "type": "o",
        "key": "めい",
        "word": "命令",
        "reading": "めいれい",
        "meaning": "명령"
      },
      {
        "type": "o",
        "key": "みょう",
        "word": "寿命",
        "reading": "じゅみょう",
        "meaning": "수명"
      },
      {
        "type": "k",
        "key": "いのち",
        "word": "命",
        "reading": "いのち",
        "meaning": "목숨"
      }
    ]
  },
  {
    "char": "福",
    "level": "N3",
    "korean": "복 복",
    "meaning": "복, 행복",
    "on": [
      "ふく"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "ふく",
        "word": "幸福",
        "reading": "こうふく",
        "meaning": "행복"
      },
      {
        "type": "o",
        "key": "ふく",
        "word": "福祉",
        "reading": "ふくし",
        "meaning": "복지"
      },
      {
        "type": "o",
        "key": "ふく",
        "word": "祝福",
        "reading": "しゅくふく",
        "meaning": "축복"
      }
    ]
  },
  {
    "char": "望",
    "level": "N3",
    "korean": "바랄 망",
    "meaning": "바라다, 희망",
    "on": [
      "ぼう",
      "もう"
    ],
    "kun": [
      "のぞ.む"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ぼう",
        "word": "希望",
        "reading": "きぼう",
        "meaning": "희망"
      },
      {
        "type": "o",
        "key": "ぼう",
        "word": "失望",
        "reading": "しつぼう",
        "meaning": "실망"
      },
      {
        "type": "o",
        "key": "もう",
        "word": "本望",
        "reading": "ほんもう",
        "meaning": "본래 바라던 바"
      },
      {
        "type": "k",
        "key": "のぞ",
        "word": "望む",
        "reading": "のぞむ",
        "meaning": "바라다"
      }
    ]
  },
  {
    "char": "非",
    "level": "N3",
    "korean": "아닐 비",
    "meaning": "아니다, 잘못",
    "on": [
      "ひ"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "ひ",
        "word": "非常",
        "reading": "ひじょう",
        "meaning": "비상, 보통이 아님"
      },
      {
        "type": "o",
        "key": "ひ",
        "word": "非難",
        "reading": "ひなん",
        "meaning": "비난"
      },
      {
        "type": "o",
        "key": "ひ",
        "word": "非公開",
        "reading": "ひこうかい",
        "meaning": "비공개"
      }
    ]
  },
  {
    "char": "観",
    "level": "N3",
    "korean": "볼 관",
    "meaning": "보다, 관점",
    "on": [
      "かん"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "かん",
        "word": "観光",
        "reading": "かんこう",
        "meaning": "관광"
      },
      {
        "type": "o",
        "key": "かん",
        "word": "観察",
        "reading": "かんさつ",
        "meaning": "관찰"
      },
      {
        "type": "o",
        "key": "かん",
        "word": "観客",
        "reading": "かんきゃく",
        "meaning": "관객"
      }
    ]
  },
  {
    "char": "察",
    "level": "N3",
    "korean": "살필 찰",
    "meaning": "살피다, 헤아리다",
    "on": [
      "さつ"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "さつ",
        "word": "警察",
        "reading": "けいさつ",
        "meaning": "경찰"
      },
      {
        "type": "o",
        "key": "さつ",
        "word": "観察",
        "reading": "かんさつ",
        "meaning": "관찰"
      },
      {
        "type": "o",
        "key": "さつ",
        "word": "診察",
        "reading": "しんさつ",
        "meaning": "진찰"
      }
    ]
  },
  {
    "char": "段",
    "level": "N3",
    "korean": "층계 단",
    "meaning": "단계, 층계",
    "on": [
      "だん"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "だん",
        "word": "階段",
        "reading": "かいだん",
        "meaning": "계단"
      },
      {
        "type": "o",
        "key": "だん",
        "word": "手段",
        "reading": "しゅだん",
        "meaning": "수단"
      },
      {
        "type": "o",
        "key": "だん",
        "word": "普段",
        "reading": "ふだん",
        "meaning": "평소"
      }
    ]
  },
  {
    "char": "横",
    "level": "N3",
    "korean": "가로 횡",
    "meaning": "가로, 옆",
    "on": [
      "おう"
    ],
    "kun": [
      "よこ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "おう",
        "word": "横断",
        "reading": "おうだん",
        "meaning": "횡단"
      },
      {
        "type": "o",
        "key": "おう",
        "word": "横行",
        "reading": "おうこう",
        "meaning": "횡행"
      },
      {
        "type": "k",
        "key": "よこ",
        "word": "横",
        "reading": "よこ",
        "meaning": "옆, 가로"
      },
      {
        "type": "k",
        "key": "よこ",
        "word": "横顔",
        "reading": "よこがお",
        "meaning": "옆얼굴"
      }
    ]
  },
  {
    "char": "深",
    "level": "N3",
    "korean": "깊을 심",
    "meaning": "깊다, 깊어지다",
    "on": [
      "しん"
    ],
    "kun": [
      "ふか.い",
      "ふか.まる",
      "ふか.める"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しん",
        "word": "深夜",
        "reading": "しんや",
        "meaning": "심야"
      },
      {
        "type": "o",
        "key": "しん",
        "word": "深刻",
        "reading": "しんこく",
        "meaning": "심각함"
      },
      {
        "type": "k",
        "key": "ふか",
        "word": "深い",
        "reading": "ふかい",
        "meaning": "깊다"
      },
      {
        "type": "k",
        "key": "ふか",
        "word": "深める",
        "reading": "ふかめる",
        "meaning": "깊게 하다"
      },
      {
        "type": "k",
        "key": "ふか",
        "word": "深まる",
        "reading": "ふかまる",
        "meaning": "깊어지다, 심화되다"
      }
    ]
  },
  {
    "char": "申",
    "level": "N3",
    "korean": "펼 신",
    "meaning": "말씀드리다, 신청하다",
    "on": [
      "しん"
    ],
    "kun": [
      "もう.す"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しん",
        "word": "申請",
        "reading": "しんせい",
        "meaning": "신청"
      },
      {
        "type": "o",
        "key": "しん",
        "word": "申告",
        "reading": "しんこく",
        "meaning": "신고"
      },
      {
        "type": "k",
        "key": "もう",
        "word": "申す",
        "reading": "もうす",
        "meaning": "말씀드리다"
      },
      {
        "type": "k",
        "key": "もう",
        "word": "申し込む",
        "reading": "もうしこむ",
        "meaning": "신청하다"
      }
    ]
  },
  {
    "char": "様",
    "level": "N3",
    "korean": "모양 양",
    "meaning": "모양, 상태, 존칭",
    "on": [
      "よう"
    ],
    "kun": [
      "さま"
    ],
    "examples": [
      {
        "type": "o",
        "key": "よう",
        "word": "様子",
        "reading": "ようす",
        "meaning": "모습, 상태"
      },
      {
        "type": "o",
        "key": "よう",
        "word": "同様",
        "reading": "どうよう",
        "meaning": "같음"
      },
      {
        "type": "k",
        "key": "さま",
        "word": "お客様",
        "reading": "おきゃくさま",
        "meaning": "손님"
      }
    ]
  },
  {
    "char": "財",
    "level": "N3",
    "korean": "재물 재",
    "meaning": "재산, 재물",
    "on": [
      "ざい",
      "さい"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "ざい",
        "word": "財産",
        "reading": "ざいさん",
        "meaning": "재산"
      },
      {
        "type": "o",
        "key": "さい",
        "word": "財布",
        "reading": "さいふ",
        "meaning": "지갑"
      },
      {
        "type": "o",
        "key": "ざい",
        "word": "財政",
        "reading": "ざいせい",
        "meaning": "재정"
      }
    ]
  },
  {
    "char": "港",
    "level": "N3",
    "korean": "항구 항",
    "meaning": "항구",
    "on": [
      "こう"
    ],
    "kun": [
      "みなと"
    ],
    "examples": [
      {
        "type": "o",
        "key": "こう",
        "word": "空港",
        "reading": "くうこう",
        "meaning": "공항"
      },
      {
        "type": "o",
        "key": "こう",
        "word": "港湾",
        "reading": "こうわん",
        "meaning": "항만"
      },
      {
        "type": "k",
        "key": "みなと",
        "word": "港",
        "reading": "みなと",
        "meaning": "항구"
      }
    ]
  },
  {
    "char": "識",
    "level": "N3",
    "korean": "알 식",
    "meaning": "지식, 인식",
    "on": [
      "しき"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "しき",
        "word": "知識",
        "reading": "ちしき",
        "meaning": "지식"
      },
      {
        "type": "o",
        "key": "しき",
        "word": "意識",
        "reading": "いしき",
        "meaning": "의식"
      },
      {
        "type": "o",
        "key": "しき",
        "word": "常識",
        "reading": "じょうしき",
        "meaning": "상식"
      }
    ]
  },
  {
    "char": "呼",
    "level": "N3",
    "korean": "부를 호",
    "meaning": "부르다",
    "on": [
      "こ"
    ],
    "kun": [
      "よ.ぶ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "こ",
        "word": "呼吸",
        "reading": "こきゅう",
        "meaning": "호흡"
      },
      {
        "type": "o",
        "key": "こ",
        "word": "呼称",
        "reading": "こしょう",
        "meaning": "호칭"
      },
      {
        "type": "k",
        "key": "よ",
        "word": "呼ぶ",
        "reading": "よぶ",
        "meaning": "부르다"
      }
    ]
  },
  {
    "char": "達",
    "level": "N3",
    "korean": "통달할 달",
    "meaning": "도달하다, 이루다",
    "on": [
      "たつ"
    ],
    "kun": [
      "たち"
    ],
    "examples": [
      {
        "type": "o",
        "key": "たつ",
        "word": "到達",
        "reading": "とうたつ",
        "meaning": "도달"
      },
      {
        "type": "o",
        "key": "たつ",
        "word": "発達",
        "reading": "はったつ",
        "meaning": "발달"
      },
      {
        "type": "o",
        "key": "たつ",
        "word": "配達",
        "reading": "はいたつ",
        "meaning": "배달"
      },
      {
        "type": "k",
        "key": "たち",
        "word": "友達",
        "reading": "ともだち",
        "meaning": "친구"
      }
    ]
  },
  {
    "char": "良",
    "level": "N3",
    "korean": "어질 량(양)",
    "meaning": "좋다, 훌륭하다",
    "on": [
      "りょう"
    ],
    "kun": [
      "よ.い"
    ],
    "examples": [
      {
        "type": "o",
        "key": "りょう",
        "word": "良心",
        "reading": "りょうしん",
        "meaning": "양심"
      },
      {
        "type": "o",
        "key": "りょう",
        "word": "改良",
        "reading": "かいりょう",
        "meaning": "개량"
      },
      {
        "type": "k",
        "key": "よ",
        "word": "良い",
        "reading": "よい",
        "meaning": "좋다"
      },
      {
        "type": "k",
        "key": "よ",
        "word": "仲良し",
        "reading": "なかよし",
        "meaning": "사이가 좋음, 친한 사이"
      }
    ]
  },
  {
    "char": "候",
    "level": "N3",
    "korean": "기후 후",
    "meaning": "기후, 때, 후보",
    "on": [
      "こう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "こう",
        "word": "気候",
        "reading": "きこう",
        "meaning": "기후"
      },
      {
        "type": "o",
        "key": "こう",
        "word": "候補",
        "reading": "こうほ",
        "meaning": "후보"
      },
      {
        "type": "o",
        "key": "こう",
        "word": "天候",
        "reading": "てんこう",
        "meaning": "날씨"
      }
    ]
  },
  {
    "char": "程",
    "level": "N3",
    "korean": "한도 정",
    "meaning": "정도, 과정",
    "on": [
      "てい"
    ],
    "kun": [
      "ほど"
    ],
    "examples": [
      {
        "type": "o",
        "key": "てい",
        "word": "程度",
        "reading": "ていど",
        "meaning": "정도"
      },
      {
        "type": "o",
        "key": "てい",
        "word": "過程",
        "reading": "かてい",
        "meaning": "과정"
      },
      {
        "type": "k",
        "key": "ほど",
        "word": "程",
        "reading": "ほど",
        "meaning": "정도"
      },
      {
        "type": "k",
        "key": "ほど",
        "word": "先程",
        "reading": "さきほど",
        "meaning": "조금 전"
      }
    ]
  },
  {
    "char": "満",
    "level": "N3",
    "korean": "찰 만",
    "meaning": "가득 차다, 채우다",
    "on": [
      "まん"
    ],
    "kun": [
      "み.ちる",
      "み.たす"
    ],
    "examples": [
      {
        "type": "o",
        "key": "まん",
        "word": "満足",
        "reading": "まんぞく",
        "meaning": "만족"
      },
      {
        "type": "o",
        "key": "まん",
        "word": "満員",
        "reading": "まんいん",
        "meaning": "정원이 가득 참, 만원"
      },
      {
        "type": "k",
        "key": "み",
        "word": "満ちる",
        "reading": "みちる",
        "meaning": "가득 차다"
      },
      {
        "type": "k",
        "key": "み",
        "word": "満たす",
        "reading": "みたす",
        "meaning": "채우다"
      }
    ]
  },
  {
    "char": "敗",
    "level": "N3",
    "korean": "패할 패",
    "meaning": "지다, 실패하다",
    "on": [
      "はい"
    ],
    "kun": [
      "やぶ.れる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "はい",
        "word": "失敗",
        "reading": "しっぱい",
        "meaning": "실패"
      },
      {
        "type": "o",
        "key": "はい",
        "word": "敗北",
        "reading": "はいぼく",
        "meaning": "패배"
      },
      {
        "type": "k",
        "key": "やぶ",
        "word": "敗れる",
        "reading": "やぶれる",
        "meaning": "패배하다"
      }
    ]
  },
  {
    "char": "値",
    "level": "N3",
    "korean": "값 치",
    "meaning": "값, 가치",
    "on": [
      "ち"
    ],
    "kun": [
      "ね",
      "あたい"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ち",
        "word": "価値",
        "reading": "かち",
        "meaning": "가치"
      },
      {
        "type": "o",
        "key": "ち",
        "word": "数値",
        "reading": "すうち",
        "meaning": "수치"
      },
      {
        "type": "k",
        "key": "ね",
        "word": "値段",
        "reading": "ねだん",
        "meaning": "가격"
      },
      {
        "type": "k",
        "key": "あたい",
        "word": "値",
        "reading": "あたい",
        "meaning": "값"
      }
    ]
  },
  {
    "char": "突",
    "level": "N3",
    "korean": "찌를 돌",
    "meaning": "찌르다, 갑작스럽다",
    "on": [
      "とつ"
    ],
    "kun": [
      "つ.く"
    ],
    "examples": [
      {
        "type": "o",
        "key": "とつ",
        "word": "突然",
        "reading": "とつぜん",
        "meaning": "갑자기"
      },
      {
        "type": "o",
        "key": "とつ",
        "word": "衝突",
        "reading": "しょうとつ",
        "meaning": "충돌"
      },
      {
        "type": "k",
        "key": "つ",
        "word": "突く",
        "reading": "つく",
        "meaning": "찌르다"
      }
    ]
  },
  {
    "char": "路",
    "level": "N3",
    "korean": "길 로",
    "meaning": "길, 경로",
    "on": [
      "ろ"
    ],
    "kun": [
      "じ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ろ",
        "word": "道路",
        "reading": "どうろ",
        "meaning": "도로"
      },
      {
        "type": "o",
        "key": "ろ",
        "word": "進路",
        "reading": "しんろ",
        "meaning": "진로"
      },
      {
        "type": "k",
        "key": "じ",
        "word": "旅路",
        "reading": "たびじ",
        "meaning": "여행길"
      }
    ]
  },
  {
    "char": "科",
    "level": "N3",
    "korean": "과목 과",
    "meaning": "과목, 분야",
    "on": [
      "か"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "か",
        "word": "科学",
        "reading": "かがく",
        "meaning": "과학"
      },
      {
        "type": "o",
        "key": "か",
        "word": "教科",
        "reading": "きょうか",
        "meaning": "교과"
      },
      {
        "type": "o",
        "key": "か",
        "word": "外科",
        "reading": "げか",
        "meaning": "외과"
      }
    ]
  },
  {
    "char": "積",
    "level": "N3",
    "korean": "쌓을 적",
    "meaning": "쌓다, 쌓이다",
    "on": [
      "せき"
    ],
    "kun": [
      "つ.む",
      "つ.もる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "せき",
        "word": "面積",
        "reading": "めんせき",
        "meaning": "면적"
      },
      {
        "type": "o",
        "key": "せき",
        "word": "積極的",
        "reading": "せっきょくてき",
        "meaning": "적극적"
      },
      {
        "type": "k",
        "key": "つ",
        "word": "積む",
        "reading": "つむ",
        "meaning": "쌓다"
      },
      {
        "type": "k",
        "key": "つ",
        "word": "積もる",
        "reading": "つもる",
        "meaning": "쌓이다"
      }
    ]
  },
  {
    "char": "他",
    "level": "N3",
    "korean": "다를 타",
    "meaning": "다른 것, 다른 사람",
    "on": [
      "た"
    ],
    "kun": [
      "ほか"
    ],
    "examples": [
      {
        "type": "o",
        "key": "た",
        "word": "他人",
        "reading": "たにん",
        "meaning": "타인"
      },
      {
        "type": "o",
        "key": "た",
        "word": "他社",
        "reading": "たしゃ",
        "meaning": "다른 회사"
      },
      {
        "type": "k",
        "key": "ほか",
        "word": "他",
        "reading": "ほか",
        "meaning": "다른 것, 그 밖"
      }
    ]
  },
  {
    "char": "処",
    "level": "N3",
    "korean": "곳 처",
    "meaning": "처리하다, 처분하다",
    "on": [
      "しょ"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "しょ",
        "word": "処理",
        "reading": "しょり",
        "meaning": "처리"
      },
      {
        "type": "o",
        "key": "しょ",
        "word": "処分",
        "reading": "しょぶん",
        "meaning": "처분"
      },
      {
        "type": "o",
        "key": "しょ",
        "word": "対処",
        "reading": "たいしょ",
        "meaning": "대처"
      }
    ]
  },
  {
    "char": "客",
    "level": "N3",
    "korean": "손 객",
    "meaning": "손님, 고객",
    "on": [
      "きゃく",
      "かく"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "きゃく",
        "word": "客",
        "reading": "きゃく",
        "meaning": "손님"
      },
      {
        "type": "o",
        "key": "きゃく",
        "word": "観客",
        "reading": "かんきゃく",
        "meaning": "관객"
      },
      {
        "type": "o",
        "key": "かく",
        "word": "旅客",
        "reading": "りょかく",
        "meaning": "여객"
      }
    ]
  },
  {
    "char": "否",
    "level": "N3",
    "korean": "아닐 부",
    "meaning": "부정하다, 거절",
    "on": [
      "ひ"
    ],
    "kun": [
      "いな"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ひ",
        "word": "否定",
        "reading": "ひてい",
        "meaning": "부정"
      },
      {
        "type": "o",
        "key": "ひ",
        "word": "拒否",
        "reading": "きょひ",
        "meaning": "거부"
      },
      {
        "type": "k",
        "key": "いな",
        "word": "否",
        "reading": "いな",
        "meaning": "아니, 그렇지 않음"
      }
    ]
  },
  {
    "char": "師",
    "level": "N3",
    "korean": "스승 사",
    "meaning": "스승, 전문가",
    "on": [
      "し"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "し",
        "word": "教師",
        "reading": "きょうし",
        "meaning": "교사"
      },
      {
        "type": "o",
        "key": "し",
        "word": "医師",
        "reading": "いし",
        "meaning": "의사"
      },
      {
        "type": "o",
        "key": "し",
        "word": "講師",
        "reading": "こうし",
        "meaning": "강사"
      }
    ]
  },
  {
    "char": "登",
    "level": "N3",
    "korean": "오를 등",
    "meaning": "오르다, 등록하다",
    "on": [
      "とう",
      "と"
    ],
    "kun": [
      "のぼ.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "と",
        "word": "登山",
        "reading": "とざん",
        "meaning": "등산"
      },
      {
        "type": "o",
        "key": "とう",
        "word": "登録",
        "reading": "とうろく",
        "meaning": "등록"
      },
      {
        "type": "k",
        "key": "のぼ",
        "word": "登る",
        "reading": "のぼる",
        "meaning": "오르다"
      }
    ]
  },
  {
    "char": "易",
    "level": "N3",
    "korean": "쉬울 이, 바꿀 역",
    "meaning": "쉽다, 바꾸다",
    "on": [
      "えき",
      "い"
    ],
    "kun": [
      "やさ.しい"
    ],
    "examples": [
      {
        "type": "o",
        "key": "えき",
        "word": "貿易",
        "reading": "ぼうえき",
        "meaning": "무역"
      },
      {
        "type": "o",
        "key": "い",
        "word": "容易",
        "reading": "ようい",
        "meaning": "쉬움"
      },
      {
        "type": "k",
        "key": "やさ",
        "word": "易しい",
        "reading": "やさしい",
        "meaning": "쉽다"
      }
    ]
  },
  {
    "char": "存",
    "level": "N3",
    "korean": "있을 존",
    "meaning": "존재하다, 알다",
    "on": [
      "そん",
      "ぞん"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "そん",
        "word": "存在",
        "reading": "そんざい",
        "meaning": "존재"
      },
      {
        "type": "o",
        "key": "ぞん",
        "word": "保存",
        "reading": "ほぞん",
        "meaning": "보존"
      },
      {
        "type": "o",
        "key": "ぞん",
        "word": "存じる",
        "reading": "ぞんじる",
        "meaning": "알다, 생각하다의 겸양어"
      }
    ]
  },
  {
    "char": "飛",
    "level": "N3",
    "korean": "날 비",
    "meaning": "날다, 날리다",
    "on": [
      "ひ"
    ],
    "kun": [
      "と.ぶ",
      "と.ばす"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ひ",
        "word": "飛行機",
        "reading": "ひこうき",
        "meaning": "비행기"
      },
      {
        "type": "o",
        "key": "ひ",
        "word": "飛行",
        "reading": "ひこう",
        "meaning": "비행"
      },
      {
        "type": "k",
        "key": "と",
        "word": "飛ぶ",
        "reading": "とぶ",
        "meaning": "날다"
      },
      {
        "type": "k",
        "key": "と",
        "word": "飛ばす",
        "reading": "とばす",
        "meaning": "날리다"
      }
    ]
  },
  {
    "char": "殺",
    "level": "N3",
    "korean": "죽일 살",
    "meaning": "죽이다",
    "on": [
      "さつ",
      "さい",
      "せつ"
    ],
    "kun": [
      "ころ.す"
    ],
    "examples": [
      {
        "type": "o",
        "key": "さつ",
        "word": "殺人",
        "reading": "さつじん",
        "meaning": "살인"
      },
      {
        "type": "o",
        "key": "さい",
        "word": "相殺",
        "reading": "そうさい",
        "meaning": "상쇄"
      },
      {
        "type": "k",
        "key": "ころ",
        "word": "殺す",
        "reading": "ころす",
        "meaning": "죽이다"
      },
      {
        "type": "o",
        "key": "せつ",
        "word": "殺生",
        "reading": "せっしょう",
        "meaning": "생명을 죽임"
      }
    ]
  },
  {
    "char": "号",
    "level": "N3",
    "korean": "부르짖을 호",
    "meaning": "번호, 호칭",
    "on": [
      "ごう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "ごう",
        "word": "番号",
        "reading": "ばんごう",
        "meaning": "번호"
      },
      {
        "type": "o",
        "key": "ごう",
        "word": "信号",
        "reading": "しんごう",
        "meaning": "신호"
      },
      {
        "type": "o",
        "key": "ごう",
        "word": "記号",
        "reading": "きごう",
        "meaning": "기호"
      }
    ]
  },
  {
    "char": "単",
    "level": "N3",
    "korean": "홑 단",
    "meaning": "하나, 단순하다",
    "on": [
      "たん"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "たん",
        "word": "単語",
        "reading": "たんご",
        "meaning": "단어"
      },
      {
        "type": "o",
        "key": "たん",
        "word": "簡単",
        "reading": "かんたん",
        "meaning": "간단함"
      },
      {
        "type": "o",
        "key": "たん",
        "word": "単位",
        "reading": "たんい",
        "meaning": "단위"
      }
    ]
  },
  {
    "char": "座",
    "level": "N3",
    "korean": "자리 좌",
    "meaning": "자리, 앉다",
    "on": [
      "ざ"
    ],
    "kun": [
      "すわ.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ざ",
        "word": "座席",
        "reading": "ざせき",
        "meaning": "좌석"
      },
      {
        "type": "o",
        "key": "ざ",
        "word": "講座",
        "reading": "こうざ",
        "meaning": "강좌"
      },
      {
        "type": "k",
        "key": "すわ",
        "word": "座る",
        "reading": "すわる",
        "meaning": "앉다"
      }
    ]
  },
  {
    "char": "破",
    "level": "N3",
    "korean": "깨뜨릴 파",
    "meaning": "깨뜨리다, 찢다",
    "on": [
      "は"
    ],
    "kun": [
      "やぶ.る",
      "やぶ.れる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "は",
        "word": "破壊",
        "reading": "はかい",
        "meaning": "파괴"
      },
      {
        "type": "o",
        "key": "は",
        "word": "破産",
        "reading": "はさん",
        "meaning": "파산"
      },
      {
        "type": "k",
        "key": "やぶ",
        "word": "破る",
        "reading": "やぶる",
        "meaning": "찢다, 어기다"
      },
      {
        "type": "k",
        "key": "やぶ",
        "word": "破れる",
        "reading": "やぶれる",
        "meaning": "찢어지다"
      }
    ]
  },
  {
    "char": "除",
    "level": "N3",
    "korean": "덜 제",
    "meaning": "제거하다, 제외하다",
    "on": [
      "じょ",
      "じ"
    ],
    "kun": [
      "のぞ.く"
    ],
    "examples": [
      {
        "type": "o",
        "key": "じょ",
        "word": "除去",
        "reading": "じょきょ",
        "meaning": "제거"
      },
      {
        "type": "o",
        "key": "じ",
        "word": "掃除",
        "reading": "そうじ",
        "meaning": "청소"
      },
      {
        "type": "k",
        "key": "のぞ",
        "word": "除く",
        "reading": "のぞく",
        "meaning": "제외하다"
      }
    ]
  },
  {
    "char": "完",
    "level": "N3",
    "korean": "완전할 완",
    "meaning": "완성, 완료",
    "on": [
      "かん"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "かん",
        "word": "完成",
        "reading": "かんせい",
        "meaning": "완성"
      },
      {
        "type": "o",
        "key": "かん",
        "word": "完全",
        "reading": "かんぜん",
        "meaning": "완전"
      },
      {
        "type": "o",
        "key": "かん",
        "word": "完了",
        "reading": "かんりょう",
        "meaning": "완료"
      }
    ]
  },
  {
    "char": "降",
    "level": "N3",
    "korean": "내릴 강, 항복할 항",
    "meaning": "내리다, 내려오다",
    "on": [
      "こう"
    ],
    "kun": [
      "お.りる",
      "お.ろす",
      "ふ.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "こう",
        "word": "以降",
        "reading": "いこう",
        "meaning": "이후"
      },
      {
        "type": "o",
        "key": "こう",
        "word": "下降",
        "reading": "かこう",
        "meaning": "하강"
      },
      {
        "type": "k",
        "key": "お",
        "word": "降りる",
        "reading": "おりる",
        "meaning": "내리다"
      },
      {
        "type": "k",
        "key": "ふ",
        "word": "降る",
        "reading": "ふる",
        "meaning": "비나 눈이 내리다"
      },
      {
        "type": "k",
        "key": "お",
        "word": "降ろす",
        "reading": "おろす",
        "meaning": "차량 등에서 내리게 하다"
      }
    ]
  },
  {
    "char": "責",
    "level": "N3",
    "korean": "꾸짖을 책",
    "meaning": "책임, 꾸짖다",
    "on": [
      "せき"
    ],
    "kun": [
      "せ.める"
    ],
    "examples": [
      {
        "type": "o",
        "key": "せき",
        "word": "責任",
        "reading": "せきにん",
        "meaning": "책임"
      },
      {
        "type": "o",
        "key": "せき",
        "word": "責務",
        "reading": "せきむ",
        "meaning": "책무"
      },
      {
        "type": "k",
        "key": "せ",
        "word": "責める",
        "reading": "せめる",
        "meaning": "책망하다"
      }
    ]
  },
  {
    "char": "捕",
    "level": "N3",
    "korean": "잡을 포",
    "meaning": "잡다, 붙잡다",
    "on": [
      "ほ"
    ],
    "kun": [
      "と.らえる",
      "と.らわれる",
      "と.る",
      "つか.まえる",
      "つか.まる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ほ",
        "word": "逮捕",
        "reading": "たいほ",
        "meaning": "체포"
      },
      {
        "type": "o",
        "key": "ほ",
        "word": "捕獲",
        "reading": "ほかく",
        "meaning": "포획"
      },
      {
        "type": "k",
        "key": "と",
        "word": "捕る",
        "reading": "とる",
        "meaning": "잡다"
      },
      {
        "type": "k",
        "key": "つか",
        "word": "捕まえる",
        "reading": "つかまえる",
        "meaning": "붙잡다"
      },
      {
        "type": "k",
        "key": "と",
        "word": "捕らえる",
        "reading": "とらえる",
        "meaning": "붙잡다, 포획하다"
      },
      {
        "type": "k",
        "key": "と",
        "word": "捕らわれる",
        "reading": "とらわれる",
        "meaning": "붙잡히다, 포로가 되다"
      },
      {
        "type": "k",
        "key": "つか",
        "word": "捕まる",
        "reading": "つかまる",
        "meaning": "붙잡히다, 체포되다"
      }
    ]
  },
  {
    "char": "危",
    "level": "N3",
    "korean": "위태할 위",
    "meaning": "위험하다, 위태롭다",
    "on": [
      "き"
    ],
    "kun": [
      "あぶ.ない",
      "あや.うい",
      "あや.ぶむ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "き",
        "word": "危険",
        "reading": "きけん",
        "meaning": "위험"
      },
      {
        "type": "o",
        "key": "き",
        "word": "危機",
        "reading": "きき",
        "meaning": "위기"
      },
      {
        "type": "k",
        "key": "あぶ",
        "word": "危ない",
        "reading": "あぶない",
        "meaning": "위험하다"
      },
      {
        "type": "k",
        "key": "あや",
        "word": "危うい",
        "reading": "あやうい",
        "meaning": "위태롭다"
      },
      {
        "type": "k",
        "key": "あや",
        "word": "危ぶむ",
        "reading": "あやぶむ",
        "meaning": "위태로울까 걱정하다, 의심하다"
      }
    ]
  },
  {
    "char": "給",
    "level": "N3",
    "korean": "줄 급",
    "meaning": "공급하다, 급여",
    "on": [
      "きゅう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "きゅう",
        "word": "給料",
        "reading": "きゅうりょう",
        "meaning": "급료"
      },
      {
        "type": "o",
        "key": "きゅう",
        "word": "供給",
        "reading": "きょうきゅう",
        "meaning": "공급"
      },
      {
        "type": "o",
        "key": "きゅう",
        "word": "給与",
        "reading": "きゅうよ",
        "meaning": "급여"
      }
    ]
  },
  {
    "char": "苦",
    "level": "N3",
    "korean": "쓸 고",
    "meaning": "쓰다, 괴롭다",
    "on": [
      "く"
    ],
    "kun": [
      "くる.しい",
      "くる.しむ",
      "くる.しめる",
      "にが.い",
      "にが.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "く",
        "word": "苦労",
        "reading": "くろう",
        "meaning": "고생"
      },
      {
        "type": "k",
        "key": "にが",
        "word": "苦手",
        "reading": "にがて",
        "meaning": "잘하지 못하는 것, 꺼리는 대상"
      },
      {
        "type": "k",
        "key": "くる",
        "word": "苦しい",
        "reading": "くるしい",
        "meaning": "괴롭다"
      },
      {
        "type": "k",
        "key": "にが",
        "word": "苦い",
        "reading": "にがい",
        "meaning": "쓰다"
      },
      {
        "type": "k",
        "key": "くる",
        "word": "苦しむ",
        "reading": "くるしむ",
        "meaning": "괴로워하다, 고통받다"
      },
      {
        "type": "k",
        "key": "くる",
        "word": "苦しめる",
        "reading": "くるしめる",
        "meaning": "괴롭히다, 고통을 주다"
      },
      {
        "type": "k",
        "key": "にが",
        "word": "苦る",
        "reading": "にがる",
        "meaning": "불쾌해하다, 못마땅해하다(드문 표현)"
      }
    ]
  },
  {
    "char": "迎",
    "level": "N3",
    "korean": "맞을 영",
    "meaning": "맞이하다",
    "on": [
      "げい"
    ],
    "kun": [
      "むか.える"
    ],
    "examples": [
      {
        "type": "o",
        "key": "げい",
        "word": "歓迎",
        "reading": "かんげい",
        "meaning": "환영"
      },
      {
        "type": "k",
        "key": "むか",
        "word": "迎える",
        "reading": "むかえる",
        "meaning": "맞이하다"
      },
      {
        "type": "k",
        "key": "むか",
        "word": "迎え",
        "reading": "むかえ",
        "meaning": "마중"
      }
    ]
  },
  {
    "char": "園",
    "level": "N3",
    "korean": "동산 원",
    "meaning": "정원, 공원",
    "on": [
      "えん"
    ],
    "kun": [
      "その"
    ],
    "examples": [
      {
        "type": "o",
        "key": "えん",
        "word": "公園",
        "reading": "こうえん",
        "meaning": "공원"
      },
      {
        "type": "o",
        "key": "えん",
        "word": "動物園",
        "reading": "どうぶつえん",
        "meaning": "동물원"
      },
      {
        "type": "k",
        "key": "その",
        "word": "園",
        "reading": "その",
        "meaning": "정원"
      }
    ]
  },
  {
    "char": "具",
    "level": "N3",
    "korean": "갖출 구",
    "meaning": "도구, 갖추다",
    "on": [
      "ぐ"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "ぐ",
        "word": "道具",
        "reading": "どうぐ",
        "meaning": "도구"
      },
      {
        "type": "o",
        "key": "ぐ",
        "word": "家具",
        "reading": "かぐ",
        "meaning": "가구"
      },
      {
        "type": "o",
        "key": "ぐ",
        "word": "具体的",
        "reading": "ぐたいてき",
        "meaning": "구체적"
      }
    ]
  },
  {
    "char": "辞",
    "level": "N3",
    "korean": "말씀 사",
    "meaning": "말, 사임하다, 사양하다",
    "on": [
      "じ"
    ],
    "kun": [
      "や.める"
    ],
    "examples": [
      {
        "type": "o",
        "key": "じ",
        "word": "辞書",
        "reading": "じしょ",
        "meaning": "사전"
      },
      {
        "type": "o",
        "key": "じ",
        "word": "辞職",
        "reading": "じしょく",
        "meaning": "사직"
      },
      {
        "type": "k",
        "key": "や",
        "word": "辞める",
        "reading": "やめる",
        "meaning": "그만두다"
      }
    ]
  },
  {
    "char": "因",
    "level": "N3",
    "korean": "인할 인",
    "meaning": "원인, 비롯되다",
    "on": [
      "いん"
    ],
    "kun": [
      "よ.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "いん",
        "word": "原因",
        "reading": "げんいん",
        "meaning": "원인"
      },
      {
        "type": "o",
        "key": "いん",
        "word": "要因",
        "reading": "よういん",
        "meaning": "요인"
      },
      {
        "type": "k",
        "key": "よ",
        "word": "因る",
        "reading": "よる",
        "meaning": "비롯되다"
      }
    ]
  },
  {
    "char": "馬",
    "level": "N3",
    "korean": "말 마",
    "meaning": "말",
    "on": [
      "ば"
    ],
    "kun": [
      "うま",
      "ま"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ば",
        "word": "競馬",
        "reading": "けいば",
        "meaning": "경마"
      },
      {
        "type": "o",
        "key": "ば",
        "word": "馬車",
        "reading": "ばしゃ",
        "meaning": "마차"
      },
      {
        "type": "k",
        "key": "うま",
        "word": "馬",
        "reading": "うま",
        "meaning": "말"
      },
      {
        "type": "k",
        "key": "ま",
        "word": "絵馬",
        "reading": "えま",
        "meaning": "소원을 적는 나무 패"
      }
    ]
  },
  {
    "char": "愛",
    "level": "N3",
    "korean": "사랑 애",
    "meaning": "사랑, 애정",
    "on": [
      "あい"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "あい",
        "word": "愛情",
        "reading": "あいじょう",
        "meaning": "애정"
      },
      {
        "type": "o",
        "key": "あい",
        "word": "愛する",
        "reading": "あいする",
        "meaning": "사랑하다"
      },
      {
        "type": "o",
        "key": "あい",
        "word": "恋愛",
        "reading": "れんあい",
        "meaning": "연애"
      }
    ]
  },
  {
    "char": "富",
    "level": "N3",
    "korean": "부유할 부",
    "meaning": "부유하다, 재산",
    "on": [
      "ふ",
      "ふう"
    ],
    "kun": [
      "と.む",
      "とみ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ふ",
        "word": "豊富",
        "reading": "ほうふ",
        "meaning": "풍부함"
      },
      {
        "type": "o",
        "key": "ふう",
        "word": "富貴",
        "reading": "ふうき",
        "meaning": "부귀"
      },
      {
        "type": "k",
        "key": "と",
        "word": "富む",
        "reading": "とむ",
        "meaning": "풍부하다"
      },
      {
        "type": "k",
        "key": "とみ",
        "word": "富",
        "reading": "とみ",
        "meaning": "부, 재산"
      }
    ]
  },
  {
    "char": "彼",
    "level": "N3",
    "korean": "저 피",
    "meaning": "그, 저 사람",
    "on": [
      "ひ"
    ],
    "kun": [
      "かれ",
      "かの"
    ],
    "examples": [
      {
        "type": "k",
        "key": "かれ",
        "word": "彼",
        "reading": "かれ",
        "meaning": "그, 남자 친구"
      },
      {
        "type": "k",
        "key": "かの",
        "word": "彼女",
        "reading": "かのじょ",
        "meaning": "그녀, 여자 친구"
      },
      {
        "type": "o",
        "key": "ひ",
        "word": "彼岸",
        "reading": "ひがん",
        "meaning": "피안, 춘분·추분 무렵"
      }
    ]
  },
  {
    "char": "未",
    "level": "N3",
    "korean": "아닐 미",
    "meaning": "아직 ~하지 않다",
    "on": [
      "み"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "み",
        "word": "未来",
        "reading": "みらい",
        "meaning": "미래"
      },
      {
        "type": "o",
        "key": "み",
        "word": "未満",
        "reading": "みまん",
        "meaning": "미만"
      },
      {
        "type": "o",
        "key": "み",
        "word": "未定",
        "reading": "みてい",
        "meaning": "미정"
      }
    ]
  },
  {
    "char": "舞",
    "level": "N3",
    "korean": "춤출 무",
    "meaning": "춤추다, 흩날리다",
    "on": [
      "ぶ"
    ],
    "kun": [
      "ま.う",
      "まい"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ぶ",
        "word": "舞台",
        "reading": "ぶたい",
        "meaning": "무대"
      },
      {
        "type": "o",
        "key": "ぶ",
        "word": "舞踊",
        "reading": "ぶよう",
        "meaning": "무용"
      },
      {
        "type": "k",
        "key": "ま",
        "word": "舞う",
        "reading": "まう",
        "meaning": "춤추다, 흩날리다"
      },
      {
        "type": "k",
        "key": "まい",
        "word": "舞",
        "reading": "まい",
        "meaning": "춤"
      }
    ]
  },
  {
    "char": "亡",
    "level": "N3",
    "korean": "망할 망",
    "meaning": "죽다, 잃다, 사라지다",
    "on": [
      "ぼう",
      "もう"
    ],
    "kun": [
      "な.い"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ぼう",
        "word": "死亡",
        "reading": "しぼう",
        "meaning": "사망"
      },
      {
        "type": "o",
        "key": "ぼう",
        "word": "亡命",
        "reading": "ぼうめい",
        "meaning": "망명"
      },
      {
        "type": "k",
        "key": "な",
        "word": "亡くなる",
        "reading": "なくなる",
        "meaning": "돌아가시다"
      },
      {
        "type": "o",
        "key": "もう",
        "word": "亡者",
        "reading": "もうじゃ",
        "meaning": "죽은 사람, 망자"
      },
      {
        "type": "k",
        "key": "な",
        "word": "亡い",
        "reading": "ない",
        "meaning": "세상에 없다, 이미 죽었다"
      }
    ]
  },
  {
    "char": "冷",
    "level": "N3",
    "korean": "찰 랭(냉)",
    "meaning": "차갑다, 식다",
    "on": [
      "れい"
    ],
    "kun": [
      "つめ.たい",
      "ひ.える",
      "ひ.や",
      "ひ.やす",
      "ひ.やかす",
      "さ.める",
      "さ.ます"
    ],
    "examples": [
      {
        "type": "o",
        "key": "れい",
        "word": "冷蔵庫",
        "reading": "れいぞうこ",
        "meaning": "냉장고"
      },
      {
        "type": "o",
        "key": "れい",
        "word": "冷静",
        "reading": "れいせい",
        "meaning": "냉정함"
      },
      {
        "type": "k",
        "key": "つめ",
        "word": "冷たい",
        "reading": "つめたい",
        "meaning": "차갑다"
      },
      {
        "type": "k",
        "key": "ひ",
        "word": "冷える",
        "reading": "ひえる",
        "meaning": "차가워지다"
      },
      {
        "type": "k",
        "key": "さ",
        "word": "冷める",
        "reading": "さめる",
        "meaning": "식다"
      },
      {
        "type": "k",
        "key": "さ",
        "word": "冷ます",
        "reading": "さます",
        "meaning": "뜨거운 것을 식히다, 열기를 가라앉히다"
      },
      {
        "type": "k",
        "key": "ひ",
        "word": "冷や",
        "reading": "ひや",
        "meaning": "데우지 않은 술, 차가운 물"
      },
      {
        "type": "k",
        "key": "ひ",
        "word": "冷やす",
        "reading": "ひやす",
        "meaning": "차갑게 하다, 식히다"
      },
      {
        "type": "k",
        "key": "ひ",
        "word": "冷やかす",
        "reading": "ひやかす",
        "meaning": "놀리다, 물건을 살 생각 없이 구경하다"
      }
    ]
  },
  {
    "char": "適",
    "level": "N3",
    "korean": "맞을 적",
    "meaning": "적합하다, 알맞다",
    "on": [
      "てき"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "てき",
        "word": "適当",
        "reading": "てきとう",
        "meaning": "적당함"
      },
      {
        "type": "o",
        "key": "てき",
        "word": "適切",
        "reading": "てきせつ",
        "meaning": "적절함"
      },
      {
        "type": "o",
        "key": "てき",
        "word": "快適",
        "reading": "かいてき",
        "meaning": "쾌적함"
      }
    ]
  },
  {
    "char": "婦",
    "level": "N3",
    "korean": "며느리 부",
    "meaning": "여성, 아내",
    "on": [
      "ふ"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "ふ",
        "word": "夫婦",
        "reading": "ふうふ",
        "meaning": "부부"
      },
      {
        "type": "o",
        "key": "ふ",
        "word": "主婦",
        "reading": "しゅふ",
        "meaning": "주부"
      },
      {
        "type": "o",
        "key": "ふ",
        "word": "婦人",
        "reading": "ふじん",
        "meaning": "부인"
      }
    ]
  },
  {
    "char": "寄",
    "level": "N3",
    "korean": "부칠 기",
    "meaning": "가까이 가다, 들르다",
    "on": [
      "き"
    ],
    "kun": [
      "よ.る",
      "よ.せる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "き",
        "word": "寄付",
        "reading": "きふ",
        "meaning": "기부"
      },
      {
        "type": "k",
        "key": "よ",
        "word": "寄る",
        "reading": "よる",
        "meaning": "들르다, 가까이 가다"
      },
      {
        "type": "k",
        "key": "よ",
        "word": "寄せる",
        "reading": "よせる",
        "meaning": "가까이 가져오다"
      }
    ]
  },
  {
    "char": "込",
    "level": "N3",
    "korean": "일본 국자 (한국 한자음 없음)",
    "meaning": "들어가다, 붐비다, 담다",
    "on": [],
    "kun": [
      "こ.む",
      "こ.める"
    ],
    "examples": [
      {
        "type": "k",
        "key": "こ",
        "word": "込む",
        "reading": "こむ",
        "meaning": "붐비다"
      },
      {
        "type": "k",
        "key": "こ",
        "word": "込める",
        "reading": "こめる",
        "meaning": "담다"
      },
      {
        "type": "k",
        "key": "こ",
        "word": "申し込む",
        "reading": "もうしこむ",
        "meaning": "신청하다"
      }
    ]
  },
  {
    "char": "類",
    "level": "N3",
    "korean": "무리 류",
    "meaning": "종류, 부류",
    "on": [
      "るい"
    ],
    "kun": [
      "たぐ.い"
    ],
    "examples": [
      {
        "type": "o",
        "key": "るい",
        "word": "種類",
        "reading": "しゅるい",
        "meaning": "종류"
      },
      {
        "type": "o",
        "key": "るい",
        "word": "分類",
        "reading": "ぶんるい",
        "meaning": "분류"
      },
      {
        "type": "o",
        "key": "るい",
        "word": "類似",
        "reading": "るいじ",
        "meaning": "유사함"
      },
      {
        "type": "k",
        "key": "たぐ",
        "word": "類い",
        "reading": "たぐい",
        "meaning": "동류, 부류"
      }
    ]
  },
  {
    "char": "余",
    "level": "N3",
    "korean": "남을 여",
    "meaning": "남다, 남기다, 여유",
    "on": [
      "よ"
    ],
    "kun": [
      "あま.る",
      "あま.す"
    ],
    "examples": [
      {
        "type": "o",
        "key": "よ",
        "word": "余裕",
        "reading": "よゆう",
        "meaning": "여유"
      },
      {
        "type": "o",
        "key": "よ",
        "word": "余分",
        "reading": "よぶん",
        "meaning": "여분"
      },
      {
        "type": "k",
        "key": "あま",
        "word": "余る",
        "reading": "あまる",
        "meaning": "남다"
      },
      {
        "type": "k",
        "key": "あま",
        "word": "余す",
        "reading": "あます",
        "meaning": "남기다, 남게 하다"
      }
    ]
  },
  {
    "char": "王",
    "level": "N3",
    "korean": "임금 왕",
    "meaning": "왕, 임금",
    "on": [
      "おう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "おう",
        "word": "王様",
        "reading": "おうさま",
        "meaning": "왕"
      },
      {
        "type": "o",
        "key": "おう",
        "word": "王国",
        "reading": "おうこく",
        "meaning": "왕국"
      },
      {
        "type": "o",
        "key": "おう",
        "word": "女王",
        "reading": "じょおう",
        "meaning": "여왕"
      }
    ]
  },
  {
    "char": "返",
    "level": "N3",
    "korean": "돌이킬 반",
    "meaning": "돌려주다, 되돌리다",
    "on": [
      "へん"
    ],
    "kun": [
      "かえ.す",
      "かえ.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "へん",
        "word": "返事",
        "reading": "へんじ",
        "meaning": "대답"
      },
      {
        "type": "o",
        "key": "へん",
        "word": "返却",
        "reading": "へんきゃく",
        "meaning": "반환"
      },
      {
        "type": "k",
        "key": "かえ",
        "word": "返す",
        "reading": "かえす",
        "meaning": "돌려주다"
      },
      {
        "type": "k",
        "key": "かえ",
        "word": "返る",
        "reading": "かえる",
        "meaning": "되돌아오다"
      }
    ]
  },
  {
    "char": "妻",
    "level": "N3",
    "korean": "아내 처",
    "meaning": "아내",
    "on": [
      "さい"
    ],
    "kun": [
      "つま"
    ],
    "examples": [
      {
        "type": "o",
        "key": "さい",
        "word": "夫妻",
        "reading": "ふさい",
        "meaning": "부부"
      },
      {
        "type": "o",
        "key": "さい",
        "word": "妻子",
        "reading": "さいし",
        "meaning": "아내와 자녀"
      },
      {
        "type": "k",
        "key": "つま",
        "word": "妻",
        "reading": "つま",
        "meaning": "아내"
      }
    ]
  },
  {
    "char": "背",
    "level": "N3",
    "korean": "등 배",
    "meaning": "등, 키, 등지다",
    "on": [
      "はい"
    ],
    "kun": [
      "せ",
      "せい",
      "そむ.く",
      "そむ.ける"
    ],
    "examples": [
      {
        "type": "k",
        "key": "せ",
        "word": "背中",
        "reading": "せなか",
        "meaning": "등"
      },
      {
        "type": "o",
        "key": "はい",
        "word": "背景",
        "reading": "はいけい",
        "meaning": "배경"
      },
      {
        "type": "k",
        "key": "せ",
        "word": "背",
        "reading": "せ",
        "meaning": "등, 키"
      },
      {
        "type": "k",
        "key": "せい",
        "word": "背",
        "reading": "せい",
        "meaning": "키"
      },
      {
        "type": "k",
        "key": "そむ",
        "word": "背く",
        "reading": "そむく",
        "meaning": "등을 돌리다, 명령이나 약속을 어기다"
      },
      {
        "type": "k",
        "key": "そむ",
        "word": "背ける",
        "reading": "そむける",
        "meaning": "얼굴이나 눈길 등을 돌리다"
      }
    ]
  },
  {
    "char": "熱",
    "level": "N3",
    "korean": "더울 열",
    "meaning": "열, 뜨겁다, 열의",
    "on": [
      "ねつ"
    ],
    "kun": [
      "あつ.い"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ねつ",
        "word": "発熱",
        "reading": "はつねつ",
        "meaning": "발열"
      },
      {
        "type": "o",
        "key": "ねつ",
        "word": "熱心",
        "reading": "ねっしん",
        "meaning": "열심임"
      },
      {
        "type": "k",
        "key": "あつ",
        "word": "熱い",
        "reading": "あつい",
        "meaning": "뜨겁다"
      }
    ]
  },
  {
    "char": "宿",
    "level": "N3",
    "korean": "묵을 숙",
    "meaning": "묵다, 숙소",
    "on": [
      "しゅく"
    ],
    "kun": [
      "やど",
      "やど.る",
      "やど.す"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しゅく",
        "word": "宿題",
        "reading": "しゅくだい",
        "meaning": "숙제"
      },
      {
        "type": "o",
        "key": "しゅく",
        "word": "宿泊",
        "reading": "しゅくはく",
        "meaning": "숙박"
      },
      {
        "type": "k",
        "key": "やど",
        "word": "宿",
        "reading": "やど",
        "meaning": "숙소"
      },
      {
        "type": "k",
        "key": "やど",
        "word": "宿る",
        "reading": "やどる",
        "meaning": "깃들다"
      },
      {
        "type": "k",
        "key": "やど",
        "word": "宿す",
        "reading": "やどす",
        "meaning": "머물게 하다, 품다"
      }
    ]
  },
  {
    "char": "険",
    "level": "N3",
    "korean": "험할 험",
    "meaning": "험하다, 위험하다",
    "on": [
      "けん"
    ],
    "kun": [
      "けわ.しい"
    ],
    "examples": [
      {
        "type": "o",
        "key": "けん",
        "word": "危険",
        "reading": "きけん",
        "meaning": "위험"
      },
      {
        "type": "o",
        "key": "けん",
        "word": "保険",
        "reading": "ほけん",
        "meaning": "보험"
      },
      {
        "type": "k",
        "key": "けわ",
        "word": "険しい",
        "reading": "けわしい",
        "meaning": "험하다"
      }
    ]
  },
  {
    "char": "頼",
    "level": "N3",
    "korean": "의뢰할 뢰(뇌)",
    "meaning": "부탁하다, 의지하다",
    "on": [
      "らい"
    ],
    "kun": [
      "たの.む",
      "たの.もしい",
      "たよ.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "らい",
        "word": "依頼",
        "reading": "いらい",
        "meaning": "의뢰"
      },
      {
        "type": "o",
        "key": "らい",
        "word": "信頼",
        "reading": "しんらい",
        "meaning": "신뢰"
      },
      {
        "type": "k",
        "key": "たの",
        "word": "頼む",
        "reading": "たのむ",
        "meaning": "부탁하다"
      },
      {
        "type": "k",
        "key": "たよ",
        "word": "頼る",
        "reading": "たよる",
        "meaning": "의지하다, 도움을 기대하다"
      },
      {
        "type": "k",
        "key": "たの",
        "word": "頼もしい",
        "reading": "たのもしい",
        "meaning": "믿음직스럽다, 든든하다"
      }
    ]
  },
  {
    "char": "覚",
    "level": "N3",
    "korean": "깨달을 각",
    "meaning": "기억하다, 깨다, 느끼다",
    "on": [
      "かく"
    ],
    "kun": [
      "おぼ.える",
      "さ.ます",
      "さ.める"
    ],
    "examples": [
      {
        "type": "o",
        "key": "かく",
        "word": "感覚",
        "reading": "かんかく",
        "meaning": "감각"
      },
      {
        "type": "o",
        "key": "かく",
        "word": "自覚",
        "reading": "じかく",
        "meaning": "자각"
      },
      {
        "type": "k",
        "key": "おぼ",
        "word": "覚える",
        "reading": "おぼえる",
        "meaning": "기억하다"
      },
      {
        "type": "k",
        "key": "さ",
        "word": "覚める",
        "reading": "さめる",
        "meaning": "잠에서 깨다"
      },
      {
        "type": "k",
        "key": "さ",
        "word": "覚ます",
        "reading": "さます",
        "meaning": "잠을 깨우다"
      }
    ]
  },
  {
    "char": "船",
    "level": "N3",
    "korean": "배 선",
    "meaning": "배, 선박",
    "on": [
      "せん"
    ],
    "kun": [
      "ふね",
      "ふな"
    ],
    "examples": [
      {
        "type": "o",
        "key": "せん",
        "word": "船舶",
        "reading": "せんぱく",
        "meaning": "선박"
      },
      {
        "type": "o",
        "key": "せん",
        "word": "汽船",
        "reading": "きせん",
        "meaning": "기선"
      },
      {
        "type": "k",
        "key": "ふね",
        "word": "船",
        "reading": "ふね",
        "meaning": "배"
      },
      {
        "type": "k",
        "key": "ふな",
        "word": "船旅",
        "reading": "ふなたび",
        "meaning": "배 여행"
      }
    ]
  },
  {
    "char": "途",
    "level": "N3",
    "korean": "길 도",
    "meaning": "길, 도중",
    "on": [
      "と"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "と",
        "word": "途中",
        "reading": "とちゅう",
        "meaning": "도중"
      },
      {
        "type": "o",
        "key": "と",
        "word": "用途",
        "reading": "ようと",
        "meaning": "용도"
      },
      {
        "type": "o",
        "key": "と",
        "word": "途端",
        "reading": "とたん",
        "meaning": "바로 그 순간"
      }
    ]
  },
  {
    "char": "許",
    "level": "N3",
    "korean": "허락할 허",
    "meaning": "허락하다, 용서하다",
    "on": [
      "きょ"
    ],
    "kun": [
      "ゆる.す"
    ],
    "examples": [
      {
        "type": "o",
        "key": "きょ",
        "word": "許可",
        "reading": "きょか",
        "meaning": "허가"
      },
      {
        "type": "o",
        "key": "きょ",
        "word": "免許",
        "reading": "めんきょ",
        "meaning": "면허"
      },
      {
        "type": "k",
        "key": "ゆる",
        "word": "許す",
        "reading": "ゆるす",
        "meaning": "허락하다, 용서하다"
      }
    ]
  },
  {
    "char": "抜",
    "level": "N3",
    "korean": "뺄 발",
    "meaning": "뽑다, 빠지다",
    "on": [
      "ばつ"
    ],
    "kun": [
      "ぬ.く",
      "ぬ.ける",
      "ぬ.かす",
      "ぬ.かる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ばつ",
        "word": "抜群",
        "reading": "ばつぐん",
        "meaning": "발군, 뛰어남"
      },
      {
        "type": "o",
        "key": "ばつ",
        "word": "選抜",
        "reading": "せんばつ",
        "meaning": "선발"
      },
      {
        "type": "k",
        "key": "ぬ",
        "word": "抜く",
        "reading": "ぬく",
        "meaning": "뽑다"
      },
      {
        "type": "k",
        "key": "ぬ",
        "word": "抜ける",
        "reading": "ぬける",
        "meaning": "빠지다"
      },
      {
        "type": "k",
        "key": "ぬ",
        "word": "抜かす",
        "reading": "ぬかす",
        "meaning": "빼놓다, 생략하다, 앞지르다"
      },
      {
        "type": "k",
        "key": "ぬ",
        "word": "抜かる",
        "reading": "ぬかる",
        "meaning": "부주의하여 실수하다"
      }
    ]
  },
  {
    "char": "留",
    "level": "N3",
    "korean": "머무를 류(유)",
    "meaning": "머무르다, 멈추다",
    "on": [
      "りゅう",
      "る"
    ],
    "kun": [
      "と.める",
      "と.まる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "りゅう",
        "word": "留学",
        "reading": "りゅうがく",
        "meaning": "유학"
      },
      {
        "type": "o",
        "key": "る",
        "word": "留守",
        "reading": "るす",
        "meaning": "부재중"
      },
      {
        "type": "k",
        "key": "と",
        "word": "留める",
        "reading": "とめる",
        "meaning": "고정하다"
      },
      {
        "type": "k",
        "key": "と",
        "word": "留まる",
        "reading": "とまる",
        "meaning": "머무르다"
      }
    ]
  },
  {
    "char": "罪",
    "level": "N3",
    "korean": "허물 죄",
    "meaning": "죄, 잘못",
    "on": [
      "ざい"
    ],
    "kun": [
      "つみ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ざい",
        "word": "犯罪",
        "reading": "はんざい",
        "meaning": "범죄"
      },
      {
        "type": "o",
        "key": "ざい",
        "word": "謝罪",
        "reading": "しゃざい",
        "meaning": "사죄"
      },
      {
        "type": "k",
        "key": "つみ",
        "word": "罪",
        "reading": "つみ",
        "meaning": "죄"
      }
    ]
  },
  {
    "char": "努",
    "level": "N3",
    "korean": "힘쓸 노",
    "meaning": "힘쓰다, 노력하다",
    "on": [
      "ど"
    ],
    "kun": [
      "つと.める"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ど",
        "word": "努力",
        "reading": "どりょく",
        "meaning": "노력"
      },
      {
        "type": "k",
        "key": "つと",
        "word": "努める",
        "reading": "つとめる",
        "meaning": "힘쓰다"
      }
    ]
  },
  {
    "char": "精",
    "level": "N3",
    "korean": "정할 정",
    "meaning": "정신, 정밀함, 정제",
    "on": [
      "せい",
      "しょう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "せい",
        "word": "精神",
        "reading": "せいしん",
        "meaning": "정신"
      },
      {
        "type": "o",
        "key": "せい",
        "word": "精密",
        "reading": "せいみつ",
        "meaning": "정밀함"
      },
      {
        "type": "o",
        "key": "しょう",
        "word": "精進",
        "reading": "しょうじん",
        "meaning": "정진"
      }
    ]
  },
  {
    "char": "散",
    "level": "N3",
    "korean": "흩을 산",
    "meaning": "흩어지다, 흩뿌리다",
    "on": [
      "さん"
    ],
    "kun": [
      "ち.る",
      "ち.らす",
      "ち.らかす",
      "ち.らかる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "さん",
        "word": "散歩",
        "reading": "さんぽ",
        "meaning": "산책"
      },
      {
        "type": "o",
        "key": "さん",
        "word": "解散",
        "reading": "かいさん",
        "meaning": "해산"
      },
      {
        "type": "k",
        "key": "ち",
        "word": "散る",
        "reading": "ちる",
        "meaning": "흩어지다, 지다"
      },
      {
        "type": "k",
        "key": "ち",
        "word": "散らかる",
        "reading": "ちらかる",
        "meaning": "어질러지다"
      },
      {
        "type": "k",
        "key": "ち",
        "word": "散らす",
        "reading": "ちらす",
        "meaning": "흩뜨리다, 흩어지게 하다"
      },
      {
        "type": "k",
        "key": "ち",
        "word": "散らかす",
        "reading": "ちらかす",
        "meaning": "어지르다"
      }
    ]
  },
  {
    "char": "静",
    "level": "N3",
    "korean": "고요할 정",
    "meaning": "조용하다, 고요하다",
    "on": [
      "せい",
      "じょう"
    ],
    "kun": [
      "しず",
      "しず.か",
      "しず.まる",
      "しず.める"
    ],
    "examples": [
      {
        "type": "o",
        "key": "せい",
        "word": "冷静",
        "reading": "れいせい",
        "meaning": "냉정함"
      },
      {
        "type": "o",
        "key": "せい",
        "word": "静止",
        "reading": "せいし",
        "meaning": "정지"
      },
      {
        "type": "o",
        "key": "じょう",
        "word": "静脈",
        "reading": "じょうみゃく",
        "meaning": "정맥"
      },
      {
        "type": "k",
        "key": "しず",
        "word": "静か",
        "reading": "しずか",
        "meaning": "조용함"
      },
      {
        "type": "k",
        "key": "しず",
        "word": "静まる",
        "reading": "しずまる",
        "meaning": "조용해지다"
      },
      {
        "type": "k",
        "key": "しず",
        "word": "静める",
        "reading": "しずめる",
        "meaning": "조용하게 하다, 진정시키다"
      }
    ]
  },
  {
    "char": "婚",
    "level": "N3",
    "korean": "혼인할 혼",
    "meaning": "결혼, 혼인",
    "on": [
      "こん"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "こん",
        "word": "結婚",
        "reading": "けっこん",
        "meaning": "결혼"
      },
      {
        "type": "o",
        "key": "こん",
        "word": "離婚",
        "reading": "りこん",
        "meaning": "이혼"
      },
      {
        "type": "o",
        "key": "こん",
        "word": "婚約",
        "reading": "こんやく",
        "meaning": "약혼"
      }
    ]
  },
  {
    "char": "喜",
    "level": "N3",
    "korean": "기쁠 희",
    "meaning": "기뻐하다",
    "on": [
      "き"
    ],
    "kun": [
      "よろこ.ぶ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "き",
        "word": "喜劇",
        "reading": "きげき",
        "meaning": "희극"
      },
      {
        "type": "o",
        "key": "き",
        "word": "歓喜",
        "reading": "かんき",
        "meaning": "환희"
      },
      {
        "type": "k",
        "key": "よろこ",
        "word": "喜ぶ",
        "reading": "よろこぶ",
        "meaning": "기뻐하다"
      }
    ]
  },
  {
    "char": "浮",
    "level": "N3",
    "korean": "뜰 부",
    "meaning": "뜨다, 떠오르다",
    "on": [
      "ふ"
    ],
    "kun": [
      "う.く",
      "う.かれる",
      "う.かぶ",
      "う.かべる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ふ",
        "word": "浮力",
        "reading": "ふりょく",
        "meaning": "부력"
      },
      {
        "type": "k",
        "key": "う",
        "word": "浮く",
        "reading": "うく",
        "meaning": "뜨다"
      },
      {
        "type": "k",
        "key": "う",
        "word": "浮かぶ",
        "reading": "うかぶ",
        "meaning": "떠오르다"
      },
      {
        "type": "k",
        "key": "う",
        "word": "浮かべる",
        "reading": "うかべる",
        "meaning": "띄우다"
      },
      {
        "type": "k",
        "key": "う",
        "word": "浮かれる",
        "reading": "うかれる",
        "meaning": "들뜨다, 들떠서 흥겨워하다"
      }
    ]
  },
  {
    "char": "絶",
    "level": "N3",
    "korean": "끊을 절",
    "meaning": "끊다, 끊어지다",
    "on": [
      "ぜつ"
    ],
    "kun": [
      "た.える",
      "た.やす",
      "た.つ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ぜつ",
        "word": "絶対",
        "reading": "ぜったい",
        "meaning": "절대"
      },
      {
        "type": "o",
        "key": "ぜつ",
        "word": "絶望",
        "reading": "ぜつぼう",
        "meaning": "절망"
      },
      {
        "type": "k",
        "key": "た",
        "word": "絶える",
        "reading": "たえる",
        "meaning": "끊어지다"
      },
      {
        "type": "k",
        "key": "た",
        "word": "絶つ",
        "reading": "たつ",
        "meaning": "끊다"
      },
      {
        "type": "k",
        "key": "た",
        "word": "絶やす",
        "reading": "たやす",
        "meaning": "끊기게 하다, 없어지게 하다"
      }
    ]
  },
  {
    "char": "幸",
    "level": "N3",
    "korean": "다행 행",
    "meaning": "행복, 행운",
    "on": [
      "こう"
    ],
    "kun": [
      "さいわ.い",
      "さち",
      "しあわ.せ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "こう",
        "word": "幸福",
        "reading": "こうふく",
        "meaning": "행복"
      },
      {
        "type": "o",
        "key": "こう",
        "word": "幸運",
        "reading": "こううん",
        "meaning": "행운"
      },
      {
        "type": "k",
        "key": "さいわ",
        "word": "幸い",
        "reading": "さいわい",
        "meaning": "다행"
      },
      {
        "type": "k",
        "key": "しあわ",
        "word": "幸せ",
        "reading": "しあわせ",
        "meaning": "행복"
      },
      {
        "type": "k",
        "key": "さち",
        "word": "幸",
        "reading": "さち",
        "meaning": "행복, 복"
      }
    ]
  },
  {
    "char": "押",
    "level": "N3",
    "korean": "누를 압",
    "meaning": "누르다, 밀다",
    "on": [
      "おう"
    ],
    "kun": [
      "お.す",
      "お.さえる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "おう",
        "word": "押収",
        "reading": "おうしゅう",
        "meaning": "압수"
      },
      {
        "type": "k",
        "key": "お",
        "word": "押す",
        "reading": "おす",
        "meaning": "누르다, 밀다"
      },
      {
        "type": "k",
        "key": "お",
        "word": "押さえる",
        "reading": "おさえる",
        "meaning": "누르다, 억누르다"
      }
    ]
  },
  {
    "char": "倒",
    "level": "N3",
    "korean": "넘어질 도",
    "meaning": "넘어지다, 쓰러뜨리다",
    "on": [
      "とう"
    ],
    "kun": [
      "たお.れる",
      "たお.す"
    ],
    "examples": [
      {
        "type": "o",
        "key": "とう",
        "word": "倒産",
        "reading": "とうさん",
        "meaning": "도산"
      },
      {
        "type": "o",
        "key": "とう",
        "word": "転倒",
        "reading": "てんとう",
        "meaning": "넘어짐"
      },
      {
        "type": "k",
        "key": "たお",
        "word": "倒れる",
        "reading": "たおれる",
        "meaning": "쓰러지다"
      },
      {
        "type": "k",
        "key": "たお",
        "word": "倒す",
        "reading": "たおす",
        "meaning": "쓰러뜨리다"
      }
    ]
  },
  {
    "char": "等",
    "level": "N3",
    "korean": "무리 등",
    "meaning": "같다, 등급, 따위",
    "on": [
      "とう"
    ],
    "kun": [
      "ひと.しい"
    ],
    "examples": [
      {
        "type": "o",
        "key": "とう",
        "word": "平等",
        "reading": "びょうどう",
        "meaning": "평등"
      },
      {
        "type": "o",
        "key": "とう",
        "word": "等級",
        "reading": "とうきゅう",
        "meaning": "등급"
      },
      {
        "type": "k",
        "key": "ひと",
        "word": "等しい",
        "reading": "ひとしい",
        "meaning": "같다"
      },
      {
        "type": "o",
        "key": "とう",
        "word": "等",
        "reading": "とう",
        "meaning": "등, 따위"
      }
    ]
  },
  {
    "char": "老",
    "level": "N3",
    "korean": "늙을 로(노)",
    "meaning": "늙다, 노인",
    "on": [
      "ろう"
    ],
    "kun": [
      "お.いる",
      "ふ.ける"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ろう",
        "word": "老人",
        "reading": "ろうじん",
        "meaning": "노인"
      },
      {
        "type": "o",
        "key": "ろう",
        "word": "老後",
        "reading": "ろうご",
        "meaning": "노후"
      },
      {
        "type": "k",
        "key": "お",
        "word": "老いる",
        "reading": "おいる",
        "meaning": "늙다"
      },
      {
        "type": "k",
        "key": "ふ",
        "word": "老ける",
        "reading": "ふける",
        "meaning": "나이 들어 보이다"
      }
    ]
  },
  {
    "char": "曲",
    "level": "N3",
    "korean": "굽을 곡",
    "meaning": "굽다, 음악, 곡",
    "on": [
      "きょく"
    ],
    "kun": [
      "ま.がる",
      "ま.げる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "きょく",
        "word": "曲",
        "reading": "きょく",
        "meaning": "곡"
      },
      {
        "type": "o",
        "key": "きょく",
        "word": "作曲",
        "reading": "さっきょく",
        "meaning": "작곡"
      },
      {
        "type": "k",
        "key": "ま",
        "word": "曲がる",
        "reading": "まがる",
        "meaning": "굽다, 돌다"
      },
      {
        "type": "k",
        "key": "ま",
        "word": "曲げる",
        "reading": "まげる",
        "meaning": "굽히다"
      }
    ]
  },
  {
    "char": "払",
    "level": "N3",
    "korean": "떨칠 불",
    "meaning": "지불하다, 털어내다",
    "on": [
      "ふつ"
    ],
    "kun": [
      "はら.う"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ふつ",
        "word": "払拭",
        "reading": "ふっしょく",
        "meaning": "불식"
      },
      {
        "type": "k",
        "key": "はら",
        "word": "払う",
        "reading": "はらう",
        "meaning": "지불하다, 털어내다"
      },
      {
        "type": "k",
        "key": "はら",
        "word": "支払う",
        "reading": "しはらう",
        "meaning": "지불하다"
      }
    ]
  },
  {
    "char": "庭",
    "level": "N3",
    "korean": "뜰 정",
    "meaning": "정원, 뜰",
    "on": [
      "てい"
    ],
    "kun": [
      "にわ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "てい",
        "word": "家庭",
        "reading": "かてい",
        "meaning": "가정"
      },
      {
        "type": "o",
        "key": "てい",
        "word": "校庭",
        "reading": "こうてい",
        "meaning": "교정, 학교 운동장"
      },
      {
        "type": "k",
        "key": "にわ",
        "word": "庭",
        "reading": "にわ",
        "meaning": "정원"
      }
    ]
  },
  {
    "char": "徒",
    "level": "N3",
    "korean": "무리 도",
    "meaning": "무리, 제자",
    "on": [
      "と"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "と",
        "word": "生徒",
        "reading": "せいと",
        "meaning": "학생"
      },
      {
        "type": "o",
        "key": "と",
        "word": "徒歩",
        "reading": "とほ",
        "meaning": "도보"
      },
      {
        "type": "o",
        "key": "と",
        "word": "徒労",
        "reading": "とろう",
        "meaning": "헛수고"
      }
    ]
  },
  {
    "char": "勤",
    "level": "N3",
    "korean": "부지런할 근",
    "meaning": "근무하다, 힘쓰다",
    "on": [
      "きん",
      "ごん"
    ],
    "kun": [
      "つと.める",
      "つと.まる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "きん",
        "word": "通勤",
        "reading": "つうきん",
        "meaning": "통근"
      },
      {
        "type": "o",
        "key": "きん",
        "word": "勤務",
        "reading": "きんむ",
        "meaning": "근무"
      },
      {
        "type": "k",
        "key": "つと",
        "word": "勤める",
        "reading": "つとめる",
        "meaning": "근무하다"
      },
      {
        "type": "o",
        "key": "ごん",
        "word": "勤行",
        "reading": "ごんぎょう",
        "meaning": "불교의 예불"
      },
      {
        "type": "k",
        "key": "つと",
        "word": "勤まる",
        "reading": "つとまる",
        "meaning": "근무나 직책을 감당할 수 있다"
      }
    ]
  },
  {
    "char": "居",
    "level": "N3",
    "korean": "살 거",
    "meaning": "있다, 거주하다",
    "on": [
      "きょ"
    ],
    "kun": [
      "い.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "きょ",
        "word": "居住",
        "reading": "きょじゅう",
        "meaning": "거주"
      },
      {
        "type": "o",
        "key": "きょ",
        "word": "住居",
        "reading": "じゅうきょ",
        "meaning": "주거"
      },
      {
        "type": "k",
        "key": "い",
        "word": "居る",
        "reading": "いる",
        "meaning": "있다"
      },
      {
        "type": "k",
        "key": "い",
        "word": "居間",
        "reading": "いま",
        "meaning": "거실"
      }
    ]
  },
  {
    "char": "雑",
    "level": "N3",
    "korean": "섞일 잡",
    "meaning": "잡다하다, 섞이다",
    "on": [
      "ざつ",
      "ぞう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "ざつ",
        "word": "雑誌",
        "reading": "ざっし",
        "meaning": "잡지"
      },
      {
        "type": "o",
        "key": "ざつ",
        "word": "複雑",
        "reading": "ふくざつ",
        "meaning": "복잡함"
      },
      {
        "type": "o",
        "key": "ぞう",
        "word": "雑巾",
        "reading": "ぞうきん",
        "meaning": "걸레"
      }
    ]
  },
  {
    "char": "招",
    "level": "N3",
    "korean": "부를 초",
    "meaning": "부르다, 초대하다",
    "on": [
      "しょう"
    ],
    "kun": [
      "まね.く"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しょう",
        "word": "招待",
        "reading": "しょうたい",
        "meaning": "초대"
      },
      {
        "type": "o",
        "key": "しょう",
        "word": "招集",
        "reading": "しょうしゅう",
        "meaning": "소집"
      },
      {
        "type": "k",
        "key": "まね",
        "word": "招く",
        "reading": "まねく",
        "meaning": "초대하다, 초래하다"
      }
    ]
  },
  {
    "char": "困",
    "level": "N3",
    "korean": "곤할 곤",
    "meaning": "곤란하다, 난처하다",
    "on": [
      "こん"
    ],
    "kun": [
      "こま.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "こん",
        "word": "困難",
        "reading": "こんなん",
        "meaning": "곤란"
      },
      {
        "type": "o",
        "key": "こん",
        "word": "貧困",
        "reading": "ひんこん",
        "meaning": "빈곤"
      },
      {
        "type": "k",
        "key": "こま",
        "word": "困る",
        "reading": "こまる",
        "meaning": "곤란하다"
      }
    ]
  },
  {
    "char": "欠",
    "level": "N3",
    "korean": "이지러질 결",
    "meaning": "부족하다, 빠지다",
    "on": [
      "けつ"
    ],
    "kun": [
      "か.ける",
      "か.く"
    ],
    "examples": [
      {
        "type": "o",
        "key": "けつ",
        "word": "欠席",
        "reading": "けっせき",
        "meaning": "결석"
      },
      {
        "type": "o",
        "key": "けつ",
        "word": "欠点",
        "reading": "けってん",
        "meaning": "결점"
      },
      {
        "type": "k",
        "key": "か",
        "word": "欠ける",
        "reading": "かける",
        "meaning": "빠지다, 이지러지다"
      },
      {
        "type": "k",
        "key": "か",
        "word": "欠く",
        "reading": "かく",
        "meaning": "결여하다"
      }
    ]
  },
  {
    "char": "更",
    "level": "N3",
    "korean": "고칠 경, 다시 갱",
    "meaning": "다시, 더욱, 바꾸다",
    "on": [
      "こう"
    ],
    "kun": [
      "さら",
      "ふ.ける",
      "ふ.かす"
    ],
    "examples": [
      {
        "type": "o",
        "key": "こう",
        "word": "変更",
        "reading": "へんこう",
        "meaning": "변경"
      },
      {
        "type": "o",
        "key": "こう",
        "word": "更新",
        "reading": "こうしん",
        "meaning": "갱신"
      },
      {
        "type": "k",
        "key": "さら",
        "word": "更に",
        "reading": "さらに",
        "meaning": "더욱"
      },
      {
        "type": "k",
        "key": "ふ",
        "word": "更ける",
        "reading": "ふける",
        "meaning": "밤이 깊어지다"
      },
      {
        "type": "k",
        "key": "ふ",
        "word": "夜を更かす",
        "reading": "よをふかす",
        "meaning": "밤늦게까지 자지 않다"
      }
    ]
  },
  {
    "char": "刻",
    "level": "N3",
    "korean": "새길 각",
    "meaning": "새기다, 시각",
    "on": [
      "こく"
    ],
    "kun": [
      "きざ.む"
    ],
    "examples": [
      {
        "type": "o",
        "key": "こく",
        "word": "時刻",
        "reading": "じこく",
        "meaning": "시각"
      },
      {
        "type": "o",
        "key": "こく",
        "word": "遅刻",
        "reading": "ちこく",
        "meaning": "지각"
      },
      {
        "type": "k",
        "key": "きざ",
        "word": "刻む",
        "reading": "きざむ",
        "meaning": "새기다, 잘게 썰다"
      }
    ]
  },
  {
    "char": "賛",
    "level": "N3",
    "korean": "도울 찬",
    "meaning": "찬성하다, 칭찬하다",
    "on": [
      "さん"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "さん",
        "word": "賛成",
        "reading": "さんせい",
        "meaning": "찬성"
      },
      {
        "type": "o",
        "key": "さん",
        "word": "賛同",
        "reading": "さんどう",
        "meaning": "동의"
      },
      {
        "type": "o",
        "key": "さん",
        "word": "賞賛",
        "reading": "しょうさん",
        "meaning": "칭찬"
      }
    ]
  },
  {
    "char": "抱",
    "level": "N3",
    "korean": "안을 포",
    "meaning": "안다, 품다",
    "on": [
      "ほう"
    ],
    "kun": [
      "だ.く",
      "いだ.く",
      "かか.える"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ほう",
        "word": "抱負",
        "reading": "ほうふ",
        "meaning": "포부"
      },
      {
        "type": "k",
        "key": "だ",
        "word": "抱く",
        "reading": "だく",
        "meaning": "안다"
      },
      {
        "type": "k",
        "key": "いだ",
        "word": "抱く",
        "reading": "いだく",
        "meaning": "품다"
      },
      {
        "type": "k",
        "key": "かか",
        "word": "抱える",
        "reading": "かかえる",
        "meaning": "껴안다, 떠안다"
      }
    ]
  },
  {
    "char": "犯",
    "level": "N3",
    "korean": "범할 범",
    "meaning": "범하다, 범죄",
    "on": [
      "はん"
    ],
    "kun": [
      "おか.す"
    ],
    "examples": [
      {
        "type": "o",
        "key": "はん",
        "word": "犯罪",
        "reading": "はんざい",
        "meaning": "범죄"
      },
      {
        "type": "o",
        "key": "はん",
        "word": "犯人",
        "reading": "はんにん",
        "meaning": "범인"
      },
      {
        "type": "k",
        "key": "おか",
        "word": "犯す",
        "reading": "おかす",
        "meaning": "범하다"
      }
    ]
  },
  {
    "char": "恐",
    "level": "N3",
    "korean": "두려울 공",
    "meaning": "두렵다, 두려워하다",
    "on": [
      "きょう"
    ],
    "kun": [
      "おそ.れる",
      "おそ.ろしい"
    ],
    "examples": [
      {
        "type": "o",
        "key": "きょう",
        "word": "恐怖",
        "reading": "きょうふ",
        "meaning": "공포"
      },
      {
        "type": "o",
        "key": "きょう",
        "word": "恐竜",
        "reading": "きょうりゅう",
        "meaning": "공룡"
      },
      {
        "type": "k",
        "key": "おそ",
        "word": "恐れる",
        "reading": "おそれる",
        "meaning": "두려워하다"
      },
      {
        "type": "k",
        "key": "おそ",
        "word": "恐ろしい",
        "reading": "おそろしい",
        "meaning": "무섭다"
      }
    ]
  },
  {
    "char": "息",
    "level": "N3",
    "korean": "쉴 식",
    "meaning": "숨, 호흡",
    "on": [
      "そく"
    ],
    "kun": [
      "いき"
    ],
    "examples": [
      {
        "type": "o",
        "key": "そく",
        "word": "休息",
        "reading": "きゅうそく",
        "meaning": "휴식"
      },
      {
        "type": "k",
        "key": "いき",
        "word": "息",
        "reading": "いき",
        "meaning": "숨"
      }
    ]
  },
  {
    "char": "戻",
    "level": "N3",
    "korean": "어그러질 려(여)",
    "meaning": "돌아가다, 되돌리다",
    "on": [
      "れい"
    ],
    "kun": [
      "もど.る",
      "もど.す"
    ],
    "examples": [
      {
        "type": "k",
        "key": "もど",
        "word": "戻る",
        "reading": "もどる",
        "meaning": "돌아가다"
      },
      {
        "type": "k",
        "key": "もど",
        "word": "戻す",
        "reading": "もどす",
        "meaning": "되돌리다"
      },
      {
        "type": "k",
        "key": "もど",
        "word": "取り戻す",
        "reading": "とりもどす",
        "meaning": "되찾다"
      },
      {
        "type": "o",
        "key": "れい",
        "word": "返戻",
        "reading": "へんれい",
        "meaning": "반환, 되돌려 보냄"
      }
    ]
  },
  {
    "char": "願",
    "level": "N3",
    "korean": "원할 원",
    "meaning": "바라다, 소원",
    "on": [
      "がん"
    ],
    "kun": [
      "ねが.う"
    ],
    "examples": [
      {
        "type": "o",
        "key": "がん",
        "word": "願望",
        "reading": "がんぼう",
        "meaning": "소망"
      },
      {
        "type": "o",
        "key": "がん",
        "word": "出願",
        "reading": "しゅつがん",
        "meaning": "출원, 지원"
      },
      {
        "type": "k",
        "key": "ねが",
        "word": "願う",
        "reading": "ねがう",
        "meaning": "바라다"
      },
      {
        "type": "k",
        "key": "ねが",
        "word": "お願い",
        "reading": "おねがい",
        "meaning": "부탁"
      }
    ]
  },
  {
    "char": "絵",
    "level": "N3",
    "korean": "그림 회",
    "meaning": "그림",
    "on": [
      "かい",
      "え"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "かい",
        "word": "絵画",
        "reading": "かいが",
        "meaning": "회화, 그림"
      },
      {
        "type": "o",
        "key": "え",
        "word": "絵",
        "reading": "え",
        "meaning": "그림"
      },
      {
        "type": "o",
        "key": "え",
        "word": "絵本",
        "reading": "えほん",
        "meaning": "그림책"
      }
    ]
  },
  {
    "char": "越",
    "level": "N3",
    "korean": "넘을 월",
    "meaning": "넘다, 넘어가다",
    "on": [
      "えつ"
    ],
    "kun": [
      "こ.す",
      "こ.える"
    ],
    "examples": [
      {
        "type": "o",
        "key": "えつ",
        "word": "超越",
        "reading": "ちょうえつ",
        "meaning": "초월"
      },
      {
        "type": "k",
        "key": "こ",
        "word": "越える",
        "reading": "こえる",
        "meaning": "넘다"
      },
      {
        "type": "k",
        "key": "こ",
        "word": "引っ越す",
        "reading": "ひっこす",
        "meaning": "이사하다"
      }
    ]
  },
  {
    "char": "欲",
    "level": "N3",
    "korean": "하고자 할 욕",
    "meaning": "욕구, 원하다",
    "on": [
      "よく"
    ],
    "kun": [
      "ほっ.する",
      "ほ.しい"
    ],
    "examples": [
      {
        "type": "o",
        "key": "よく",
        "word": "欲望",
        "reading": "よくぼう",
        "meaning": "욕망"
      },
      {
        "type": "o",
        "key": "よく",
        "word": "食欲",
        "reading": "しょくよく",
        "meaning": "식욕"
      },
      {
        "type": "k",
        "key": "ほ",
        "word": "欲しい",
        "reading": "ほしい",
        "meaning": "갖고 싶다"
      },
      {
        "type": "k",
        "key": "ほっ",
        "word": "欲する",
        "reading": "ほっする",
        "meaning": "원하다"
      }
    ]
  },
  {
    "char": "痛",
    "level": "N3",
    "korean": "아플 통",
    "meaning": "아프다, 통증",
    "on": [
      "つう"
    ],
    "kun": [
      "いた.い",
      "いた.む",
      "いた.める"
    ],
    "examples": [
      {
        "type": "o",
        "key": "つう",
        "word": "頭痛",
        "reading": "ずつう",
        "meaning": "두통"
      },
      {
        "type": "o",
        "key": "つう",
        "word": "苦痛",
        "reading": "くつう",
        "meaning": "고통"
      },
      {
        "type": "k",
        "key": "いた",
        "word": "痛い",
        "reading": "いたい",
        "meaning": "아프다"
      },
      {
        "type": "k",
        "key": "いた",
        "word": "痛む",
        "reading": "いたむ",
        "meaning": "통증이 있다, 마음이 아프다"
      },
      {
        "type": "k",
        "key": "いた",
        "word": "痛める",
        "reading": "いためる",
        "meaning": "아프게 하다, 신체를 다치게 하다"
      }
    ]
  },
  {
    "char": "笑",
    "level": "N3",
    "korean": "웃을 소",
    "meaning": "웃다, 미소",
    "on": [
      "しょう"
    ],
    "kun": [
      "わら.う",
      "え.む"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しょう",
        "word": "微笑",
        "reading": "びしょう",
        "meaning": "미소"
      },
      {
        "type": "k",
        "key": "え",
        "word": "笑顔",
        "reading": "えがお",
        "meaning": "웃는 얼굴"
      },
      {
        "type": "k",
        "key": "わら",
        "word": "笑う",
        "reading": "わらう",
        "meaning": "웃다"
      },
      {
        "type": "k",
        "key": "え",
        "word": "笑む",
        "reading": "えむ",
        "meaning": "미소 짓다"
      }
    ]
  },
  {
    "char": "互",
    "level": "N3",
    "korean": "서로 호",
    "meaning": "서로",
    "on": [
      "ご"
    ],
    "kun": [
      "たが.い"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ご",
        "word": "相互",
        "reading": "そうご",
        "meaning": "상호"
      },
      {
        "type": "o",
        "key": "ご",
        "word": "互換",
        "reading": "ごかん",
        "meaning": "호환"
      },
      {
        "type": "k",
        "key": "たが",
        "word": "お互い",
        "reading": "おたがい",
        "meaning": "서로"
      }
    ]
  },
  {
    "char": "束",
    "level": "N3",
    "korean": "묶을 속",
    "meaning": "묶다, 다발",
    "on": [
      "そく"
    ],
    "kun": [
      "たば"
    ],
    "examples": [
      {
        "type": "o",
        "key": "そく",
        "word": "約束",
        "reading": "やくそく",
        "meaning": "약속"
      },
      {
        "type": "o",
        "key": "そく",
        "word": "結束",
        "reading": "けっそく",
        "meaning": "결속"
      },
      {
        "type": "k",
        "key": "たば",
        "word": "束",
        "reading": "たば",
        "meaning": "다발"
      },
      {
        "type": "k",
        "key": "たば",
        "word": "花束",
        "reading": "はなたば",
        "meaning": "꽃다발"
      }
    ]
  },
  {
    "char": "似",
    "level": "N3",
    "korean": "닮을 사",
    "meaning": "닮다, 비슷하다",
    "on": [
      "じ"
    ],
    "kun": [
      "に.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "じ",
        "word": "類似",
        "reading": "るいじ",
        "meaning": "유사함"
      },
      {
        "type": "k",
        "key": "に",
        "word": "似る",
        "reading": "にる",
        "meaning": "닮다"
      },
      {
        "type": "k",
        "key": "に",
        "word": "似合う",
        "reading": "にあう",
        "meaning": "잘 어울리다"
      }
    ]
  },
  {
    "char": "列",
    "level": "N3",
    "korean": "벌일 렬(열)",
    "meaning": "줄, 열",
    "on": [
      "れつ"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "れつ",
        "word": "列車",
        "reading": "れっしゃ",
        "meaning": "열차"
      },
      {
        "type": "o",
        "key": "れつ",
        "word": "行列",
        "reading": "ぎょうれつ",
        "meaning": "행렬"
      },
      {
        "type": "o",
        "key": "れつ",
        "word": "列",
        "reading": "れつ",
        "meaning": "줄"
      }
    ]
  },
  {
    "char": "探",
    "level": "N3",
    "korean": "찾을 탐",
    "meaning": "찾다, 탐색하다",
    "on": [
      "たん"
    ],
    "kun": [
      "さが.す",
      "さぐ.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "たん",
        "word": "探検",
        "reading": "たんけん",
        "meaning": "탐험"
      },
      {
        "type": "o",
        "key": "たん",
        "word": "探偵",
        "reading": "たんてい",
        "meaning": "탐정"
      },
      {
        "type": "k",
        "key": "さが",
        "word": "探す",
        "reading": "さがす",
        "meaning": "찾다"
      },
      {
        "type": "k",
        "key": "さぐ",
        "word": "探る",
        "reading": "さぐる",
        "meaning": "더듬어 찾다, 탐색하다"
      }
    ]
  },
  {
    "char": "逃",
    "level": "N3",
    "korean": "달아날 도",
    "meaning": "도망치다, 놓치다",
    "on": [
      "とう"
    ],
    "kun": [
      "に.げる",
      "に.がす",
      "のが.す",
      "のが.れる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "とう",
        "word": "逃走",
        "reading": "とうそう",
        "meaning": "도주"
      },
      {
        "type": "k",
        "key": "に",
        "word": "逃げる",
        "reading": "にげる",
        "meaning": "도망치다"
      },
      {
        "type": "k",
        "key": "に",
        "word": "逃がす",
        "reading": "にがす",
        "meaning": "도망가게 하다, 놓아주다"
      },
      {
        "type": "k",
        "key": "のが",
        "word": "逃れる",
        "reading": "のがれる",
        "meaning": "벗어나다"
      },
      {
        "type": "k",
        "key": "のが",
        "word": "逃す",
        "reading": "のがす",
        "meaning": "기회나 대상을 놓치다"
      }
    ]
  },
  {
    "char": "遊",
    "level": "N3",
    "korean": "놀 유",
    "meaning": "놀다, 즐기다",
    "on": [
      "ゆう",
      "ゆ"
    ],
    "kun": [
      "あそ.ぶ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ゆう",
        "word": "遊園地",
        "reading": "ゆうえんち",
        "meaning": "놀이공원"
      },
      {
        "type": "o",
        "key": "ゆう",
        "word": "遊泳",
        "reading": "ゆうえい",
        "meaning": "수영"
      },
      {
        "type": "k",
        "key": "あそ",
        "word": "遊ぶ",
        "reading": "あそぶ",
        "meaning": "놀다"
      },
      {
        "type": "o",
        "key": "ゆ",
        "word": "遊山",
        "reading": "ゆさん",
        "meaning": "산이나 들로 놀러 감"
      }
    ]
  },
  {
    "char": "迷",
    "level": "N3",
    "korean": "미혹할 미",
    "meaning": "헤매다, 망설이다",
    "on": [
      "めい"
    ],
    "kun": [
      "まよ.う"
    ],
    "examples": [
      {
        "type": "o",
        "key": "めい",
        "word": "迷惑",
        "reading": "めいわく",
        "meaning": "민폐"
      },
      {
        "type": "k",
        "key": "まよ",
        "word": "迷う",
        "reading": "まよう",
        "meaning": "헤매다, 망설이다"
      }
    ]
  },
  {
    "char": "夢",
    "level": "N3",
    "korean": "꿈 몽",
    "meaning": "꿈",
    "on": [
      "む"
    ],
    "kun": [
      "ゆめ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "む",
        "word": "夢中",
        "reading": "むちゅう",
        "meaning": "몰두함"
      },
      {
        "type": "o",
        "key": "む",
        "word": "悪夢",
        "reading": "あくむ",
        "meaning": "악몽"
      },
      {
        "type": "k",
        "key": "ゆめ",
        "word": "夢",
        "reading": "ゆめ",
        "meaning": "꿈"
      }
    ]
  },
  {
    "char": "君",
    "level": "N3",
    "korean": "임금 군",
    "meaning": "임금, 너, 군",
    "on": [
      "くん"
    ],
    "kun": [
      "きみ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "くん",
        "word": "君主",
        "reading": "くんしゅ",
        "meaning": "군주"
      },
      {
        "type": "k",
        "key": "きみ",
        "word": "君",
        "reading": "きみ",
        "meaning": "너"
      },
      {
        "type": "o",
        "key": "くん",
        "word": "君",
        "reading": "くん",
        "meaning": "군, 이름 뒤에 붙는 호칭"
      }
    ]
  },
  {
    "char": "閉",
    "level": "N3",
    "korean": "닫을 폐",
    "meaning": "닫다, 닫히다",
    "on": [
      "へい"
    ],
    "kun": [
      "と.じる",
      "と.ざす",
      "し.める",
      "し.まる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "へい",
        "word": "閉店",
        "reading": "へいてん",
        "meaning": "폐점"
      },
      {
        "type": "o",
        "key": "へい",
        "word": "閉会",
        "reading": "へいかい",
        "meaning": "폐회"
      },
      {
        "type": "k",
        "key": "と",
        "word": "閉じる",
        "reading": "とじる",
        "meaning": "닫다, 닫히다; 책이나 눈을 감다"
      },
      {
        "type": "k",
        "key": "し",
        "word": "閉める",
        "reading": "しめる",
        "meaning": "닫다"
      },
      {
        "type": "k",
        "key": "し",
        "word": "閉まる",
        "reading": "しまる",
        "meaning": "닫히다"
      },
      {
        "type": "k",
        "key": "と",
        "word": "閉ざす",
        "reading": "とざす",
        "meaning": "닫아 막다, 차단하다"
      }
    ]
  },
  {
    "char": "緒",
    "level": "N3",
    "korean": "실마리 서",
    "meaning": "실마리, 끈",
    "on": [
      "しょ",
      "ちょ"
    ],
    "kun": [
      "お"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しょ",
        "word": "一緒",
        "reading": "いっしょ",
        "meaning": "함께"
      },
      {
        "type": "o",
        "key": "ちょ",
        "word": "端緒",
        "reading": "たんちょ",
        "meaning": "단서, 실마리"
      },
      {
        "type": "k",
        "key": "お",
        "word": "鼻緒",
        "reading": "はなお",
        "meaning": "일본식 신발의 발가락 끈"
      }
    ]
  },
  {
    "char": "折",
    "level": "N3",
    "korean": "꺾을 절",
    "meaning": "접다, 꺾다",
    "on": [
      "せつ"
    ],
    "kun": [
      "お.る",
      "おり",
      "お.れる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "せつ",
        "word": "骨折",
        "reading": "こっせつ",
        "meaning": "골절"
      },
      {
        "type": "o",
        "key": "せつ",
        "word": "右折",
        "reading": "うせつ",
        "meaning": "우회전"
      },
      {
        "type": "k",
        "key": "お",
        "word": "折る",
        "reading": "おる",
        "meaning": "접다, 꺾다"
      },
      {
        "type": "k",
        "key": "お",
        "word": "折れる",
        "reading": "おれる",
        "meaning": "꺾이다"
      },
      {
        "type": "k",
        "key": "おり",
        "word": "折",
        "reading": "おり",
        "meaning": "때, 기회"
      }
    ]
  },
  {
    "char": "草",
    "level": "N3",
    "korean": "풀 초",
    "meaning": "풀, 초안",
    "on": [
      "そう"
    ],
    "kun": [
      "くさ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "そう",
        "word": "草原",
        "reading": "そうげん",
        "meaning": "초원"
      },
      {
        "type": "o",
        "key": "そう",
        "word": "雑草",
        "reading": "ざっそう",
        "meaning": "잡초"
      },
      {
        "type": "k",
        "key": "くさ",
        "word": "草",
        "reading": "くさ",
        "meaning": "풀"
      }
    ]
  },
  {
    "char": "暮",
    "level": "N3",
    "korean": "저물 모",
    "meaning": "저물다, 생활하다",
    "on": [
      "ぼ"
    ],
    "kun": [
      "く.れる",
      "く.らす"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ぼ",
        "word": "歳暮",
        "reading": "せいぼ",
        "meaning": "연말, 연말 선물"
      },
      {
        "type": "k",
        "key": "く",
        "word": "暮れる",
        "reading": "くれる",
        "meaning": "저물다"
      },
      {
        "type": "k",
        "key": "く",
        "word": "暮らす",
        "reading": "くらす",
        "meaning": "살다, 생활하다"
      }
    ]
  },
  {
    "char": "酒",
    "level": "N3",
    "korean": "술 주",
    "meaning": "술",
    "on": [
      "しゅ"
    ],
    "kun": [
      "さけ",
      "さか"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しゅ",
        "word": "日本酒",
        "reading": "にほんしゅ",
        "meaning": "일본술"
      },
      {
        "type": "o",
        "key": "しゅ",
        "word": "飲酒",
        "reading": "いんしゅ",
        "meaning": "음주"
      },
      {
        "type": "k",
        "key": "さけ",
        "word": "酒",
        "reading": "さけ",
        "meaning": "술"
      },
      {
        "type": "k",
        "key": "さか",
        "word": "酒屋",
        "reading": "さかや",
        "meaning": "술 가게"
      }
    ]
  },
  {
    "char": "悲",
    "level": "N3",
    "korean": "슬플 비",
    "meaning": "슬프다",
    "on": [
      "ひ"
    ],
    "kun": [
      "かな.しい",
      "かな.しむ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ひ",
        "word": "悲劇",
        "reading": "ひげき",
        "meaning": "비극"
      },
      {
        "type": "o",
        "key": "ひ",
        "word": "悲鳴",
        "reading": "ひめい",
        "meaning": "비명"
      },
      {
        "type": "k",
        "key": "かな",
        "word": "悲しい",
        "reading": "かなしい",
        "meaning": "슬프다"
      },
      {
        "type": "k",
        "key": "かな",
        "word": "悲しむ",
        "reading": "かなしむ",
        "meaning": "슬퍼하다"
      }
    ]
  },
  {
    "char": "晴",
    "level": "N3",
    "korean": "갤 청",
    "meaning": "날이 개다, 맑다",
    "on": [
      "せい"
    ],
    "kun": [
      "は.れる",
      "は.らす"
    ],
    "examples": [
      {
        "type": "o",
        "key": "せい",
        "word": "晴天",
        "reading": "せいてん",
        "meaning": "맑은 날씨"
      },
      {
        "type": "k",
        "key": "は",
        "word": "晴れる",
        "reading": "はれる",
        "meaning": "날이 개다"
      },
      {
        "type": "k",
        "key": "は",
        "word": "晴らす",
        "reading": "はらす",
        "meaning": "기분이나 의심을 풀다"
      }
    ]
  },
  {
    "char": "掛",
    "level": "N3",
    "korean": "걸 괘",
    "meaning": "걸다, 걸리다",
    "on": [],
    "kun": [
      "か.ける",
      "か.かる",
      "かかり"
    ],
    "examples": [
      {
        "type": "k",
        "key": "か",
        "word": "掛ける",
        "reading": "かける",
        "meaning": "걸다"
      },
      {
        "type": "k",
        "key": "か",
        "word": "掛かる",
        "reading": "かかる",
        "meaning": "걸리다"
      },
      {
        "type": "k",
        "key": "か",
        "word": "腰掛ける",
        "reading": "こしかける",
        "meaning": "걸터앉다"
      },
      {
        "type": "k",
        "key": "かかり",
        "word": "掛かり",
        "reading": "かかり",
        "meaning": "비용, 경비"
      }
    ]
  },
  {
    "char": "到",
    "level": "N3",
    "korean": "이를 도",
    "meaning": "이르다, 도달하다",
    "on": [
      "とう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "とう",
        "word": "到着",
        "reading": "とうちゃく",
        "meaning": "도착"
      },
      {
        "type": "o",
        "key": "とう",
        "word": "到達",
        "reading": "とうたつ",
        "meaning": "도달"
      },
      {
        "type": "o",
        "key": "とう",
        "word": "到底",
        "reading": "とうてい",
        "meaning": "도저히"
      }
    ]
  },
  {
    "char": "寝",
    "level": "N3",
    "korean": "잘 침",
    "meaning": "자다, 눕다",
    "on": [
      "しん"
    ],
    "kun": [
      "ね.る",
      "ね.かす"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しん",
        "word": "寝室",
        "reading": "しんしつ",
        "meaning": "침실"
      },
      {
        "type": "o",
        "key": "しん",
        "word": "寝具",
        "reading": "しんぐ",
        "meaning": "침구"
      },
      {
        "type": "k",
        "key": "ね",
        "word": "寝る",
        "reading": "ねる",
        "meaning": "자다"
      },
      {
        "type": "k",
        "key": "ね",
        "word": "寝かす",
        "reading": "ねかす",
        "meaning": "재우다"
      }
    ]
  },
  {
    "char": "盗",
    "level": "N3",
    "korean": "도둑 도",
    "meaning": "훔치다",
    "on": [
      "とう"
    ],
    "kun": [
      "ぬす.む"
    ],
    "examples": [
      {
        "type": "o",
        "key": "とう",
        "word": "強盗",
        "reading": "ごうとう",
        "meaning": "강도"
      },
      {
        "type": "o",
        "key": "とう",
        "word": "盗難",
        "reading": "とうなん",
        "meaning": "도난"
      },
      {
        "type": "k",
        "key": "ぬす",
        "word": "盗む",
        "reading": "ぬすむ",
        "meaning": "훔치다"
      }
    ]
  },
  {
    "char": "吸",
    "level": "N3",
    "korean": "마실 흡",
    "meaning": "빨아들이다, 흡입하다",
    "on": [
      "きゅう"
    ],
    "kun": [
      "す.う"
    ],
    "examples": [
      {
        "type": "o",
        "key": "きゅう",
        "word": "呼吸",
        "reading": "こきゅう",
        "meaning": "호흡"
      },
      {
        "type": "o",
        "key": "きゅう",
        "word": "吸収",
        "reading": "きゅうしゅう",
        "meaning": "흡수"
      },
      {
        "type": "k",
        "key": "す",
        "word": "吸う",
        "reading": "すう",
        "meaning": "빨아들이다"
      }
    ]
  },
  {
    "char": "陽",
    "level": "N3",
    "korean": "볕 양",
    "meaning": "햇빛, 양의 성질",
    "on": [
      "よう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "よう",
        "word": "太陽",
        "reading": "たいよう",
        "meaning": "태양"
      },
      {
        "type": "o",
        "key": "よう",
        "word": "陽気",
        "reading": "ようき",
        "meaning": "명랑함, 날씨"
      },
      {
        "type": "o",
        "key": "よう",
        "word": "陽性",
        "reading": "ようせい",
        "meaning": "양성"
      }
    ]
  },
  {
    "char": "御",
    "level": "N3",
    "korean": "거느릴 어",
    "meaning": "존경, 공손함",
    "on": [
      "ぎょ",
      "ご"
    ],
    "kun": [
      "おん",
      "お"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ぎょ",
        "word": "御者",
        "reading": "ぎょしゃ",
        "meaning": "마차를 모는 사람"
      },
      {
        "type": "o",
        "key": "ご",
        "word": "御飯",
        "reading": "ごはん",
        "meaning": "밥"
      },
      {
        "type": "k",
        "key": "お",
        "word": "御茶",
        "reading": "おちゃ",
        "meaning": "차"
      },
      {
        "type": "k",
        "key": "おん",
        "word": "御中",
        "reading": "おんちゅう",
        "meaning": "귀중(기관·단체 앞으로 보내는 편지의 경칭)"
      }
    ]
  },
  {
    "char": "歯",
    "level": "N3",
    "korean": "이 치",
    "meaning": "이, 치아",
    "on": [
      "し"
    ],
    "kun": [
      "は"
    ],
    "examples": [
      {
        "type": "o",
        "key": "し",
        "word": "歯科",
        "reading": "しか",
        "meaning": "치과"
      },
      {
        "type": "k",
        "key": "は",
        "word": "歯車",
        "reading": "はぐるま",
        "meaning": "톱니바퀴"
      },
      {
        "type": "k",
        "key": "は",
        "word": "歯",
        "reading": "は",
        "meaning": "이"
      },
      {
        "type": "k",
        "key": "は",
        "word": "歯磨き",
        "reading": "はみがき",
        "meaning": "양치"
      }
    ]
  },
  {
    "char": "忘",
    "level": "N3",
    "korean": "잊을 망",
    "meaning": "잊다",
    "on": [
      "ぼう"
    ],
    "kun": [
      "わす.れる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ぼう",
        "word": "忘年会",
        "reading": "ぼうねんかい",
        "meaning": "송년회"
      },
      {
        "type": "k",
        "key": "わす",
        "word": "忘れる",
        "reading": "わすれる",
        "meaning": "잊다"
      },
      {
        "type": "k",
        "key": "わす",
        "word": "忘れ物",
        "reading": "わすれもの",
        "meaning": "잃어버린 물건"
      }
    ]
  },
  {
    "char": "雪",
    "level": "N3",
    "korean": "눈 설",
    "meaning": "눈",
    "on": [
      "せつ"
    ],
    "kun": [
      "ゆき"
    ],
    "examples": [
      {
        "type": "o",
        "key": "せつ",
        "word": "積雪",
        "reading": "せきせつ",
        "meaning": "적설"
      },
      {
        "type": "o",
        "key": "せつ",
        "word": "降雪",
        "reading": "こうせつ",
        "meaning": "강설"
      },
      {
        "type": "k",
        "key": "ゆき",
        "word": "雪",
        "reading": "ゆき",
        "meaning": "눈"
      },
      {
        "type": "k",
        "key": "ゆき",
        "word": "大雪",
        "reading": "おおゆき",
        "meaning": "폭설"
      }
    ]
  },
  {
    "char": "吹",
    "level": "N3",
    "korean": "불 취",
    "meaning": "불다, 바람이 불다",
    "on": [
      "すい"
    ],
    "kun": [
      "ふ.く"
    ],
    "examples": [
      {
        "type": "o",
        "key": "すい",
        "word": "吹奏楽",
        "reading": "すいそうがく",
        "meaning": "관악 합주"
      },
      {
        "type": "k",
        "key": "ふ",
        "word": "吹く",
        "reading": "ふく",
        "meaning": "불다"
      }
    ]
  },
  {
    "char": "娘",
    "level": "N3",
    "korean": "아가씨 낭(랑)",
    "meaning": "딸, 젊은 여성",
    "on": [],
    "kun": [
      "むすめ"
    ],
    "examples": [
      {
        "type": "k",
        "key": "むすめ",
        "word": "娘",
        "reading": "むすめ",
        "meaning": "딸, 아가씨"
      },
      {
        "type": "k",
        "key": "むすめ",
        "word": "一人娘",
        "reading": "ひとりむすめ",
        "meaning": "외동딸"
      }
    ]
  },
  {
    "char": "誤",
    "level": "N3",
    "korean": "그르칠 오",
    "meaning": "잘못하다, 틀리다",
    "on": [
      "ご"
    ],
    "kun": [
      "あやま.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ご",
        "word": "誤解",
        "reading": "ごかい",
        "meaning": "오해"
      },
      {
        "type": "o",
        "key": "ご",
        "word": "誤字",
        "reading": "ごじ",
        "meaning": "틀린 글자"
      },
      {
        "type": "k",
        "key": "あやま",
        "word": "誤る",
        "reading": "あやまる",
        "meaning": "잘못하다"
      }
    ]
  },
  {
    "char": "慣",
    "level": "N3",
    "korean": "익숙할 관",
    "meaning": "익숙하다, 습관",
    "on": [
      "かん"
    ],
    "kun": [
      "な.れる",
      "な.らす"
    ],
    "examples": [
      {
        "type": "o",
        "key": "かん",
        "word": "習慣",
        "reading": "しゅうかん",
        "meaning": "습관"
      },
      {
        "type": "o",
        "key": "かん",
        "word": "慣用",
        "reading": "かんよう",
        "meaning": "관용"
      },
      {
        "type": "k",
        "key": "な",
        "word": "慣れる",
        "reading": "なれる",
        "meaning": "익숙해지다"
      },
      {
        "type": "k",
        "key": "な",
        "word": "慣らす",
        "reading": "ならす",
        "meaning": "익숙하게 하다"
      }
    ]
  },
  {
    "char": "礼",
    "level": "N3",
    "korean": "예도 례(예)",
    "meaning": "예의, 감사, 인사",
    "on": [
      "れい",
      "らい"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "れい",
        "word": "礼儀",
        "reading": "れいぎ",
        "meaning": "예의"
      },
      {
        "type": "o",
        "key": "れい",
        "word": "お礼",
        "reading": "おれい",
        "meaning": "감사, 사례"
      },
      {
        "type": "o",
        "key": "らい",
        "word": "礼拝",
        "reading": "らいはい",
        "meaning": "예배"
      }
    ]
  },
  {
    "char": "窓",
    "level": "N3",
    "korean": "창 창",
    "meaning": "창문",
    "on": [
      "そう"
    ],
    "kun": [
      "まど"
    ],
    "examples": [
      {
        "type": "o",
        "key": "そう",
        "word": "同窓会",
        "reading": "どうそうかい",
        "meaning": "동창회"
      },
      {
        "type": "k",
        "key": "まど",
        "word": "窓",
        "reading": "まど",
        "meaning": "창문"
      },
      {
        "type": "k",
        "key": "まど",
        "word": "窓口",
        "reading": "まどぐち",
        "meaning": "창구"
      }
    ]
  },
  {
    "char": "昔",
    "level": "N3",
    "korean": "예 석",
    "meaning": "옛날",
    "on": [
      "せき",
      "しゃく"
    ],
    "kun": [
      "むかし"
    ],
    "examples": [
      {
        "type": "o",
        "key": "せき",
        "word": "昔日",
        "reading": "せきじつ",
        "meaning": "지난날"
      },
      {
        "type": "o",
        "key": "しゃく",
        "word": "今昔",
        "reading": "こんじゃく",
        "meaning": "예와 지금"
      },
      {
        "type": "k",
        "key": "むかし",
        "word": "昔",
        "reading": "むかし",
        "meaning": "옛날"
      }
    ]
  },
  {
    "char": "貧",
    "level": "N3",
    "korean": "가난할 빈",
    "meaning": "가난하다, 부족하다",
    "on": [
      "ひん",
      "びん"
    ],
    "kun": [
      "まず.しい"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ひん",
        "word": "貧困",
        "reading": "ひんこん",
        "meaning": "빈곤"
      },
      {
        "type": "o",
        "key": "びん",
        "word": "貧乏",
        "reading": "びんぼう",
        "meaning": "가난함"
      },
      {
        "type": "k",
        "key": "まず",
        "word": "貧しい",
        "reading": "まずしい",
        "meaning": "가난하다"
      }
    ]
  },
  {
    "char": "怒",
    "level": "N3",
    "korean": "성낼 노",
    "meaning": "화내다, 분노",
    "on": [
      "ど"
    ],
    "kun": [
      "いか.る",
      "おこ.る"
    ],
    "examples": [
      {
        "type": "k",
        "key": "いか",
        "word": "怒る",
        "reading": "いかる",
        "meaning": "분노하다"
      },
      {
        "type": "k",
        "key": "おこ",
        "word": "怒る",
        "reading": "おこる",
        "meaning": "화내다"
      },
      {
        "type": "o",
        "key": "ど",
        "word": "激怒",
        "reading": "げきど",
        "meaning": "격노"
      },
      {
        "type": "k",
        "key": "いか",
        "word": "怒り",
        "reading": "いかり",
        "meaning": "분노"
      }
    ]
  },
  {
    "char": "泳",
    "level": "N3",
    "korean": "헤엄칠 영",
    "meaning": "헤엄치다",
    "on": [
      "えい"
    ],
    "kun": [
      "およ.ぐ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "えい",
        "word": "水泳",
        "reading": "すいえい",
        "meaning": "수영"
      },
      {
        "type": "o",
        "key": "えい",
        "word": "競泳",
        "reading": "きょうえい",
        "meaning": "경영(수영 경기)"
      },
      {
        "type": "k",
        "key": "およ",
        "word": "泳ぐ",
        "reading": "およぐ",
        "meaning": "헤엄치다"
      }
    ]
  },
  {
    "char": "祖",
    "level": "N3",
    "korean": "할아비 조",
    "meaning": "조상, 시조",
    "on": [
      "そ"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "そ",
        "word": "祖父",
        "reading": "そふ",
        "meaning": "할아버지"
      },
      {
        "type": "o",
        "key": "そ",
        "word": "祖母",
        "reading": "そぼ",
        "meaning": "할머니"
      },
      {
        "type": "o",
        "key": "そ",
        "word": "先祖",
        "reading": "せんぞ",
        "meaning": "조상"
      }
    ]
  },
  {
    "char": "杯",
    "level": "N3",
    "korean": "잔 배",
    "meaning": "잔, 잔 수",
    "on": [
      "はい"
    ],
    "kun": [
      "さかずき"
    ],
    "examples": [
      {
        "type": "o",
        "key": "はい",
        "word": "一杯",
        "reading": "いっぱい",
        "meaning": "한 잔, 가득"
      },
      {
        "type": "o",
        "key": "はい",
        "word": "乾杯",
        "reading": "かんぱい",
        "meaning": "건배"
      },
      {
        "type": "k",
        "key": "さかずき",
        "word": "杯",
        "reading": "さかずき",
        "meaning": "술잔"
      }
    ]
  },
  {
    "char": "疲",
    "level": "N3",
    "korean": "피곤할 피",
    "meaning": "피곤하다, 지치다",
    "on": [
      "ひ"
    ],
    "kun": [
      "つか.れる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ひ",
        "word": "疲労",
        "reading": "ひろう",
        "meaning": "피로"
      },
      {
        "type": "k",
        "key": "つか",
        "word": "疲れる",
        "reading": "つかれる",
        "meaning": "피곤하다"
      },
      {
        "type": "k",
        "key": "つか",
        "word": "疲れ",
        "reading": "つかれ",
        "meaning": "피로"
      }
    ]
  },
  {
    "char": "皆",
    "level": "N3",
    "korean": "다 개",
    "meaning": "모두",
    "on": [
      "かい"
    ],
    "kun": [
      "みな"
    ],
    "examples": [
      {
        "type": "o",
        "key": "かい",
        "word": "皆勤",
        "reading": "かいきん",
        "meaning": "개근"
      },
      {
        "type": "k",
        "key": "みな",
        "word": "皆",
        "reading": "みな",
        "meaning": "모두"
      },
      {
        "type": "k",
        "key": "みな",
        "word": "皆さん",
        "reading": "みなさん",
        "meaning": "여러분"
      }
    ]
  },
  {
    "char": "鳴",
    "level": "N3",
    "korean": "울 명",
    "meaning": "울다, 소리 나다",
    "on": [
      "めい"
    ],
    "kun": [
      "な.く",
      "な.る",
      "な.らす"
    ],
    "examples": [
      {
        "type": "o",
        "key": "めい",
        "word": "悲鳴",
        "reading": "ひめい",
        "meaning": "비명"
      },
      {
        "type": "o",
        "key": "めい",
        "word": "共鳴",
        "reading": "きょうめい",
        "meaning": "공명"
      },
      {
        "type": "k",
        "key": "な",
        "word": "鳴く",
        "reading": "なく",
        "meaning": "동물이 울다"
      },
      {
        "type": "k",
        "key": "な",
        "word": "鳴る",
        "reading": "なる",
        "meaning": "소리 나다"
      },
      {
        "type": "k",
        "key": "な",
        "word": "鳴らす",
        "reading": "ならす",
        "meaning": "소리를 내다"
      }
    ]
  },
  {
    "char": "腹",
    "level": "N3",
    "korean": "배 복",
    "meaning": "배, 속마음",
    "on": [
      "ふく"
    ],
    "kun": [
      "はら"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ふく",
        "word": "腹痛",
        "reading": "ふくつう",
        "meaning": "복통"
      },
      {
        "type": "o",
        "key": "ふく",
        "word": "空腹",
        "reading": "くうふく",
        "meaning": "공복"
      },
      {
        "type": "k",
        "key": "はら",
        "word": "腹",
        "reading": "はら",
        "meaning": "배"
      },
      {
        "type": "k",
        "key": "はら",
        "word": "腹が立つ",
        "reading": "はらがたつ",
        "meaning": "화가 나다"
      }
    ]
  },
  {
    "char": "煙",
    "level": "N3",
    "korean": "연기 연",
    "meaning": "연기, 연기가 나다",
    "on": [
      "えん"
    ],
    "kun": [
      "けむ.る",
      "けむり",
      "けむ.い"
    ],
    "examples": [
      {
        "type": "o",
        "key": "えん",
        "word": "禁煙",
        "reading": "きんえん",
        "meaning": "금연"
      },
      {
        "type": "o",
        "key": "えん",
        "word": "喫煙",
        "reading": "きつえん",
        "meaning": "흡연"
      },
      {
        "type": "k",
        "key": "けむり",
        "word": "煙",
        "reading": "けむり",
        "meaning": "연기"
      },
      {
        "type": "k",
        "key": "けむ",
        "word": "煙い",
        "reading": "けむい",
        "meaning": "연기로 인해 눈이나 목이 맵다"
      },
      {
        "type": "k",
        "key": "けむ",
        "word": "煙る",
        "reading": "けむる",
        "meaning": "연기가 나다, 안개나 연기로 흐릿하다"
      }
    ]
  },
  {
    "char": "眠",
    "level": "N3",
    "korean": "잠잘 면",
    "meaning": "잠자다, 졸리다",
    "on": [
      "みん"
    ],
    "kun": [
      "ねむ.る",
      "ねむ.い"
    ],
    "examples": [
      {
        "type": "o",
        "key": "みん",
        "word": "睡眠",
        "reading": "すいみん",
        "meaning": "수면"
      },
      {
        "type": "o",
        "key": "みん",
        "word": "不眠",
        "reading": "ふみん",
        "meaning": "불면"
      },
      {
        "type": "k",
        "key": "ねむ",
        "word": "眠る",
        "reading": "ねむる",
        "meaning": "잠자다"
      },
      {
        "type": "k",
        "key": "ねむ",
        "word": "眠い",
        "reading": "ねむい",
        "meaning": "졸리다"
      }
    ]
  },
  {
    "char": "怖",
    "level": "N3",
    "korean": "두려워할 포",
    "meaning": "무섭다, 두렵다",
    "on": [
      "ふ"
    ],
    "kun": [
      "こわ.い"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ふ",
        "word": "恐怖",
        "reading": "きょうふ",
        "meaning": "공포"
      },
      {
        "type": "k",
        "key": "こわ",
        "word": "怖い",
        "reading": "こわい",
        "meaning": "무섭다"
      }
    ]
  },
  {
    "char": "頂",
    "level": "N3",
    "korean": "정수리 정",
    "meaning": "꼭대기, 받다의 겸양",
    "on": [
      "ちょう"
    ],
    "kun": [
      "いただ.く",
      "いただき"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ちょう",
        "word": "頂上",
        "reading": "ちょうじょう",
        "meaning": "정상"
      },
      {
        "type": "o",
        "key": "ちょう",
        "word": "山頂",
        "reading": "さんちょう",
        "meaning": "산 정상"
      },
      {
        "type": "k",
        "key": "いただ",
        "word": "頂く",
        "reading": "いただく",
        "meaning": "받다, 먹다의 겸양어"
      },
      {
        "type": "k",
        "key": "いただき",
        "word": "頂",
        "reading": "いただき",
        "meaning": "꼭대기"
      }
    ]
  },
  {
    "char": "箱",
    "level": "N3",
    "korean": "상자 상",
    "meaning": "상자",
    "on": [],
    "kun": [
      "はこ"
    ],
    "examples": [
      {
        "type": "k",
        "key": "はこ",
        "word": "箱",
        "reading": "はこ",
        "meaning": "상자"
      },
      {
        "type": "k",
        "key": "はこ",
        "word": "本箱",
        "reading": "ほんばこ",
        "meaning": "책장"
      },
      {
        "type": "k",
        "key": "はこ",
        "word": "弁当箱",
        "reading": "べんとうばこ",
        "meaning": "도시락통"
      }
    ]
  },
  {
    "char": "晩",
    "level": "N3",
    "korean": "늦을 만",
    "meaning": "저녁, 밤",
    "on": [
      "ばん"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "ばん",
        "word": "今晩",
        "reading": "こんばん",
        "meaning": "오늘 밤"
      },
      {
        "type": "o",
        "key": "ばん",
        "word": "毎晩",
        "reading": "まいばん",
        "meaning": "매일 밤"
      },
      {
        "type": "o",
        "key": "ばん",
        "word": "晩御飯",
        "reading": "ばんごはん",
        "meaning": "저녁밥"
      }
    ]
  },
  {
    "char": "髪",
    "level": "N3",
    "korean": "터럭 발",
    "meaning": "머리카락",
    "on": [
      "はつ"
    ],
    "kun": [
      "かみ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "はつ",
        "word": "散髪",
        "reading": "さんぱつ",
        "meaning": "이발"
      },
      {
        "type": "o",
        "key": "はつ",
        "word": "毛髪",
        "reading": "もうはつ",
        "meaning": "모발"
      },
      {
        "type": "k",
        "key": "かみ",
        "word": "髪",
        "reading": "かみ",
        "meaning": "머리카락"
      },
      {
        "type": "k",
        "key": "かみ",
        "word": "髪の毛",
        "reading": "かみのけ",
        "meaning": "머리카락"
      }
    ]
  },
  {
    "char": "忙",
    "level": "N3",
    "korean": "바쁠 망",
    "meaning": "바쁘다",
    "on": [
      "ぼう"
    ],
    "kun": [
      "いそが.しい"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ぼう",
        "word": "多忙",
        "reading": "たぼう",
        "meaning": "매우 바쁨"
      },
      {
        "type": "o",
        "key": "ぼう",
        "word": "繁忙",
        "reading": "はんぼう",
        "meaning": "일이 많아 바쁨"
      },
      {
        "type": "k",
        "key": "いそが",
        "word": "忙しい",
        "reading": "いそがしい",
        "meaning": "바쁘다"
      }
    ]
  },
  {
    "char": "才",
    "level": "N3",
    "korean": "재주 재",
    "meaning": "재능, 재주",
    "on": [
      "さい"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "さい",
        "word": "才能",
        "reading": "さいのう",
        "meaning": "재능"
      },
      {
        "type": "o",
        "key": "さい",
        "word": "天才",
        "reading": "てんさい",
        "meaning": "천재"
      },
      {
        "type": "o",
        "key": "さい",
        "word": "秀才",
        "reading": "しゅうさい",
        "meaning": "수재"
      }
    ]
  },
  {
    "char": "靴",
    "level": "N3",
    "korean": "신 화",
    "meaning": "신발",
    "on": [
      "か"
    ],
    "kun": [
      "くつ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "か",
        "word": "製靴",
        "reading": "せいか",
        "meaning": "제화"
      },
      {
        "type": "k",
        "key": "くつ",
        "word": "靴",
        "reading": "くつ",
        "meaning": "신발"
      },
      {
        "type": "k",
        "key": "くつ",
        "word": "靴下",
        "reading": "くつした",
        "meaning": "양말"
      }
    ]
  },
  {
    "char": "恥",
    "level": "N3",
    "korean": "부끄러울 치",
    "meaning": "부끄럽다, 수치",
    "on": [
      "ち"
    ],
    "kun": [
      "は.じる",
      "はじ",
      "は.じらう",
      "は.ずかしい"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ち",
        "word": "羞恥",
        "reading": "しゅうち",
        "meaning": "수치심"
      },
      {
        "type": "k",
        "key": "は",
        "word": "恥じる",
        "reading": "はじる",
        "meaning": "부끄러워하다"
      },
      {
        "type": "k",
        "key": "はじ",
        "word": "恥",
        "reading": "はじ",
        "meaning": "수치"
      },
      {
        "type": "k",
        "key": "は",
        "word": "恥ずかしい",
        "reading": "はずかしい",
        "meaning": "부끄럽다"
      },
      {
        "type": "k",
        "key": "は",
        "word": "恥じらう",
        "reading": "はじらう",
        "meaning": "수줍어하다, 부끄러워하다"
      }
    ]
  },
  {
    "char": "偶",
    "level": "N3",
    "korean": "짝 우",
    "meaning": "짝, 우연, 짝수",
    "on": [
      "ぐう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "ぐう",
        "word": "偶然",
        "reading": "ぐうぜん",
        "meaning": "우연"
      },
      {
        "type": "o",
        "key": "ぐう",
        "word": "偶数",
        "reading": "ぐうすう",
        "meaning": "짝수"
      },
      {
        "type": "o",
        "key": "ぐう",
        "word": "配偶者",
        "reading": "はいぐうしゃ",
        "meaning": "배우자"
      }
    ]
  },
  {
    "char": "偉",
    "level": "N3",
    "korean": "클 위",
    "meaning": "훌륭하다, 위대하다",
    "on": [
      "い"
    ],
    "kun": [
      "えら.い"
    ],
    "examples": [
      {
        "type": "o",
        "key": "い",
        "word": "偉大",
        "reading": "いだい",
        "meaning": "위대함"
      },
      {
        "type": "o",
        "key": "い",
        "word": "偉人",
        "reading": "いじん",
        "meaning": "위인"
      },
      {
        "type": "k",
        "key": "えら",
        "word": "偉い",
        "reading": "えらい",
        "meaning": "훌륭하다"
      }
    ]
  },
  {
    "char": "猫",
    "level": "N3",
    "korean": "고양이 묘",
    "meaning": "고양이",
    "on": [
      "びょう"
    ],
    "kun": [
      "ねこ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "びょう",
        "word": "愛猫",
        "reading": "あいびょう",
        "meaning": "사랑하는 반려묘"
      },
      {
        "type": "k",
        "key": "ねこ",
        "word": "猫",
        "reading": "ねこ",
        "meaning": "고양이"
      },
      {
        "type": "k",
        "key": "ねこ",
        "word": "子猫",
        "reading": "こねこ",
        "meaning": "새끼 고양이"
      }
    ]
  },
  {
    "char": "幾",
    "level": "N3",
    "korean": "몇 기",
    "meaning": "몇, 얼마",
    "on": [
      "き"
    ],
    "kun": [
      "いく"
    ],
    "examples": [
      {
        "type": "o",
        "key": "き",
        "word": "幾何",
        "reading": "きか",
        "meaning": "기하"
      },
      {
        "type": "k",
        "key": "いく",
        "word": "幾つ",
        "reading": "いくつ",
        "meaning": "몇 개, 몇 살"
      },
      {
        "type": "k",
        "key": "いく",
        "word": "幾ら",
        "reading": "いくら",
        "meaning": "얼마"
      },
      {
        "type": "k",
        "key": "いく",
        "word": "幾分",
        "reading": "いくぶん",
        "meaning": "어느 정도, 다소"
      }
    ]
  },
  {
    "char": "党",
    "level": "N2",
    "korean": "무리 당",
    "meaning": "정당, 무리",
    "on": [
      "とう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "とう",
        "word": "政党",
        "reading": "せいとう",
        "meaning": "정당"
      },
      {
        "type": "o",
        "key": "とう",
        "word": "与党",
        "reading": "よとう",
        "meaning": "여당"
      },
      {
        "type": "o",
        "key": "とう",
        "word": "野党",
        "reading": "やとう",
        "meaning": "야당"
      }
    ]
  },
  {
    "char": "協",
    "level": "N2",
    "korean": "화합할 협",
    "meaning": "협력하다, 협의하다",
    "on": [
      "きょう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "きょう",
        "word": "協力",
        "reading": "きょうりょく",
        "meaning": "협력"
      },
      {
        "type": "o",
        "key": "きょう",
        "word": "協会",
        "reading": "きょうかい",
        "meaning": "협회"
      },
      {
        "type": "o",
        "key": "きょう",
        "word": "協議",
        "reading": "きょうぎ",
        "meaning": "협의"
      }
    ]
  },
  {
    "char": "総",
    "level": "N2",
    "korean": "거느릴 총",
    "meaning": "전체, 종합",
    "on": [
      "そう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "そう",
        "word": "総合",
        "reading": "そうごう",
        "meaning": "종합"
      },
      {
        "type": "o",
        "key": "そう",
        "word": "総数",
        "reading": "そうすう",
        "meaning": "총수"
      },
      {
        "type": "o",
        "key": "そう",
        "word": "総理",
        "reading": "そうり",
        "meaning": "총리"
      },
      {
        "type": "o",
        "key": "そう",
        "word": "総理大臣",
        "reading": "そうりだいじん",
        "meaning": "내각총리대신, 총리"
      }
    ]
  },
  {
    "char": "領",
    "level": "N2",
    "korean": "거느릴 령(영)",
    "meaning": "영역, 받다",
    "on": [
      "りょう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "りょう",
        "word": "領収書",
        "reading": "りょうしゅうしょ",
        "meaning": "영수증"
      },
      {
        "type": "o",
        "key": "りょう",
        "word": "領土",
        "reading": "りょうど",
        "meaning": "영토"
      },
      {
        "type": "o",
        "key": "りょう",
        "word": "領域",
        "reading": "りょういき",
        "meaning": "영역"
      },
      {
        "type": "o",
        "key": "りょう",
        "word": "要領",
        "reading": "ようりょう",
        "meaning": "요령, 요점"
      },
      {
        "type": "o",
        "key": "りょう",
        "word": "領事",
        "reading": "りょうじ",
        "meaning": "영사"
      }
    ]
  },
  {
    "char": "設",
    "level": "N2",
    "korean": "베풀 설",
    "meaning": "설치하다, 마련하다",
    "on": [
      "せつ"
    ],
    "kun": [
      "もう.ける"
    ],
    "examples": [
      {
        "type": "o",
        "key": "せつ",
        "word": "設備",
        "reading": "せつび",
        "meaning": "설비"
      },
      {
        "type": "o",
        "key": "せつ",
        "word": "設計",
        "reading": "せっけい",
        "meaning": "설계"
      },
      {
        "type": "k",
        "key": "もう",
        "word": "設ける",
        "reading": "もうける",
        "meaning": "설치하다, 마련하다"
      }
    ]
  },
  {
    "char": "保",
    "level": "N2",
    "korean": "지킬 보",
    "meaning": "유지하다, 보호하다",
    "on": [
      "ほ"
    ],
    "kun": [
      "たも.つ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ほ",
        "word": "保険",
        "reading": "ほけん",
        "meaning": "보험"
      },
      {
        "type": "o",
        "key": "ほ",
        "word": "保存",
        "reading": "ほぞん",
        "meaning": "보존"
      },
      {
        "type": "k",
        "key": "たも",
        "word": "保つ",
        "reading": "たもつ",
        "meaning": "유지하다"
      }
    ]
  },
  {
    "char": "改",
    "level": "N2",
    "korean": "고칠 개",
    "meaning": "고치다, 새로 하다",
    "on": [
      "かい"
    ],
    "kun": [
      "あらた.める",
      "あらた.まる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "かい",
        "word": "改善",
        "reading": "かいぜん",
        "meaning": "개선"
      },
      {
        "type": "o",
        "key": "かい",
        "word": "改正",
        "reading": "かいせい",
        "meaning": "개정"
      },
      {
        "type": "k",
        "key": "あらた",
        "word": "改める",
        "reading": "あらためる",
        "meaning": "고치다"
      },
      {
        "type": "k",
        "key": "あらた",
        "word": "改まる",
        "reading": "あらたまる",
        "meaning": "바뀌다, 격식을 차리다"
      }
    ]
  },
  {
    "char": "第",
    "level": "N2",
    "korean": "차례 제",
    "meaning": "순서, 차례",
    "on": [
      "だい"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "だい",
        "word": "第一",
        "reading": "だいいち",
        "meaning": "제일"
      },
      {
        "type": "o",
        "key": "だい",
        "word": "次第",
        "reading": "しだい",
        "meaning": "차례, 경위"
      },
      {
        "type": "o",
        "key": "だい",
        "word": "第三者",
        "reading": "だいさんしゃ",
        "meaning": "제삼자"
      }
    ]
  },
  {
    "char": "結",
    "level": "N2",
    "korean": "맺을 결",
    "meaning": "맺다, 묶다",
    "on": [
      "けつ"
    ],
    "kun": [
      "むす.ぶ",
      "ゆ.う",
      "ゆ.わえる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "けつ",
        "word": "結婚",
        "reading": "けっこん",
        "meaning": "결혼"
      },
      {
        "type": "o",
        "key": "けつ",
        "word": "結果",
        "reading": "けっか",
        "meaning": "결과"
      },
      {
        "type": "k",
        "key": "むす",
        "word": "結ぶ",
        "reading": "むすぶ",
        "meaning": "묶다, 맺다"
      },
      {
        "type": "k",
        "key": "ゆ",
        "word": "結う",
        "reading": "ゆう",
        "meaning": "머리를 묶다"
      },
      {
        "type": "k",
        "key": "ゆ",
        "word": "結わえる",
        "reading": "ゆわえる",
        "meaning": "끈 등으로 묶다, 매다"
      }
    ]
  },
  {
    "char": "派",
    "level": "N2",
    "korean": "갈래 파",
    "meaning": "파벌, 갈래, 보내다",
    "on": [
      "は"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "は",
        "word": "派手",
        "reading": "はで",
        "meaning": "화려함"
      },
      {
        "type": "o",
        "key": "は",
        "word": "派遣",
        "reading": "はけん",
        "meaning": "파견"
      },
      {
        "type": "o",
        "key": "は",
        "word": "立派",
        "reading": "りっぱ",
        "meaning": "훌륭함"
      }
    ]
  },
  {
    "char": "府",
    "level": "N2",
    "korean": "마을 부",
    "meaning": "관청, 행정구역",
    "on": [
      "ふ"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "ふ",
        "word": "政府",
        "reading": "せいふ",
        "meaning": "정부"
      },
      {
        "type": "o",
        "key": "ふ",
        "word": "府庁",
        "reading": "ふちょう",
        "meaning": "부청"
      },
      {
        "type": "o",
        "key": "ふ",
        "word": "首府",
        "reading": "しゅふ",
        "meaning": "수도"
      }
    ]
  },
  {
    "char": "査",
    "level": "N2",
    "korean": "조사할 사",
    "meaning": "조사하다, 검사하다",
    "on": [
      "さ"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "さ",
        "word": "調査",
        "reading": "ちょうさ",
        "meaning": "조사"
      },
      {
        "type": "o",
        "key": "さ",
        "word": "検査",
        "reading": "けんさ",
        "meaning": "검사"
      },
      {
        "type": "o",
        "key": "さ",
        "word": "審査",
        "reading": "しんさ",
        "meaning": "심사"
      }
    ]
  },
  {
    "char": "委",
    "level": "N2",
    "korean": "맡길 위",
    "meaning": "맡기다, 위임하다",
    "on": [
      "い"
    ],
    "kun": [
      "ゆだ.ねる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "い",
        "word": "委員",
        "reading": "いいん",
        "meaning": "위원"
      },
      {
        "type": "o",
        "key": "い",
        "word": "委託",
        "reading": "いたく",
        "meaning": "위탁"
      },
      {
        "type": "k",
        "key": "ゆだ",
        "word": "委ねる",
        "reading": "ゆだねる",
        "meaning": "맡기다"
      }
    ]
  },
  {
    "char": "軍",
    "level": "N2",
    "korean": "군사 군",
    "meaning": "군대, 군사",
    "on": [
      "ぐん"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "ぐん",
        "word": "軍隊",
        "reading": "ぐんたい",
        "meaning": "군대"
      },
      {
        "type": "o",
        "key": "ぐん",
        "word": "軍事",
        "reading": "ぐんじ",
        "meaning": "군사"
      },
      {
        "type": "o",
        "key": "ぐん",
        "word": "海軍",
        "reading": "かいぐん",
        "meaning": "해군"
      }
    ]
  },
  {
    "char": "案",
    "level": "N2",
    "korean": "책상 안",
    "meaning": "안, 계획, 생각",
    "on": [
      "あん"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "あん",
        "word": "案内",
        "reading": "あんない",
        "meaning": "안내"
      },
      {
        "type": "o",
        "key": "あん",
        "word": "提案",
        "reading": "ていあん",
        "meaning": "제안"
      },
      {
        "type": "o",
        "key": "あん",
        "word": "案",
        "reading": "あん",
        "meaning": "계획안, 생각"
      }
    ]
  },
  {
    "char": "策",
    "level": "N2",
    "korean": "꾀 책",
    "meaning": "대책, 방책",
    "on": [
      "さく"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "さく",
        "word": "対策",
        "reading": "たいさく",
        "meaning": "대책"
      },
      {
        "type": "o",
        "key": "さく",
        "word": "政策",
        "reading": "せいさく",
        "meaning": "정책"
      },
      {
        "type": "o",
        "key": "さく",
        "word": "散策",
        "reading": "さんさく",
        "meaning": "산책"
      }
    ]
  },
  {
    "char": "団",
    "level": "N2",
    "korean": "둥글 단",
    "meaning": "단체, 덩어리",
    "on": [
      "だん",
      "とん"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "だん",
        "word": "団体",
        "reading": "だんたい",
        "meaning": "단체"
      },
      {
        "type": "o",
        "key": "だん",
        "word": "集団",
        "reading": "しゅうだん",
        "meaning": "집단"
      },
      {
        "type": "o",
        "key": "とん",
        "word": "布団",
        "reading": "ふとん",
        "meaning": "이불, 요"
      }
    ]
  },
  {
    "char": "各",
    "level": "N2",
    "korean": "각각 각",
    "meaning": "각각, 각자",
    "on": [
      "かく"
    ],
    "kun": [
      "おのおの"
    ],
    "examples": [
      {
        "type": "o",
        "key": "かく",
        "word": "各地",
        "reading": "かくち",
        "meaning": "각지"
      },
      {
        "type": "o",
        "key": "かく",
        "word": "各国",
        "reading": "かっこく",
        "meaning": "각국"
      },
      {
        "type": "k",
        "key": "おのおの",
        "word": "各々",
        "reading": "おのおの",
        "meaning": "각각"
      }
    ]
  },
  {
    "char": "島",
    "level": "N2",
    "korean": "섬 도",
    "meaning": "섬",
    "on": [
      "とう"
    ],
    "kun": [
      "しま"
    ],
    "examples": [
      {
        "type": "o",
        "key": "とう",
        "word": "半島",
        "reading": "はんとう",
        "meaning": "반도"
      },
      {
        "type": "o",
        "key": "とう",
        "word": "列島",
        "reading": "れっとう",
        "meaning": "열도"
      },
      {
        "type": "k",
        "key": "しま",
        "word": "島",
        "reading": "しま",
        "meaning": "섬"
      }
    ]
  },
  {
    "char": "革",
    "level": "N2",
    "korean": "가죽 혁",
    "meaning": "가죽, 개혁하다",
    "on": [
      "かく"
    ],
    "kun": [
      "かわ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "かく",
        "word": "改革",
        "reading": "かいかく",
        "meaning": "개혁"
      },
      {
        "type": "o",
        "key": "かく",
        "word": "革命",
        "reading": "かくめい",
        "meaning": "혁명"
      },
      {
        "type": "k",
        "key": "かわ",
        "word": "革",
        "reading": "かわ",
        "meaning": "가죽"
      }
    ]
  },
  {
    "char": "勢",
    "level": "N2",
    "korean": "기세 세",
    "meaning": "기세, 세력",
    "on": [
      "せい"
    ],
    "kun": [
      "いきお.い"
    ],
    "examples": [
      {
        "type": "o",
        "key": "せい",
        "word": "勢力",
        "reading": "せいりょく",
        "meaning": "세력"
      },
      {
        "type": "o",
        "key": "せい",
        "word": "姿勢",
        "reading": "しせい",
        "meaning": "자세"
      },
      {
        "type": "k",
        "key": "いきお",
        "word": "勢い",
        "reading": "いきおい",
        "meaning": "기세"
      }
    ]
  },
  {
    "char": "減",
    "level": "N2",
    "korean": "덜 감",
    "meaning": "줄다, 줄이다",
    "on": [
      "げん"
    ],
    "kun": [
      "へ.る",
      "へ.らす"
    ],
    "examples": [
      {
        "type": "o",
        "key": "げん",
        "word": "減少",
        "reading": "げんしょう",
        "meaning": "감소"
      },
      {
        "type": "o",
        "key": "げん",
        "word": "加減",
        "reading": "かげん",
        "meaning": "가감, 정도"
      },
      {
        "type": "k",
        "key": "へ",
        "word": "減る",
        "reading": "へる",
        "meaning": "줄다"
      },
      {
        "type": "k",
        "key": "へ",
        "word": "減らす",
        "reading": "へらす",
        "meaning": "줄이다"
      }
    ]
  },
  {
    "char": "再",
    "level": "N2",
    "korean": "다시 재",
    "meaning": "다시, 재차",
    "on": [
      "さい",
      "さ"
    ],
    "kun": [
      "ふたた.び"
    ],
    "examples": [
      {
        "type": "o",
        "key": "さい",
        "word": "再開",
        "reading": "さいかい",
        "meaning": "재개"
      },
      {
        "type": "o",
        "key": "さい",
        "word": "再生",
        "reading": "さいせい",
        "meaning": "재생"
      },
      {
        "type": "o",
        "key": "さ",
        "word": "再来年",
        "reading": "さらいねん",
        "meaning": "내후년"
      },
      {
        "type": "k",
        "key": "ふたた",
        "word": "再び",
        "reading": "ふたたび",
        "meaning": "다시"
      }
    ]
  },
  {
    "char": "税",
    "level": "N2",
    "korean": "세금 세",
    "meaning": "세금",
    "on": [
      "ぜい"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "ぜい",
        "word": "税金",
        "reading": "ぜいきん",
        "meaning": "세금"
      },
      {
        "type": "o",
        "key": "ぜい",
        "word": "消費税",
        "reading": "しょうひぜい",
        "meaning": "소비세"
      },
      {
        "type": "o",
        "key": "ぜい",
        "word": "免税",
        "reading": "めんぜい",
        "meaning": "면세"
      }
    ]
  },
  {
    "char": "営",
    "level": "N2",
    "korean": "경영할 영",
    "meaning": "경영하다, 꾸리다",
    "on": [
      "えい"
    ],
    "kun": [
      "いとな.む"
    ],
    "examples": [
      {
        "type": "o",
        "key": "えい",
        "word": "営業",
        "reading": "えいぎょう",
        "meaning": "영업"
      },
      {
        "type": "o",
        "key": "えい",
        "word": "経営",
        "reading": "けいえい",
        "meaning": "경영"
      },
      {
        "type": "k",
        "key": "いとな",
        "word": "営む",
        "reading": "いとなむ",
        "meaning": "경영하다, 영위하다"
      }
    ]
  },
  {
    "char": "比",
    "level": "N2",
    "korean": "견줄 비",
    "meaning": "비교하다, 비율",
    "on": [
      "ひ"
    ],
    "kun": [
      "くら.べる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ひ",
        "word": "比較",
        "reading": "ひかく",
        "meaning": "비교"
      },
      {
        "type": "o",
        "key": "ひ",
        "word": "比率",
        "reading": "ひりつ",
        "meaning": "비율"
      },
      {
        "type": "k",
        "key": "くら",
        "word": "比べる",
        "reading": "くらべる",
        "meaning": "비교하다"
      }
    ]
  },
  {
    "char": "防",
    "level": "N2",
    "korean": "막을 방",
    "meaning": "막다, 방지하다",
    "on": [
      "ぼう"
    ],
    "kun": [
      "ふせ.ぐ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ぼう",
        "word": "防止",
        "reading": "ぼうし",
        "meaning": "방지"
      },
      {
        "type": "o",
        "key": "ぼう",
        "word": "予防",
        "reading": "よぼう",
        "meaning": "예방"
      },
      {
        "type": "k",
        "key": "ふせ",
        "word": "防ぐ",
        "reading": "ふせぐ",
        "meaning": "막다"
      }
    ]
  },
  {
    "char": "補",
    "level": "N2",
    "korean": "기울 보",
    "meaning": "보충하다, 보완하다",
    "on": [
      "ほ"
    ],
    "kun": [
      "おぎな.う"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ほ",
        "word": "補助",
        "reading": "ほじょ",
        "meaning": "보조"
      },
      {
        "type": "o",
        "key": "ほ",
        "word": "補足",
        "reading": "ほそく",
        "meaning": "보충"
      },
      {
        "type": "k",
        "key": "おぎな",
        "word": "補う",
        "reading": "おぎなう",
        "meaning": "보충하다"
      }
    ]
  },
  {
    "char": "導",
    "level": "N2",
    "korean": "인도할 도",
    "meaning": "이끌다, 지도하다",
    "on": [
      "どう"
    ],
    "kun": [
      "みちび.く"
    ],
    "examples": [
      {
        "type": "o",
        "key": "どう",
        "word": "指導",
        "reading": "しどう",
        "meaning": "지도"
      },
      {
        "type": "o",
        "key": "どう",
        "word": "導入",
        "reading": "どうにゅう",
        "meaning": "도입"
      },
      {
        "type": "k",
        "key": "みちび",
        "word": "導く",
        "reading": "みちびく",
        "meaning": "이끌다"
      }
    ]
  },
  {
    "char": "副",
    "level": "N2",
    "korean": "버금 부",
    "meaning": "부차적, 보조",
    "on": [
      "ふく"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "ふく",
        "word": "副作用",
        "reading": "ふくさよう",
        "meaning": "부작용"
      },
      {
        "type": "o",
        "key": "ふく",
        "word": "副詞",
        "reading": "ふくし",
        "meaning": "부사"
      },
      {
        "type": "o",
        "key": "ふく",
        "word": "副業",
        "reading": "ふくぎょう",
        "meaning": "부업"
      }
    ]
  },
  {
    "char": "算",
    "level": "N2",
    "korean": "셈 산",
    "meaning": "계산하다",
    "on": [
      "さん"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "さん",
        "word": "計算",
        "reading": "けいさん",
        "meaning": "계산"
      },
      {
        "type": "o",
        "key": "さん",
        "word": "予算",
        "reading": "よさん",
        "meaning": "예산"
      },
      {
        "type": "o",
        "key": "さん",
        "word": "算数",
        "reading": "さんすう",
        "meaning": "산수"
      }
    ]
  },
  {
    "char": "輸",
    "level": "N2",
    "korean": "보낼 수",
    "meaning": "운송, 수출입",
    "on": [
      "ゆ"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "ゆ",
        "word": "輸入",
        "reading": "ゆにゅう",
        "meaning": "수입"
      },
      {
        "type": "o",
        "key": "ゆ",
        "word": "輸出",
        "reading": "ゆしゅつ",
        "meaning": "수출"
      },
      {
        "type": "o",
        "key": "ゆ",
        "word": "輸送",
        "reading": "ゆそう",
        "meaning": "수송"
      }
    ]
  },
  {
    "char": "述",
    "level": "N2",
    "korean": "펼 술",
    "meaning": "말하다, 서술하다",
    "on": [
      "じゅつ"
    ],
    "kun": [
      "の.べる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "じゅつ",
        "word": "記述",
        "reading": "きじゅつ",
        "meaning": "기술, 서술"
      },
      {
        "type": "o",
        "key": "じゅつ",
        "word": "上述",
        "reading": "じょうじゅつ",
        "meaning": "위에서 서술함"
      },
      {
        "type": "k",
        "key": "の",
        "word": "述べる",
        "reading": "のべる",
        "meaning": "말하다, 서술하다"
      }
    ]
  },
  {
    "char": "線",
    "level": "N2",
    "korean": "줄 선",
    "meaning": "선, 노선",
    "on": [
      "せん"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "せん",
        "word": "線",
        "reading": "せん",
        "meaning": "선"
      },
      {
        "type": "o",
        "key": "せん",
        "word": "路線",
        "reading": "ろせん",
        "meaning": "노선"
      },
      {
        "type": "o",
        "key": "せん",
        "word": "新幹線",
        "reading": "しんかんせん",
        "meaning": "신칸센"
      }
    ]
  },
  {
    "char": "農",
    "level": "N2",
    "korean": "농사 농",
    "meaning": "농업, 농사",
    "on": [
      "のう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "のう",
        "word": "農業",
        "reading": "のうぎょう",
        "meaning": "농업"
      },
      {
        "type": "o",
        "key": "のう",
        "word": "農家",
        "reading": "のうか",
        "meaning": "농가"
      },
      {
        "type": "o",
        "key": "のう",
        "word": "農村",
        "reading": "のうそん",
        "meaning": "농촌"
      }
    ]
  },
  {
    "char": "州",
    "level": "N2",
    "korean": "고을 주",
    "meaning": "주, 지역, 모래섬",
    "on": [
      "しゅう"
    ],
    "kun": [
      "す"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しゅう",
        "word": "九州",
        "reading": "きゅうしゅう",
        "meaning": "규슈"
      },
      {
        "type": "o",
        "key": "しゅう",
        "word": "本州",
        "reading": "ほんしゅう",
        "meaning": "혼슈"
      },
      {
        "type": "k",
        "key": "す",
        "word": "州",
        "reading": "す",
        "meaning": "모래톱"
      },
      {
        "type": "o",
        "key": "しゅう",
        "word": "州",
        "reading": "しゅう",
        "meaning": "주(행정구역)"
      }
    ]
  },
  {
    "char": "武",
    "level": "N2",
    "korean": "호반 무",
    "meaning": "무력, 무술",
    "on": [
      "ぶ",
      "む"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "ぶ",
        "word": "武器",
        "reading": "ぶき",
        "meaning": "무기"
      },
      {
        "type": "o",
        "key": "ぶ",
        "word": "武道",
        "reading": "ぶどう",
        "meaning": "무도"
      },
      {
        "type": "o",
        "key": "む",
        "word": "武者",
        "reading": "むしゃ",
        "meaning": "무사"
      }
    ]
  },
  {
    "char": "象",
    "level": "N2",
    "korean": "코끼리 상",
    "meaning": "코끼리, 형상, 현상",
    "on": [
      "しょう",
      "ぞう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "しょう",
        "word": "現象",
        "reading": "げんしょう",
        "meaning": "현상"
      },
      {
        "type": "o",
        "key": "しょう",
        "word": "印象",
        "reading": "いんしょう",
        "meaning": "인상"
      },
      {
        "type": "o",
        "key": "ぞう",
        "word": "象",
        "reading": "ぞう",
        "meaning": "코끼리"
      }
    ]
  },
  {
    "char": "域",
    "level": "N2",
    "korean": "지경 역",
    "meaning": "영역, 범위",
    "on": [
      "いき"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "いき",
        "word": "地域",
        "reading": "ちいき",
        "meaning": "지역"
      },
      {
        "type": "o",
        "key": "いき",
        "word": "領域",
        "reading": "りょういき",
        "meaning": "영역"
      },
      {
        "type": "o",
        "key": "いき",
        "word": "区域",
        "reading": "くいき",
        "meaning": "구역"
      }
    ]
  },
  {
    "char": "額",
    "level": "N2",
    "korean": "이마 액",
    "meaning": "이마, 금액, 액자",
    "on": [
      "がく"
    ],
    "kun": [
      "ひたい"
    ],
    "examples": [
      {
        "type": "o",
        "key": "がく",
        "word": "金額",
        "reading": "きんがく",
        "meaning": "금액"
      },
      {
        "type": "o",
        "key": "がく",
        "word": "額",
        "reading": "がく",
        "meaning": "액자, 금액"
      },
      {
        "type": "k",
        "key": "ひたい",
        "word": "額",
        "reading": "ひたい",
        "meaning": "이마"
      }
    ]
  },
  {
    "char": "欧",
    "level": "N2",
    "korean": "구라파 구",
    "meaning": "유럽",
    "on": [
      "おう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "おう",
        "word": "欧米",
        "reading": "おうべい",
        "meaning": "유럽과 미국"
      },
      {
        "type": "o",
        "key": "おう",
        "word": "欧州",
        "reading": "おうしゅう",
        "meaning": "유럽"
      },
      {
        "type": "o",
        "key": "おう",
        "word": "西欧",
        "reading": "せいおう",
        "meaning": "서유럽"
      }
    ]
  },
  {
    "char": "担",
    "level": "N2",
    "korean": "멜 담",
    "meaning": "메다, 부담하다",
    "on": [
      "たん"
    ],
    "kun": [
      "かつ.ぐ",
      "にな.う"
    ],
    "examples": [
      {
        "type": "o",
        "key": "たん",
        "word": "担当",
        "reading": "たんとう",
        "meaning": "담당"
      },
      {
        "type": "o",
        "key": "たん",
        "word": "負担",
        "reading": "ふたん",
        "meaning": "부담"
      },
      {
        "type": "k",
        "key": "かつ",
        "word": "担ぐ",
        "reading": "かつぐ",
        "meaning": "메다"
      },
      {
        "type": "k",
        "key": "にな",
        "word": "担う",
        "reading": "になう",
        "meaning": "짊어지다, 맡다"
      }
    ]
  },
  {
    "char": "準",
    "level": "N2",
    "korean": "준할 준",
    "meaning": "기준, 준하다, 준비",
    "on": [
      "じゅん"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "じゅん",
        "word": "準備",
        "reading": "じゅんび",
        "meaning": "준비"
      },
      {
        "type": "o",
        "key": "じゅん",
        "word": "基準",
        "reading": "きじゅん",
        "meaning": "기준"
      },
      {
        "type": "o",
        "key": "じゅん",
        "word": "標準",
        "reading": "ひょうじゅん",
        "meaning": "표준"
      }
    ]
  },
  {
    "char": "賞",
    "level": "N2",
    "korean": "상줄 상",
    "meaning": "상, 칭찬",
    "on": [
      "しょう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "しょう",
        "word": "賞品",
        "reading": "しょうひん",
        "meaning": "상품, 경품"
      },
      {
        "type": "o",
        "key": "しょう",
        "word": "賞金",
        "reading": "しょうきん",
        "meaning": "상금"
      },
      {
        "type": "o",
        "key": "しょう",
        "word": "鑑賞",
        "reading": "かんしょう",
        "meaning": "감상"
      }
    ]
  },
  {
    "char": "辺",
    "level": "N2",
    "korean": "가 변",
    "meaning": "주변, 가장자리",
    "on": [
      "へん"
    ],
    "kun": [
      "あた.り",
      "べ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "へん",
        "word": "周辺",
        "reading": "しゅうへん",
        "meaning": "주변"
      },
      {
        "type": "o",
        "key": "へん",
        "word": "辺",
        "reading": "へん",
        "meaning": "부근, 쪽"
      },
      {
        "type": "k",
        "key": "あた",
        "word": "辺り",
        "reading": "あたり",
        "meaning": "주변"
      },
      {
        "type": "k",
        "key": "べ",
        "word": "海辺",
        "reading": "うみべ",
        "meaning": "해변"
      }
    ]
  },
  {
    "char": "造",
    "level": "N2",
    "korean": "지을 조",
    "meaning": "만들다, 짓다",
    "on": [
      "ぞう"
    ],
    "kun": [
      "つく.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ぞう",
        "word": "構造",
        "reading": "こうぞう",
        "meaning": "구조"
      },
      {
        "type": "o",
        "key": "ぞう",
        "word": "製造",
        "reading": "せいぞう",
        "meaning": "제조"
      },
      {
        "type": "k",
        "key": "つく",
        "word": "造る",
        "reading": "つくる",
        "meaning": "만들다, 짓다"
      }
    ]
  },
  {
    "char": "被",
    "level": "N2",
    "korean": "입을 피",
    "meaning": "입다, 덮다, 피해를 받다",
    "on": [
      "ひ"
    ],
    "kun": [
      "こうむ.る",
      "かぶ.る",
      "かぶ.せる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ひ",
        "word": "被害",
        "reading": "ひがい",
        "meaning": "피해"
      },
      {
        "type": "o",
        "key": "ひ",
        "word": "被災",
        "reading": "ひさい",
        "meaning": "재해를 입음"
      },
      {
        "type": "k",
        "key": "こうむ",
        "word": "被る",
        "reading": "こうむる",
        "meaning": "피해를 입다"
      },
      {
        "type": "k",
        "key": "かぶ",
        "word": "被る",
        "reading": "かぶる",
        "meaning": "뒤집어쓰다, 모자를 쓰다"
      },
      {
        "type": "k",
        "key": "かぶ",
        "word": "被せる",
        "reading": "かぶせる",
        "meaning": "덮어씌우다, 책임 등을 떠넘기다"
      }
    ]
  },
  {
    "char": "技",
    "level": "N2",
    "korean": "재주 기",
    "meaning": "기술, 재주",
    "on": [
      "ぎ"
    ],
    "kun": [
      "わざ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ぎ",
        "word": "技術",
        "reading": "ぎじゅつ",
        "meaning": "기술"
      },
      {
        "type": "o",
        "key": "ぎ",
        "word": "演技",
        "reading": "えんぎ",
        "meaning": "연기"
      },
      {
        "type": "k",
        "key": "わざ",
        "word": "技",
        "reading": "わざ",
        "meaning": "기술, 재주"
      }
    ]
  },
  {
    "char": "復",
    "level": "N2",
    "korean": "회복할 복",
    "meaning": "되돌아오다, 회복하다",
    "on": [
      "ふく"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "ふく",
        "word": "復習",
        "reading": "ふくしゅう",
        "meaning": "복습"
      },
      {
        "type": "o",
        "key": "ふく",
        "word": "回復",
        "reading": "かいふく",
        "meaning": "회복"
      },
      {
        "type": "o",
        "key": "ふく",
        "word": "往復",
        "reading": "おうふく",
        "meaning": "왕복"
      }
    ]
  },
  {
    "char": "移",
    "level": "N2",
    "korean": "옮길 이",
    "meaning": "옮기다, 옮겨가다",
    "on": [
      "い"
    ],
    "kun": [
      "うつ.る",
      "うつ.す"
    ],
    "examples": [
      {
        "type": "o",
        "key": "い",
        "word": "移動",
        "reading": "いどう",
        "meaning": "이동"
      },
      {
        "type": "o",
        "key": "い",
        "word": "移転",
        "reading": "いてん",
        "meaning": "이전"
      },
      {
        "type": "k",
        "key": "うつ",
        "word": "移る",
        "reading": "うつる",
        "meaning": "옮겨가다"
      },
      {
        "type": "k",
        "key": "うつ",
        "word": "移す",
        "reading": "うつす",
        "meaning": "옮기다"
      }
    ]
  },
  {
    "char": "個",
    "level": "N2",
    "korean": "낱 개",
    "meaning": "개체, 낱개",
    "on": [
      "こ"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "こ",
        "word": "個人",
        "reading": "こじん",
        "meaning": "개인"
      },
      {
        "type": "o",
        "key": "こ",
        "word": "個性",
        "reading": "こせい",
        "meaning": "개성"
      },
      {
        "type": "o",
        "key": "こ",
        "word": "個数",
        "reading": "こすう",
        "meaning": "개수"
      }
    ]
  },
  {
    "char": "課",
    "level": "N2",
    "korean": "과목 과",
    "meaning": "과제, 부서, 부과하다",
    "on": [
      "か"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "か",
        "word": "課題",
        "reading": "かだい",
        "meaning": "과제"
      },
      {
        "type": "o",
        "key": "か",
        "word": "課長",
        "reading": "かちょう",
        "meaning": "과장"
      },
      {
        "type": "o",
        "key": "か",
        "word": "課税",
        "reading": "かぜい",
        "meaning": "과세"
      }
    ]
  },
  {
    "char": "脳",
    "level": "N2",
    "korean": "골 뇌",
    "meaning": "뇌",
    "on": [
      "のう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "のう",
        "word": "頭脳",
        "reading": "ずのう",
        "meaning": "두뇌"
      },
      {
        "type": "o",
        "key": "のう",
        "word": "脳",
        "reading": "のう",
        "meaning": "뇌"
      },
      {
        "type": "o",
        "key": "のう",
        "word": "脳裏",
        "reading": "のうり",
        "meaning": "머릿속"
      }
    ]
  },
  {
    "char": "極",
    "level": "N2",
    "korean": "다할 극",
    "meaning": "극점, 극에 달하다",
    "on": [
      "きょく",
      "ごく"
    ],
    "kun": [
      "きわ.める",
      "きわ.まる",
      "きわ.み"
    ],
    "examples": [
      {
        "type": "o",
        "key": "きょく",
        "word": "積極的",
        "reading": "せっきょくてき",
        "meaning": "적극적"
      },
      {
        "type": "o",
        "key": "きょく",
        "word": "極端",
        "reading": "きょくたん",
        "meaning": "극단"
      },
      {
        "type": "k",
        "key": "きわ",
        "word": "極める",
        "reading": "きわめる",
        "meaning": "극에 이르다"
      },
      {
        "type": "o",
        "key": "ごく",
        "word": "極楽",
        "reading": "ごくらく",
        "meaning": "극락"
      },
      {
        "type": "k",
        "key": "きわ",
        "word": "極まる",
        "reading": "きわまる",
        "meaning": "극에 달하다, 극도로 심해지다"
      },
      {
        "type": "k",
        "key": "きわ",
        "word": "極み",
        "reading": "きわみ",
        "meaning": "극치, 정점"
      }
    ]
  },
  {
    "char": "含",
    "level": "N2",
    "korean": "머금을 함",
    "meaning": "포함하다, 머금다",
    "on": [
      "がん"
    ],
    "kun": [
      "ふく.む",
      "ふく.める"
    ],
    "examples": [
      {
        "type": "o",
        "key": "がん",
        "word": "含有",
        "reading": "がんゆう",
        "meaning": "함유"
      },
      {
        "type": "k",
        "key": "ふく",
        "word": "含む",
        "reading": "ふくむ",
        "meaning": "포함하다"
      },
      {
        "type": "k",
        "key": "ふく",
        "word": "含める",
        "reading": "ふくめる",
        "meaning": "포함시키다"
      }
    ]
  },
  {
    "char": "蔵",
    "level": "N2",
    "korean": "감출 장",
    "meaning": "저장하다, 창고",
    "on": [
      "ぞう"
    ],
    "kun": [
      "くら"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ぞう",
        "word": "冷蔵庫",
        "reading": "れいぞうこ",
        "meaning": "냉장고"
      },
      {
        "type": "o",
        "key": "ぞう",
        "word": "貯蔵",
        "reading": "ちょぞう",
        "meaning": "저장"
      },
      {
        "type": "k",
        "key": "くら",
        "word": "蔵",
        "reading": "くら",
        "meaning": "창고"
      }
    ]
  },
  {
    "char": "量",
    "level": "N2",
    "korean": "헤아릴 량(양)",
    "meaning": "양, 헤아리다",
    "on": [
      "りょう"
    ],
    "kun": [
      "はか.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "りょう",
        "word": "数量",
        "reading": "すうりょう",
        "meaning": "수량"
      },
      {
        "type": "o",
        "key": "りょう",
        "word": "大量",
        "reading": "たいりょう",
        "meaning": "대량"
      },
      {
        "type": "k",
        "key": "はか",
        "word": "量る",
        "reading": "はかる",
        "meaning": "양이나 무게를 재다"
      }
    ]
  },
  {
    "char": "型",
    "level": "N2",
    "korean": "거푸집 형",
    "meaning": "형태, 유형, 틀",
    "on": [
      "けい"
    ],
    "kun": [
      "かた"
    ],
    "examples": [
      {
        "type": "o",
        "key": "けい",
        "word": "典型",
        "reading": "てんけい",
        "meaning": "전형"
      },
      {
        "type": "o",
        "key": "けい",
        "word": "模型",
        "reading": "もけい",
        "meaning": "모형"
      },
      {
        "type": "k",
        "key": "かた",
        "word": "型",
        "reading": "かた",
        "meaning": "틀, 유형"
      }
    ]
  },
  {
    "char": "況",
    "level": "N2",
    "korean": "하물며 황",
    "meaning": "상황, 형편",
    "on": [
      "きょう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "きょう",
        "word": "状況",
        "reading": "じょうきょう",
        "meaning": "상황"
      },
      {
        "type": "o",
        "key": "きょう",
        "word": "不況",
        "reading": "ふきょう",
        "meaning": "불황"
      },
      {
        "type": "o",
        "key": "きょう",
        "word": "実況",
        "reading": "じっきょう",
        "meaning": "실황"
      }
    ]
  },
  {
    "char": "針",
    "level": "N2",
    "korean": "바늘 침",
    "meaning": "바늘, 방침",
    "on": [
      "しん"
    ],
    "kun": [
      "はり"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しん",
        "word": "方針",
        "reading": "ほうしん",
        "meaning": "방침"
      },
      {
        "type": "o",
        "key": "しん",
        "word": "指針",
        "reading": "ししん",
        "meaning": "지침"
      },
      {
        "type": "k",
        "key": "はり",
        "word": "針",
        "reading": "はり",
        "meaning": "바늘"
      }
    ]
  },
  {
    "char": "専",
    "level": "N2",
    "korean": "오로지 전",
    "meaning": "전문, 전념하다",
    "on": [
      "せん"
    ],
    "kun": [
      "もっぱ.ら"
    ],
    "examples": [
      {
        "type": "o",
        "key": "せん",
        "word": "専門",
        "reading": "せんもん",
        "meaning": "전문"
      },
      {
        "type": "o",
        "key": "せん",
        "word": "専用",
        "reading": "せんよう",
        "meaning": "전용"
      },
      {
        "type": "k",
        "key": "もっぱ",
        "word": "専ら",
        "reading": "もっぱら",
        "meaning": "오로지"
      }
    ]
  },
  {
    "char": "谷",
    "level": "N2",
    "korean": "골 곡",
    "meaning": "골짜기",
    "on": [
      "こく"
    ],
    "kun": [
      "たに"
    ],
    "examples": [
      {
        "type": "o",
        "key": "こく",
        "word": "渓谷",
        "reading": "けいこく",
        "meaning": "계곡"
      },
      {
        "type": "k",
        "key": "たに",
        "word": "谷",
        "reading": "たに",
        "meaning": "골짜기"
      },
      {
        "type": "k",
        "key": "たに",
        "word": "谷間",
        "reading": "たにま",
        "meaning": "골짜기"
      }
    ]
  },
  {
    "char": "史",
    "level": "N2",
    "korean": "역사 사",
    "meaning": "역사, 기록",
    "on": [
      "し"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "し",
        "word": "歴史",
        "reading": "れきし",
        "meaning": "역사"
      },
      {
        "type": "o",
        "key": "し",
        "word": "史実",
        "reading": "しじつ",
        "meaning": "역사적 사실"
      },
      {
        "type": "o",
        "key": "し",
        "word": "世界史",
        "reading": "せかいし",
        "meaning": "세계사"
      }
    ]
  },
  {
    "char": "階",
    "level": "N2",
    "korean": "섬돌 계",
    "meaning": "층, 계단, 단계",
    "on": [
      "かい"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "かい",
        "word": "階段",
        "reading": "かいだん",
        "meaning": "계단"
      },
      {
        "type": "o",
        "key": "かい",
        "word": "段階",
        "reading": "だんかい",
        "meaning": "단계"
      },
      {
        "type": "o",
        "key": "かい",
        "word": "階級",
        "reading": "かいきゅう",
        "meaning": "계급"
      }
    ]
  },
  {
    "char": "管",
    "level": "N2",
    "korean": "대롱 관",
    "meaning": "관, 관리하다",
    "on": [
      "かん"
    ],
    "kun": [
      "くだ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "かん",
        "word": "管理",
        "reading": "かんり",
        "meaning": "관리"
      },
      {
        "type": "o",
        "key": "かん",
        "word": "血管",
        "reading": "けっかん",
        "meaning": "혈관"
      },
      {
        "type": "k",
        "key": "くだ",
        "word": "管",
        "reading": "くだ",
        "meaning": "관, 대롱"
      }
    ]
  },
  {
    "char": "兵",
    "level": "N2",
    "korean": "군사 병",
    "meaning": "군인, 병사",
    "on": [
      "へい",
      "ひょう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "へい",
        "word": "兵士",
        "reading": "へいし",
        "meaning": "병사"
      },
      {
        "type": "o",
        "key": "へい",
        "word": "兵隊",
        "reading": "へいたい",
        "meaning": "군인, 군대"
      },
      {
        "type": "o",
        "key": "ひょう",
        "word": "兵糧",
        "reading": "ひょうろう",
        "meaning": "군량"
      }
    ]
  },
  {
    "char": "接",
    "level": "N2",
    "korean": "이을 접",
    "meaning": "접하다, 연결하다",
    "on": [
      "せつ"
    ],
    "kun": [
      "つ.ぐ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "せつ",
        "word": "接続",
        "reading": "せつぞく",
        "meaning": "접속"
      },
      {
        "type": "o",
        "key": "せつ",
        "word": "接触",
        "reading": "せっしょく",
        "meaning": "접촉"
      },
      {
        "type": "o",
        "key": "せつ",
        "word": "面接",
        "reading": "めんせつ",
        "meaning": "면접"
      },
      {
        "type": "k",
        "key": "つ",
        "word": "接ぐ",
        "reading": "つぐ",
        "meaning": "이어 붙이다, 접붙이다"
      }
    ]
  },
  {
    "char": "細",
    "level": "N2",
    "korean": "가늘 세",
    "meaning": "가늘다, 세밀하다",
    "on": [
      "さい"
    ],
    "kun": [
      "ほそ.い",
      "ほそ.る",
      "こま.か",
      "こま.かい"
    ],
    "examples": [
      {
        "type": "o",
        "key": "さい",
        "word": "詳細",
        "reading": "しょうさい",
        "meaning": "상세"
      },
      {
        "type": "o",
        "key": "さい",
        "word": "細胞",
        "reading": "さいぼう",
        "meaning": "세포"
      },
      {
        "type": "k",
        "key": "ほそ",
        "word": "細い",
        "reading": "ほそい",
        "meaning": "가늘다"
      },
      {
        "type": "k",
        "key": "こま",
        "word": "細かい",
        "reading": "こまかい",
        "meaning": "잘다, 세밀하다"
      },
      {
        "type": "k",
        "key": "ほそ",
        "word": "細る",
        "reading": "ほそる",
        "meaning": "가늘어지다, 여위다"
      },
      {
        "type": "k",
        "key": "こま",
        "word": "細か",
        "reading": "こまか",
        "meaning": "자세함, 세밀함(細かな 등의 형태)"
      }
    ]
  },
  {
    "char": "効",
    "level": "N2",
    "korean": "본받을 효",
    "meaning": "효과, 효력이 있다",
    "on": [
      "こう"
    ],
    "kun": [
      "き.く"
    ],
    "examples": [
      {
        "type": "o",
        "key": "こう",
        "word": "効果",
        "reading": "こうか",
        "meaning": "효과"
      },
      {
        "type": "o",
        "key": "こう",
        "word": "効率",
        "reading": "こうりつ",
        "meaning": "효율"
      },
      {
        "type": "k",
        "key": "き",
        "word": "効く",
        "reading": "きく",
        "meaning": "효과가 있다"
      }
    ]
  },
  {
    "char": "丸",
    "level": "N2",
    "korean": "둥글 환",
    "meaning": "둥글다, 통째",
    "on": [
      "がん"
    ],
    "kun": [
      "まる",
      "まる.い",
      "まる.める"
    ],
    "examples": [
      {
        "type": "o",
        "key": "がん",
        "word": "弾丸",
        "reading": "だんがん",
        "meaning": "탄환"
      },
      {
        "type": "k",
        "key": "まる",
        "word": "丸",
        "reading": "まる",
        "meaning": "동그라미"
      },
      {
        "type": "k",
        "key": "まる",
        "word": "丸い",
        "reading": "まるい",
        "meaning": "둥글다"
      },
      {
        "type": "k",
        "key": "まる",
        "word": "丸める",
        "reading": "まるめる",
        "meaning": "둥글게 만들다"
      }
    ]
  },
  {
    "char": "湾",
    "level": "N2",
    "korean": "물굽이 만",
    "meaning": "만, 바다가 굽어 들어간 곳",
    "on": [
      "わん"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "わん",
        "word": "湾",
        "reading": "わん",
        "meaning": "만"
      },
      {
        "type": "o",
        "key": "わん",
        "word": "港湾",
        "reading": "こうわん",
        "meaning": "항만"
      },
      {
        "type": "o",
        "key": "わん",
        "word": "湾岸",
        "reading": "わんがん",
        "meaning": "만의 연안"
      }
    ]
  },
  {
    "char": "録",
    "level": "N2",
    "korean": "기록할 록(녹)",
    "meaning": "기록하다",
    "on": [
      "ろく"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "ろく",
        "word": "記録",
        "reading": "きろく",
        "meaning": "기록"
      },
      {
        "type": "o",
        "key": "ろく",
        "word": "録音",
        "reading": "ろくおん",
        "meaning": "녹음"
      },
      {
        "type": "o",
        "key": "ろく",
        "word": "登録",
        "reading": "とうろく",
        "meaning": "등록"
      }
    ]
  },
  {
    "char": "省",
    "level": "N2",
    "korean": "살필 성, 덜 생",
    "meaning": "반성하다, 생략하다",
    "on": [
      "せい",
      "しょう"
    ],
    "kun": [
      "かえり.みる",
      "はぶ.く"
    ],
    "examples": [
      {
        "type": "o",
        "key": "せい",
        "word": "反省",
        "reading": "はんせい",
        "meaning": "반성"
      },
      {
        "type": "o",
        "key": "しょう",
        "word": "省略",
        "reading": "しょうりゃく",
        "meaning": "생략"
      },
      {
        "type": "k",
        "key": "かえり",
        "word": "省みる",
        "reading": "かえりみる",
        "meaning": "돌이켜 보다"
      },
      {
        "type": "k",
        "key": "はぶ",
        "word": "省く",
        "reading": "はぶく",
        "meaning": "생략하다"
      }
    ]
  },
  {
    "char": "旧",
    "level": "N2",
    "korean": "예 구",
    "meaning": "옛것, 이전의",
    "on": [
      "きゅう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "きゅう",
        "word": "旧式",
        "reading": "きゅうしき",
        "meaning": "구식"
      },
      {
        "type": "o",
        "key": "きゅう",
        "word": "復旧",
        "reading": "ふっきゅう",
        "meaning": "복구"
      },
      {
        "type": "o",
        "key": "きゅう",
        "word": "旧友",
        "reading": "きゅうゆう",
        "meaning": "옛 친구"
      },
      {
        "type": "o",
        "key": "きゅう",
        "word": "旧",
        "reading": "きゅう",
        "meaning": "이전, 구(舊)"
      }
    ]
  },
  {
    "char": "橋",
    "level": "N2",
    "korean": "다리 교",
    "meaning": "다리, 교량",
    "on": [
      "きょう"
    ],
    "kun": [
      "はし"
    ],
    "examples": [
      {
        "type": "o",
        "key": "きょう",
        "word": "鉄橋",
        "reading": "てっきょう",
        "meaning": "철교"
      },
      {
        "type": "k",
        "key": "はし",
        "word": "橋",
        "reading": "はし",
        "meaning": "다리"
      },
      {
        "type": "o",
        "key": "きょう",
        "word": "歩道橋",
        "reading": "ほどうきょう",
        "meaning": "육교"
      }
    ]
  },
  {
    "char": "岸",
    "level": "N2",
    "korean": "언덕 안",
    "meaning": "물가, 언덕",
    "on": [
      "がん"
    ],
    "kun": [
      "きし"
    ],
    "examples": [
      {
        "type": "o",
        "key": "がん",
        "word": "海岸",
        "reading": "かいがん",
        "meaning": "해안"
      },
      {
        "type": "o",
        "key": "がん",
        "word": "沿岸",
        "reading": "えんがん",
        "meaning": "연안"
      },
      {
        "type": "k",
        "key": "きし",
        "word": "岸",
        "reading": "きし",
        "meaning": "물가"
      }
    ]
  },
  {
    "char": "周",
    "level": "N2",
    "korean": "두루 주",
    "meaning": "주위, 둘레",
    "on": [
      "しゅう"
    ],
    "kun": [
      "まわ.り"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しゅう",
        "word": "周囲",
        "reading": "しゅうい",
        "meaning": "주위"
      },
      {
        "type": "o",
        "key": "しゅう",
        "word": "周辺",
        "reading": "しゅうへん",
        "meaning": "주변"
      },
      {
        "type": "k",
        "key": "まわ",
        "word": "周り",
        "reading": "まわり",
        "meaning": "주위"
      }
    ]
  },
  {
    "char": "材",
    "level": "N2",
    "korean": "재목 재",
    "meaning": "재료, 인재",
    "on": [
      "ざい"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "ざい",
        "word": "材料",
        "reading": "ざいりょう",
        "meaning": "재료"
      },
      {
        "type": "o",
        "key": "ざい",
        "word": "木材",
        "reading": "もくざい",
        "meaning": "목재"
      },
      {
        "type": "o",
        "key": "ざい",
        "word": "人材",
        "reading": "じんざい",
        "meaning": "인재"
      }
    ]
  },
  {
    "char": "戸",
    "level": "N2",
    "korean": "지게 호",
    "meaning": "문, 가구",
    "on": [
      "こ"
    ],
    "kun": [
      "と"
    ],
    "examples": [
      {
        "type": "o",
        "key": "こ",
        "word": "戸籍",
        "reading": "こせき",
        "meaning": "호적"
      },
      {
        "type": "o",
        "key": "こ",
        "word": "戸数",
        "reading": "こすう",
        "meaning": "가구 수"
      },
      {
        "type": "k",
        "key": "と",
        "word": "戸",
        "reading": "と",
        "meaning": "문"
      }
    ]
  },
  {
    "char": "央",
    "level": "N2",
    "korean": "가운데 앙",
    "meaning": "가운데, 중심",
    "on": [
      "おう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "おう",
        "word": "中央",
        "reading": "ちゅうおう",
        "meaning": "중앙"
      },
      {
        "type": "o",
        "key": "おう",
        "word": "中央部",
        "reading": "ちゅうおうぶ",
        "meaning": "중앙부"
      }
    ]
  },
  {
    "char": "券",
    "level": "N2",
    "korean": "문서 권",
    "meaning": "표, 증서",
    "on": [
      "けん"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "けん",
        "word": "券",
        "reading": "けん",
        "meaning": "표"
      },
      {
        "type": "o",
        "key": "けん",
        "word": "乗車券",
        "reading": "じょうしゃけん",
        "meaning": "승차권"
      },
      {
        "type": "o",
        "key": "けん",
        "word": "航空券",
        "reading": "こうくうけん",
        "meaning": "항공권"
      }
    ]
  },
  {
    "char": "編",
    "level": "N2",
    "korean": "엮을 편",
    "meaning": "편집하다, 엮다",
    "on": [
      "へん"
    ],
    "kun": [
      "あ.む"
    ],
    "examples": [
      {
        "type": "o",
        "key": "へん",
        "word": "編集",
        "reading": "へんしゅう",
        "meaning": "편집"
      },
      {
        "type": "o",
        "key": "へん",
        "word": "編成",
        "reading": "へんせい",
        "meaning": "편성"
      },
      {
        "type": "k",
        "key": "あ",
        "word": "編む",
        "reading": "あむ",
        "meaning": "뜨개질하다, 엮다"
      }
    ]
  },
  {
    "char": "捜",
    "level": "N2",
    "korean": "찾을 수",
    "meaning": "찾다, 수색하다",
    "on": [
      "そう"
    ],
    "kun": [
      "さが.す"
    ],
    "examples": [
      {
        "type": "o",
        "key": "そう",
        "word": "捜査",
        "reading": "そうさ",
        "meaning": "수사"
      },
      {
        "type": "o",
        "key": "そう",
        "word": "捜索",
        "reading": "そうさく",
        "meaning": "수색"
      },
      {
        "type": "k",
        "key": "さが",
        "word": "捜す",
        "reading": "さがす",
        "meaning": "찾다"
      }
    ]
  },
  {
    "char": "竹",
    "level": "N2",
    "korean": "대 죽",
    "meaning": "대나무",
    "on": [
      "ちく"
    ],
    "kun": [
      "たけ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ちく",
        "word": "竹林",
        "reading": "ちくりん",
        "meaning": "대나무 숲"
      },
      {
        "type": "k",
        "key": "たけ",
        "word": "竹",
        "reading": "たけ",
        "meaning": "대나무"
      },
      {
        "type": "k",
        "key": "たけ",
        "word": "竹の子",
        "reading": "たけのこ",
        "meaning": "죽순"
      }
    ]
  },
  {
    "char": "超",
    "level": "N2",
    "korean": "뛰어넘을 초",
    "meaning": "넘다, 초과하다",
    "on": [
      "ちょう"
    ],
    "kun": [
      "こ.える",
      "こ.す"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ちょう",
        "word": "超過",
        "reading": "ちょうか",
        "meaning": "초과"
      },
      {
        "type": "o",
        "key": "ちょう",
        "word": "超音波",
        "reading": "ちょうおんぱ",
        "meaning": "초음파"
      },
      {
        "type": "k",
        "key": "こ",
        "word": "超える",
        "reading": "こえる",
        "meaning": "넘다"
      },
      {
        "type": "k",
        "key": "こ",
        "word": "超す",
        "reading": "こす",
        "meaning": "기준이나 한도를 넘다"
      }
    ]
  },
  {
    "char": "並",
    "level": "N2",
    "korean": "나란할 병",
    "meaning": "나란히, 보통",
    "on": [
      "へい"
    ],
    "kun": [
      "なみ",
      "なら.べる",
      "なら.ぶ",
      "なら.びに"
    ],
    "examples": [
      {
        "type": "o",
        "key": "へい",
        "word": "並行",
        "reading": "へいこう",
        "meaning": "병행"
      },
      {
        "type": "k",
        "key": "なみ",
        "word": "並",
        "reading": "なみ",
        "meaning": "보통"
      },
      {
        "type": "k",
        "key": "なら",
        "word": "並ぶ",
        "reading": "ならぶ",
        "meaning": "줄을 서다"
      },
      {
        "type": "k",
        "key": "なら",
        "word": "並べる",
        "reading": "ならべる",
        "meaning": "늘어놓다"
      },
      {
        "type": "k",
        "key": "なら",
        "word": "並びに",
        "reading": "ならびに",
        "meaning": "및, 그리고(격식 있는 접속 표현)"
      }
    ]
  },
  {
    "char": "療",
    "level": "N2",
    "korean": "병 고칠 료(요)",
    "meaning": "치료",
    "on": [
      "りょう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "りょう",
        "word": "治療",
        "reading": "ちりょう",
        "meaning": "치료"
      },
      {
        "type": "o",
        "key": "りょう",
        "word": "医療",
        "reading": "いりょう",
        "meaning": "의료"
      },
      {
        "type": "o",
        "key": "りょう",
        "word": "療養",
        "reading": "りょうよう",
        "meaning": "요양"
      }
    ]
  },
  {
    "char": "採",
    "level": "N2",
    "korean": "캘 채",
    "meaning": "채택하다, 채취하다",
    "on": [
      "さい"
    ],
    "kun": [
      "と.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "さい",
        "word": "採用",
        "reading": "さいよう",
        "meaning": "채용"
      },
      {
        "type": "o",
        "key": "さい",
        "word": "採点",
        "reading": "さいてん",
        "meaning": "채점"
      },
      {
        "type": "k",
        "key": "と",
        "word": "採る",
        "reading": "とる",
        "meaning": "채취하다, 채택하다"
      }
    ]
  },
  {
    "char": "競",
    "level": "N2",
    "korean": "다툴 경",
    "meaning": "경쟁하다, 겨루다",
    "on": [
      "きょう",
      "けい"
    ],
    "kun": [
      "きそ.う",
      "せ.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "きょう",
        "word": "競争",
        "reading": "きょうそう",
        "meaning": "경쟁"
      },
      {
        "type": "o",
        "key": "けい",
        "word": "競馬",
        "reading": "けいば",
        "meaning": "경마"
      },
      {
        "type": "k",
        "key": "きそ",
        "word": "競う",
        "reading": "きそう",
        "meaning": "겨루다"
      },
      {
        "type": "k",
        "key": "せ",
        "word": "競る",
        "reading": "せる",
        "meaning": "경쟁하다, 값을 다투다"
      }
    ]
  },
  {
    "char": "介",
    "level": "N2",
    "korean": "끼일 개",
    "meaning": "사이에 끼다, 중개하다",
    "on": [
      "かい"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "かい",
        "word": "紹介",
        "reading": "しょうかい",
        "meaning": "소개"
      },
      {
        "type": "o",
        "key": "かい",
        "word": "介護",
        "reading": "かいご",
        "meaning": "돌봄"
      },
      {
        "type": "o",
        "key": "かい",
        "word": "仲介",
        "reading": "ちゅうかい",
        "meaning": "중개"
      }
    ]
  },
  {
    "char": "根",
    "level": "N2",
    "korean": "뿌리 근",
    "meaning": "뿌리, 근본",
    "on": [
      "こん"
    ],
    "kun": [
      "ね"
    ],
    "examples": [
      {
        "type": "o",
        "key": "こん",
        "word": "根拠",
        "reading": "こんきょ",
        "meaning": "근거"
      },
      {
        "type": "o",
        "key": "こん",
        "word": "根本",
        "reading": "こんぽん",
        "meaning": "근본"
      },
      {
        "type": "k",
        "key": "ね",
        "word": "根",
        "reading": "ね",
        "meaning": "뿌리"
      }
    ]
  },
  {
    "char": "販",
    "level": "N2",
    "korean": "팔 판",
    "meaning": "판매하다",
    "on": [
      "はん"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "はん",
        "word": "販売",
        "reading": "はんばい",
        "meaning": "판매"
      },
      {
        "type": "o",
        "key": "はん",
        "word": "通販",
        "reading": "つうはん",
        "meaning": "통신판매"
      },
      {
        "type": "o",
        "key": "はん",
        "word": "市販",
        "reading": "しはん",
        "meaning": "시판"
      }
    ]
  },
  {
    "char": "歴",
    "level": "N2",
    "korean": "지낼 력(역)",
    "meaning": "경력, 역사",
    "on": [
      "れき"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "れき",
        "word": "歴史",
        "reading": "れきし",
        "meaning": "역사"
      },
      {
        "type": "o",
        "key": "れき",
        "word": "経歴",
        "reading": "けいれき",
        "meaning": "경력"
      },
      {
        "type": "o",
        "key": "れき",
        "word": "履歴",
        "reading": "りれき",
        "meaning": "이력"
      }
    ]
  },
  {
    "char": "将",
    "level": "N2",
    "korean": "장수 장",
    "meaning": "장래, 장수",
    "on": [
      "しょう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "しょう",
        "word": "将来",
        "reading": "しょうらい",
        "meaning": "장래"
      },
      {
        "type": "o",
        "key": "しょう",
        "word": "将棋",
        "reading": "しょうぎ",
        "meaning": "일본 장기"
      },
      {
        "type": "o",
        "key": "しょう",
        "word": "大将",
        "reading": "たいしょう",
        "meaning": "대장"
      }
    ]
  },
  {
    "char": "幅",
    "level": "N2",
    "korean": "폭 폭",
    "meaning": "너비, 폭",
    "on": [
      "ふく"
    ],
    "kun": [
      "はば"
    ],
    "examples": [
      {
        "type": "k",
        "key": "はば",
        "word": "大幅",
        "reading": "おおはば",
        "meaning": "큰 폭"
      },
      {
        "type": "o",
        "key": "ふく",
        "word": "幅員",
        "reading": "ふくいん",
        "meaning": "도로 등의 폭"
      },
      {
        "type": "k",
        "key": "はば",
        "word": "幅",
        "reading": "はば",
        "meaning": "너비"
      }
    ]
  },
  {
    "char": "般",
    "level": "N2",
    "korean": "가지 반",
    "meaning": "일반, 종류",
    "on": [
      "はん"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "はん",
        "word": "一般",
        "reading": "いっぱん",
        "meaning": "일반"
      },
      {
        "type": "o",
        "key": "はん",
        "word": "全般",
        "reading": "ぜんぱん",
        "meaning": "전반"
      }
    ]
  },
  {
    "char": "貿",
    "level": "N2",
    "korean": "무역할 무",
    "meaning": "무역",
    "on": [
      "ぼう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "ぼう",
        "word": "貿易",
        "reading": "ぼうえき",
        "meaning": "무역"
      },
      {
        "type": "o",
        "key": "ぼう",
        "word": "貿易港",
        "reading": "ぼうえきこう",
        "meaning": "무역항"
      }
    ]
  },
  {
    "char": "講",
    "level": "N2",
    "korean": "익힐 강",
    "meaning": "강의하다, 강연하다",
    "on": [
      "こう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "こう",
        "word": "講義",
        "reading": "こうぎ",
        "meaning": "강의"
      },
      {
        "type": "o",
        "key": "こう",
        "word": "講演",
        "reading": "こうえん",
        "meaning": "강연"
      },
      {
        "type": "o",
        "key": "こう",
        "word": "講師",
        "reading": "こうし",
        "meaning": "강사"
      }
    ]
  },
  {
    "char": "装",
    "level": "N2",
    "korean": "꾸밀 장",
    "meaning": "꾸미다, 장비하다",
    "on": [
      "そう",
      "しょう"
    ],
    "kun": [
      "よそお.う"
    ],
    "examples": [
      {
        "type": "o",
        "key": "そう",
        "word": "服装",
        "reading": "ふくそう",
        "meaning": "복장"
      },
      {
        "type": "o",
        "key": "そう",
        "word": "装置",
        "reading": "そうち",
        "meaning": "장치"
      },
      {
        "type": "o",
        "key": "しょう",
        "word": "衣装",
        "reading": "いしょう",
        "meaning": "의상"
      },
      {
        "type": "k",
        "key": "よそお",
        "word": "装う",
        "reading": "よそおう",
        "meaning": "꾸미다, 가장하다"
      }
    ]
  },
  {
    "char": "諸",
    "level": "N2",
    "korean": "모두 제",
    "meaning": "여러, 모든",
    "on": [
      "しょ"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "しょ",
        "word": "諸国",
        "reading": "しょこく",
        "meaning": "여러 나라"
      },
      {
        "type": "o",
        "key": "しょ",
        "word": "諸事情",
        "reading": "しょじじょう",
        "meaning": "여러 사정"
      },
      {
        "type": "o",
        "key": "しょ",
        "word": "諸費用",
        "reading": "しょひよう",
        "meaning": "각종 비용"
      },
      {
        "type": "o",
        "key": "しょ",
        "word": "諸",
        "reading": "しょ",
        "meaning": "여러, 각종 (접두어)"
      },
      {
        "type": "o",
        "key": "しょ",
        "word": "諸君",
        "reading": "しょくん",
        "meaning": "제군, 여러분"
      }
    ]
  },
  {
    "char": "劇",
    "level": "N2",
    "korean": "심할 극",
    "meaning": "연극, 극, 심하다",
    "on": [
      "げき"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "げき",
        "word": "劇",
        "reading": "げき",
        "meaning": "극, 연극"
      },
      {
        "type": "o",
        "key": "げき",
        "word": "劇場",
        "reading": "げきじょう",
        "meaning": "극장"
      },
      {
        "type": "o",
        "key": "げき",
        "word": "悲劇",
        "reading": "ひげき",
        "meaning": "비극"
      }
    ]
  },
  {
    "char": "河",
    "level": "N2",
    "korean": "물 하",
    "meaning": "큰 강",
    "on": [
      "か"
    ],
    "kun": [
      "かわ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "か",
        "word": "運河",
        "reading": "うんが",
        "meaning": "운하"
      },
      {
        "type": "o",
        "key": "か",
        "word": "河川",
        "reading": "かせん",
        "meaning": "하천"
      },
      {
        "type": "k",
        "key": "かわ",
        "word": "河",
        "reading": "かわ",
        "meaning": "강"
      }
    ]
  },
  {
    "char": "航",
    "level": "N2",
    "korean": "배 항",
    "meaning": "배나 비행기로 이동하다",
    "on": [
      "こう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "こう",
        "word": "航空",
        "reading": "こうくう",
        "meaning": "항공"
      },
      {
        "type": "o",
        "key": "こう",
        "word": "航海",
        "reading": "こうかい",
        "meaning": "항해"
      },
      {
        "type": "o",
        "key": "こう",
        "word": "航路",
        "reading": "こうろ",
        "meaning": "항로"
      }
    ]
  },
  {
    "char": "鉄",
    "level": "N2",
    "korean": "쇠 철",
    "meaning": "철, 쇠",
    "on": [
      "てつ"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "てつ",
        "word": "鉄",
        "reading": "てつ",
        "meaning": "철"
      },
      {
        "type": "o",
        "key": "てつ",
        "word": "鉄道",
        "reading": "てつどう",
        "meaning": "철도"
      },
      {
        "type": "o",
        "key": "てつ",
        "word": "地下鉄",
        "reading": "ちかてつ",
        "meaning": "지하철"
      }
    ]
  },
  {
    "char": "児",
    "level": "N2",
    "korean": "아이 아",
    "meaning": "아이, 어린이",
    "on": [
      "じ",
      "に"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "じ",
        "word": "育児",
        "reading": "いくじ",
        "meaning": "육아"
      },
      {
        "type": "o",
        "key": "じ",
        "word": "児童",
        "reading": "じどう",
        "meaning": "아동"
      },
      {
        "type": "o",
        "key": "じ",
        "word": "幼児",
        "reading": "ようじ",
        "meaning": "유아"
      },
      {
        "type": "o",
        "key": "に",
        "word": "小児科",
        "reading": "しょうにか",
        "meaning": "소아과"
      }
    ]
  },
  {
    "char": "禁",
    "level": "N2",
    "korean": "금할 금",
    "meaning": "금하다",
    "on": [
      "きん"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "きん",
        "word": "禁止",
        "reading": "きんし",
        "meaning": "금지"
      },
      {
        "type": "o",
        "key": "きん",
        "word": "禁煙",
        "reading": "きんえん",
        "meaning": "금연"
      },
      {
        "type": "o",
        "key": "きん",
        "word": "禁酒",
        "reading": "きんしゅ",
        "meaning": "금주"
      }
    ]
  },
  {
    "char": "印",
    "level": "N2",
    "korean": "도장 인",
    "meaning": "도장, 표시",
    "on": [
      "いん"
    ],
    "kun": [
      "しるし"
    ],
    "examples": [
      {
        "type": "o",
        "key": "いん",
        "word": "印象",
        "reading": "いんしょう",
        "meaning": "인상"
      },
      {
        "type": "o",
        "key": "いん",
        "word": "印刷",
        "reading": "いんさつ",
        "meaning": "인쇄"
      },
      {
        "type": "k",
        "key": "しるし",
        "word": "印",
        "reading": "しるし",
        "meaning": "표시"
      },
      {
        "type": "k",
        "key": "しるし",
        "word": "目印",
        "reading": "めじるし",
        "meaning": "표지, 눈에 띄는 표시"
      }
    ]
  },
  {
    "char": "逆",
    "level": "N2",
    "korean": "거스를 역",
    "meaning": "반대, 거스르다",
    "on": [
      "ぎゃく"
    ],
    "kun": [
      "さか",
      "さか.らう"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ぎゃく",
        "word": "逆",
        "reading": "ぎゃく",
        "meaning": "반대"
      },
      {
        "type": "o",
        "key": "ぎゃく",
        "word": "逆転",
        "reading": "ぎゃくてん",
        "meaning": "역전"
      },
      {
        "type": "k",
        "key": "さか",
        "word": "逆さ",
        "reading": "さかさ",
        "meaning": "거꾸로"
      },
      {
        "type": "k",
        "key": "さか",
        "word": "逆らう",
        "reading": "さからう",
        "meaning": "거스르다, 반항하다"
      }
    ]
  },
  {
    "char": "換",
    "level": "N2",
    "korean": "바꿀 환",
    "meaning": "바꾸다, 교환하다",
    "on": [
      "かん"
    ],
    "kun": [
      "か.える",
      "か.わる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "かん",
        "word": "交換",
        "reading": "こうかん",
        "meaning": "교환"
      },
      {
        "type": "o",
        "key": "かん",
        "word": "換気",
        "reading": "かんき",
        "meaning": "환기"
      },
      {
        "type": "k",
        "key": "か",
        "word": "換える",
        "reading": "かえる",
        "meaning": "다른 물건이나 형태로 교환하다, 바꾸다"
      },
      {
        "type": "k",
        "key": "か",
        "word": "乗り換える",
        "reading": "のりかえる",
        "meaning": "갈아타다"
      },
      {
        "type": "k",
        "key": "か",
        "word": "換わる",
        "reading": "かわる",
        "meaning": "다른 물건이나 형태로 교환되다"
      }
    ]
  },
  {
    "char": "久",
    "level": "N2",
    "korean": "오랠 구",
    "meaning": "오래다",
    "on": [
      "きゅう",
      "く"
    ],
    "kun": [
      "ひさ.しい"
    ],
    "examples": [
      {
        "type": "o",
        "key": "きゅう",
        "word": "永久",
        "reading": "えいきゅう",
        "meaning": "영구"
      },
      {
        "type": "o",
        "key": "く",
        "word": "久遠",
        "reading": "くおん",
        "meaning": "영원"
      },
      {
        "type": "k",
        "key": "ひさ",
        "word": "久しぶり",
        "reading": "ひさしぶり",
        "meaning": "오랜만"
      },
      {
        "type": "k",
        "key": "ひさ",
        "word": "久しい",
        "reading": "ひさしい",
        "meaning": "오랜 시간이 지나다, 오래다"
      }
    ]
  },
  {
    "char": "油",
    "level": "N2",
    "korean": "기름 유",
    "meaning": "기름",
    "on": [
      "ゆ"
    ],
    "kun": [
      "あぶら"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ゆ",
        "word": "石油",
        "reading": "せきゆ",
        "meaning": "석유"
      },
      {
        "type": "o",
        "key": "ゆ",
        "word": "灯油",
        "reading": "とうゆ",
        "meaning": "등유"
      },
      {
        "type": "k",
        "key": "あぶら",
        "word": "油",
        "reading": "あぶら",
        "meaning": "기름"
      }
    ]
  },
  {
    "char": "暴",
    "level": "N2",
    "korean": "사나울 폭",
    "meaning": "난폭하다, 드러내다",
    "on": [
      "ぼう",
      "ばく"
    ],
    "kun": [
      "あば.く",
      "あば.れる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ぼう",
        "word": "乱暴",
        "reading": "らんぼう",
        "meaning": "난폭함"
      },
      {
        "type": "o",
        "key": "ばく",
        "word": "暴露",
        "reading": "ばくろ",
        "meaning": "폭로"
      },
      {
        "type": "k",
        "key": "あば",
        "word": "暴れる",
        "reading": "あばれる",
        "meaning": "날뛰다"
      },
      {
        "type": "k",
        "key": "あば",
        "word": "暴く",
        "reading": "あばく",
        "meaning": "폭로하다"
      }
    ]
  },
  {
    "char": "輪",
    "level": "N2",
    "korean": "바퀴 륜",
    "meaning": "바퀴, 고리",
    "on": [
      "りん"
    ],
    "kun": [
      "わ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "りん",
        "word": "車輪",
        "reading": "しゃりん",
        "meaning": "바퀴"
      },
      {
        "type": "o",
        "key": "りん",
        "word": "輪郭",
        "reading": "りんかく",
        "meaning": "윤곽"
      },
      {
        "type": "k",
        "key": "わ",
        "word": "輪",
        "reading": "わ",
        "meaning": "고리"
      },
      {
        "type": "k",
        "key": "わ",
        "word": "指輪",
        "reading": "ゆびわ",
        "meaning": "반지"
      }
    ]
  },
  {
    "char": "占",
    "level": "N2",
    "korean": "점칠 점",
    "meaning": "점을 치다, 차지하다",
    "on": [
      "せん"
    ],
    "kun": [
      "し.める",
      "うらな.う"
    ],
    "examples": [
      {
        "type": "o",
        "key": "せん",
        "word": "独占",
        "reading": "どくせん",
        "meaning": "독점"
      },
      {
        "type": "k",
        "key": "し",
        "word": "占める",
        "reading": "しめる",
        "meaning": "차지하다"
      },
      {
        "type": "k",
        "key": "うらな",
        "word": "占う",
        "reading": "うらなう",
        "meaning": "점을 치다"
      }
    ]
  },
  {
    "char": "植",
    "level": "N2",
    "korean": "심을 식",
    "meaning": "심다, 식물",
    "on": [
      "しょく"
    ],
    "kun": [
      "う.える",
      "う.わる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しょく",
        "word": "植物",
        "reading": "しょくぶつ",
        "meaning": "식물"
      },
      {
        "type": "o",
        "key": "しょく",
        "word": "植林",
        "reading": "しょくりん",
        "meaning": "조림"
      },
      {
        "type": "k",
        "key": "う",
        "word": "植える",
        "reading": "うえる",
        "meaning": "심다"
      },
      {
        "type": "k",
        "key": "う",
        "word": "植木",
        "reading": "うえき",
        "meaning": "정원수, 화초"
      },
      {
        "type": "k",
        "key": "う",
        "word": "植わる",
        "reading": "うわる",
        "meaning": "식물이 심어져 있다"
      }
    ]
  },
  {
    "char": "清",
    "level": "N2",
    "korean": "맑을 청",
    "meaning": "맑다, 깨끗하다",
    "on": [
      "せい",
      "しょう"
    ],
    "kun": [
      "きよ.い",
      "きよ.まる",
      "きよ.める"
    ],
    "examples": [
      {
        "type": "o",
        "key": "せい",
        "word": "清潔",
        "reading": "せいけつ",
        "meaning": "청결"
      },
      {
        "type": "o",
        "key": "せい",
        "word": "清掃",
        "reading": "せいそう",
        "meaning": "청소"
      },
      {
        "type": "o",
        "key": "しょう",
        "word": "清浄",
        "reading": "しょうじょう",
        "meaning": "청정함"
      },
      {
        "type": "k",
        "key": "きよ",
        "word": "清い",
        "reading": "きよい",
        "meaning": "맑다"
      },
      {
        "type": "k",
        "key": "きよ",
        "word": "清まる",
        "reading": "きよまる",
        "meaning": "깨끗해지다, 정화되다"
      },
      {
        "type": "k",
        "key": "きよ",
        "word": "清める",
        "reading": "きよめる",
        "meaning": "깨끗하게 하다, 정화하다"
      }
    ]
  },
  {
    "char": "倍",
    "level": "N2",
    "korean": "곱 배",
    "meaning": "배, 곱절",
    "on": [
      "ばい"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "ばい",
        "word": "倍",
        "reading": "ばい",
        "meaning": "배, 곱절"
      },
      {
        "type": "o",
        "key": "ばい",
        "word": "二倍",
        "reading": "にばい",
        "meaning": "두 배"
      },
      {
        "type": "o",
        "key": "ばい",
        "word": "倍増",
        "reading": "ばいぞう",
        "meaning": "배증"
      }
    ]
  },
  {
    "char": "均",
    "level": "N2",
    "korean": "고를 균",
    "meaning": "고르다, 균등하다",
    "on": [
      "きん"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "きん",
        "word": "平均",
        "reading": "へいきん",
        "meaning": "평균"
      },
      {
        "type": "o",
        "key": "きん",
        "word": "均等",
        "reading": "きんとう",
        "meaning": "균등"
      },
      {
        "type": "o",
        "key": "きん",
        "word": "均一",
        "reading": "きんいつ",
        "meaning": "균일"
      }
    ]
  },
  {
    "char": "億",
    "level": "N2",
    "korean": "억 억",
    "meaning": "억",
    "on": [
      "おく"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "おく",
        "word": "億",
        "reading": "おく",
        "meaning": "억"
      },
      {
        "type": "o",
        "key": "おく",
        "word": "一億",
        "reading": "いちおく",
        "meaning": "1억"
      }
    ]
  },
  {
    "char": "圧",
    "level": "N2",
    "korean": "누를 압",
    "meaning": "압력, 누르다",
    "on": [
      "あつ"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "あつ",
        "word": "圧縮",
        "reading": "あっしゅく",
        "meaning": "압축"
      },
      {
        "type": "o",
        "key": "あつ",
        "word": "気圧",
        "reading": "きあつ",
        "meaning": "기압"
      },
      {
        "type": "o",
        "key": "あつ",
        "word": "血圧",
        "reading": "けつあつ",
        "meaning": "혈압"
      }
    ]
  },
  {
    "char": "芸",
    "level": "N2",
    "korean": "재주 예",
    "meaning": "기예, 예술",
    "on": [
      "げい"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "げい",
        "word": "芸術",
        "reading": "げいじゅつ",
        "meaning": "예술"
      },
      {
        "type": "o",
        "key": "げい",
        "word": "芸能",
        "reading": "げいのう",
        "meaning": "예능"
      },
      {
        "type": "o",
        "key": "げい",
        "word": "園芸",
        "reading": "えんげい",
        "meaning": "원예"
      }
    ]
  },
  {
    "char": "署",
    "level": "N2",
    "korean": "마을 서",
    "meaning": "관청, 서명하다",
    "on": [
      "しょ"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "しょ",
        "word": "署名",
        "reading": "しょめい",
        "meaning": "서명"
      },
      {
        "type": "o",
        "key": "しょ",
        "word": "消防署",
        "reading": "しょうぼうしょ",
        "meaning": "소방서"
      },
      {
        "type": "o",
        "key": "しょ",
        "word": "警察署",
        "reading": "けいさつしょ",
        "meaning": "경찰서"
      }
    ]
  },
  {
    "char": "伸",
    "level": "N2",
    "korean": "펼 신",
    "meaning": "늘어나다, 펴다",
    "on": [
      "しん"
    ],
    "kun": [
      "の.びる",
      "の.ばす",
      "の.べる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しん",
        "word": "伸縮",
        "reading": "しんしゅく",
        "meaning": "신축"
      },
      {
        "type": "k",
        "key": "の",
        "word": "伸びる",
        "reading": "のびる",
        "meaning": "길이·키가 늘어나다, 능력이나 성과가 향상되다"
      },
      {
        "type": "k",
        "key": "の",
        "word": "伸ばす",
        "reading": "のばす",
        "meaning": "길이를 늘이다, 능력이나 성과를 향상시키다"
      },
      {
        "type": "k",
        "key": "の",
        "word": "伸べる",
        "reading": "のべる",
        "meaning": "팔이나 손 등을 뻗다"
      }
    ]
  },
  {
    "char": "停",
    "level": "N2",
    "korean": "머무를 정",
    "meaning": "멈추다, 정지",
    "on": [
      "てい"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "てい",
        "word": "停止",
        "reading": "ていし",
        "meaning": "정지"
      },
      {
        "type": "o",
        "key": "てい",
        "word": "停電",
        "reading": "ていでん",
        "meaning": "정전"
      },
      {
        "type": "o",
        "key": "てい",
        "word": "停留所",
        "reading": "ていりゅうじょ",
        "meaning": "정류장"
      }
    ]
  },
  {
    "char": "爆",
    "level": "N2",
    "korean": "터질 폭",
    "meaning": "폭발하다",
    "on": [
      "ばく"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "ばく",
        "word": "爆発",
        "reading": "ばくはつ",
        "meaning": "폭발"
      },
      {
        "type": "o",
        "key": "ばく",
        "word": "爆音",
        "reading": "ばくおん",
        "meaning": "폭음"
      },
      {
        "type": "o",
        "key": "ばく",
        "word": "爆笑",
        "reading": "ばくしょう",
        "meaning": "폭소"
      }
    ]
  },
  {
    "char": "陸",
    "level": "N2",
    "korean": "뭍 륙",
    "meaning": "육지",
    "on": [
      "りく"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "りく",
        "word": "陸",
        "reading": "りく",
        "meaning": "육지"
      },
      {
        "type": "o",
        "key": "りく",
        "word": "大陸",
        "reading": "たいりく",
        "meaning": "대륙"
      },
      {
        "type": "o",
        "key": "りく",
        "word": "陸上",
        "reading": "りくじょう",
        "meaning": "육상"
      }
    ]
  },
  {
    "char": "玉",
    "level": "N2",
    "korean": "구슬 옥",
    "meaning": "구슬, 둥근 물체",
    "on": [
      "ぎょく"
    ],
    "kun": [
      "たま"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ぎょく",
        "word": "宝玉",
        "reading": "ほうぎょく",
        "meaning": "보옥"
      },
      {
        "type": "k",
        "key": "たま",
        "word": "玉",
        "reading": "たま",
        "meaning": "구슬"
      },
      {
        "type": "k",
        "key": "たま",
        "word": "目玉",
        "reading": "めだま",
        "meaning": "눈알, 핵심 상품"
      }
    ]
  },
  {
    "char": "波",
    "level": "N2",
    "korean": "물결 파",
    "meaning": "파도, 물결",
    "on": [
      "は"
    ],
    "kun": [
      "なみ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "は",
        "word": "電波",
        "reading": "でんぱ",
        "meaning": "전파"
      },
      {
        "type": "o",
        "key": "は",
        "word": "波及",
        "reading": "はきゅう",
        "meaning": "파급"
      },
      {
        "type": "k",
        "key": "なみ",
        "word": "波",
        "reading": "なみ",
        "meaning": "파도"
      }
    ]
  },
  {
    "char": "帯",
    "level": "N2",
    "korean": "띠 대",
    "meaning": "띠, 띠다, 지니다",
    "on": [
      "たい"
    ],
    "kun": [
      "お.びる",
      "おび"
    ],
    "examples": [
      {
        "type": "o",
        "key": "たい",
        "word": "携帯",
        "reading": "けいたい",
        "meaning": "휴대"
      },
      {
        "type": "o",
        "key": "たい",
        "word": "熱帯",
        "reading": "ねったい",
        "meaning": "열대"
      },
      {
        "type": "k",
        "key": "おび",
        "word": "帯",
        "reading": "おび",
        "meaning": "띠"
      },
      {
        "type": "k",
        "key": "お",
        "word": "帯びる",
        "reading": "おびる",
        "meaning": "띠다"
      }
    ]
  },
  {
    "char": "延",
    "level": "N2",
    "korean": "늘일 연",
    "meaning": "늘리다, 연장하다",
    "on": [
      "えん"
    ],
    "kun": [
      "の.びる",
      "の.べる",
      "の.ばす"
    ],
    "examples": [
      {
        "type": "o",
        "key": "えん",
        "word": "延期",
        "reading": "えんき",
        "meaning": "연기"
      },
      {
        "type": "o",
        "key": "えん",
        "word": "延長",
        "reading": "えんちょう",
        "meaning": "연장"
      },
      {
        "type": "k",
        "key": "の",
        "word": "延びる",
        "reading": "のびる",
        "meaning": "기간이나 거리가 늘어나다, 일정이 늦춰지다"
      },
      {
        "type": "k",
        "key": "の",
        "word": "延ばす",
        "reading": "のばす",
        "meaning": "기간이나 거리를 늘이다, 일정을 미루다"
      },
      {
        "type": "k",
        "key": "の",
        "word": "延べる",
        "reading": "のべる",
        "meaning": "시간이나 길이를 늘이다; 합계 수를 나타내다"
      }
    ]
  },
  {
    "char": "羽",
    "level": "N2",
    "korean": "깃 우",
    "meaning": "날개, 깃털",
    "on": [
      "う"
    ],
    "kun": [
      "は",
      "はね"
    ],
    "examples": [
      {
        "type": "o",
        "key": "う",
        "word": "羽毛",
        "reading": "うもう",
        "meaning": "깃털"
      },
      {
        "type": "k",
        "key": "はね",
        "word": "羽",
        "reading": "はね",
        "meaning": "날개, 깃털"
      },
      {
        "type": "k",
        "key": "は",
        "word": "羽音",
        "reading": "はおと",
        "meaning": "날갯소리"
      }
    ]
  },
  {
    "char": "固",
    "level": "N2",
    "korean": "굳을 고",
    "meaning": "굳다, 단단하다",
    "on": [
      "こ"
    ],
    "kun": [
      "かた.める",
      "かた.まる",
      "かた.い"
    ],
    "examples": [
      {
        "type": "o",
        "key": "こ",
        "word": "固有",
        "reading": "こゆう",
        "meaning": "고유"
      },
      {
        "type": "o",
        "key": "こ",
        "word": "固定",
        "reading": "こてい",
        "meaning": "고정"
      },
      {
        "type": "k",
        "key": "かた",
        "word": "固い",
        "reading": "かたい",
        "meaning": "단단하다"
      },
      {
        "type": "k",
        "key": "かた",
        "word": "固まる",
        "reading": "かたまる",
        "meaning": "굳다"
      },
      {
        "type": "k",
        "key": "かた",
        "word": "固める",
        "reading": "かためる",
        "meaning": "굳히다, 단단히 하다, 결심을 확고히 하다"
      }
    ]
  },
  {
    "char": "則",
    "level": "N2",
    "korean": "법칙 칙",
    "meaning": "규칙, 법칙",
    "on": [
      "そく"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "そく",
        "word": "規則",
        "reading": "きそく",
        "meaning": "규칙"
      },
      {
        "type": "o",
        "key": "そく",
        "word": "法則",
        "reading": "ほうそく",
        "meaning": "법칙"
      },
      {
        "type": "o",
        "key": "そく",
        "word": "不規則",
        "reading": "ふきそく",
        "meaning": "불규칙"
      }
    ]
  },
  {
    "char": "乱",
    "level": "N2",
    "korean": "어지러울 란",
    "meaning": "어지럽다, 흐트러지다",
    "on": [
      "らん"
    ],
    "kun": [
      "みだ.れる",
      "みだ.す"
    ],
    "examples": [
      {
        "type": "o",
        "key": "らん",
        "word": "混乱",
        "reading": "こんらん",
        "meaning": "혼란"
      },
      {
        "type": "o",
        "key": "らん",
        "word": "乱暴",
        "reading": "らんぼう",
        "meaning": "난폭함"
      },
      {
        "type": "k",
        "key": "みだ",
        "word": "乱れる",
        "reading": "みだれる",
        "meaning": "흐트러지다"
      },
      {
        "type": "k",
        "key": "みだ",
        "word": "乱す",
        "reading": "みだす",
        "meaning": "어지럽히다"
      }
    ]
  },
  {
    "char": "普",
    "level": "N2",
    "korean": "넓을 보",
    "meaning": "널리, 보편적이다",
    "on": [
      "ふ"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "ふ",
        "word": "普通",
        "reading": "ふつう",
        "meaning": "보통"
      },
      {
        "type": "o",
        "key": "ふ",
        "word": "普段",
        "reading": "ふだん",
        "meaning": "평소"
      },
      {
        "type": "o",
        "key": "ふ",
        "word": "普及",
        "reading": "ふきゅう",
        "meaning": "보급"
      }
    ]
  },
  {
    "char": "測",
    "level": "N2",
    "korean": "헤아릴 측",
    "meaning": "측정하다, 헤아리다",
    "on": [
      "そく"
    ],
    "kun": [
      "はか.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "そく",
        "word": "測定",
        "reading": "そくてい",
        "meaning": "측정"
      },
      {
        "type": "o",
        "key": "そく",
        "word": "予測",
        "reading": "よそく",
        "meaning": "예측"
      },
      {
        "type": "k",
        "key": "はか",
        "word": "測る",
        "reading": "はかる",
        "meaning": "재다"
      }
    ]
  },
  {
    "char": "豊",
    "level": "N2",
    "korean": "풍년 풍",
    "meaning": "풍부하다",
    "on": [
      "ほう"
    ],
    "kun": [
      "ゆた.か"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ほう",
        "word": "豊富",
        "reading": "ほうふ",
        "meaning": "풍부함"
      },
      {
        "type": "o",
        "key": "ほう",
        "word": "豊作",
        "reading": "ほうさく",
        "meaning": "풍작"
      },
      {
        "type": "k",
        "key": "ゆた",
        "word": "豊か",
        "reading": "ゆたか",
        "meaning": "풍부하다"
      }
    ]
  },
  {
    "char": "厚",
    "level": "N2",
    "korean": "두터울 후",
    "meaning": "두껍다, 후하다",
    "on": [
      "こう"
    ],
    "kun": [
      "あつ.い"
    ],
    "examples": [
      {
        "type": "o",
        "key": "こう",
        "word": "厚意",
        "reading": "こうい",
        "meaning": "호의"
      },
      {
        "type": "o",
        "key": "こう",
        "word": "厚生",
        "reading": "こうせい",
        "meaning": "후생"
      },
      {
        "type": "k",
        "key": "あつ",
        "word": "厚い",
        "reading": "あつい",
        "meaning": "두껍다"
      },
      {
        "type": "k",
        "key": "あつ",
        "word": "厚かましい",
        "reading": "あつかましい",
        "meaning": "뻔뻔하다"
      }
    ]
  },
  {
    "char": "齢",
    "level": "N2",
    "korean": "나이 령",
    "meaning": "나이",
    "on": [
      "れい"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "れい",
        "word": "年齢",
        "reading": "ねんれい",
        "meaning": "연령"
      },
      {
        "type": "o",
        "key": "れい",
        "word": "高齢",
        "reading": "こうれい",
        "meaning": "고령"
      },
      {
        "type": "o",
        "key": "れい",
        "word": "樹齢",
        "reading": "じゅれい",
        "meaning": "나무의 나이"
      }
    ]
  },
  {
    "char": "囲",
    "level": "N2",
    "korean": "에워쌀 위",
    "meaning": "둘러싸다, 둘레",
    "on": [
      "い"
    ],
    "kun": [
      "かこ.む",
      "かこ.う"
    ],
    "examples": [
      {
        "type": "o",
        "key": "い",
        "word": "周囲",
        "reading": "しゅうい",
        "meaning": "주위"
      },
      {
        "type": "o",
        "key": "い",
        "word": "範囲",
        "reading": "はんい",
        "meaning": "범위"
      },
      {
        "type": "k",
        "key": "かこ",
        "word": "囲む",
        "reading": "かこむ",
        "meaning": "둘러싸다"
      },
      {
        "type": "k",
        "key": "かこ",
        "word": "囲う",
        "reading": "かこう",
        "meaning": "둘러막다"
      }
    ]
  },
  {
    "char": "卒",
    "level": "N2",
    "korean": "마칠 졸",
    "meaning": "마치다, 졸업하다",
    "on": [
      "そつ"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "そつ",
        "word": "卒業",
        "reading": "そつぎょう",
        "meaning": "졸업"
      },
      {
        "type": "o",
        "key": "そつ",
        "word": "卒業生",
        "reading": "そつぎょうせい",
        "meaning": "졸업생"
      },
      {
        "type": "o",
        "key": "そつ",
        "word": "新卒",
        "reading": "しんそつ",
        "meaning": "신규 졸업자"
      }
    ]
  },
  {
    "char": "略",
    "level": "N2",
    "korean": "간략할 략",
    "meaning": "줄이다, 간략하다",
    "on": [
      "りゃく"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "りゃく",
        "word": "省略",
        "reading": "しょうりゃく",
        "meaning": "생략"
      },
      {
        "type": "o",
        "key": "りゃく",
        "word": "概略",
        "reading": "がいりゃく",
        "meaning": "개략"
      },
      {
        "type": "o",
        "key": "りゃく",
        "word": "略す",
        "reading": "りゃくす",
        "meaning": "줄이다"
      }
    ]
  },
  {
    "char": "承",
    "level": "N2",
    "korean": "이을 승",
    "meaning": "받들다, 받아들이다",
    "on": [
      "しょう"
    ],
    "kun": [
      "うけたまわ.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しょう",
        "word": "承認",
        "reading": "しょうにん",
        "meaning": "승인"
      },
      {
        "type": "o",
        "key": "しょう",
        "word": "承知",
        "reading": "しょうち",
        "meaning": "알고 있음, 승낙"
      },
      {
        "type": "k",
        "key": "うけたまわ",
        "word": "承る",
        "reading": "うけたまわる",
        "meaning": "삼가 듣다, 맡다"
      }
    ]
  },
  {
    "char": "順",
    "level": "N2",
    "korean": "순할 순",
    "meaning": "순서, 순조롭다",
    "on": [
      "じゅん"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "じゅん",
        "word": "順番",
        "reading": "じゅんばん",
        "meaning": "순번"
      },
      {
        "type": "o",
        "key": "じゅん",
        "word": "順調",
        "reading": "じゅんちょう",
        "meaning": "순조로움"
      },
      {
        "type": "o",
        "key": "じゅん",
        "word": "順序",
        "reading": "じゅんじょ",
        "meaning": "순서"
      }
    ]
  },
  {
    "char": "岩",
    "level": "N2",
    "korean": "바위 암",
    "meaning": "바위",
    "on": [
      "がん"
    ],
    "kun": [
      "いわ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "がん",
        "word": "溶岩",
        "reading": "ようがん",
        "meaning": "용암"
      },
      {
        "type": "o",
        "key": "がん",
        "word": "岩石",
        "reading": "がんせき",
        "meaning": "암석"
      },
      {
        "type": "k",
        "key": "いわ",
        "word": "岩",
        "reading": "いわ",
        "meaning": "바위"
      }
    ]
  },
  {
    "char": "練",
    "level": "N2",
    "korean": "익힐 련",
    "meaning": "익히다, 단련하다",
    "on": [
      "れん"
    ],
    "kun": [
      "ね.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "れん",
        "word": "練習",
        "reading": "れんしゅう",
        "meaning": "연습"
      },
      {
        "type": "o",
        "key": "れん",
        "word": "訓練",
        "reading": "くんれん",
        "meaning": "훈련"
      },
      {
        "type": "k",
        "key": "ね",
        "word": "練る",
        "reading": "ねる",
        "meaning": "반죽하다, 가다듬다"
      }
    ]
  },
  {
    "char": "了",
    "level": "N2",
    "korean": "마칠 료",
    "meaning": "끝나다, 마치다",
    "on": [
      "りょう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "りょう",
        "word": "完了",
        "reading": "かんりょう",
        "meaning": "완료"
      },
      {
        "type": "o",
        "key": "りょう",
        "word": "終了",
        "reading": "しゅうりょう",
        "meaning": "종료"
      },
      {
        "type": "o",
        "key": "りょう",
        "word": "了解",
        "reading": "りょうかい",
        "meaning": "이해, 알겠음"
      }
    ]
  },
  {
    "char": "庁",
    "level": "N2",
    "korean": "관청 청",
    "meaning": "관청, 행정기관",
    "on": [
      "ちょう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "ちょう",
        "word": "官庁",
        "reading": "かんちょう",
        "meaning": "관청"
      },
      {
        "type": "o",
        "key": "ちょう",
        "word": "県庁",
        "reading": "けんちょう",
        "meaning": "현청"
      },
      {
        "type": "o",
        "key": "ちょう",
        "word": "警視庁",
        "reading": "けいしちょう",
        "meaning": "경시청"
      }
    ]
  },
  {
    "char": "城",
    "level": "N2",
    "korean": "성 성",
    "meaning": "성, 성곽",
    "on": [
      "じょう"
    ],
    "kun": [
      "しろ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "じょう",
        "word": "城門",
        "reading": "じょうもん",
        "meaning": "성문"
      },
      {
        "type": "o",
        "key": "じょう",
        "word": "城下町",
        "reading": "じょうかまち",
        "meaning": "성 주변 도시"
      },
      {
        "type": "k",
        "key": "しろ",
        "word": "城",
        "reading": "しろ",
        "meaning": "성"
      }
    ]
  },
  {
    "char": "患",
    "level": "N2",
    "korean": "근심 환",
    "meaning": "병에 걸리다, 근심하다",
    "on": [
      "かん"
    ],
    "kun": [
      "わずら.う"
    ],
    "examples": [
      {
        "type": "o",
        "key": "かん",
        "word": "患者",
        "reading": "かんじゃ",
        "meaning": "환자"
      },
      {
        "type": "o",
        "key": "かん",
        "word": "疾患",
        "reading": "しっかん",
        "meaning": "질환"
      },
      {
        "type": "k",
        "key": "わずら",
        "word": "患う",
        "reading": "わずらう",
        "meaning": "병을 앓다"
      }
    ]
  },
  {
    "char": "層",
    "level": "N2",
    "korean": "층 층",
    "meaning": "층, 겹",
    "on": [
      "そう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "そう",
        "word": "一層",
        "reading": "いっそう",
        "meaning": "한층, 더욱"
      },
      {
        "type": "o",
        "key": "そう",
        "word": "高層",
        "reading": "こうそう",
        "meaning": "고층"
      },
      {
        "type": "o",
        "key": "そう",
        "word": "階層",
        "reading": "かいそう",
        "meaning": "계층"
      }
    ]
  },
  {
    "char": "版",
    "level": "N2",
    "korean": "판목 판",
    "meaning": "판, 판본",
    "on": [
      "はん"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "はん",
        "word": "出版",
        "reading": "しゅっぱん",
        "meaning": "출판"
      },
      {
        "type": "o",
        "key": "はん",
        "word": "初版",
        "reading": "しょはん",
        "meaning": "초판"
      },
      {
        "type": "o",
        "key": "はん",
        "word": "新版",
        "reading": "しんぱん",
        "meaning": "신판"
      }
    ]
  },
  {
    "char": "令",
    "level": "N2",
    "korean": "하여금 령(영)",
    "meaning": "명령, 법령",
    "on": [
      "れい"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "れい",
        "word": "命令",
        "reading": "めいれい",
        "meaning": "명령"
      },
      {
        "type": "o",
        "key": "れい",
        "word": "法令",
        "reading": "ほうれい",
        "meaning": "법령"
      },
      {
        "type": "o",
        "key": "れい",
        "word": "指令",
        "reading": "しれい",
        "meaning": "지령"
      }
    ]
  },
  {
    "char": "角",
    "level": "N2",
    "korean": "뿔 각",
    "meaning": "뿔, 모서리, 각도",
    "on": [
      "かく"
    ],
    "kun": [
      "かど",
      "つの"
    ],
    "examples": [
      {
        "type": "o",
        "key": "かく",
        "word": "角度",
        "reading": "かくど",
        "meaning": "각도"
      },
      {
        "type": "o",
        "key": "かく",
        "word": "三角",
        "reading": "さんかく",
        "meaning": "삼각형"
      },
      {
        "type": "k",
        "key": "かど",
        "word": "角",
        "reading": "かど",
        "meaning": "모서리"
      },
      {
        "type": "k",
        "key": "つの",
        "word": "角",
        "reading": "つの",
        "meaning": "뿔"
      }
    ]
  },
  {
    "char": "絡",
    "level": "N2",
    "korean": "이을 락",
    "meaning": "얽히다, 얽다, 연결되다",
    "on": [
      "らく"
    ],
    "kun": [
      "から.む",
      "から.まる",
      "から.める"
    ],
    "examples": [
      {
        "type": "o",
        "key": "らく",
        "word": "連絡",
        "reading": "れんらく",
        "meaning": "연락"
      },
      {
        "type": "k",
        "key": "から",
        "word": "絡む",
        "reading": "からむ",
        "meaning": "얽히다"
      },
      {
        "type": "k",
        "key": "から",
        "word": "絡まる",
        "reading": "からまる",
        "meaning": "엉키다"
      },
      {
        "type": "k",
        "key": "から",
        "word": "絡める",
        "reading": "からめる",
        "meaning": "얽어매다, 관련짓다, 소스 등을 버무리다"
      }
    ]
  },
  {
    "char": "損",
    "level": "N2",
    "korean": "덜 손",
    "meaning": "손해, 손상시키다",
    "on": [
      "そん"
    ],
    "kun": [
      "そこ.なう",
      "そこ.ねる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "そん",
        "word": "損害",
        "reading": "そんがい",
        "meaning": "손해"
      },
      {
        "type": "o",
        "key": "そん",
        "word": "損得",
        "reading": "そんとく",
        "meaning": "손익"
      },
      {
        "type": "k",
        "key": "そこ",
        "word": "損なう",
        "reading": "そこなう",
        "meaning": "손상시키다, 해치다"
      },
      {
        "type": "k",
        "key": "そこ",
        "word": "損ねる",
        "reading": "そこねる",
        "meaning": "해치다; 동사 뒤에서 ~할 기회를 놓치다"
      }
    ]
  },
  {
    "char": "募",
    "level": "N2",
    "korean": "모을 모",
    "meaning": "모으다, 점점 심해지다",
    "on": [
      "ぼ"
    ],
    "kun": [
      "つの.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ぼ",
        "word": "募集",
        "reading": "ぼしゅう",
        "meaning": "모집"
      },
      {
        "type": "o",
        "key": "ぼ",
        "word": "応募",
        "reading": "おうぼ",
        "meaning": "응모"
      },
      {
        "type": "k",
        "key": "つの",
        "word": "募る",
        "reading": "つのる",
        "meaning": "모집하다, 점점 심해지다"
      }
    ]
  },
  {
    "char": "裏",
    "level": "N2",
    "korean": "속 리",
    "meaning": "뒤, 안쪽, 이면",
    "on": [
      "り"
    ],
    "kun": [
      "うら"
    ],
    "examples": [
      {
        "type": "o",
        "key": "り",
        "word": "裏面",
        "reading": "りめん",
        "meaning": "이면"
      },
      {
        "type": "k",
        "key": "うら",
        "word": "裏",
        "reading": "うら",
        "meaning": "뒤, 이면"
      },
      {
        "type": "k",
        "key": "うら",
        "word": "裏切る",
        "reading": "うらぎる",
        "meaning": "배신하다"
      },
      {
        "type": "k",
        "key": "うら",
        "word": "裏返す",
        "reading": "うらがえす",
        "meaning": "뒤집다"
      }
    ]
  },
  {
    "char": "仏",
    "level": "N2",
    "korean": "부처 불",
    "meaning": "부처, 프랑스의 약칭",
    "on": [
      "ぶつ",
      "ふつ"
    ],
    "kun": [
      "ほとけ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ぶつ",
        "word": "仏教",
        "reading": "ぶっきょう",
        "meaning": "불교"
      },
      {
        "type": "o",
        "key": "ぶつ",
        "word": "仏像",
        "reading": "ぶつぞう",
        "meaning": "불상"
      },
      {
        "type": "o",
        "key": "ふつ",
        "word": "仏語",
        "reading": "ふつご",
        "meaning": "프랑스어"
      },
      {
        "type": "k",
        "key": "ほとけ",
        "word": "仏",
        "reading": "ほとけ",
        "meaning": "부처"
      }
    ]
  },
  {
    "char": "績",
    "level": "N2",
    "korean": "길쌈할 적",
    "meaning": "성과, 업적",
    "on": [
      "せき"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "せき",
        "word": "実績",
        "reading": "じっせき",
        "meaning": "실적"
      },
      {
        "type": "o",
        "key": "せき",
        "word": "成績",
        "reading": "せいせき",
        "meaning": "성적"
      },
      {
        "type": "o",
        "key": "せき",
        "word": "功績",
        "reading": "こうせき",
        "meaning": "공적"
      }
    ]
  },
  {
    "char": "築",
    "level": "N2",
    "korean": "쌓을 축",
    "meaning": "쌓다, 구축하다",
    "on": [
      "ちく"
    ],
    "kun": [
      "きず.く"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ちく",
        "word": "建築",
        "reading": "けんちく",
        "meaning": "건축"
      },
      {
        "type": "o",
        "key": "ちく",
        "word": "構築",
        "reading": "こうちく",
        "meaning": "구축"
      },
      {
        "type": "k",
        "key": "きず",
        "word": "築く",
        "reading": "きずく",
        "meaning": "쌓다, 구축하다"
      }
    ]
  },
  {
    "char": "貨",
    "level": "N2",
    "korean": "재화 화",
    "meaning": "재화, 화폐",
    "on": [
      "か"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "か",
        "word": "硬貨",
        "reading": "こうか",
        "meaning": "동전"
      },
      {
        "type": "o",
        "key": "か",
        "word": "貨物",
        "reading": "かもつ",
        "meaning": "화물"
      },
      {
        "type": "o",
        "key": "か",
        "word": "通貨",
        "reading": "つうか",
        "meaning": "통화"
      }
    ]
  },
  {
    "char": "混",
    "level": "N2",
    "korean": "섞을 혼",
    "meaning": "섞이다, 뒤섞다",
    "on": [
      "こん"
    ],
    "kun": [
      "ま.じる",
      "ま.ざる",
      "ま.ぜる",
      "こ.む"
    ],
    "examples": [
      {
        "type": "o",
        "key": "こん",
        "word": "混雑",
        "reading": "こんざつ",
        "meaning": "혼잡"
      },
      {
        "type": "o",
        "key": "こん",
        "word": "混乱",
        "reading": "こんらん",
        "meaning": "혼란"
      },
      {
        "type": "k",
        "key": "ま",
        "word": "混ぜる",
        "reading": "まぜる",
        "meaning": "섞다"
      },
      {
        "type": "k",
        "key": "ま",
        "word": "混ざる",
        "reading": "まざる",
        "meaning": "섞이다"
      },
      {
        "type": "k",
        "key": "こ",
        "word": "混む",
        "reading": "こむ",
        "meaning": "붐비다"
      },
      {
        "type": "k",
        "key": "ま",
        "word": "混じる",
        "reading": "まじる",
        "meaning": "다른 성질의 것이 섞여 들어가다"
      }
    ]
  },
  {
    "char": "昇",
    "level": "N2",
    "korean": "오를 승",
    "meaning": "오르다, 상승하다",
    "on": [
      "しょう"
    ],
    "kun": [
      "のぼ.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しょう",
        "word": "上昇",
        "reading": "じょうしょう",
        "meaning": "상승"
      },
      {
        "type": "o",
        "key": "しょう",
        "word": "昇進",
        "reading": "しょうしん",
        "meaning": "승진"
      },
      {
        "type": "k",
        "key": "のぼ",
        "word": "昇る",
        "reading": "のぼる",
        "meaning": "오르다"
      }
    ]
  },
  {
    "char": "血",
    "level": "N2",
    "korean": "피 혈",
    "meaning": "피, 혈액",
    "on": [
      "けつ"
    ],
    "kun": [
      "ち"
    ],
    "examples": [
      {
        "type": "o",
        "key": "けつ",
        "word": "血圧",
        "reading": "けつあつ",
        "meaning": "혈압"
      },
      {
        "type": "o",
        "key": "けつ",
        "word": "血液",
        "reading": "けつえき",
        "meaning": "혈액"
      },
      {
        "type": "k",
        "key": "ち",
        "word": "血",
        "reading": "ち",
        "meaning": "피"
      }
    ]
  },
  {
    "char": "温",
    "level": "N2",
    "korean": "따뜻할 온",
    "meaning": "따뜻하다, 데우다",
    "on": [
      "おん"
    ],
    "kun": [
      "あたた.か",
      "あたた.かい",
      "あたた.まる",
      "あたた.める",
      "ぬる.い"
    ],
    "examples": [
      {
        "type": "o",
        "key": "おん",
        "word": "温度",
        "reading": "おんど",
        "meaning": "온도"
      },
      {
        "type": "o",
        "key": "おん",
        "word": "温泉",
        "reading": "おんせん",
        "meaning": "온천"
      },
      {
        "type": "k",
        "key": "あたた",
        "word": "温める",
        "reading": "あたためる",
        "meaning": "데우다"
      },
      {
        "type": "k",
        "key": "ぬる",
        "word": "温い",
        "reading": "ぬるい",
        "meaning": "미지근하다"
      },
      {
        "type": "k",
        "key": "あたた",
        "word": "温か",
        "reading": "あたたか",
        "meaning": "따뜻함, 따뜻한 상태(温かな 등의 형태)"
      },
      {
        "type": "k",
        "key": "あたた",
        "word": "温かい",
        "reading": "あたたかい",
        "meaning": "물건이나 음식이 따뜻하다; 마음이 따뜻하다"
      },
      {
        "type": "k",
        "key": "あたた",
        "word": "温まる",
        "reading": "あたたまる",
        "meaning": "몸이나 물건이 따뜻해지다"
      }
    ]
  },
  {
    "char": "季",
    "level": "N2",
    "korean": "계절 계",
    "meaning": "계절",
    "on": [
      "き"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "き",
        "word": "季節",
        "reading": "きせつ",
        "meaning": "계절"
      },
      {
        "type": "o",
        "key": "き",
        "word": "四季",
        "reading": "しき",
        "meaning": "사계절"
      }
    ]
  },
  {
    "char": "星",
    "level": "N2",
    "korean": "별 성",
    "meaning": "별",
    "on": [
      "せい",
      "しょう"
    ],
    "kun": [
      "ほし"
    ],
    "examples": [
      {
        "type": "o",
        "key": "せい",
        "word": "衛星",
        "reading": "えいせい",
        "meaning": "위성"
      },
      {
        "type": "o",
        "key": "せい",
        "word": "惑星",
        "reading": "わくせい",
        "meaning": "행성"
      },
      {
        "type": "o",
        "key": "しょう",
        "word": "明星",
        "reading": "みょうじょう",
        "meaning": "밝은 별, 샛별"
      },
      {
        "type": "k",
        "key": "ほし",
        "word": "星",
        "reading": "ほし",
        "meaning": "별"
      }
    ]
  },
  {
    "char": "永",
    "level": "N2",
    "korean": "길 영",
    "meaning": "길다, 영원하다",
    "on": [
      "えい"
    ],
    "kun": [
      "なが.い"
    ],
    "examples": [
      {
        "type": "o",
        "key": "えい",
        "word": "永遠",
        "reading": "えいえん",
        "meaning": "영원"
      },
      {
        "type": "o",
        "key": "えい",
        "word": "永久",
        "reading": "えいきゅう",
        "meaning": "영구"
      },
      {
        "type": "k",
        "key": "なが",
        "word": "永い",
        "reading": "ながい",
        "meaning": "오래다"
      }
    ]
  },
  {
    "char": "著",
    "level": "N2",
    "korean": "나타날 저",
    "meaning": "현저하다, 저술하다",
    "on": [
      "ちょ"
    ],
    "kun": [
      "あらわ.す",
      "いちじる.しい"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ちょ",
        "word": "著者",
        "reading": "ちょしゃ",
        "meaning": "저자"
      },
      {
        "type": "o",
        "key": "ちょ",
        "word": "著名",
        "reading": "ちょめい",
        "meaning": "저명함"
      },
      {
        "type": "k",
        "key": "あらわ",
        "word": "著す",
        "reading": "あらわす",
        "meaning": "저술하다"
      },
      {
        "type": "k",
        "key": "いちじる",
        "word": "著しい",
        "reading": "いちじるしい",
        "meaning": "현저하다"
      }
    ]
  },
  {
    "char": "誌",
    "level": "N2",
    "korean": "기록할 지",
    "meaning": "기록, 잡지",
    "on": [
      "し"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "し",
        "word": "雑誌",
        "reading": "ざっし",
        "meaning": "잡지"
      },
      {
        "type": "o",
        "key": "し",
        "word": "日誌",
        "reading": "にっし",
        "meaning": "일지"
      },
      {
        "type": "o",
        "key": "し",
        "word": "会誌",
        "reading": "かいし",
        "meaning": "회지"
      }
    ]
  },
  {
    "char": "庫",
    "level": "N2",
    "korean": "곳집 고",
    "meaning": "창고, 저장소",
    "on": [
      "こ",
      "く"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "こ",
        "word": "冷蔵庫",
        "reading": "れいぞうこ",
        "meaning": "냉장고"
      },
      {
        "type": "o",
        "key": "こ",
        "word": "金庫",
        "reading": "きんこ",
        "meaning": "금고"
      },
      {
        "type": "o",
        "key": "こ",
        "word": "倉庫",
        "reading": "そうこ",
        "meaning": "창고"
      },
      {
        "type": "o",
        "key": "く",
        "word": "庫裏",
        "reading": "くり",
        "meaning": "절의 부엌이나 승려 거처"
      }
    ]
  },
  {
    "char": "刊",
    "level": "N2",
    "korean": "새길 간",
    "meaning": "출판하다, 간행하다",
    "on": [
      "かん"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "かん",
        "word": "夕刊",
        "reading": "ゆうかん",
        "meaning": "석간"
      },
      {
        "type": "o",
        "key": "かん",
        "word": "朝刊",
        "reading": "ちょうかん",
        "meaning": "조간"
      },
      {
        "type": "o",
        "key": "かん",
        "word": "刊行",
        "reading": "かんこう",
        "meaning": "간행"
      }
    ]
  },
  {
    "char": "像",
    "level": "N2",
    "korean": "모양 상",
    "meaning": "모습, 형상",
    "on": [
      "ぞう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "ぞう",
        "word": "想像",
        "reading": "そうぞう",
        "meaning": "상상"
      },
      {
        "type": "o",
        "key": "ぞう",
        "word": "画像",
        "reading": "がぞう",
        "meaning": "이미지"
      },
      {
        "type": "o",
        "key": "ぞう",
        "word": "銅像",
        "reading": "どうぞう",
        "meaning": "동상"
      }
    ]
  },
  {
    "char": "香",
    "level": "N2",
    "korean": "향기 향",
    "meaning": "향기, 향기롭다",
    "on": [
      "こう",
      "きょう"
    ],
    "kun": [
      "か",
      "かお.り",
      "かお.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "こう",
        "word": "香水",
        "reading": "こうすい",
        "meaning": "향수"
      },
      {
        "type": "o",
        "key": "こう",
        "word": "香料",
        "reading": "こうりょう",
        "meaning": "향료"
      },
      {
        "type": "k",
        "key": "かお",
        "word": "香り",
        "reading": "かおり",
        "meaning": "향기"
      },
      {
        "type": "k",
        "key": "かお",
        "word": "香る",
        "reading": "かおる",
        "meaning": "향기가 나다"
      },
      {
        "type": "o",
        "key": "きょう",
        "word": "香車",
        "reading": "きょうしゃ",
        "meaning": "일본 장기의 말 이름"
      },
      {
        "type": "k",
        "key": "か",
        "word": "香",
        "reading": "か",
        "meaning": "향기"
      }
    ]
  },
  {
    "char": "坂",
    "level": "N2",
    "korean": "언덕 판",
    "meaning": "언덕, 비탈길",
    "on": [
      "はん"
    ],
    "kun": [
      "さか"
    ],
    "examples": [
      {
        "type": "k",
        "key": "さか",
        "word": "坂",
        "reading": "さか",
        "meaning": "비탈길"
      },
      {
        "type": "k",
        "key": "さか",
        "word": "坂道",
        "reading": "さかみち",
        "meaning": "비탈길"
      },
      {
        "type": "o",
        "key": "はん",
        "word": "急坂",
        "reading": "きゅうはん",
        "meaning": "가파른 비탈"
      }
    ]
  },
  {
    "char": "底",
    "level": "N2",
    "korean": "밑 저",
    "meaning": "밑, 바닥",
    "on": [
      "てい"
    ],
    "kun": [
      "そこ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "てい",
        "word": "徹底",
        "reading": "てってい",
        "meaning": "철저함"
      },
      {
        "type": "o",
        "key": "てい",
        "word": "海底",
        "reading": "かいてい",
        "meaning": "해저"
      },
      {
        "type": "k",
        "key": "そこ",
        "word": "底",
        "reading": "そこ",
        "meaning": "바닥"
      }
    ]
  },
  {
    "char": "布",
    "level": "N2",
    "korean": "베 포",
    "meaning": "천, 펼치다",
    "on": [
      "ふ"
    ],
    "kun": [
      "ぬの"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ふ",
        "word": "財布",
        "reading": "さいふ",
        "meaning": "지갑"
      },
      {
        "type": "o",
        "key": "ふ",
        "word": "毛布",
        "reading": "もうふ",
        "meaning": "담요"
      },
      {
        "type": "k",
        "key": "ぬの",
        "word": "布",
        "reading": "ぬの",
        "meaning": "천"
      }
    ]
  },
  {
    "char": "寺",
    "level": "N2",
    "korean": "절 사",
    "meaning": "절, 사찰",
    "on": [
      "じ"
    ],
    "kun": [
      "てら"
    ],
    "examples": [
      {
        "type": "o",
        "key": "じ",
        "word": "寺院",
        "reading": "じいん",
        "meaning": "사원, 사찰"
      },
      {
        "type": "k",
        "key": "てら",
        "word": "寺",
        "reading": "てら",
        "meaning": "절"
      }
    ]
  },
  {
    "char": "宇",
    "level": "N2",
    "korean": "집 우",
    "meaning": "공간, 우주",
    "on": [
      "う"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "う",
        "word": "宇宙",
        "reading": "うちゅう",
        "meaning": "우주"
      },
      {
        "type": "o",
        "key": "う",
        "word": "宇宙船",
        "reading": "うちゅうせん",
        "meaning": "우주선"
      }
    ]
  },
  {
    "char": "巨",
    "level": "N2",
    "korean": "클 거",
    "meaning": "크다, 거대하다",
    "on": [
      "きょ"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "きょ",
        "word": "巨大",
        "reading": "きょだい",
        "meaning": "거대함"
      },
      {
        "type": "o",
        "key": "きょ",
        "word": "巨人",
        "reading": "きょじん",
        "meaning": "거인"
      }
    ]
  },
  {
    "char": "震",
    "level": "N2",
    "korean": "벼락 진",
    "meaning": "흔들리다, 떨다",
    "on": [
      "しん"
    ],
    "kun": [
      "ふる.う",
      "ふる.える"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しん",
        "word": "地震",
        "reading": "じしん",
        "meaning": "지진"
      },
      {
        "type": "o",
        "key": "しん",
        "word": "震動",
        "reading": "しんどう",
        "meaning": "진동"
      },
      {
        "type": "k",
        "key": "ふる",
        "word": "震える",
        "reading": "ふるえる",
        "meaning": "떨다"
      },
      {
        "type": "k",
        "key": "ふる",
        "word": "震う",
        "reading": "ふるう",
        "meaning": "땅이나 몸이 떨리다(震える도 흔히 사용)"
      }
    ]
  },
  {
    "char": "希",
    "level": "N2",
    "korean": "바랄 희",
    "meaning": "바라다, 드물다",
    "on": [
      "き"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "き",
        "word": "希望",
        "reading": "きぼう",
        "meaning": "희망"
      },
      {
        "type": "o",
        "key": "き",
        "word": "希少",
        "reading": "きしょう",
        "meaning": "희소함"
      }
    ]
  },
  {
    "char": "触",
    "level": "N2",
    "korean": "닿을 촉",
    "meaning": "닿다, 만지다",
    "on": [
      "しょく"
    ],
    "kun": [
      "ふ.れる",
      "さわ.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しょく",
        "word": "接触",
        "reading": "せっしょく",
        "meaning": "접촉"
      },
      {
        "type": "k",
        "key": "ふ",
        "word": "触れる",
        "reading": "ふれる",
        "meaning": "닿다, 언급하다"
      },
      {
        "type": "k",
        "key": "さわ",
        "word": "触る",
        "reading": "さわる",
        "meaning": "만지다"
      }
    ]
  },
  {
    "char": "依",
    "level": "N2",
    "korean": "의지할 의",
    "meaning": "의지하다, 의존하다",
    "on": [
      "い",
      "え"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "い",
        "word": "依頼",
        "reading": "いらい",
        "meaning": "의뢰"
      },
      {
        "type": "o",
        "key": "い",
        "word": "依存",
        "reading": "いぞん",
        "meaning": "의존"
      },
      {
        "type": "o",
        "key": "え",
        "word": "依怙",
        "reading": "えこ",
        "meaning": "편파적으로 한쪽만 두둔함"
      }
    ]
  },
  {
    "char": "籍",
    "level": "N2",
    "korean": "문서 적",
    "meaning": "문서, 적, 소속",
    "on": [
      "せき"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "せき",
        "word": "国籍",
        "reading": "こくせき",
        "meaning": "국적"
      },
      {
        "type": "o",
        "key": "せき",
        "word": "書籍",
        "reading": "しょせき",
        "meaning": "서적"
      },
      {
        "type": "o",
        "key": "せき",
        "word": "戸籍",
        "reading": "こせき",
        "meaning": "호적"
      }
    ]
  },
  {
    "char": "汚",
    "level": "N2",
    "korean": "더러울 오",
    "meaning": "더럽다, 더럽히다",
    "on": [
      "お"
    ],
    "kun": [
      "けが.す",
      "けが.れる",
      "けが.らわしい",
      "よご.す",
      "よご.れる",
      "きたな.い"
    ],
    "examples": [
      {
        "type": "o",
        "key": "お",
        "word": "汚染",
        "reading": "おせん",
        "meaning": "오염"
      },
      {
        "type": "k",
        "key": "よご",
        "word": "汚す",
        "reading": "よごす",
        "meaning": "물리적으로 더럽히다, 오염시키다"
      },
      {
        "type": "k",
        "key": "よご",
        "word": "汚れる",
        "reading": "よごれる",
        "meaning": "물리적으로 더러워지다"
      },
      {
        "type": "k",
        "key": "きたな",
        "word": "汚い",
        "reading": "きたない",
        "meaning": "더럽다"
      },
      {
        "type": "k",
        "key": "けが",
        "word": "汚す",
        "reading": "けがす",
        "meaning": "명예나 신성함 등을 더럽히다"
      },
      {
        "type": "k",
        "key": "けが",
        "word": "汚れる",
        "reading": "けがれる",
        "meaning": "명예나 신성함이 더럽혀지다"
      },
      {
        "type": "k",
        "key": "けが",
        "word": "汚らわしい",
        "reading": "けがらわしい",
        "meaning": "더럽고 불쾌하다, 혐오스럽다"
      }
    ]
  },
  {
    "char": "枚",
    "level": "N2",
    "korean": "낱 매",
    "meaning": "장, 얇고 평평한 물건의 단위",
    "on": [
      "まい"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "まい",
        "word": "枚数",
        "reading": "まいすう",
        "meaning": "장수"
      },
      {
        "type": "o",
        "key": "まい",
        "word": "一枚",
        "reading": "いちまい",
        "meaning": "한 장"
      }
    ]
  },
  {
    "char": "複",
    "level": "N2",
    "korean": "겹 복",
    "meaning": "겹치다, 복수",
    "on": [
      "ふく"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "ふく",
        "word": "複雑",
        "reading": "ふくざつ",
        "meaning": "복잡함"
      },
      {
        "type": "o",
        "key": "ふく",
        "word": "複写",
        "reading": "ふくしゃ",
        "meaning": "복사"
      },
      {
        "type": "o",
        "key": "ふく",
        "word": "複数",
        "reading": "ふくすう",
        "meaning": "복수"
      }
    ]
  },
  {
    "char": "郵",
    "level": "N2",
    "korean": "우편 우",
    "meaning": "우편",
    "on": [
      "ゆう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "ゆう",
        "word": "郵便",
        "reading": "ゆうびん",
        "meaning": "우편"
      },
      {
        "type": "o",
        "key": "ゆう",
        "word": "郵送",
        "reading": "ゆうそう",
        "meaning": "우송"
      },
      {
        "type": "o",
        "key": "ゆう",
        "word": "郵便局",
        "reading": "ゆうびんきょく",
        "meaning": "우체국"
      }
    ]
  },
  {
    "char": "仲",
    "level": "N2",
    "korean": "버금 중",
    "meaning": "사이, 관계, 중간",
    "on": [
      "ちゅう"
    ],
    "kun": [
      "なか"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ちゅう",
        "word": "仲裁",
        "reading": "ちゅうさい",
        "meaning": "중재"
      },
      {
        "type": "k",
        "key": "なか",
        "word": "仲間",
        "reading": "なかま",
        "meaning": "동료"
      },
      {
        "type": "k",
        "key": "なか",
        "word": "仲直り",
        "reading": "なかなおり",
        "meaning": "화해"
      },
      {
        "type": "k",
        "key": "なか",
        "word": "仲",
        "reading": "なか",
        "meaning": "사이, 관계"
      }
    ]
  },
  {
    "char": "栄",
    "level": "N2",
    "korean": "영화 영",
    "meaning": "번영하다, 빛나다",
    "on": [
      "えい"
    ],
    "kun": [
      "さか.える",
      "は.え",
      "は.える"
    ],
    "examples": [
      {
        "type": "o",
        "key": "えい",
        "word": "栄養",
        "reading": "えいよう",
        "meaning": "영양"
      },
      {
        "type": "o",
        "key": "えい",
        "word": "栄光",
        "reading": "えいこう",
        "meaning": "영광"
      },
      {
        "type": "k",
        "key": "さか",
        "word": "栄える",
        "reading": "さかえる",
        "meaning": "번영하다"
      },
      {
        "type": "k",
        "key": "は",
        "word": "見栄え",
        "reading": "みばえ",
        "meaning": "겉모습의 훌륭함, 보기 좋은 정도"
      },
      {
        "type": "k",
        "key": "は",
        "word": "栄え",
        "reading": "はえ",
        "meaning": "영광, 명예(栄えある 등의 표현)"
      },
      {
        "type": "k",
        "key": "は",
        "word": "栄える",
        "reading": "はえる",
        "meaning": "영광스럽게 되다, 겉모습이 돋보이다(드문 표기)"
      }
    ]
  },
  {
    "char": "札",
    "level": "N2",
    "korean": "패 찰",
    "meaning": "패, 표, 지폐",
    "on": [
      "さつ"
    ],
    "kun": [
      "ふだ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "さつ",
        "word": "改札",
        "reading": "かいさつ",
        "meaning": "개찰"
      },
      {
        "type": "o",
        "key": "さつ",
        "word": "札",
        "reading": "さつ",
        "meaning": "지폐"
      },
      {
        "type": "k",
        "key": "ふだ",
        "word": "名札",
        "reading": "なふだ",
        "meaning": "명찰"
      },
      {
        "type": "k",
        "key": "ふだ",
        "word": "札",
        "reading": "ふだ",
        "meaning": "패, 표"
      }
    ]
  },
  {
    "char": "板",
    "level": "N2",
    "korean": "널 판",
    "meaning": "판자, 판",
    "on": [
      "はん",
      "ばん"
    ],
    "kun": [
      "いた"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ばん",
        "word": "黒板",
        "reading": "こくばん",
        "meaning": "칠판"
      },
      {
        "type": "o",
        "key": "ばん",
        "word": "看板",
        "reading": "かんばん",
        "meaning": "간판"
      },
      {
        "type": "k",
        "key": "いた",
        "word": "板",
        "reading": "いた",
        "meaning": "판자"
      },
      {
        "type": "o",
        "key": "はん",
        "word": "鉄板",
        "reading": "てっぱん",
        "meaning": "철판"
      }
    ]
  },
  {
    "char": "骨",
    "level": "N2",
    "korean": "뼈 골",
    "meaning": "뼈, 요령",
    "on": [
      "こつ"
    ],
    "kun": [
      "ほね"
    ],
    "examples": [
      {
        "type": "o",
        "key": "こつ",
        "word": "骨折",
        "reading": "こっせつ",
        "meaning": "골절"
      },
      {
        "type": "o",
        "key": "こつ",
        "word": "骨格",
        "reading": "こっかく",
        "meaning": "골격"
      },
      {
        "type": "k",
        "key": "ほね",
        "word": "骨",
        "reading": "ほね",
        "meaning": "뼈"
      }
    ]
  },
  {
    "char": "傾",
    "level": "N2",
    "korean": "기울 경",
    "meaning": "기울다, 기울이다",
    "on": [
      "けい"
    ],
    "kun": [
      "かたむ.く",
      "かたむ.ける"
    ],
    "examples": [
      {
        "type": "o",
        "key": "けい",
        "word": "傾向",
        "reading": "けいこう",
        "meaning": "경향"
      },
      {
        "type": "o",
        "key": "けい",
        "word": "傾斜",
        "reading": "けいしゃ",
        "meaning": "경사"
      },
      {
        "type": "k",
        "key": "かたむ",
        "word": "傾く",
        "reading": "かたむく",
        "meaning": "기울다"
      },
      {
        "type": "k",
        "key": "かたむ",
        "word": "傾ける",
        "reading": "かたむける",
        "meaning": "기울이다"
      }
    ]
  },
  {
    "char": "届",
    "level": "N2",
    "korean": "이를 계(届는 屆의 일본 신자체)",
    "meaning": "도착하다, 전달하다, 신고하다",
    "on": [],
    "kun": [
      "とど.く",
      "とど.ける"
    ],
    "examples": [
      {
        "type": "k",
        "key": "とど",
        "word": "届く",
        "reading": "とどく",
        "meaning": "도착하다"
      },
      {
        "type": "k",
        "key": "とど",
        "word": "届ける",
        "reading": "とどける",
        "meaning": "전달하다"
      },
      {
        "type": "k",
        "key": "とど",
        "word": "届け出",
        "reading": "とどけで",
        "meaning": "신고"
      }
    ]
  },
  {
    "char": "巻",
    "level": "N2",
    "korean": "책 권",
    "meaning": "말다, 감다, 두루마리",
    "on": [
      "かん"
    ],
    "kun": [
      "ま.く",
      "まき"
    ],
    "examples": [
      {
        "type": "o",
        "key": "かん",
        "word": "巻頭",
        "reading": "かんとう",
        "meaning": "권두"
      },
      {
        "type": "k",
        "key": "ま",
        "word": "巻く",
        "reading": "まく",
        "meaning": "감다"
      },
      {
        "type": "k",
        "key": "まき",
        "word": "寝巻",
        "reading": "ねまき",
        "meaning": "잠옷"
      }
    ]
  },
  {
    "char": "燃",
    "level": "N2",
    "korean": "탈 연",
    "meaning": "타다, 태우다",
    "on": [
      "ねん"
    ],
    "kun": [
      "も.える",
      "も.やす",
      "も.す"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ねん",
        "word": "燃料",
        "reading": "ねんりょう",
        "meaning": "연료"
      },
      {
        "type": "o",
        "key": "ねん",
        "word": "燃焼",
        "reading": "ねんしょう",
        "meaning": "연소"
      },
      {
        "type": "k",
        "key": "も",
        "word": "燃える",
        "reading": "もえる",
        "meaning": "타다"
      },
      {
        "type": "k",
        "key": "も",
        "word": "燃やす",
        "reading": "もやす",
        "meaning": "태우다"
      },
      {
        "type": "k",
        "key": "も",
        "word": "燃す",
        "reading": "もす",
        "meaning": "불태우다, 태우다(燃やす가 더 흔함)"
      }
    ]
  },
  {
    "char": "跡",
    "level": "N2",
    "korean": "자취 적",
    "meaning": "자취, 흔적",
    "on": [
      "せき"
    ],
    "kun": [
      "あと"
    ],
    "examples": [
      {
        "type": "o",
        "key": "せき",
        "word": "遺跡",
        "reading": "いせき",
        "meaning": "유적"
      },
      {
        "type": "o",
        "key": "せき",
        "word": "痕跡",
        "reading": "こんせき",
        "meaning": "흔적"
      },
      {
        "type": "k",
        "key": "あと",
        "word": "足跡",
        "reading": "あしあと",
        "meaning": "발자국"
      }
    ]
  },
  {
    "char": "包",
    "level": "N2",
    "korean": "쌀 포",
    "meaning": "싸다, 감싸다",
    "on": [
      "ほう"
    ],
    "kun": [
      "つつ.む"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ほう",
        "word": "包装",
        "reading": "ほうそう",
        "meaning": "포장"
      },
      {
        "type": "o",
        "key": "ほう",
        "word": "包帯",
        "reading": "ほうたい",
        "meaning": "붕대"
      },
      {
        "type": "k",
        "key": "つつ",
        "word": "包む",
        "reading": "つつむ",
        "meaning": "싸다"
      },
      {
        "type": "k",
        "key": "つつ",
        "word": "小包",
        "reading": "こづつみ",
        "meaning": "소포"
      }
    ]
  },
  {
    "char": "駐",
    "level": "N2",
    "korean": "머무를 주",
    "meaning": "머무르다, 주차하다",
    "on": [
      "ちゅう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "ちゅう",
        "word": "駐車",
        "reading": "ちゅうしゃ",
        "meaning": "주차"
      },
      {
        "type": "o",
        "key": "ちゅう",
        "word": "駐車場",
        "reading": "ちゅうしゃじょう",
        "meaning": "주차장"
      },
      {
        "type": "o",
        "key": "ちゅう",
        "word": "駐在",
        "reading": "ちゅうざい",
        "meaning": "주재"
      }
    ]
  },
  {
    "char": "紹",
    "level": "N2",
    "korean": "이을 소",
    "meaning": "소개하다, 이어 주다",
    "on": [
      "しょう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "しょう",
        "word": "紹介",
        "reading": "しょうかい",
        "meaning": "소개"
      },
      {
        "type": "o",
        "key": "しょう",
        "word": "自己紹介",
        "reading": "じこしょうかい",
        "meaning": "자기소개"
      }
    ]
  },
  {
    "char": "雇",
    "level": "N2",
    "korean": "품팔 고",
    "meaning": "고용하다",
    "on": [
      "こ"
    ],
    "kun": [
      "やと.う"
    ],
    "examples": [
      {
        "type": "o",
        "key": "こ",
        "word": "雇用",
        "reading": "こよう",
        "meaning": "고용"
      },
      {
        "type": "o",
        "key": "こ",
        "word": "解雇",
        "reading": "かいこ",
        "meaning": "해고"
      },
      {
        "type": "k",
        "key": "やと",
        "word": "雇う",
        "reading": "やとう",
        "meaning": "고용하다"
      }
    ]
  },
  {
    "char": "替",
    "level": "N2",
    "korean": "바꿀 체",
    "meaning": "바꾸다, 교체하다",
    "on": [
      "たい"
    ],
    "kun": [
      "か.える",
      "か.わる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "たい",
        "word": "交替",
        "reading": "こうたい",
        "meaning": "교대"
      },
      {
        "type": "k",
        "key": "か",
        "word": "替える",
        "reading": "かえる",
        "meaning": "같은 역할의 다른 것으로 교체하다"
      },
      {
        "type": "k",
        "key": "か",
        "word": "両替",
        "reading": "りょうがえ",
        "meaning": "환전"
      },
      {
        "type": "k",
        "key": "か",
        "word": "着替え",
        "reading": "きがえ",
        "meaning": "옷 갈아입기"
      },
      {
        "type": "k",
        "key": "か",
        "word": "替わる",
        "reading": "かわる",
        "meaning": "같은 역할의 다른 것으로 교체되다"
      }
    ]
  },
  {
    "char": "預",
    "level": "N2",
    "korean": "맡길 예",
    "meaning": "맡기다, 맡아 보관하다",
    "on": [
      "よ"
    ],
    "kun": [
      "あず.ける",
      "あず.かる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "よ",
        "word": "預金",
        "reading": "よきん",
        "meaning": "예금"
      },
      {
        "type": "k",
        "key": "あず",
        "word": "預ける",
        "reading": "あずける",
        "meaning": "맡기다"
      },
      {
        "type": "k",
        "key": "あず",
        "word": "預かる",
        "reading": "あずかる",
        "meaning": "맡아 보관하다"
      }
    ]
  },
  {
    "char": "焼",
    "level": "N2",
    "korean": "사를 소",
    "meaning": "태우다, 굽다",
    "on": [
      "しょう"
    ],
    "kun": [
      "や.く",
      "や.ける"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しょう",
        "word": "焼却",
        "reading": "しょうきゃく",
        "meaning": "소각"
      },
      {
        "type": "o",
        "key": "しょう",
        "word": "燃焼",
        "reading": "ねんしょう",
        "meaning": "연소"
      },
      {
        "type": "k",
        "key": "や",
        "word": "焼く",
        "reading": "やく",
        "meaning": "굽다, 태우다"
      },
      {
        "type": "k",
        "key": "や",
        "word": "焼ける",
        "reading": "やける",
        "meaning": "타다, 구워지다"
      }
    ]
  },
  {
    "char": "簡",
    "level": "N2",
    "korean": "대쪽 간",
    "meaning": "간단하다, 간략하다",
    "on": [
      "かん"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "かん",
        "word": "簡単",
        "reading": "かんたん",
        "meaning": "간단함"
      },
      {
        "type": "o",
        "key": "かん",
        "word": "簡潔",
        "reading": "かんけつ",
        "meaning": "간결함"
      },
      {
        "type": "o",
        "key": "かん",
        "word": "簡素",
        "reading": "かんそ",
        "meaning": "간소함"
      }
    ]
  },
  {
    "char": "章",
    "level": "N2",
    "korean": "글 장",
    "meaning": "글의 장, 문장, 표장",
    "on": [
      "しょう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "しょう",
        "word": "文章",
        "reading": "ぶんしょう",
        "meaning": "문장, 글"
      },
      {
        "type": "o",
        "key": "しょう",
        "word": "章",
        "reading": "しょう",
        "meaning": "장"
      },
      {
        "type": "o",
        "key": "しょう",
        "word": "勲章",
        "reading": "くんしょう",
        "meaning": "훈장"
      }
    ]
  },
  {
    "char": "臓",
    "level": "N2",
    "korean": "오장 장",
    "meaning": "내장, 장기",
    "on": [
      "ぞう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "ぞう",
        "word": "心臓",
        "reading": "しんぞう",
        "meaning": "심장"
      },
      {
        "type": "o",
        "key": "ぞう",
        "word": "内臓",
        "reading": "ないぞう",
        "meaning": "내장"
      },
      {
        "type": "o",
        "key": "ぞう",
        "word": "肝臓",
        "reading": "かんぞう",
        "meaning": "간"
      }
    ]
  },
  {
    "char": "律",
    "level": "N2",
    "korean": "법칙 률",
    "meaning": "법칙, 규율",
    "on": [
      "りつ",
      "りち"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "りつ",
        "word": "法律",
        "reading": "ほうりつ",
        "meaning": "법률"
      },
      {
        "type": "o",
        "key": "りつ",
        "word": "規律",
        "reading": "きりつ",
        "meaning": "규율"
      },
      {
        "type": "o",
        "key": "りつ",
        "word": "旋律",
        "reading": "せんりつ",
        "meaning": "선율"
      },
      {
        "type": "o",
        "key": "りち",
        "word": "律儀",
        "reading": "りちぎ",
        "meaning": "성실하고 의리를 지킴"
      }
    ]
  },
  {
    "char": "贈",
    "level": "N2",
    "korean": "줄 증",
    "meaning": "선물하다, 증여하다",
    "on": [
      "ぞう",
      "そう"
    ],
    "kun": [
      "おく.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ぞう",
        "word": "贈与",
        "reading": "ぞうよ",
        "meaning": "증여"
      },
      {
        "type": "k",
        "key": "おく",
        "word": "贈る",
        "reading": "おくる",
        "meaning": "선물하다"
      },
      {
        "type": "k",
        "key": "おく",
        "word": "贈り物",
        "reading": "おくりもの",
        "meaning": "선물"
      },
      {
        "type": "o",
        "key": "そう",
        "word": "寄贈",
        "reading": "きそう",
        "meaning": "기증(きぞう로도 읽음)"
      }
    ]
  },
  {
    "char": "照",
    "level": "N2",
    "korean": "비칠 조",
    "meaning": "비추다, 빛나다",
    "on": [
      "しょう"
    ],
    "kun": [
      "て.る",
      "て.らす",
      "て.れる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しょう",
        "word": "対照",
        "reading": "たいしょう",
        "meaning": "대조"
      },
      {
        "type": "o",
        "key": "しょう",
        "word": "照明",
        "reading": "しょうめい",
        "meaning": "조명"
      },
      {
        "type": "k",
        "key": "て",
        "word": "照る",
        "reading": "てる",
        "meaning": "빛나다"
      },
      {
        "type": "k",
        "key": "て",
        "word": "照らす",
        "reading": "てらす",
        "meaning": "비추다"
      },
      {
        "type": "k",
        "key": "て",
        "word": "照れる",
        "reading": "てれる",
        "meaning": "쑥스러워하다, 수줍어하다"
      }
    ]
  },
  {
    "char": "薄",
    "level": "N2",
    "korean": "엷을 박",
    "meaning": "얇다, 엷다, 싱겁다",
    "on": [
      "はく"
    ],
    "kun": [
      "うす.い",
      "うす.める",
      "うす.まる",
      "うす.らぐ",
      "うす.れる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "はく",
        "word": "薄情",
        "reading": "はくじょう",
        "meaning": "박정함"
      },
      {
        "type": "k",
        "key": "うす",
        "word": "薄い",
        "reading": "うすい",
        "meaning": "얇다, 엷다"
      },
      {
        "type": "k",
        "key": "うす",
        "word": "薄暗い",
        "reading": "うすぐらい",
        "meaning": "어슴푸레하다"
      },
      {
        "type": "k",
        "key": "うす",
        "word": "薄める",
        "reading": "うすめる",
        "meaning": "농도나 색을 옅게 하다"
      },
      {
        "type": "k",
        "key": "うす",
        "word": "薄まる",
        "reading": "うすまる",
        "meaning": "농도나 정도가 옅어지다"
      },
      {
        "type": "k",
        "key": "うす",
        "word": "薄らぐ",
        "reading": "うすらぐ",
        "meaning": "통증이나 불안 등이 점차 약해지다"
      },
      {
        "type": "k",
        "key": "うす",
        "word": "薄れる",
        "reading": "うすれる",
        "meaning": "기억이나 관심 등이 희미해지다"
      }
    ]
  },
  {
    "char": "群",
    "level": "N2",
    "korean": "무리 군",
    "meaning": "무리, 떼",
    "on": [
      "ぐん"
    ],
    "kun": [
      "む.れる",
      "む.れ",
      "むら"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ぐん",
        "word": "群衆",
        "reading": "ぐんしゅう",
        "meaning": "군중"
      },
      {
        "type": "o",
        "key": "ぐん",
        "word": "群島",
        "reading": "ぐんとう",
        "meaning": "군도"
      },
      {
        "type": "k",
        "key": "む",
        "word": "群れ",
        "reading": "むれ",
        "meaning": "무리, 떼"
      },
      {
        "type": "k",
        "key": "むら",
        "word": "群がる",
        "reading": "むらがる",
        "meaning": "떼 지어 모이다"
      },
      {
        "type": "k",
        "key": "む",
        "word": "群れる",
        "reading": "むれる",
        "meaning": "무리를 이루다, 떼 지어 모이다"
      }
    ]
  },
  {
    "char": "秒",
    "level": "N2",
    "korean": "초 초",
    "meaning": "초, 시간 단위",
    "on": [
      "びょう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "びょう",
        "word": "秒",
        "reading": "びょう",
        "meaning": "초"
      },
      {
        "type": "o",
        "key": "びょう",
        "word": "一秒",
        "reading": "いちびょう",
        "meaning": "일 초"
      },
      {
        "type": "o",
        "key": "びょう",
        "word": "秒速",
        "reading": "びょうそく",
        "meaning": "초속"
      }
    ]
  },
  {
    "char": "奥",
    "level": "N2",
    "korean": "깊을 오",
    "meaning": "안쪽, 깊숙한 곳",
    "on": [
      "おう"
    ],
    "kun": [
      "おく"
    ],
    "examples": [
      {
        "type": "o",
        "key": "おう",
        "word": "奥義",
        "reading": "おうぎ",
        "meaning": "오의, 비결"
      },
      {
        "type": "k",
        "key": "おく",
        "word": "奥",
        "reading": "おく",
        "meaning": "안쪽"
      },
      {
        "type": "k",
        "key": "おく",
        "word": "奥さん",
        "reading": "おくさん",
        "meaning": "부인, 상대방의 아내를 부르는 말"
      }
    ]
  },
  {
    "char": "詰",
    "level": "N2",
    "korean": "꾸짖을 힐",
    "meaning": "채우다, 막히다, 따져 묻다",
    "on": [
      "きつ"
    ],
    "kun": [
      "つ.める",
      "つ.まる",
      "つ.む"
    ],
    "examples": [
      {
        "type": "o",
        "key": "きつ",
        "word": "詰問",
        "reading": "きつもん",
        "meaning": "힐문, 따져 물음"
      },
      {
        "type": "k",
        "key": "つ",
        "word": "詰める",
        "reading": "つめる",
        "meaning": "채우다, 간격을 좁히다"
      },
      {
        "type": "k",
        "key": "つ",
        "word": "詰まる",
        "reading": "つまる",
        "meaning": "막히다, 빈틈없이 차다"
      },
      {
        "type": "k",
        "key": "つ",
        "word": "缶詰",
        "reading": "かんづめ",
        "meaning": "통조림"
      },
      {
        "type": "k",
        "key": "つ",
        "word": "詰む",
        "reading": "つむ",
        "meaning": "장기에서 더는 수가 없어 패하다; 막다른 상황에 이르다"
      }
    ]
  },
  {
    "char": "双",
    "level": "N2",
    "korean": "쌍 쌍",
    "meaning": "둘, 한 쌍",
    "on": [
      "そう"
    ],
    "kun": [
      "ふた"
    ],
    "examples": [
      {
        "type": "o",
        "key": "そう",
        "word": "双方",
        "reading": "そうほう",
        "meaning": "쌍방"
      },
      {
        "type": "o",
        "key": "そう",
        "word": "双眼鏡",
        "reading": "そうがんきょう",
        "meaning": "쌍안경"
      },
      {
        "type": "k",
        "key": "ふた",
        "word": "双子",
        "reading": "ふたご",
        "meaning": "쌍둥이"
      }
    ]
  },
  {
    "char": "刺",
    "level": "N2",
    "korean": "찌를 자",
    "meaning": "찌르다, 가시",
    "on": [
      "し"
    ],
    "kun": [
      "さ.す",
      "さ.さる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "し",
        "word": "刺激",
        "reading": "しげき",
        "meaning": "자극"
      },
      {
        "type": "o",
        "key": "し",
        "word": "名刺",
        "reading": "めいし",
        "meaning": "명함"
      },
      {
        "type": "k",
        "key": "さ",
        "word": "刺す",
        "reading": "さす",
        "meaning": "찌르다"
      },
      {
        "type": "k",
        "key": "さ",
        "word": "刺さる",
        "reading": "ささる",
        "meaning": "찔리다, 박히다"
      },
      {
        "type": "k",
        "key": "さ",
        "word": "刺身",
        "reading": "さしみ",
        "meaning": "회"
      }
    ]
  },
  {
    "char": "純",
    "level": "N2",
    "korean": "순수할 순",
    "meaning": "순수하다, 섞이지 않다",
    "on": [
      "じゅん"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "じゅん",
        "word": "単純",
        "reading": "たんじゅん",
        "meaning": "단순함"
      },
      {
        "type": "o",
        "key": "じゅん",
        "word": "純粋",
        "reading": "じゅんすい",
        "meaning": "순수함"
      },
      {
        "type": "o",
        "key": "じゅん",
        "word": "純情",
        "reading": "じゅんじょう",
        "meaning": "순정"
      }
    ]
  },
  {
    "char": "翌",
    "level": "N2",
    "korean": "다음 날 익",
    "meaning": "다음 날, 다음 해",
    "on": [
      "よく"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "よく",
        "word": "翌日",
        "reading": "よくじつ",
        "meaning": "다음 날"
      },
      {
        "type": "o",
        "key": "よく",
        "word": "翌朝",
        "reading": "よくあさ",
        "meaning": "다음 날 아침"
      },
      {
        "type": "o",
        "key": "よく",
        "word": "翌年",
        "reading": "よくねん",
        "meaning": "이듬해"
      }
    ]
  },
  {
    "char": "快",
    "level": "N2",
    "korean": "쾌할 쾌",
    "meaning": "상쾌하다, 기분 좋다",
    "on": [
      "かい"
    ],
    "kun": [
      "こころよ.い"
    ],
    "examples": [
      {
        "type": "o",
        "key": "かい",
        "word": "快適",
        "reading": "かいてき",
        "meaning": "쾌적함"
      },
      {
        "type": "o",
        "key": "かい",
        "word": "愉快",
        "reading": "ゆかい",
        "meaning": "유쾌함"
      },
      {
        "type": "o",
        "key": "かい",
        "word": "快晴",
        "reading": "かいせい",
        "meaning": "쾌청함"
      },
      {
        "type": "k",
        "key": "こころよ",
        "word": "快い",
        "reading": "こころよい",
        "meaning": "기분 좋다"
      }
    ]
  },
  {
    "char": "片",
    "level": "N2",
    "korean": "조각 편",
    "meaning": "조각, 한쪽",
    "on": [
      "へん"
    ],
    "kun": [
      "かた"
    ],
    "examples": [
      {
        "type": "o",
        "key": "へん",
        "word": "破片",
        "reading": "はへん",
        "meaning": "파편"
      },
      {
        "type": "k",
        "key": "かた",
        "word": "片道",
        "reading": "かたみち",
        "meaning": "편도"
      },
      {
        "type": "k",
        "key": "かた",
        "word": "片付ける",
        "reading": "かたづける",
        "meaning": "정리하다"
      },
      {
        "type": "k",
        "key": "かた",
        "word": "片仮名",
        "reading": "かたかな",
        "meaning": "가타카나"
      }
    ]
  },
  {
    "char": "敬",
    "level": "N2",
    "korean": "공경할 경",
    "meaning": "공경하다, 존중하다",
    "on": [
      "けい"
    ],
    "kun": [
      "うやま.う"
    ],
    "examples": [
      {
        "type": "o",
        "key": "けい",
        "word": "尊敬",
        "reading": "そんけい",
        "meaning": "존경"
      },
      {
        "type": "o",
        "key": "けい",
        "word": "敬語",
        "reading": "けいご",
        "meaning": "경어"
      },
      {
        "type": "o",
        "key": "けい",
        "word": "敬意",
        "reading": "けいい",
        "meaning": "경의"
      },
      {
        "type": "k",
        "key": "うやま",
        "word": "敬う",
        "reading": "うやまう",
        "meaning": "공경하다"
      }
    ]
  },
  {
    "char": "悩",
    "level": "N2",
    "korean": "괴로워할 뇌",
    "meaning": "고민하다, 괴로워하다",
    "on": [
      "のう"
    ],
    "kun": [
      "なや.む",
      "なや.ます"
    ],
    "examples": [
      {
        "type": "o",
        "key": "のう",
        "word": "苦悩",
        "reading": "くのう",
        "meaning": "고뇌"
      },
      {
        "type": "k",
        "key": "なや",
        "word": "悩む",
        "reading": "なやむ",
        "meaning": "고민하다"
      },
      {
        "type": "k",
        "key": "なや",
        "word": "悩ます",
        "reading": "なやます",
        "meaning": "괴롭히다"
      }
    ]
  },
  {
    "char": "泉",
    "level": "N2",
    "korean": "샘 천",
    "meaning": "샘",
    "on": [
      "せん"
    ],
    "kun": [
      "いずみ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "せん",
        "word": "温泉",
        "reading": "おんせん",
        "meaning": "온천"
      },
      {
        "type": "o",
        "key": "せん",
        "word": "源泉",
        "reading": "げんせん",
        "meaning": "원천"
      },
      {
        "type": "k",
        "key": "いずみ",
        "word": "泉",
        "reading": "いずみ",
        "meaning": "샘"
      }
    ]
  },
  {
    "char": "皮",
    "level": "N2",
    "korean": "가죽 피",
    "meaning": "가죽, 껍질",
    "on": [
      "ひ"
    ],
    "kun": [
      "かわ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ひ",
        "word": "皮肉",
        "reading": "ひにく",
        "meaning": "빈정거림, 아이러니"
      },
      {
        "type": "o",
        "key": "ひ",
        "word": "皮膚",
        "reading": "ひふ",
        "meaning": "피부"
      },
      {
        "type": "k",
        "key": "かわ",
        "word": "皮",
        "reading": "かわ",
        "meaning": "가죽, 껍질"
      },
      {
        "type": "k",
        "key": "かわ",
        "word": "毛皮",
        "reading": "けがわ",
        "meaning": "모피"
      }
    ]
  },
  {
    "char": "漁",
    "level": "N2",
    "korean": "고기잡을 어",
    "meaning": "고기잡이, 어업",
    "on": [
      "ぎょ",
      "りょう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "ぎょ",
        "word": "漁業",
        "reading": "ぎょぎょう",
        "meaning": "어업"
      },
      {
        "type": "o",
        "key": "ぎょ",
        "word": "漁船",
        "reading": "ぎょせん",
        "meaning": "어선"
      },
      {
        "type": "o",
        "key": "りょう",
        "word": "漁師",
        "reading": "りょうし",
        "meaning": "어부"
      }
    ]
  },
  {
    "char": "荒",
    "level": "N2",
    "korean": "거칠 황",
    "meaning": "거칠다, 황폐하다",
    "on": [
      "こう"
    ],
    "kun": [
      "あら.い",
      "あ.れる",
      "あ.らす"
    ],
    "examples": [
      {
        "type": "o",
        "key": "こう",
        "word": "荒野",
        "reading": "こうや",
        "meaning": "황야"
      },
      {
        "type": "k",
        "key": "あら",
        "word": "荒い",
        "reading": "あらい",
        "meaning": "거칠다"
      },
      {
        "type": "k",
        "key": "あ",
        "word": "荒れる",
        "reading": "あれる",
        "meaning": "거칠어지다"
      },
      {
        "type": "k",
        "key": "あ",
        "word": "荒らす",
        "reading": "あらす",
        "meaning": "황폐하게 하다"
      }
    ]
  },
  {
    "char": "貯",
    "level": "N2",
    "korean": "쌓을 저",
    "meaning": "저축하다, 저장하다",
    "on": [
      "ちょ"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "ちょ",
        "word": "貯金",
        "reading": "ちょきん",
        "meaning": "저금"
      },
      {
        "type": "o",
        "key": "ちょ",
        "word": "貯蔵",
        "reading": "ちょぞう",
        "meaning": "저장"
      },
      {
        "type": "o",
        "key": "ちょ",
        "word": "貯蓄",
        "reading": "ちょちく",
        "meaning": "저축"
      }
    ]
  },
  {
    "char": "硬",
    "level": "N2",
    "korean": "굳을 경",
    "meaning": "단단하다, 굳다",
    "on": [
      "こう"
    ],
    "kun": [
      "かた.い"
    ],
    "examples": [
      {
        "type": "o",
        "key": "こう",
        "word": "硬貨",
        "reading": "こうか",
        "meaning": "동전"
      },
      {
        "type": "o",
        "key": "こう",
        "word": "硬化",
        "reading": "こうか",
        "meaning": "경화"
      },
      {
        "type": "k",
        "key": "かた",
        "word": "硬い",
        "reading": "かたい",
        "meaning": "딱딱하다"
      }
    ]
  },
  {
    "char": "埋",
    "level": "N2",
    "korean": "묻을 매",
    "meaning": "묻다, 메우다",
    "on": [
      "まい"
    ],
    "kun": [
      "う.める",
      "う.まる",
      "う.もれる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "まい",
        "word": "埋葬",
        "reading": "まいそう",
        "meaning": "매장"
      },
      {
        "type": "k",
        "key": "う",
        "word": "埋める",
        "reading": "うめる",
        "meaning": "묻다, 메우다"
      },
      {
        "type": "k",
        "key": "う",
        "word": "埋まる",
        "reading": "うまる",
        "meaning": "메워지다"
      },
      {
        "type": "k",
        "key": "う",
        "word": "埋もれる",
        "reading": "うもれる",
        "meaning": "묻히다"
      }
    ]
  },
  {
    "char": "柱",
    "level": "N2",
    "korean": "기둥 주",
    "meaning": "기둥",
    "on": [
      "ちゅう"
    ],
    "kun": [
      "はしら"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ちゅう",
        "word": "電柱",
        "reading": "でんちゅう",
        "meaning": "전봇대"
      },
      {
        "type": "o",
        "key": "ちゅう",
        "word": "支柱",
        "reading": "しちゅう",
        "meaning": "지주, 받침 기둥"
      },
      {
        "type": "k",
        "key": "はしら",
        "word": "柱",
        "reading": "はしら",
        "meaning": "기둥"
      }
    ]
  },
  {
    "char": "祭",
    "level": "N2",
    "korean": "제사 제",
    "meaning": "제사, 축제",
    "on": [
      "さい"
    ],
    "kun": [
      "まつ.る",
      "まつ.り"
    ],
    "examples": [
      {
        "type": "o",
        "key": "さい",
        "word": "祭日",
        "reading": "さいじつ",
        "meaning": "경축일, 제삿날"
      },
      {
        "type": "o",
        "key": "さい",
        "word": "祭典",
        "reading": "さいてん",
        "meaning": "제전"
      },
      {
        "type": "k",
        "key": "まつ",
        "word": "祭る",
        "reading": "まつる",
        "meaning": "제사 지내다"
      },
      {
        "type": "k",
        "key": "まつ",
        "word": "祭",
        "reading": "まつり",
        "meaning": "축제"
      }
    ]
  },
  {
    "char": "袋",
    "level": "N2",
    "korean": "자루 대",
    "meaning": "봉지, 자루",
    "on": [
      "たい"
    ],
    "kun": [
      "ふくろ"
    ],
    "examples": [
      {
        "type": "k",
        "key": "ふくろ",
        "word": "袋",
        "reading": "ふくろ",
        "meaning": "봉지"
      },
      {
        "type": "k",
        "key": "ふくろ",
        "word": "手袋",
        "reading": "てぶくろ",
        "meaning": "장갑"
      },
      {
        "type": "o",
        "key": "たい",
        "word": "郵袋",
        "reading": "ゆうたい",
        "meaning": "우편물 자루"
      }
    ]
  },
  {
    "char": "筆",
    "level": "N2",
    "korean": "붓 필",
    "meaning": "붓, 글쓰기",
    "on": [
      "ひつ"
    ],
    "kun": [
      "ふで"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ひつ",
        "word": "鉛筆",
        "reading": "えんぴつ",
        "meaning": "연필"
      },
      {
        "type": "o",
        "key": "ひつ",
        "word": "万年筆",
        "reading": "まんねんひつ",
        "meaning": "만년필"
      },
      {
        "type": "o",
        "key": "ひつ",
        "word": "執筆",
        "reading": "しっぴつ",
        "meaning": "집필"
      },
      {
        "type": "k",
        "key": "ふで",
        "word": "筆",
        "reading": "ふで",
        "meaning": "붓"
      }
    ]
  },
  {
    "char": "訓",
    "level": "N2",
    "korean": "가르칠 훈",
    "meaning": "가르침, 훈련, 훈독",
    "on": [
      "くん"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "くん",
        "word": "訓",
        "reading": "くん",
        "meaning": "훈, 가르침"
      },
      {
        "type": "o",
        "key": "くん",
        "word": "訓練",
        "reading": "くんれん",
        "meaning": "훈련"
      },
      {
        "type": "o",
        "key": "くん",
        "word": "訓読み",
        "reading": "くんよみ",
        "meaning": "훈독"
      }
    ]
  },
  {
    "char": "浴",
    "level": "N2",
    "korean": "목욕할 욕",
    "meaning": "목욕하다, 뒤집어쓰다",
    "on": [
      "よく"
    ],
    "kun": [
      "あ.びる",
      "あ.びせる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "よく",
        "word": "海水浴",
        "reading": "かいすいよく",
        "meaning": "해수욕"
      },
      {
        "type": "o",
        "key": "よく",
        "word": "入浴",
        "reading": "にゅうよく",
        "meaning": "입욕"
      },
      {
        "type": "k",
        "key": "あ",
        "word": "浴びる",
        "reading": "あびる",
        "meaning": "뒤집어쓰다, 쬐다"
      },
      {
        "type": "k",
        "key": "あ",
        "word": "浴びせる",
        "reading": "あびせる",
        "meaning": "끼얹다"
      }
    ]
  },
  {
    "char": "童",
    "level": "N2",
    "korean": "아이 동",
    "meaning": "아이, 어린이",
    "on": [
      "どう"
    ],
    "kun": [
      "わらべ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "どう",
        "word": "児童",
        "reading": "じどう",
        "meaning": "아동"
      },
      {
        "type": "o",
        "key": "どう",
        "word": "童話",
        "reading": "どうわ",
        "meaning": "동화"
      },
      {
        "type": "k",
        "key": "わらべ",
        "word": "童",
        "reading": "わらべ",
        "meaning": "아이"
      }
    ]
  },
  {
    "char": "宝",
    "level": "N2",
    "korean": "보배 보",
    "meaning": "보물, 귀한 것",
    "on": [
      "ほう"
    ],
    "kun": [
      "たから"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ほう",
        "word": "宝石",
        "reading": "ほうせき",
        "meaning": "보석"
      },
      {
        "type": "o",
        "key": "ほう",
        "word": "国宝",
        "reading": "こくほう",
        "meaning": "국보"
      },
      {
        "type": "k",
        "key": "たから",
        "word": "宝",
        "reading": "たから",
        "meaning": "보물"
      }
    ]
  },
  {
    "char": "封",
    "level": "N2",
    "korean": "봉할 봉",
    "meaning": "봉하다, 봉인하다",
    "on": [
      "ふう",
      "ほう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "ふう",
        "word": "封筒",
        "reading": "ふうとう",
        "meaning": "봉투"
      },
      {
        "type": "o",
        "key": "ふう",
        "word": "封印",
        "reading": "ふういん",
        "meaning": "봉인"
      },
      {
        "type": "o",
        "key": "ほう",
        "word": "封建",
        "reading": "ほうけん",
        "meaning": "봉건"
      }
    ]
  },
  {
    "char": "胸",
    "level": "N2",
    "korean": "가슴 흉",
    "meaning": "가슴, 마음",
    "on": [
      "きょう"
    ],
    "kun": [
      "むね",
      "むな"
    ],
    "examples": [
      {
        "type": "o",
        "key": "きょう",
        "word": "胸部",
        "reading": "きょうぶ",
        "meaning": "흉부"
      },
      {
        "type": "k",
        "key": "むね",
        "word": "胸",
        "reading": "むね",
        "meaning": "가슴"
      },
      {
        "type": "k",
        "key": "むな",
        "word": "胸騒ぎ",
        "reading": "むなさわぎ",
        "meaning": "불길한 예감"
      }
    ]
  },
  {
    "char": "砂",
    "level": "N2",
    "korean": "모래 사",
    "meaning": "모래",
    "on": [
      "さ",
      "しゃ"
    ],
    "kun": [
      "すな"
    ],
    "examples": [
      {
        "type": "o",
        "key": "さ",
        "word": "砂糖",
        "reading": "さとう",
        "meaning": "설탕"
      },
      {
        "type": "o",
        "key": "さ",
        "word": "砂漠",
        "reading": "さばく",
        "meaning": "사막"
      },
      {
        "type": "k",
        "key": "すな",
        "word": "砂",
        "reading": "すな",
        "meaning": "모래"
      },
      {
        "type": "o",
        "key": "しゃ",
        "word": "土砂",
        "reading": "どしゃ",
        "meaning": "흙과 모래"
      }
    ]
  },
  {
    "char": "塩",
    "level": "N2",
    "korean": "소금 염",
    "meaning": "소금",
    "on": [
      "えん"
    ],
    "kun": [
      "しお"
    ],
    "examples": [
      {
        "type": "o",
        "key": "えん",
        "word": "食塩",
        "reading": "しょくえん",
        "meaning": "식염"
      },
      {
        "type": "o",
        "key": "えん",
        "word": "塩分",
        "reading": "えんぶん",
        "meaning": "염분"
      },
      {
        "type": "k",
        "key": "しお",
        "word": "塩",
        "reading": "しお",
        "meaning": "소금"
      },
      {
        "type": "k",
        "key": "しお",
        "word": "塩辛い",
        "reading": "しおからい",
        "meaning": "짜다"
      }
    ]
  },
  {
    "char": "賢",
    "level": "N2",
    "korean": "어질 현",
    "meaning": "현명하다, 영리하다",
    "on": [
      "けん"
    ],
    "kun": [
      "かしこ.い"
    ],
    "examples": [
      {
        "type": "o",
        "key": "けん",
        "word": "賢明",
        "reading": "けんめい",
        "meaning": "현명함"
      },
      {
        "type": "o",
        "key": "けん",
        "word": "賢者",
        "reading": "けんじゃ",
        "meaning": "현자"
      },
      {
        "type": "k",
        "key": "かしこ",
        "word": "賢い",
        "reading": "かしこい",
        "meaning": "영리하다"
      }
    ]
  },
  {
    "char": "腕",
    "level": "N2",
    "korean": "팔 완",
    "meaning": "팔, 솜씨",
    "on": [
      "わん"
    ],
    "kun": [
      "うで"
    ],
    "examples": [
      {
        "type": "o",
        "key": "わん",
        "word": "腕力",
        "reading": "わんりょく",
        "meaning": "완력"
      },
      {
        "type": "k",
        "key": "うで",
        "word": "腕",
        "reading": "うで",
        "meaning": "팔, 솜씨"
      },
      {
        "type": "k",
        "key": "うで",
        "word": "腕時計",
        "reading": "うでどけい",
        "meaning": "손목시계"
      }
    ]
  },
  {
    "char": "兆",
    "level": "N2",
    "korean": "조짐 조",
    "meaning": "조짐, 조 단위",
    "on": [
      "ちょう"
    ],
    "kun": [
      "きざ.す",
      "きざ.し"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ちょう",
        "word": "兆候",
        "reading": "ちょうこう",
        "meaning": "징후"
      },
      {
        "type": "o",
        "key": "ちょう",
        "word": "前兆",
        "reading": "ぜんちょう",
        "meaning": "전조"
      },
      {
        "type": "k",
        "key": "きざ",
        "word": "兆し",
        "reading": "きざし",
        "meaning": "조짐"
      },
      {
        "type": "k",
        "key": "きざ",
        "word": "兆す",
        "reading": "きざす",
        "meaning": "어떤 일이 일어날 조짐이 보이다"
      }
    ]
  },
  {
    "char": "床",
    "level": "N2",
    "korean": "평상 상",
    "meaning": "바닥, 잠자리",
    "on": [
      "しょう"
    ],
    "kun": [
      "とこ",
      "ゆか"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しょう",
        "word": "起床",
        "reading": "きしょう",
        "meaning": "기상"
      },
      {
        "type": "k",
        "key": "ゆか",
        "word": "床",
        "reading": "ゆか",
        "meaning": "바닥"
      },
      {
        "type": "k",
        "key": "とこ",
        "word": "床の間",
        "reading": "とこのま",
        "meaning": "일본식 방의 장식 공간"
      },
      {
        "type": "k",
        "key": "とこ",
        "word": "床",
        "reading": "とこ",
        "meaning": "잠자리"
      }
    ]
  },
  {
    "char": "毛",
    "level": "N2",
    "korean": "털 모",
    "meaning": "털, 머리카락",
    "on": [
      "もう"
    ],
    "kun": [
      "け"
    ],
    "examples": [
      {
        "type": "o",
        "key": "もう",
        "word": "毛布",
        "reading": "もうふ",
        "meaning": "담요"
      },
      {
        "type": "o",
        "key": "もう",
        "word": "羊毛",
        "reading": "ようもう",
        "meaning": "양모"
      },
      {
        "type": "k",
        "key": "け",
        "word": "毛",
        "reading": "け",
        "meaning": "털"
      },
      {
        "type": "k",
        "key": "け",
        "word": "髪の毛",
        "reading": "かみのけ",
        "meaning": "머리카락"
      }
    ]
  },
  {
    "char": "緑",
    "level": "N2",
    "korean": "푸를 록(녹)",
    "meaning": "초록, 녹색",
    "on": [
      "りょく",
      "ろく"
    ],
    "kun": [
      "みどり"
    ],
    "examples": [
      {
        "type": "o",
        "key": "りょく",
        "word": "緑茶",
        "reading": "りょくちゃ",
        "meaning": "녹차"
      },
      {
        "type": "o",
        "key": "ろく",
        "word": "緑青",
        "reading": "ろくしょう",
        "meaning": "녹청"
      },
      {
        "type": "k",
        "key": "みどり",
        "word": "緑",
        "reading": "みどり",
        "meaning": "초록색"
      }
    ]
  },
  {
    "char": "尊",
    "level": "N2",
    "korean": "높을 존",
    "meaning": "존중하다, 귀하다",
    "on": [
      "そん"
    ],
    "kun": [
      "たっと.い",
      "とうと.い",
      "たっと.ぶ",
      "とうと.ぶ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "そん",
        "word": "尊敬",
        "reading": "そんけい",
        "meaning": "존경"
      },
      {
        "type": "o",
        "key": "そん",
        "word": "尊重",
        "reading": "そんちょう",
        "meaning": "존중"
      },
      {
        "type": "k",
        "key": "たっと",
        "word": "尊い",
        "reading": "たっとい",
        "meaning": "귀하다"
      },
      {
        "type": "k",
        "key": "とうと",
        "word": "尊い",
        "reading": "とうとい",
        "meaning": "귀하다"
      },
      {
        "type": "k",
        "key": "たっと",
        "word": "尊ぶ",
        "reading": "たっとぶ",
        "meaning": "존중하다"
      },
      {
        "type": "k",
        "key": "とうと",
        "word": "尊ぶ",
        "reading": "とうとぶ",
        "meaning": "존중하다, 귀하게 여기다"
      }
    ]
  },
  {
    "char": "祝",
    "level": "N2",
    "korean": "빌 축",
    "meaning": "축하하다, 기리다",
    "on": [
      "しゅく",
      "しゅう"
    ],
    "kun": [
      "いわ.う"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しゅく",
        "word": "祝日",
        "reading": "しゅくじつ",
        "meaning": "공휴일"
      },
      {
        "type": "o",
        "key": "しゅく",
        "word": "祝賀",
        "reading": "しゅくが",
        "meaning": "축하"
      },
      {
        "type": "o",
        "key": "しゅう",
        "word": "祝言",
        "reading": "しゅうげん",
        "meaning": "혼례"
      },
      {
        "type": "k",
        "key": "いわ",
        "word": "祝う",
        "reading": "いわう",
        "meaning": "축하하다"
      },
      {
        "type": "k",
        "key": "いわ",
        "word": "お祝い",
        "reading": "おいわい",
        "meaning": "축하"
      }
    ]
  },
  {
    "char": "柔",
    "level": "N2",
    "korean": "부드러울 유",
    "meaning": "부드럽다, 유연하다",
    "on": [
      "じゅう",
      "にゅう"
    ],
    "kun": [
      "やわ.らか",
      "やわ.らかい"
    ],
    "examples": [
      {
        "type": "o",
        "key": "じゅう",
        "word": "柔軟",
        "reading": "じゅうなん",
        "meaning": "유연함"
      },
      {
        "type": "o",
        "key": "じゅう",
        "word": "柔道",
        "reading": "じゅうどう",
        "meaning": "유도"
      },
      {
        "type": "o",
        "key": "にゅう",
        "word": "柔和",
        "reading": "にゅうわ",
        "meaning": "온화함"
      },
      {
        "type": "k",
        "key": "やわ",
        "word": "柔らかい",
        "reading": "やわらかい",
        "meaning": "촉감이나 움직임이 부드럽다, 태도가 유연하다"
      },
      {
        "type": "k",
        "key": "やわ",
        "word": "柔らか",
        "reading": "やわらか",
        "meaning": "부드러운 상태, 유연함"
      }
    ]
  },
  {
    "char": "殿",
    "level": "N2",
    "korean": "큰집 전",
    "meaning": "궁전, 높임말",
    "on": [
      "でん",
      "てん"
    ],
    "kun": [
      "との",
      "どの"
    ],
    "examples": [
      {
        "type": "o",
        "key": "でん",
        "word": "宮殿",
        "reading": "きゅうでん",
        "meaning": "궁전"
      },
      {
        "type": "o",
        "key": "でん",
        "word": "神殿",
        "reading": "しんでん",
        "meaning": "신전"
      },
      {
        "type": "o",
        "key": "でん",
        "word": "殿堂",
        "reading": "でんどう",
        "meaning": "전당"
      },
      {
        "type": "k",
        "key": "との",
        "word": "殿",
        "reading": "との",
        "meaning": "영주, 주군"
      },
      {
        "type": "k",
        "key": "どの",
        "word": "殿",
        "reading": "どの",
        "meaning": "공문서 등에서 이름 뒤에 붙이는 존칭"
      },
      {
        "type": "o",
        "key": "てん",
        "word": "御殿",
        "reading": "ごてん",
        "meaning": "궁전, 큰 저택"
      }
    ]
  },
  {
    "char": "濃",
    "level": "N2",
    "korean": "짙을 농",
    "meaning": "짙다, 진하다",
    "on": [
      "のう"
    ],
    "kun": [
      "こ.い"
    ],
    "examples": [
      {
        "type": "o",
        "key": "のう",
        "word": "濃度",
        "reading": "のうど",
        "meaning": "농도"
      },
      {
        "type": "o",
        "key": "のう",
        "word": "濃厚",
        "reading": "のうこう",
        "meaning": "농후함"
      },
      {
        "type": "k",
        "key": "こ",
        "word": "濃い",
        "reading": "こい",
        "meaning": "짙다, 진하다"
      }
    ]
  },
  {
    "char": "液",
    "level": "N2",
    "korean": "진 액",
    "meaning": "액체",
    "on": [
      "えき"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "えき",
        "word": "液体",
        "reading": "えきたい",
        "meaning": "액체"
      },
      {
        "type": "o",
        "key": "えき",
        "word": "血液",
        "reading": "けつえき",
        "meaning": "혈액"
      },
      {
        "type": "o",
        "key": "えき",
        "word": "溶液",
        "reading": "ようえき",
        "meaning": "용액"
      }
    ]
  },
  {
    "char": "衣",
    "level": "N2",
    "korean": "옷 의",
    "meaning": "옷, 의복",
    "on": [
      "い",
      "え"
    ],
    "kun": [
      "ころも"
    ],
    "examples": [
      {
        "type": "o",
        "key": "い",
        "word": "衣服",
        "reading": "いふく",
        "meaning": "의복"
      },
      {
        "type": "o",
        "key": "い",
        "word": "衣食住",
        "reading": "いしょくじゅう",
        "meaning": "의식주"
      },
      {
        "type": "o",
        "key": "え",
        "word": "法衣",
        "reading": "ほうえ",
        "meaning": "승려의 옷"
      },
      {
        "type": "k",
        "key": "ころも",
        "word": "衣",
        "reading": "ころも",
        "meaning": "옷, 튀김옷"
      }
    ]
  },
  {
    "char": "肩",
    "level": "N2",
    "korean": "어깨 견",
    "meaning": "어깨",
    "on": [
      "けん"
    ],
    "kun": [
      "かた"
    ],
    "examples": [
      {
        "type": "o",
        "key": "けん",
        "word": "肩甲骨",
        "reading": "けんこうこつ",
        "meaning": "견갑골"
      },
      {
        "type": "k",
        "key": "かた",
        "word": "肩",
        "reading": "かた",
        "meaning": "어깨"
      },
      {
        "type": "k",
        "key": "かた",
        "word": "肩書き",
        "reading": "かたがき",
        "meaning": "직함"
      }
    ]
  },
  {
    "char": "零",
    "level": "N2",
    "korean": "떨어질 령(영)",
    "meaning": "영, 0, 떨어지다",
    "on": [
      "れい"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "れい",
        "word": "零",
        "reading": "れい",
        "meaning": "영"
      },
      {
        "type": "o",
        "key": "れい",
        "word": "零点",
        "reading": "れいてん",
        "meaning": "영점"
      },
      {
        "type": "o",
        "key": "れい",
        "word": "零下",
        "reading": "れいか",
        "meaning": "영하"
      }
    ]
  },
  {
    "char": "幼",
    "level": "N2",
    "korean": "어릴 유",
    "meaning": "어리다",
    "on": [
      "よう"
    ],
    "kun": [
      "おさな.い"
    ],
    "examples": [
      {
        "type": "o",
        "key": "よう",
        "word": "幼児",
        "reading": "ようじ",
        "meaning": "유아"
      },
      {
        "type": "o",
        "key": "よう",
        "word": "幼稚園",
        "reading": "ようちえん",
        "meaning": "유치원"
      },
      {
        "type": "k",
        "key": "おさな",
        "word": "幼い",
        "reading": "おさない",
        "meaning": "어리다"
      }
    ]
  },
  {
    "char": "荷",
    "level": "N2",
    "korean": "멜 하",
    "meaning": "짐, 부담",
    "on": [
      "か"
    ],
    "kun": [
      "に"
    ],
    "examples": [
      {
        "type": "o",
        "key": "か",
        "word": "負荷",
        "reading": "ふか",
        "meaning": "부하"
      },
      {
        "type": "o",
        "key": "か",
        "word": "出荷",
        "reading": "しゅっか",
        "meaning": "출하"
      },
      {
        "type": "k",
        "key": "に",
        "word": "荷物",
        "reading": "にもつ",
        "meaning": "짐"
      },
      {
        "type": "k",
        "key": "に",
        "word": "荷造り",
        "reading": "にづくり",
        "meaning": "짐 꾸리기"
      }
    ]
  },
  {
    "char": "泊",
    "level": "N2",
    "korean": "머무를 박",
    "meaning": "묵다, 정박하다",
    "on": [
      "はく"
    ],
    "kun": [
      "と.まる",
      "と.める"
    ],
    "examples": [
      {
        "type": "o",
        "key": "はく",
        "word": "宿泊",
        "reading": "しゅくはく",
        "meaning": "숙박"
      },
      {
        "type": "k",
        "key": "と",
        "word": "泊まる",
        "reading": "とまる",
        "meaning": "묵다"
      },
      {
        "type": "k",
        "key": "と",
        "word": "泊める",
        "reading": "とめる",
        "meaning": "묵게 하다"
      }
    ]
  },
  {
    "char": "黄",
    "level": "N2",
    "korean": "누를 황",
    "meaning": "노랗다",
    "on": [
      "こう",
      "おう"
    ],
    "kun": [
      "き",
      "こ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "こう",
        "word": "黄砂",
        "reading": "こうさ",
        "meaning": "황사"
      },
      {
        "type": "o",
        "key": "おう",
        "word": "黄金",
        "reading": "おうごん",
        "meaning": "황금"
      },
      {
        "type": "k",
        "key": "き",
        "word": "黄色",
        "reading": "きいろ",
        "meaning": "노란색"
      },
      {
        "type": "k",
        "key": "き",
        "word": "黄色い",
        "reading": "きいろい",
        "meaning": "노랗다"
      },
      {
        "type": "k",
        "key": "こ",
        "word": "黄金",
        "reading": "こがね",
        "meaning": "황금, 금"
      }
    ]
  },
  {
    "char": "甘",
    "level": "N2",
    "korean": "달 감",
    "meaning": "달다, 너그럽다",
    "on": [
      "かん"
    ],
    "kun": [
      "あま.い",
      "あま.える",
      "あま.やかす"
    ],
    "examples": [
      {
        "type": "o",
        "key": "かん",
        "word": "甘味",
        "reading": "かんみ",
        "meaning": "단맛"
      },
      {
        "type": "k",
        "key": "あま",
        "word": "甘い",
        "reading": "あまい",
        "meaning": "달다"
      },
      {
        "type": "k",
        "key": "あま",
        "word": "甘える",
        "reading": "あまえる",
        "meaning": "어리광 부리다"
      },
      {
        "type": "k",
        "key": "あま",
        "word": "甘やかす",
        "reading": "あまやかす",
        "meaning": "응석을 받아주다"
      }
    ]
  },
  {
    "char": "臣",
    "level": "N2",
    "korean": "신하 신",
    "meaning": "신하, 신료",
    "on": [
      "しん",
      "じん"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "じん",
        "word": "大臣",
        "reading": "だいじん",
        "meaning": "장관"
      },
      {
        "type": "o",
        "key": "しん",
        "word": "臣下",
        "reading": "しんか",
        "meaning": "신하"
      },
      {
        "type": "o",
        "key": "しん",
        "word": "家臣",
        "reading": "かしん",
        "meaning": "가신"
      }
    ]
  },
  {
    "char": "浅",
    "level": "N2",
    "korean": "얕을 천",
    "meaning": "얕다, 깊지 않다",
    "on": [
      "せん"
    ],
    "kun": [
      "あさ.い"
    ],
    "examples": [
      {
        "type": "o",
        "key": "せん",
        "word": "浅海",
        "reading": "せんかい",
        "meaning": "얕은 바다"
      },
      {
        "type": "k",
        "key": "あさ",
        "word": "浅い",
        "reading": "あさい",
        "meaning": "얕다"
      },
      {
        "type": "k",
        "key": "あさ",
        "word": "浅瀬",
        "reading": "あさせ",
        "meaning": "얕은 여울"
      }
    ]
  },
  {
    "char": "掃",
    "level": "N2",
    "korean": "쓸 소",
    "meaning": "쓸다, 청소하다",
    "on": [
      "そう"
    ],
    "kun": [
      "は.く"
    ],
    "examples": [
      {
        "type": "o",
        "key": "そう",
        "word": "掃除",
        "reading": "そうじ",
        "meaning": "청소"
      },
      {
        "type": "o",
        "key": "そう",
        "word": "清掃",
        "reading": "せいそう",
        "meaning": "청소"
      },
      {
        "type": "k",
        "key": "は",
        "word": "掃く",
        "reading": "はく",
        "meaning": "쓸다"
      }
    ]
  },
  {
    "char": "雲",
    "level": "N2",
    "korean": "구름 운",
    "meaning": "구름",
    "on": [
      "うん"
    ],
    "kun": [
      "くも"
    ],
    "examples": [
      {
        "type": "o",
        "key": "うん",
        "word": "雲海",
        "reading": "うんかい",
        "meaning": "운해"
      },
      {
        "type": "o",
        "key": "うん",
        "word": "積乱雲",
        "reading": "せきらんうん",
        "meaning": "적란운"
      },
      {
        "type": "k",
        "key": "くも",
        "word": "雲",
        "reading": "くも",
        "meaning": "구름"
      }
    ]
  },
  {
    "char": "掘",
    "level": "N2",
    "korean": "팔 굴",
    "meaning": "파다, 발굴하다",
    "on": [
      "くつ"
    ],
    "kun": [
      "ほ.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "くつ",
        "word": "発掘",
        "reading": "はっくつ",
        "meaning": "발굴"
      },
      {
        "type": "o",
        "key": "くつ",
        "word": "採掘",
        "reading": "さいくつ",
        "meaning": "채굴"
      },
      {
        "type": "k",
        "key": "ほ",
        "word": "掘る",
        "reading": "ほる",
        "meaning": "파다"
      }
    ]
  },
  {
    "char": "捨",
    "level": "N2",
    "korean": "버릴 사",
    "meaning": "버리다",
    "on": [
      "しゃ"
    ],
    "kun": [
      "す.てる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しゃ",
        "word": "四捨五入",
        "reading": "ししゃごにゅう",
        "meaning": "반올림"
      },
      {
        "type": "o",
        "key": "しゃ",
        "word": "取捨",
        "reading": "しゅしゃ",
        "meaning": "취사, 선택과 배제"
      },
      {
        "type": "k",
        "key": "す",
        "word": "捨てる",
        "reading": "すてる",
        "meaning": "버리다"
      }
    ]
  },
  {
    "char": "軟",
    "level": "N2",
    "korean": "연할 연",
    "meaning": "부드럽다, 무르다",
    "on": [
      "なん"
    ],
    "kun": [
      "やわ.らか",
      "やわ.らかい"
    ],
    "examples": [
      {
        "type": "o",
        "key": "なん",
        "word": "柔軟",
        "reading": "じゅうなん",
        "meaning": "유연함"
      },
      {
        "type": "o",
        "key": "なん",
        "word": "軟骨",
        "reading": "なんこつ",
        "meaning": "연골"
      },
      {
        "type": "k",
        "key": "やわ",
        "word": "軟らかい",
        "reading": "やわらかい",
        "meaning": "물질이 딱딱하지 않고 무르다"
      },
      {
        "type": "k",
        "key": "やわ",
        "word": "軟らか",
        "reading": "やわらか",
        "meaning": "물질이 무른 상태"
      }
    ]
  },
  {
    "char": "沈",
    "level": "N2",
    "korean": "잠길 침",
    "meaning": "가라앉다, 침잠하다",
    "on": [
      "ちん"
    ],
    "kun": [
      "しず.む",
      "しず.める"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ちん",
        "word": "沈没",
        "reading": "ちんぼつ",
        "meaning": "침몰"
      },
      {
        "type": "o",
        "key": "ちん",
        "word": "沈黙",
        "reading": "ちんもく",
        "meaning": "침묵"
      },
      {
        "type": "k",
        "key": "しず",
        "word": "沈む",
        "reading": "しずむ",
        "meaning": "가라앉다"
      },
      {
        "type": "k",
        "key": "しず",
        "word": "沈める",
        "reading": "しずめる",
        "meaning": "가라앉히다"
      }
    ]
  },
  {
    "char": "凍",
    "level": "N2",
    "korean": "얼 동",
    "meaning": "얼다, 얼어붙다",
    "on": [
      "とう"
    ],
    "kun": [
      "こお.る",
      "こご.える"
    ],
    "examples": [
      {
        "type": "o",
        "key": "とう",
        "word": "冷凍",
        "reading": "れいとう",
        "meaning": "냉동"
      },
      {
        "type": "o",
        "key": "とう",
        "word": "凍結",
        "reading": "とうけつ",
        "meaning": "동결"
      },
      {
        "type": "k",
        "key": "こお",
        "word": "凍る",
        "reading": "こおる",
        "meaning": "얼다"
      },
      {
        "type": "k",
        "key": "こご",
        "word": "凍える",
        "reading": "こごえる",
        "meaning": "얼어붙을 듯 춥다"
      }
    ]
  },
  {
    "char": "乳",
    "level": "N2",
    "korean": "젖 유",
    "meaning": "젖, 유즙",
    "on": [
      "にゅう"
    ],
    "kun": [
      "ちち",
      "ち"
    ],
    "examples": [
      {
        "type": "o",
        "key": "にゅう",
        "word": "牛乳",
        "reading": "ぎゅうにゅう",
        "meaning": "우유"
      },
      {
        "type": "o",
        "key": "にゅう",
        "word": "乳製品",
        "reading": "にゅうせいひん",
        "meaning": "유제품"
      },
      {
        "type": "k",
        "key": "ちち",
        "word": "乳",
        "reading": "ちち",
        "meaning": "젖"
      },
      {
        "type": "k",
        "key": "ち",
        "word": "乳房",
        "reading": "ちぶさ",
        "meaning": "유방"
      }
    ]
  },
  {
    "char": "恋",
    "level": "N2",
    "korean": "그리워할 련(연)",
    "meaning": "사랑하다, 그리워하다",
    "on": [
      "れん"
    ],
    "kun": [
      "こ.う",
      "こい",
      "こい.しい"
    ],
    "examples": [
      {
        "type": "o",
        "key": "れん",
        "word": "恋愛",
        "reading": "れんあい",
        "meaning": "연애"
      },
      {
        "type": "o",
        "key": "れん",
        "word": "失恋",
        "reading": "しつれん",
        "meaning": "실연"
      },
      {
        "type": "k",
        "key": "こい",
        "word": "恋",
        "reading": "こい",
        "meaning": "사랑, 연정"
      },
      {
        "type": "k",
        "key": "こい",
        "word": "恋人",
        "reading": "こいびと",
        "meaning": "연인"
      },
      {
        "type": "k",
        "key": "こい",
        "word": "恋しい",
        "reading": "こいしい",
        "meaning": "사람이나 장소 등이 그립다"
      },
      {
        "type": "k",
        "key": "こ",
        "word": "恋い慕う",
        "reading": "こいしたう",
        "meaning": "사랑하며 그리워하다"
      },
      {
        "type": "k",
        "key": "こ",
        "word": "恋う",
        "reading": "こう",
        "meaning": "사랑하여 그리워하다(문어적)"
      }
    ]
  },
  {
    "char": "紅",
    "level": "N2",
    "korean": "붉을 홍",
    "meaning": "붉은색, 연지",
    "on": [
      "こう",
      "く"
    ],
    "kun": [
      "べに",
      "くれない"
    ],
    "examples": [
      {
        "type": "o",
        "key": "こう",
        "word": "紅茶",
        "reading": "こうちゃ",
        "meaning": "홍차"
      },
      {
        "type": "o",
        "key": "こう",
        "word": "紅葉",
        "reading": "こうよう",
        "meaning": "단풍"
      },
      {
        "type": "k",
        "key": "べに",
        "word": "口紅",
        "reading": "くちべに",
        "meaning": "립스틱"
      },
      {
        "type": "k",
        "key": "くれない",
        "word": "紅",
        "reading": "くれない",
        "meaning": "진홍색"
      },
      {
        "type": "o",
        "key": "く",
        "word": "紅蓮",
        "reading": "ぐれん",
        "meaning": "붉은 연꽃"
      }
    ]
  },
  {
    "char": "郊",
    "level": "N2",
    "korean": "들 교",
    "meaning": "교외, 도시 밖",
    "on": [
      "こう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "こう",
        "word": "郊外",
        "reading": "こうがい",
        "meaning": "교외"
      },
      {
        "type": "o",
        "key": "こう",
        "word": "近郊",
        "reading": "きんこう",
        "meaning": "근교"
      }
    ]
  },
  {
    "char": "腰",
    "level": "N2",
    "korean": "허리 요",
    "meaning": "허리",
    "on": [
      "よう"
    ],
    "kun": [
      "こし"
    ],
    "examples": [
      {
        "type": "o",
        "key": "よう",
        "word": "腰痛",
        "reading": "ようつう",
        "meaning": "요통"
      },
      {
        "type": "k",
        "key": "こし",
        "word": "腰",
        "reading": "こし",
        "meaning": "허리"
      },
      {
        "type": "k",
        "key": "こし",
        "word": "腰掛ける",
        "reading": "こしかける",
        "meaning": "걸터앉다"
      }
    ]
  },
  {
    "char": "炭",
    "level": "N2",
    "korean": "숯 탄",
    "meaning": "숯, 석탄",
    "on": [
      "たん"
    ],
    "kun": [
      "すみ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "たん",
        "word": "石炭",
        "reading": "せきたん",
        "meaning": "석탄"
      },
      {
        "type": "o",
        "key": "たん",
        "word": "炭鉱",
        "reading": "たんこう",
        "meaning": "탄광"
      },
      {
        "type": "k",
        "key": "すみ",
        "word": "炭",
        "reading": "すみ",
        "meaning": "숯"
      }
    ]
  },
  {
    "char": "踊",
    "level": "N2",
    "korean": "뛸 용",
    "meaning": "춤추다",
    "on": [
      "よう"
    ],
    "kun": [
      "おど.る",
      "おど.り"
    ],
    "examples": [
      {
        "type": "o",
        "key": "よう",
        "word": "舞踊",
        "reading": "ぶよう",
        "meaning": "무용"
      },
      {
        "type": "k",
        "key": "おど",
        "word": "踊る",
        "reading": "おどる",
        "meaning": "춤추다"
      },
      {
        "type": "k",
        "key": "おど",
        "word": "踊り",
        "reading": "おどり",
        "meaning": "춤"
      }
    ]
  },
  {
    "char": "冊",
    "level": "N2",
    "korean": "책 책",
    "meaning": "책, 책의 수량 단위",
    "on": [
      "さつ",
      "さく"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "さつ",
        "word": "一冊",
        "reading": "いっさつ",
        "meaning": "한 권"
      },
      {
        "type": "o",
        "key": "さつ",
        "word": "冊",
        "reading": "さつ",
        "meaning": "책을 세는 단위"
      },
      {
        "type": "o",
        "key": "さつ",
        "word": "別冊",
        "reading": "べっさつ",
        "meaning": "별책"
      },
      {
        "type": "o",
        "key": "さく",
        "word": "短冊",
        "reading": "たんざく",
        "meaning": "길쭉한 종이"
      }
    ]
  },
  {
    "char": "勇",
    "level": "N2",
    "korean": "날랠 용",
    "meaning": "용기, 용감하다",
    "on": [
      "ゆう"
    ],
    "kun": [
      "いさ.む",
      "いさ.ましい"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ゆう",
        "word": "勇気",
        "reading": "ゆうき",
        "meaning": "용기"
      },
      {
        "type": "o",
        "key": "ゆう",
        "word": "勇敢",
        "reading": "ゆうかん",
        "meaning": "용감함"
      },
      {
        "type": "k",
        "key": "いさ",
        "word": "勇む",
        "reading": "いさむ",
        "meaning": "용기를 내다"
      },
      {
        "type": "k",
        "key": "いさ",
        "word": "勇ましい",
        "reading": "いさましい",
        "meaning": "용감하다"
      }
    ]
  },
  {
    "char": "械",
    "level": "N2",
    "korean": "기계 계",
    "meaning": "기계, 기구",
    "on": [
      "かい"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "かい",
        "word": "機械",
        "reading": "きかい",
        "meaning": "기계"
      },
      {
        "type": "o",
        "key": "かい",
        "word": "器械",
        "reading": "きかい",
        "meaning": "기구"
      }
    ]
  },
  {
    "char": "珍",
    "level": "N2",
    "korean": "보배 진",
    "meaning": "드물다, 진귀하다",
    "on": [
      "ちん"
    ],
    "kun": [
      "めずら.しい"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ちん",
        "word": "珍品",
        "reading": "ちんぴん",
        "meaning": "진귀한 물건"
      },
      {
        "type": "o",
        "key": "ちん",
        "word": "珍味",
        "reading": "ちんみ",
        "meaning": "별미"
      },
      {
        "type": "k",
        "key": "めずら",
        "word": "珍しい",
        "reading": "めずらしい",
        "meaning": "드물다, 신기하다"
      }
    ]
  },
  {
    "char": "卵",
    "level": "N2",
    "korean": "알 란(난)",
    "meaning": "알, 달걀",
    "on": [
      "らん"
    ],
    "kun": [
      "たまご"
    ],
    "examples": [
      {
        "type": "o",
        "key": "らん",
        "word": "産卵",
        "reading": "さんらん",
        "meaning": "산란"
      },
      {
        "type": "o",
        "key": "らん",
        "word": "卵黄",
        "reading": "らんおう",
        "meaning": "노른자"
      },
      {
        "type": "k",
        "key": "たまご",
        "word": "卵",
        "reading": "たまご",
        "meaning": "알, 달걀"
      }
    ]
  },
  {
    "char": "湖",
    "level": "N2",
    "korean": "호수 호",
    "meaning": "호수",
    "on": [
      "こ"
    ],
    "kun": [
      "みずうみ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "こ",
        "word": "湖畔",
        "reading": "こはん",
        "meaning": "호숫가"
      },
      {
        "type": "o",
        "key": "こ",
        "word": "湖水",
        "reading": "こすい",
        "meaning": "호수의 물"
      },
      {
        "type": "k",
        "key": "みずうみ",
        "word": "湖",
        "reading": "みずうみ",
        "meaning": "호수"
      }
    ]
  },
  {
    "char": "喫",
    "level": "N2",
    "korean": "먹을 끽",
    "meaning": "먹다, 마시다, 겪다",
    "on": [
      "きつ"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "きつ",
        "word": "喫茶店",
        "reading": "きっさてん",
        "meaning": "찻집, 카페"
      },
      {
        "type": "o",
        "key": "きつ",
        "word": "喫煙",
        "reading": "きつえん",
        "meaning": "흡연"
      },
      {
        "type": "o",
        "key": "きつ",
        "word": "満喫",
        "reading": "まんきつ",
        "meaning": "만끽"
      }
    ]
  },
  {
    "char": "干",
    "level": "N2",
    "korean": "방패 간",
    "meaning": "말리다, 마르다, 관계하다",
    "on": [
      "かん"
    ],
    "kun": [
      "ほ.す",
      "ひ.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "かん",
        "word": "干渉",
        "reading": "かんしょう",
        "meaning": "간섭"
      },
      {
        "type": "o",
        "key": "かん",
        "word": "若干",
        "reading": "じゃっかん",
        "meaning": "약간"
      },
      {
        "type": "k",
        "key": "ほ",
        "word": "干す",
        "reading": "ほす",
        "meaning": "말리다"
      },
      {
        "type": "k",
        "key": "ひ",
        "word": "干る",
        "reading": "ひる",
        "meaning": "마르다"
      }
    ]
  },
  {
    "char": "虫",
    "level": "N2",
    "korean": "벌레 충",
    "meaning": "벌레, 곤충",
    "on": [
      "ちゅう"
    ],
    "kun": [
      "むし"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ちゅう",
        "word": "昆虫",
        "reading": "こんちゅう",
        "meaning": "곤충"
      },
      {
        "type": "o",
        "key": "ちゅう",
        "word": "害虫",
        "reading": "がいちゅう",
        "meaning": "해충"
      },
      {
        "type": "k",
        "key": "むし",
        "word": "虫",
        "reading": "むし",
        "meaning": "벌레"
      },
      {
        "type": "k",
        "key": "むし",
        "word": "虫歯",
        "reading": "むしば",
        "meaning": "충치"
      }
    ]
  },
  {
    "char": "刷",
    "level": "N2",
    "korean": "인쇄할 쇄",
    "meaning": "인쇄하다",
    "on": [
      "さつ"
    ],
    "kun": [
      "す.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "さつ",
        "word": "印刷",
        "reading": "いんさつ",
        "meaning": "인쇄"
      },
      {
        "type": "o",
        "key": "さつ",
        "word": "刷新",
        "reading": "さっしん",
        "meaning": "쇄신"
      },
      {
        "type": "k",
        "key": "す",
        "word": "刷る",
        "reading": "する",
        "meaning": "인쇄하다"
      }
    ]
  },
  {
    "char": "湯",
    "level": "N2",
    "korean": "끓일 탕",
    "meaning": "뜨거운 물, 목욕물",
    "on": [
      "とう"
    ],
    "kun": [
      "ゆ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "とう",
        "word": "熱湯",
        "reading": "ねっとう",
        "meaning": "끓는 물"
      },
      {
        "type": "o",
        "key": "とう",
        "word": "銭湯",
        "reading": "せんとう",
        "meaning": "대중목욕탕"
      },
      {
        "type": "k",
        "key": "ゆ",
        "word": "湯",
        "reading": "ゆ",
        "meaning": "뜨거운 물"
      },
      {
        "type": "k",
        "key": "ゆ",
        "word": "湯気",
        "reading": "ゆげ",
        "meaning": "수증기, 김"
      }
    ]
  },
  {
    "char": "溶",
    "level": "N2",
    "korean": "녹을 용",
    "meaning": "녹다, 녹이다",
    "on": [
      "よう"
    ],
    "kun": [
      "と.ける",
      "と.かす",
      "と.く"
    ],
    "examples": [
      {
        "type": "o",
        "key": "よう",
        "word": "溶液",
        "reading": "ようえき",
        "meaning": "용액"
      },
      {
        "type": "o",
        "key": "よう",
        "word": "溶岩",
        "reading": "ようがん",
        "meaning": "용암"
      },
      {
        "type": "k",
        "key": "と",
        "word": "溶ける",
        "reading": "とける",
        "meaning": "녹다"
      },
      {
        "type": "k",
        "key": "と",
        "word": "溶かす",
        "reading": "とかす",
        "meaning": "녹이다"
      },
      {
        "type": "k",
        "key": "と",
        "word": "溶く",
        "reading": "とく",
        "meaning": "풀다, 녹이다"
      }
    ]
  },
  {
    "char": "鉱",
    "level": "N2",
    "korean": "쇳돌 광",
    "meaning": "광석, 광산",
    "on": [
      "こう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "こう",
        "word": "鉱物",
        "reading": "こうぶつ",
        "meaning": "광물"
      },
      {
        "type": "o",
        "key": "こう",
        "word": "炭鉱",
        "reading": "たんこう",
        "meaning": "탄광"
      },
      {
        "type": "o",
        "key": "こう",
        "word": "鉱山",
        "reading": "こうざん",
        "meaning": "광산"
      }
    ]
  },
  {
    "char": "涙",
    "level": "N2",
    "korean": "눈물 루(누)",
    "meaning": "눈물",
    "on": [
      "るい"
    ],
    "kun": [
      "なみだ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "るい",
        "word": "涙腺",
        "reading": "るいせん",
        "meaning": "눈물샘"
      },
      {
        "type": "o",
        "key": "るい",
        "word": "感涙",
        "reading": "かんるい",
        "meaning": "감격의 눈물"
      },
      {
        "type": "k",
        "key": "なみだ",
        "word": "涙",
        "reading": "なみだ",
        "meaning": "눈물"
      }
    ]
  },
  {
    "char": "匹",
    "level": "N2",
    "korean": "짝 필",
    "meaning": "마리, 필, 필적하다",
    "on": [
      "ひつ"
    ],
    "kun": [
      "ひき"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ひつ",
        "word": "匹敵",
        "reading": "ひってき",
        "meaning": "필적함"
      },
      {
        "type": "k",
        "key": "ひき",
        "word": "匹",
        "reading": "ひき",
        "meaning": "작은 동물을 세는 단위"
      },
      {
        "type": "k",
        "key": "ひき",
        "word": "一匹",
        "reading": "いっぴき",
        "meaning": "한 마리"
      }
    ]
  },
  {
    "char": "孫",
    "level": "N2",
    "korean": "손자 손",
    "meaning": "손자, 손녀, 후손",
    "on": [
      "そん"
    ],
    "kun": [
      "まご"
    ],
    "examples": [
      {
        "type": "o",
        "key": "そん",
        "word": "子孫",
        "reading": "しそん",
        "meaning": "자손"
      },
      {
        "type": "o",
        "key": "そん",
        "word": "子々孫々",
        "reading": "ししそんそん",
        "meaning": "대대손손"
      },
      {
        "type": "k",
        "key": "まご",
        "word": "孫",
        "reading": "まご",
        "meaning": "손주"
      }
    ]
  },
  {
    "char": "鋭",
    "level": "N2",
    "korean": "날카로울 예",
    "meaning": "날카롭다, 예리하다",
    "on": [
      "えい"
    ],
    "kun": [
      "するど.い"
    ],
    "examples": [
      {
        "type": "o",
        "key": "えい",
        "word": "鋭角",
        "reading": "えいかく",
        "meaning": "예각"
      },
      {
        "type": "o",
        "key": "えい",
        "word": "精鋭",
        "reading": "せいえい",
        "meaning": "정예"
      },
      {
        "type": "k",
        "key": "するど",
        "word": "鋭い",
        "reading": "するどい",
        "meaning": "날카롭다"
      }
    ]
  },
  {
    "char": "枝",
    "level": "N2",
    "korean": "가지 지",
    "meaning": "나뭇가지",
    "on": [
      "し"
    ],
    "kun": [
      "えだ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "し",
        "word": "枝葉",
        "reading": "しよう",
        "meaning": "가지와 잎"
      },
      {
        "type": "k",
        "key": "えだ",
        "word": "枝",
        "reading": "えだ",
        "meaning": "가지"
      },
      {
        "type": "k",
        "key": "えだ",
        "word": "枝豆",
        "reading": "えだまめ",
        "meaning": "풋콩"
      }
    ]
  },
  {
    "char": "塗",
    "level": "N2",
    "korean": "칠할 도",
    "meaning": "바르다, 칠하다",
    "on": [
      "と"
    ],
    "kun": [
      "ぬ.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "と",
        "word": "塗料",
        "reading": "とりょう",
        "meaning": "도료"
      },
      {
        "type": "o",
        "key": "と",
        "word": "塗装",
        "reading": "とそう",
        "meaning": "칠하기, 도장"
      },
      {
        "type": "k",
        "key": "ぬ",
        "word": "塗る",
        "reading": "ぬる",
        "meaning": "바르다, 칠하다"
      }
    ]
  },
  {
    "char": "軒",
    "level": "N2",
    "korean": "집 헌",
    "meaning": "처마, 집을 세는 단위",
    "on": [
      "けん"
    ],
    "kun": [
      "のき"
    ],
    "examples": [
      {
        "type": "o",
        "key": "けん",
        "word": "一軒",
        "reading": "いっけん",
        "meaning": "한 채"
      },
      {
        "type": "k",
        "key": "のき",
        "word": "軒",
        "reading": "のき",
        "meaning": "처마"
      },
      {
        "type": "k",
        "key": "のき",
        "word": "軒並み",
        "reading": "のきなみ",
        "meaning": "집집마다, 일제히"
      }
    ]
  },
  {
    "char": "毒",
    "level": "N2",
    "korean": "독 독",
    "meaning": "독, 해로운 물질",
    "on": [
      "どく"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "どく",
        "word": "毒",
        "reading": "どく",
        "meaning": "독"
      },
      {
        "type": "o",
        "key": "どく",
        "word": "消毒",
        "reading": "しょうどく",
        "meaning": "소독"
      },
      {
        "type": "o",
        "key": "どく",
        "word": "中毒",
        "reading": "ちゅうどく",
        "meaning": "중독"
      },
      {
        "type": "o",
        "key": "どく",
        "word": "気の毒",
        "reading": "きのどく",
        "meaning": "딱함, 안타까움"
      }
    ]
  },
  {
    "char": "叫",
    "level": "N2",
    "korean": "부르짖을 규",
    "meaning": "외치다, 소리치다",
    "on": [
      "きょう"
    ],
    "kun": [
      "さけ.ぶ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "きょう",
        "word": "絶叫",
        "reading": "ぜっきょう",
        "meaning": "절규"
      },
      {
        "type": "k",
        "key": "さけ",
        "word": "叫ぶ",
        "reading": "さけぶ",
        "meaning": "외치다"
      },
      {
        "type": "k",
        "key": "さけ",
        "word": "叫び",
        "reading": "さけび",
        "meaning": "외침"
      }
    ]
  },
  {
    "char": "拝",
    "level": "N2",
    "korean": "절 배",
    "meaning": "절하다, 삼가 보다",
    "on": [
      "はい"
    ],
    "kun": [
      "おが.む"
    ],
    "examples": [
      {
        "type": "o",
        "key": "はい",
        "word": "拝見",
        "reading": "はいけん",
        "meaning": "삼가 봄"
      },
      {
        "type": "o",
        "key": "はい",
        "word": "拝啓",
        "reading": "はいけい",
        "meaning": "삼가 아룀, 편지의 첫 인사"
      },
      {
        "type": "k",
        "key": "おが",
        "word": "拝む",
        "reading": "おがむ",
        "meaning": "절하다, 빌다"
      }
    ]
  },
  {
    "char": "氷",
    "level": "N2",
    "korean": "얼음 빙",
    "meaning": "얼음",
    "on": [
      "ひょう"
    ],
    "kun": [
      "こおり",
      "ひ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ひょう",
        "word": "氷点",
        "reading": "ひょうてん",
        "meaning": "빙점"
      },
      {
        "type": "o",
        "key": "ひょう",
        "word": "氷山",
        "reading": "ひょうざん",
        "meaning": "빙산"
      },
      {
        "type": "k",
        "key": "こおり",
        "word": "氷",
        "reading": "こおり",
        "meaning": "얼음"
      },
      {
        "type": "k",
        "key": "ひ",
        "word": "氷雨",
        "reading": "ひさめ",
        "meaning": "차가운 비"
      }
    ]
  },
  {
    "char": "乾",
    "level": "N2",
    "korean": "하늘 건",
    "meaning": "마르다, 말리다; 하늘(고전·문어)",
    "on": [
      "かん",
      "けん"
    ],
    "kun": [
      "かわ.く",
      "かわ.かす"
    ],
    "examples": [
      {
        "type": "o",
        "key": "かん",
        "word": "乾燥",
        "reading": "かんそう",
        "meaning": "건조"
      },
      {
        "type": "o",
        "key": "かん",
        "word": "乾杯",
        "reading": "かんぱい",
        "meaning": "건배"
      },
      {
        "type": "k",
        "key": "かわ",
        "word": "乾く",
        "reading": "かわく",
        "meaning": "마르다"
      },
      {
        "type": "k",
        "key": "かわ",
        "word": "乾かす",
        "reading": "かわかす",
        "meaning": "말리다"
      },
      {
        "type": "o",
        "key": "けん",
        "word": "乾坤",
        "reading": "けんこん",
        "meaning": "하늘과 땅, 천지(문어적)"
      }
    ]
  },
  {
    "char": "棒",
    "level": "N2",
    "korean": "막대 봉",
    "meaning": "막대기",
    "on": [
      "ぼう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "ぼう",
        "word": "棒",
        "reading": "ぼう",
        "meaning": "막대기"
      },
      {
        "type": "o",
        "key": "ぼう",
        "word": "鉄棒",
        "reading": "てつぼう",
        "meaning": "철봉"
      },
      {
        "type": "o",
        "key": "ぼう",
        "word": "泥棒",
        "reading": "どろぼう",
        "meaning": "도둑"
      }
    ]
  },
  {
    "char": "祈",
    "level": "N2",
    "korean": "빌 기",
    "meaning": "기도하다, 빌다",
    "on": [
      "き"
    ],
    "kun": [
      "いの.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "き",
        "word": "祈願",
        "reading": "きがん",
        "meaning": "기원"
      },
      {
        "type": "o",
        "key": "き",
        "word": "祈念",
        "reading": "きねん",
        "meaning": "기원함"
      },
      {
        "type": "k",
        "key": "いの",
        "word": "祈る",
        "reading": "いのる",
        "meaning": "기도하다"
      },
      {
        "type": "k",
        "key": "いの",
        "word": "祈り",
        "reading": "いのり",
        "meaning": "기도"
      }
    ]
  },
  {
    "char": "拾",
    "level": "N2",
    "korean": "주울 습",
    "meaning": "줍다, 수를 나타내는 십",
    "on": [
      "しゅう",
      "じゅう"
    ],
    "kun": [
      "ひろ.う"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しゅう",
        "word": "拾得",
        "reading": "しゅうとく",
        "meaning": "주워 얻음"
      },
      {
        "type": "o",
        "key": "じゅう",
        "word": "拾",
        "reading": "じゅう",
        "meaning": "십의 갖은자"
      },
      {
        "type": "k",
        "key": "ひろ",
        "word": "拾う",
        "reading": "ひろう",
        "meaning": "줍다"
      }
    ]
  },
  {
    "char": "粉",
    "level": "N2",
    "korean": "가루 분",
    "meaning": "가루, 분말",
    "on": [
      "ふん"
    ],
    "kun": [
      "こ",
      "こな"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ふん",
        "word": "花粉",
        "reading": "かふん",
        "meaning": "꽃가루"
      },
      {
        "type": "o",
        "key": "ふん",
        "word": "粉末",
        "reading": "ふんまつ",
        "meaning": "분말"
      },
      {
        "type": "k",
        "key": "こな",
        "word": "粉",
        "reading": "こな",
        "meaning": "가루"
      },
      {
        "type": "k",
        "key": "こ",
        "word": "小麦粉",
        "reading": "こむぎこ",
        "meaning": "밀가루"
      }
    ]
  },
  {
    "char": "糸",
    "level": "N2",
    "korean": "실 사",
    "meaning": "실, 실로 된 것",
    "on": [
      "し"
    ],
    "kun": [
      "いと"
    ],
    "examples": [
      {
        "type": "o",
        "key": "し",
        "word": "製糸",
        "reading": "せいし",
        "meaning": "제사, 실을 만드는 일"
      },
      {
        "type": "k",
        "key": "いと",
        "word": "糸",
        "reading": "いと",
        "meaning": "실"
      },
      {
        "type": "k",
        "key": "いと",
        "word": "毛糸",
        "reading": "けいと",
        "meaning": "털실"
      }
    ]
  },
  {
    "char": "綿",
    "level": "N2",
    "korean": "솜 면",
    "meaning": "솜, 면",
    "on": [
      "めん"
    ],
    "kun": [
      "わた"
    ],
    "examples": [
      {
        "type": "o",
        "key": "めん",
        "word": "綿密",
        "reading": "めんみつ",
        "meaning": "면밀함"
      },
      {
        "type": "o",
        "key": "めん",
        "word": "綿",
        "reading": "めん",
        "meaning": "면"
      },
      {
        "type": "k",
        "key": "わた",
        "word": "綿",
        "reading": "わた",
        "meaning": "솜"
      },
      {
        "type": "o",
        "key": "めん",
        "word": "綿布",
        "reading": "めんぷ",
        "meaning": "면직물"
      }
    ]
  },
  {
    "char": "汗",
    "level": "N2",
    "korean": "땀 한",
    "meaning": "땀",
    "on": [
      "かん"
    ],
    "kun": [
      "あせ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "かん",
        "word": "発汗",
        "reading": "はっかん",
        "meaning": "발한"
      },
      {
        "type": "k",
        "key": "あせ",
        "word": "汗",
        "reading": "あせ",
        "meaning": "땀"
      },
      {
        "type": "k",
        "key": "あせ",
        "word": "冷や汗",
        "reading": "ひやあせ",
        "meaning": "식은땀"
      }
    ]
  },
  {
    "char": "銅",
    "level": "N2",
    "korean": "구리 동",
    "meaning": "구리",
    "on": [
      "どう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "どう",
        "word": "銅",
        "reading": "どう",
        "meaning": "구리"
      },
      {
        "type": "o",
        "key": "どう",
        "word": "銅像",
        "reading": "どうぞう",
        "meaning": "동상"
      },
      {
        "type": "o",
        "key": "どう",
        "word": "銅貨",
        "reading": "どうか",
        "meaning": "동전"
      }
    ]
  },
  {
    "char": "湿",
    "level": "N2",
    "korean": "젖을 습",
    "meaning": "습하다, 축축하다",
    "on": [
      "しつ"
    ],
    "kun": [
      "しめ.る",
      "しめ.す"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しつ",
        "word": "湿度",
        "reading": "しつど",
        "meaning": "습도"
      },
      {
        "type": "o",
        "key": "しつ",
        "word": "湿気",
        "reading": "しっけ",
        "meaning": "습기"
      },
      {
        "type": "k",
        "key": "しめ",
        "word": "湿る",
        "reading": "しめる",
        "meaning": "축축해지다"
      },
      {
        "type": "k",
        "key": "しめ",
        "word": "湿す",
        "reading": "しめす",
        "meaning": "적시다"
      }
    ]
  },
  {
    "char": "瓶",
    "level": "N2",
    "korean": "병 병",
    "meaning": "병, 용기",
    "on": [
      "びん"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "びん",
        "word": "瓶",
        "reading": "びん",
        "meaning": "병"
      },
      {
        "type": "o",
        "key": "びん",
        "word": "花瓶",
        "reading": "かびん",
        "meaning": "꽃병"
      },
      {
        "type": "o",
        "key": "びん",
        "word": "瓶詰",
        "reading": "びんづめ",
        "meaning": "병조림"
      }
    ]
  },
  {
    "char": "咲",
    "level": "N2",
    "korean": "웃을 소(일본에서는 꽃이 피다)",
    "meaning": "꽃이 피다",
    "on": [],
    "kun": [
      "さ.く"
    ],
    "examples": [
      {
        "type": "k",
        "key": "さ",
        "word": "咲く",
        "reading": "さく",
        "meaning": "꽃이 피다"
      },
      {
        "type": "k",
        "key": "さ",
        "word": "咲き始める",
        "reading": "さきはじめる",
        "meaning": "피기 시작하다"
      }
    ]
  },
  {
    "char": "召",
    "level": "N2",
    "korean": "부를 소",
    "meaning": "부르다, 드시다",
    "on": [
      "しょう"
    ],
    "kun": [
      "め.す"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しょう",
        "word": "召集",
        "reading": "しょうしゅう",
        "meaning": "소집"
      },
      {
        "type": "o",
        "key": "しょう",
        "word": "召喚",
        "reading": "しょうかん",
        "meaning": "소환"
      },
      {
        "type": "k",
        "key": "め",
        "word": "召す",
        "reading": "めす",
        "meaning": "부르다, 드시다"
      },
      {
        "type": "k",
        "key": "め",
        "word": "召し上がる",
        "reading": "めしあがる",
        "meaning": "드시다"
      }
    ]
  },
  {
    "char": "缶",
    "level": "N2",
    "korean": "장군 부(일본에서는 罐의 약자)",
    "meaning": "깡통, 금속 용기",
    "on": [
      "かん"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "かん",
        "word": "缶",
        "reading": "かん",
        "meaning": "깡통"
      },
      {
        "type": "o",
        "key": "かん",
        "word": "缶詰",
        "reading": "かんづめ",
        "meaning": "통조림"
      },
      {
        "type": "o",
        "key": "かん",
        "word": "空き缶",
        "reading": "あきかん",
        "meaning": "빈 깡통"
      }
    ]
  },
  {
    "char": "隻",
    "level": "N2",
    "korean": "외짝 척",
    "meaning": "배 등을 세는 단위",
    "on": [
      "せき"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "せき",
        "word": "一隻",
        "reading": "いっせき",
        "meaning": "배 한 척"
      },
      {
        "type": "o",
        "key": "せき",
        "word": "二隻",
        "reading": "にせき",
        "meaning": "배 두 척"
      }
    ]
  },
  {
    "char": "脂",
    "level": "N2",
    "korean": "기름 지",
    "meaning": "지방, 기름",
    "on": [
      "し"
    ],
    "kun": [
      "あぶら"
    ],
    "examples": [
      {
        "type": "o",
        "key": "し",
        "word": "脂肪",
        "reading": "しぼう",
        "meaning": "지방"
      },
      {
        "type": "o",
        "key": "し",
        "word": "樹脂",
        "reading": "じゅし",
        "meaning": "수지"
      },
      {
        "type": "k",
        "key": "あぶら",
        "word": "脂",
        "reading": "あぶら",
        "meaning": "기름, 지방"
      }
    ]
  },
  {
    "char": "蒸",
    "level": "N2",
    "korean": "찔 증",
    "meaning": "찌다, 증발하다",
    "on": [
      "じょう"
    ],
    "kun": [
      "む.す",
      "む.れる",
      "む.らす"
    ],
    "examples": [
      {
        "type": "o",
        "key": "じょう",
        "word": "蒸気",
        "reading": "じょうき",
        "meaning": "증기"
      },
      {
        "type": "o",
        "key": "じょう",
        "word": "蒸発",
        "reading": "じょうはつ",
        "meaning": "증발"
      },
      {
        "type": "k",
        "key": "む",
        "word": "蒸す",
        "reading": "むす",
        "meaning": "찌다"
      },
      {
        "type": "k",
        "key": "む",
        "word": "蒸し暑い",
        "reading": "むしあつい",
        "meaning": "무덥다"
      },
      {
        "type": "k",
        "key": "む",
        "word": "蒸れる",
        "reading": "むれる",
        "meaning": "열기와 습기가 차다, 후텁지근해지다"
      },
      {
        "type": "k",
        "key": "む",
        "word": "蒸らす",
        "reading": "むらす",
        "meaning": "증기로 뜸을 들이다"
      }
    ]
  },
  {
    "char": "肌",
    "level": "N2",
    "korean": "살갗 기",
    "meaning": "피부, 살갗",
    "on": [],
    "kun": [
      "はだ"
    ],
    "examples": [
      {
        "type": "k",
        "key": "はだ",
        "word": "肌",
        "reading": "はだ",
        "meaning": "피부"
      },
      {
        "type": "k",
        "key": "はだ",
        "word": "肌着",
        "reading": "はだぎ",
        "meaning": "속옷"
      },
      {
        "type": "k",
        "key": "はだ",
        "word": "肌色",
        "reading": "はだいろ",
        "meaning": "살색"
      }
    ]
  },
  {
    "char": "耕",
    "level": "N2",
    "korean": "밭 갈 경",
    "meaning": "밭을 갈다, 경작하다",
    "on": [
      "こう"
    ],
    "kun": [
      "たがや.す"
    ],
    "examples": [
      {
        "type": "o",
        "key": "こう",
        "word": "耕地",
        "reading": "こうち",
        "meaning": "경작지"
      },
      {
        "type": "o",
        "key": "こう",
        "word": "農耕",
        "reading": "のうこう",
        "meaning": "농경"
      },
      {
        "type": "k",
        "key": "たがや",
        "word": "耕す",
        "reading": "たがやす",
        "meaning": "밭을 갈다"
      }
    ]
  },
  {
    "char": "鈍",
    "level": "N2",
    "korean": "둔할 둔",
    "meaning": "둔하다, 무디다",
    "on": [
      "どん"
    ],
    "kun": [
      "にぶ.い",
      "にぶ.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "どん",
        "word": "鈍感",
        "reading": "どんかん",
        "meaning": "둔감함"
      },
      {
        "type": "o",
        "key": "どん",
        "word": "鈍器",
        "reading": "どんき",
        "meaning": "둔기"
      },
      {
        "type": "k",
        "key": "にぶ",
        "word": "鈍い",
        "reading": "にぶい",
        "meaning": "둔하다"
      },
      {
        "type": "k",
        "key": "にぶ",
        "word": "鈍る",
        "reading": "にぶる",
        "meaning": "무뎌지다"
      }
    ]
  },
  {
    "char": "泥",
    "level": "N2",
    "korean": "진흙 니(이)",
    "meaning": "진흙",
    "on": [
      "でい"
    ],
    "kun": [
      "どろ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "でい",
        "word": "泥酔",
        "reading": "でいすい",
        "meaning": "만취"
      },
      {
        "type": "k",
        "key": "どろ",
        "word": "泥",
        "reading": "どろ",
        "meaning": "진흙"
      },
      {
        "type": "k",
        "key": "どろ",
        "word": "泥棒",
        "reading": "どろぼう",
        "meaning": "도둑"
      }
    ]
  },
  {
    "char": "隅",
    "level": "N2",
    "korean": "모퉁이 우",
    "meaning": "구석, 모퉁이",
    "on": [
      "ぐう"
    ],
    "kun": [
      "すみ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ぐう",
        "word": "一隅",
        "reading": "いちぐう",
        "meaning": "한 구석"
      },
      {
        "type": "k",
        "key": "すみ",
        "word": "隅",
        "reading": "すみ",
        "meaning": "구석"
      },
      {
        "type": "k",
        "key": "すみ",
        "word": "片隅",
        "reading": "かたすみ",
        "meaning": "한쪽 구석"
      }
    ]
  },
  {
    "char": "灯",
    "level": "N2",
    "korean": "등불 등",
    "meaning": "등불, 조명",
    "on": [
      "とう"
    ],
    "kun": [
      "ひ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "とう",
        "word": "電灯",
        "reading": "でんとう",
        "meaning": "전등"
      },
      {
        "type": "o",
        "key": "とう",
        "word": "灯台",
        "reading": "とうだい",
        "meaning": "등대"
      },
      {
        "type": "o",
        "key": "とう",
        "word": "灯油",
        "reading": "とうゆ",
        "meaning": "등유"
      },
      {
        "type": "k",
        "key": "ひ",
        "word": "灯",
        "reading": "ひ",
        "meaning": "등불"
      }
    ]
  },
  {
    "char": "辛",
    "level": "N2",
    "korean": "매울 신",
    "meaning": "맵다, 괴롭다",
    "on": [
      "しん"
    ],
    "kun": [
      "から.い",
      "つら.い"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しん",
        "word": "香辛料",
        "reading": "こうしんりょう",
        "meaning": "향신료"
      },
      {
        "type": "o",
        "key": "しん",
        "word": "辛抱",
        "reading": "しんぼう",
        "meaning": "인내"
      },
      {
        "type": "k",
        "key": "から",
        "word": "辛い",
        "reading": "からい",
        "meaning": "맵다"
      },
      {
        "type": "k",
        "key": "つら",
        "word": "辛い",
        "reading": "つらい",
        "meaning": "괴롭다"
      },
      {
        "type": "k",
        "key": "から",
        "word": "塩辛い",
        "reading": "しおからい",
        "meaning": "짜다"
      }
    ]
  },
  {
    "char": "磨",
    "level": "N2",
    "korean": "갈 마",
    "meaning": "갈다, 닦다, 연마하다",
    "on": [
      "ま"
    ],
    "kun": [
      "みが.く"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ま",
        "word": "研磨",
        "reading": "けんま",
        "meaning": "연마"
      },
      {
        "type": "k",
        "key": "みが",
        "word": "磨く",
        "reading": "みがく",
        "meaning": "닦다, 연마하다"
      },
      {
        "type": "k",
        "key": "みが",
        "word": "歯磨き",
        "reading": "はみがき",
        "meaning": "양치질"
      },
      {
        "type": "o",
        "key": "ま",
        "word": "磨耗",
        "reading": "まもう",
        "meaning": "마모"
      }
    ]
  },
  {
    "char": "麦",
    "level": "N2",
    "korean": "보리 맥",
    "meaning": "보리, 밀 등 곡물",
    "on": [
      "ばく"
    ],
    "kun": [
      "むぎ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ばく",
        "word": "麦芽",
        "reading": "ばくが",
        "meaning": "맥아"
      },
      {
        "type": "k",
        "key": "むぎ",
        "word": "麦",
        "reading": "むぎ",
        "meaning": "보리, 밀 등"
      },
      {
        "type": "k",
        "key": "むぎ",
        "word": "小麦",
        "reading": "こむぎ",
        "meaning": "밀"
      }
    ]
  },
  {
    "char": "姓",
    "level": "N2",
    "korean": "성 성",
    "meaning": "성씨",
    "on": [
      "せい",
      "しょう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "せい",
        "word": "姓",
        "reading": "せい",
        "meaning": "성씨"
      },
      {
        "type": "o",
        "key": "せい",
        "word": "姓名",
        "reading": "せいめい",
        "meaning": "성명"
      },
      {
        "type": "o",
        "key": "しょう",
        "word": "百姓",
        "reading": "ひゃくしょう",
        "meaning": "농민"
      }
    ]
  },
  {
    "char": "筒",
    "level": "N2",
    "korean": "통 통",
    "meaning": "통, 원통",
    "on": [
      "とう"
    ],
    "kun": [
      "つつ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "とう",
        "word": "封筒",
        "reading": "ふうとう",
        "meaning": "봉투"
      },
      {
        "type": "o",
        "key": "とう",
        "word": "水筒",
        "reading": "すいとう",
        "meaning": "물통"
      },
      {
        "type": "k",
        "key": "つつ",
        "word": "筒",
        "reading": "つつ",
        "meaning": "통"
      }
    ]
  },
  {
    "char": "鼻",
    "level": "N2",
    "korean": "코 비",
    "meaning": "코",
    "on": [
      "び"
    ],
    "kun": [
      "はな"
    ],
    "examples": [
      {
        "type": "o",
        "key": "び",
        "word": "耳鼻科",
        "reading": "じびか",
        "meaning": "이비인후과"
      },
      {
        "type": "o",
        "key": "び",
        "word": "鼻炎",
        "reading": "びえん",
        "meaning": "비염"
      },
      {
        "type": "k",
        "key": "はな",
        "word": "鼻",
        "reading": "はな",
        "meaning": "코"
      },
      {
        "type": "k",
        "key": "はな",
        "word": "鼻水",
        "reading": "はなみず",
        "meaning": "콧물"
      }
    ]
  },
  {
    "char": "粒",
    "level": "N2",
    "korean": "낱알 립(입)",
    "meaning": "낱알, 알갱이",
    "on": [
      "りゅう"
    ],
    "kun": [
      "つぶ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "りゅう",
        "word": "粒子",
        "reading": "りゅうし",
        "meaning": "입자"
      },
      {
        "type": "o",
        "key": "りゅう",
        "word": "微粒子",
        "reading": "びりゅうし",
        "meaning": "미립자"
      },
      {
        "type": "k",
        "key": "つぶ",
        "word": "粒",
        "reading": "つぶ",
        "meaning": "알갱이"
      }
    ]
  },
  {
    "char": "詞",
    "level": "N2",
    "korean": "말씀 사",
    "meaning": "말, 품사, 가사",
    "on": [
      "し"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "し",
        "word": "動詞",
        "reading": "どうし",
        "meaning": "동사"
      },
      {
        "type": "o",
        "key": "し",
        "word": "名詞",
        "reading": "めいし",
        "meaning": "명사"
      },
      {
        "type": "o",
        "key": "し",
        "word": "形容詞",
        "reading": "けいようし",
        "meaning": "형용사"
      },
      {
        "type": "o",
        "key": "し",
        "word": "歌詞",
        "reading": "かし",
        "meaning": "가사"
      }
    ]
  },
  {
    "char": "胃",
    "level": "N2",
    "korean": "밥통 위",
    "meaning": "위, 위장",
    "on": [
      "い"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "い",
        "word": "胃",
        "reading": "い",
        "meaning": "위"
      },
      {
        "type": "o",
        "key": "い",
        "word": "胃腸",
        "reading": "いちょう",
        "meaning": "위장과 장"
      },
      {
        "type": "o",
        "key": "い",
        "word": "胃痛",
        "reading": "いつう",
        "meaning": "위통"
      }
    ]
  },
  {
    "char": "畳",
    "level": "N2",
    "korean": "쌓을 첩",
    "meaning": "다다미, 접다",
    "on": [
      "じょう"
    ],
    "kun": [
      "たた.む",
      "たたみ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "じょう",
        "word": "六畳",
        "reading": "ろくじょう",
        "meaning": "다다미 여섯 장 넓이"
      },
      {
        "type": "k",
        "key": "たたみ",
        "word": "畳",
        "reading": "たたみ",
        "meaning": "다다미"
      },
      {
        "type": "k",
        "key": "たた",
        "word": "畳む",
        "reading": "たたむ",
        "meaning": "접다"
      }
    ]
  },
  {
    "char": "机",
    "level": "N2",
    "korean": "책상 궤",
    "meaning": "책상",
    "on": [
      "き"
    ],
    "kun": [
      "つくえ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "き",
        "word": "机上",
        "reading": "きじょう",
        "meaning": "책상 위, 탁상"
      },
      {
        "type": "k",
        "key": "つくえ",
        "word": "机",
        "reading": "つくえ",
        "meaning": "책상"
      }
    ]
  },
  {
    "char": "膚",
    "level": "N2",
    "korean": "살갗 부",
    "meaning": "피부, 살갗",
    "on": [
      "ふ"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "ふ",
        "word": "皮膚",
        "reading": "ひふ",
        "meaning": "피부"
      },
      {
        "type": "o",
        "key": "ふ",
        "word": "皮膚科",
        "reading": "ひふか",
        "meaning": "피부과"
      }
    ]
  },
  {
    "char": "濯",
    "level": "N2",
    "korean": "씻을 탁",
    "meaning": "씻다, 빨다",
    "on": [
      "たく"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "たく",
        "word": "洗濯",
        "reading": "せんたく",
        "meaning": "세탁"
      },
      {
        "type": "o",
        "key": "たく",
        "word": "洗濯機",
        "reading": "せんたくき",
        "meaning": "세탁기"
      }
    ]
  },
  {
    "char": "塔",
    "level": "N2",
    "korean": "탑 탑",
    "meaning": "탑",
    "on": [
      "とう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "とう",
        "word": "塔",
        "reading": "とう",
        "meaning": "탑"
      },
      {
        "type": "o",
        "key": "とう",
        "word": "鉄塔",
        "reading": "てっとう",
        "meaning": "철탑"
      },
      {
        "type": "o",
        "key": "とう",
        "word": "仏塔",
        "reading": "ぶっとう",
        "meaning": "불탑"
      }
    ]
  },
  {
    "char": "沸",
    "level": "N2",
    "korean": "끓을 비",
    "meaning": "끓다, 끓이다",
    "on": [
      "ふつ"
    ],
    "kun": [
      "わ.く",
      "わ.かす"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ふつ",
        "word": "沸騰",
        "reading": "ふっとう",
        "meaning": "비등, 끓어오름"
      },
      {
        "type": "k",
        "key": "わ",
        "word": "沸く",
        "reading": "わく",
        "meaning": "끓다"
      },
      {
        "type": "k",
        "key": "わ",
        "word": "沸かす",
        "reading": "わかす",
        "meaning": "끓이다"
      }
    ]
  },
  {
    "char": "灰",
    "level": "N2",
    "korean": "재 회",
    "meaning": "재, 회색",
    "on": [
      "かい"
    ],
    "kun": [
      "はい"
    ],
    "examples": [
      {
        "type": "o",
        "key": "かい",
        "word": "石灰",
        "reading": "せっかい",
        "meaning": "석회"
      },
      {
        "type": "k",
        "key": "はい",
        "word": "灰",
        "reading": "はい",
        "meaning": "재"
      },
      {
        "type": "k",
        "key": "はい",
        "word": "灰色",
        "reading": "はいいろ",
        "meaning": "회색"
      },
      {
        "type": "k",
        "key": "はい",
        "word": "灰皿",
        "reading": "はいざら",
        "meaning": "재떨이"
      }
    ]
  },
  {
    "char": "菓",
    "level": "N2",
    "korean": "과자 과",
    "meaning": "과자",
    "on": [
      "か"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "か",
        "word": "菓子",
        "reading": "かし",
        "meaning": "과자"
      },
      {
        "type": "o",
        "key": "か",
        "word": "お菓子",
        "reading": "おかし",
        "meaning": "과자"
      },
      {
        "type": "o",
        "key": "か",
        "word": "和菓子",
        "reading": "わがし",
        "meaning": "일본 전통 과자"
      }
    ]
  },
  {
    "char": "帽",
    "level": "N2",
    "korean": "모자 모",
    "meaning": "모자",
    "on": [
      "ぼう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "ぼう",
        "word": "帽子",
        "reading": "ぼうし",
        "meaning": "모자"
      },
      {
        "type": "o",
        "key": "ぼう",
        "word": "制帽",
        "reading": "せいぼう",
        "meaning": "제복 모자"
      },
      {
        "type": "o",
        "key": "ぼう",
        "word": "脱帽",
        "reading": "だつぼう",
        "meaning": "모자를 벗음, 경의를 표함"
      }
    ]
  },
  {
    "char": "枯",
    "level": "N2",
    "korean": "마를 고",
    "meaning": "시들다, 마르다",
    "on": [
      "こ"
    ],
    "kun": [
      "か.れる",
      "か.らす"
    ],
    "examples": [
      {
        "type": "o",
        "key": "こ",
        "word": "枯渇",
        "reading": "こかつ",
        "meaning": "고갈"
      },
      {
        "type": "k",
        "key": "か",
        "word": "枯れる",
        "reading": "かれる",
        "meaning": "시들다, 말라 죽다"
      },
      {
        "type": "k",
        "key": "か",
        "word": "枯らす",
        "reading": "からす",
        "meaning": "시들게 하다"
      }
    ]
  },
  {
    "char": "涼",
    "level": "N2",
    "korean": "서늘할 량(양)",
    "meaning": "서늘하다, 시원하다",
    "on": [
      "りょう"
    ],
    "kun": [
      "すず.しい",
      "すず.む"
    ],
    "examples": [
      {
        "type": "o",
        "key": "りょう",
        "word": "清涼",
        "reading": "せいりょう",
        "meaning": "시원함"
      },
      {
        "type": "o",
        "key": "りょう",
        "word": "涼風",
        "reading": "りょうふう",
        "meaning": "시원한 바람"
      },
      {
        "type": "k",
        "key": "すず",
        "word": "涼しい",
        "reading": "すずしい",
        "meaning": "시원하다"
      },
      {
        "type": "k",
        "key": "すず",
        "word": "涼む",
        "reading": "すずむ",
        "meaning": "더위를 식히다"
      }
    ]
  },
  {
    "char": "舟",
    "level": "N2",
    "korean": "배 주",
    "meaning": "작은 배",
    "on": [
      "しゅう"
    ],
    "kun": [
      "ふね",
      "ふな"
    ],
    "examples": [
      {
        "type": "o",
        "key": "しゅう",
        "word": "舟艇",
        "reading": "しゅうてい",
        "meaning": "소형 선박"
      },
      {
        "type": "k",
        "key": "ふね",
        "word": "舟",
        "reading": "ふね",
        "meaning": "작은 배"
      },
      {
        "type": "k",
        "key": "ふな",
        "word": "舟歌",
        "reading": "ふなうた",
        "meaning": "뱃노래"
      }
    ]
  },
  {
    "char": "貝",
    "level": "N2",
    "korean": "조개 패",
    "meaning": "조개, 조개껍데기",
    "on": [],
    "kun": [
      "かい"
    ],
    "examples": [
      {
        "type": "k",
        "key": "かい",
        "word": "貝",
        "reading": "かい",
        "meaning": "조개"
      },
      {
        "type": "k",
        "key": "かい",
        "word": "貝殻",
        "reading": "かいがら",
        "meaning": "조개껍데기"
      },
      {
        "type": "k",
        "key": "かい",
        "word": "貝類",
        "reading": "かいるい",
        "meaning": "조개류"
      }
    ]
  },
  {
    "char": "符",
    "level": "N2",
    "korean": "부호 부",
    "meaning": "부호, 표, 증표",
    "on": [
      "ふ"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "ふ",
        "word": "切符",
        "reading": "きっぷ",
        "meaning": "표, 승차권"
      },
      {
        "type": "o",
        "key": "ふ",
        "word": "符号",
        "reading": "ふごう",
        "meaning": "부호"
      },
      {
        "type": "o",
        "key": "ふ",
        "word": "音符",
        "reading": "おんぷ",
        "meaning": "음표"
      }
    ]
  },
  {
    "char": "憎",
    "level": "N2",
    "korean": "미워할 증",
    "meaning": "미워하다, 밉다",
    "on": [
      "ぞう"
    ],
    "kun": [
      "にく.む",
      "にく.い",
      "にく.らしい",
      "にく.しみ"
    ],
    "examples": [
      {
        "type": "o",
        "key": "ぞう",
        "word": "愛憎",
        "reading": "あいぞう",
        "meaning": "애증"
      },
      {
        "type": "o",
        "key": "ぞう",
        "word": "憎悪",
        "reading": "ぞうお",
        "meaning": "증오"
      },
      {
        "type": "k",
        "key": "にく",
        "word": "憎む",
        "reading": "にくむ",
        "meaning": "미워하다"
      },
      {
        "type": "k",
        "key": "にく",
        "word": "憎い",
        "reading": "にくい",
        "meaning": "밉다"
      },
      {
        "type": "k",
        "key": "にく",
        "word": "憎らしい",
        "reading": "にくらしい",
        "meaning": "얄밉다"
      },
      {
        "type": "k",
        "key": "にく",
        "word": "憎しみ",
        "reading": "にくしみ",
        "meaning": "미움"
      }
    ]
  },
  {
    "char": "皿",
    "level": "N2",
    "korean": "그릇 명",
    "meaning": "접시",
    "on": [],
    "kun": [
      "さら"
    ],
    "examples": [
      {
        "type": "k",
        "key": "さら",
        "word": "皿",
        "reading": "さら",
        "meaning": "접시"
      },
      {
        "type": "k",
        "key": "さら",
        "word": "お皿",
        "reading": "おさら",
        "meaning": "접시"
      },
      {
        "type": "k",
        "key": "さら",
        "word": "灰皿",
        "reading": "はいざら",
        "meaning": "재떨이"
      },
      {
        "type": "k",
        "key": "さら",
        "word": "小皿",
        "reading": "こざら",
        "meaning": "작은 접시"
      }
    ]
  },
  {
    "char": "肯",
    "level": "N2",
    "korean": "옳이 여길 긍(즐길 긍)",
    "meaning": "긍정하다, 인정하다",
    "on": [
      "こう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "こう",
        "word": "肯定",
        "reading": "こうてい",
        "meaning": "긍정"
      },
      {
        "type": "o",
        "key": "こう",
        "word": "肯定的",
        "reading": "こうていてき",
        "meaning": "긍정적"
      },
      {
        "type": "o",
        "key": "こう",
        "word": "首肯",
        "reading": "しゅこう",
        "meaning": "수긍"
      }
    ]
  },
  {
    "char": "燥",
    "level": "N2",
    "korean": "마를 조",
    "meaning": "마르다, 건조하다",
    "on": [
      "そう"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "そう",
        "word": "乾燥",
        "reading": "かんそう",
        "meaning": "건조"
      },
      {
        "type": "o",
        "key": "そう",
        "word": "乾燥機",
        "reading": "かんそうき",
        "meaning": "건조기"
      },
      {
        "type": "o",
        "key": "そう",
        "word": "焦燥",
        "reading": "しょうそう",
        "meaning": "초조함"
      }
    ]
  },
  {
    "char": "畜",
    "level": "N2",
    "korean": "짐승 축",
    "meaning": "가축, 기르다",
    "on": [
      "ちく"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "ちく",
        "word": "牧畜",
        "reading": "ぼくちく",
        "meaning": "목축"
      },
      {
        "type": "o",
        "key": "ちく",
        "word": "家畜",
        "reading": "かちく",
        "meaning": "가축"
      },
      {
        "type": "o",
        "key": "ちく",
        "word": "畜産",
        "reading": "ちくさん",
        "meaning": "축산"
      }
    ]
  },
  {
    "char": "坊",
    "level": "N2",
    "korean": "동네 방",
    "meaning": "승려, 남자아이를 부르는 말",
    "on": [
      "ぼう",
      "ぼっ"
    ],
    "kun": [],
    "examples": [
      {
        "type": "o",
        "key": "ぼう",
        "word": "坊さん",
        "reading": "ぼうさん",
        "meaning": "스님"
      },
      {
        "type": "o",
        "key": "ぼう",
        "word": "赤ん坊",
        "reading": "あかんぼう",
        "meaning": "아기"
      },
      {
        "type": "o",
        "key": "ぼう",
        "word": "寝坊",
        "reading": "ねぼう",
        "meaning": "늦잠"
      },
      {
        "type": "o",
        "key": "ぼう",
        "word": "坊や",
        "reading": "ぼうや",
        "meaning": "남자아이를 친근하게 부르는 말"
      },
      {
        "type": "o",
        "key": "ぼっ",
        "word": "坊っちゃん",
        "reading": "ぼっちゃん",
        "meaning": "도련님"
      }
    ]
  },
  {
    "char": "挟",
    "level": "N2",
    "korean": "낄 협",
    "meaning": "끼우다, 끼이다",
    "on": [
      "きょう"
    ],
    "kun": [
      "はさ.む",
      "はさ.まる"
    ],
    "examples": [
      {
        "type": "o",
        "key": "きょう",
        "word": "挟撃",
        "reading": "きょうげき",
        "meaning": "협격, 양쪽에서 공격함"
      },
      {
        "type": "k",
        "key": "はさ",
        "word": "挟む",
        "reading": "はさむ",
        "meaning": "끼우다, 사이에 넣다"
      },
      {
        "type": "k",
        "key": "はさ",
        "word": "挟まる",
        "reading": "はさまる",
        "meaning": "끼이다"
      }
    ]
  },
  {
    "char": "曇",
    "level": "N2",
    "korean": "흐릴 담",
    "meaning": "흐리다, 흐려지다",
    "on": [
      "どん"
    ],
    "kun": [
      "くも.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "どん",
        "word": "曇天",
        "reading": "どんてん",
        "meaning": "흐린 하늘"
      },
      {
        "type": "k",
        "key": "くも",
        "word": "曇る",
        "reading": "くもる",
        "meaning": "흐려지다"
      },
      {
        "type": "k",
        "key": "くも",
        "word": "曇り",
        "reading": "くもり",
        "meaning": "흐림"
      }
    ]
  },
  {
    "char": "滴",
    "level": "N2",
    "korean": "물방울 적",
    "meaning": "물방울, 방울져 떨어지다",
    "on": [
      "てき"
    ],
    "kun": [
      "しずく",
      "したた.る"
    ],
    "examples": [
      {
        "type": "o",
        "key": "てき",
        "word": "水滴",
        "reading": "すいてき",
        "meaning": "물방울"
      },
      {
        "type": "o",
        "key": "てき",
        "word": "点滴",
        "reading": "てんてき",
        "meaning": "수액 주입, 방울져 떨어짐"
      },
      {
        "type": "k",
        "key": "しずく",
        "word": "滴",
        "reading": "しずく",
        "meaning": "물방울"
      },
      {
        "type": "k",
        "key": "したた",
        "word": "滴る",
        "reading": "したたる",
        "meaning": "방울져 떨어지다"
      }
    ]
  },
  {
    "char": "伺",
    "level": "N2",
    "korean": "엿볼 사",
    "meaning": "삼가 묻다, 듣다, 방문하다",
    "on": [
      "し"
    ],
    "kun": [
      "うかが.う"
    ],
    "examples": [
      {
        "type": "o",
        "key": "し",
        "word": "伺候",
        "reading": "しこう",
        "meaning": "윗사람을 모심"
      },
      {
        "type": "k",
        "key": "うかが",
        "word": "伺う",
        "reading": "うかがう",
        "meaning": "여쭙다, 삼가 듣다, 찾아뵙다"
      },
      {
        "type": "k",
        "key": "うかが",
        "word": "お伺い",
        "reading": "おうかがい",
        "meaning": "문의 또는 방문의 겸양 표현"
      }
    ]
  }
];
