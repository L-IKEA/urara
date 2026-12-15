// Original editorial starter data. Selected readings and unofficial learning bands; not exhaustive. See KANJI-STUDY.md.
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
        "meaning": "3일"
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
        "word": "千円",
        "reading": "せんえん",
        "meaning": "1000엔"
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
    "korean": "계집 녀",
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
        "meaning": "유명함"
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
      }
    ]
  },
  {
    "char": "来",
    "level": "N5",
    "korean": "올 래",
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
      }
    ]
  },
  {
    "char": "中",
    "level": "N5",
    "korean": "가운데 중",
    "meaning": "안, 가운데",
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
    "meaning": "이르다, 빠르다",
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
        "meaning": "이르다"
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
        "meaning": "앞당겨지다"
      },
      {
        "type": "k",
        "key": "はや",
        "word": "早める",
        "reading": "はやめる",
        "meaning": "앞당기다"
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
    "level": "N4",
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
      }
    ]
  },
  {
    "char": "新",
    "level": "N4",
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
      }
    ]
  },
  {
    "char": "古",
    "level": "N4",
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
      }
    ]
  },
  {
    "char": "多",
    "level": "N4",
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
      }
    ]
  },
  {
    "char": "少",
    "level": "N4",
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
    "level": "N4",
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
      }
    ]
  },
  {
    "char": "社",
    "level": "N4",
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
        "meaning": "신사"
      }
    ]
  },
  {
    "char": "週",
    "level": "N4",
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
    "level": "N4",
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
      }
    ]
  },
  {
    "char": "駅",
    "level": "N4",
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
      }
    ]
  },
  {
    "char": "楽",
    "level": "N4",
    "korean": "즐길 락, 풍류 악",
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
        "meaning": "늦다"
      },
      {
        "type": "k",
        "key": "おく",
        "word": "遅れる",
        "reading": "おくれる",
        "meaning": "늦어지다"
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
    "level": "N2",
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
      }
    ]
  },
  {
    "char": "質",
    "level": "N2",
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
  }
];
