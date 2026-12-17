# 우라라 문맥 뜻 작성 작업 규격 v1

이 문서는 개발용 데이터 작업 절차입니다. 앱에 직접 배포하거나 기존 단어장·예문·학습 기록을 수정하지 않습니다.

## 우선순위 및 분리

- N5 → N4 → N3 → N2 → N1. 동일 문장은 가장 쉬운 연결 급수 한 곳에서만 처리.
- 다의어/여러 기본형/영어 뜻만 있는 표현/복합 활용형을 우선 선별. 쉼표 등 다의어의 약한 징후만 있는 표현은 secondary로 보류하며, 기본 조사·조동사는 기존 문법 후보를 유지한다. 첫 배치는 priority만 추출한다. 자동 분류는 후보일 뿐, 실제로 문맥 뜻을 새로 작성할 가치가 없으면 skip.
- 사전 미연결 표현은 잘못 분리된 조각일 수도 있으므로 boundary-review.json에 따로 저장. 번역 작업에서 임의 분리나 기본형 추측 금지.
- 기존 문맥 데이터 및 200개 평가 문장은 제외. 평가 파일은 작성에 사용하지 않음.
- 첫 작업은 최대 25문장·60표현, 이후 검수 결과에 따라 최대 100문장·500표현. 한 번에 전체 작업을 요청하지 않음.

## Dot에게 전달할 작업

입력: `data/context-queue/batch-n5-001.json` (고정 배치). 각 문장의 ja, furigana, ko, en과 targets의 표면형, 읽기, 사전 후보, 주변 토큰을 참고한다. 한국어/영어 문장 번역은 보조 자료이며 잘못된 경우 원문을 우선한다. 입력의 각 target에 정확히 하나의 decision을 작성한다.

- gloss: 문맥 뜻 추가가 유의미하고 경계와 기본형이 확실할 때. 기본형(base)은 일본어, reading은 기본형의 가나 읽기, gloss는 해당 활용형의 실제 문맥상 한국어 의미(짧고 자연스럽게), note는 활용·용법·문맥 근거(한국어). 문장 전체 번역을 복사하지 않는다.
- skip: 기존 사전 설명으로 충분하거나 별도 뜻 작성의 가치가 낮을 때. 한국어 이유를 쓴다.
- review: 분리 오류, 읽기 불일치, 원문/번역 모순, 판단 불확실 등으로 안전하게 작성할 수 없을 때. 한국어 이유를 쓰고 뜻은 작성하지 않는다.

출력: UTF-8 JSON 파일 하나. schema=1, batchId는 입력 그대로. id는 숫자, key/start/surface는 원본 그대로. 위치는 JavaScript UTF-16 offset이며 직접 다시 계산하지 않는다. targets를 빠뜨리거나 새로 추가하지 않는다. 문맥 의미와 읽기·기본형을 임의 추측하지 않는다. 사전 후보의 품사·의미는 확정된 정답이 아니다. 작업용 브랜치에 결과 파일만 저장하고 main, docs/example-context.js, 앱 코드, 기존 번역, 평가 파일은 변경하지 않는다. 결과 경로: `data/context-results/batch-n5-001.json`.

예시(형식 설명용 가상 값이며 실제 배치에는 사용하지 않음):

```json
{
  "schema": 1,
  "batchId": "입력 배치의 batchId 그대로",
  "decisions": [
    {"id": 123, "key": "원문지문", "start": 0, "surface": "かけた", "status": "gloss", "base": "掛ける", "reading": "かける", "gloss": "전화를 걸었다", "note": "과거형, 전화 연락의 의미"},
    {"id": 123, "key": "원문지문", "start": 4, "surface": "学校", "status": "skip", "reason": "학교라는 기존 뜻으로 충분함"},
    {"id": 456, "key": "원문지문", "start": 2, "surface": "れ", "status": "review", "reason": "활용형이 잘린 것으로 의심됨"}
  ]
}
```

## 개발 담당자 실행

Node.js 22, 저장소 루트 기준. 별도 패키지 설치 불필요.

```sh
node scripts/example-context-queue.cjs export /tmp/urara-queue N5 25 60
node scripts/example-context-queue.cjs validate data/context-queue/batch-n5-001.json data/context-results/batch-n5-001.json /tmp/urara-context-staging
npm test
```

export는 summary.json / annotation-queue.json / boundary-review.json / batch.json을 생성한다. GitHub Actions 'Urara context annotation queue'에서 같은 결과를 artifact로 내려받을 수 있다. batchId는 내용의 SHA-256이다. 배치 입력 파일은 생성 이후 수정하지 않는다.

validate는 현재 원문·번역·토큰 경계·표면형·읽기, 기존 문맥 데이터, 평가 제외 여부, 중복, 누락, 결정 스키마, 결과의 한국어/가나 형식을 검사한다. 성공해도 **별도 staging 디렉터리에** example-context.js, context-decisions.json, validation.json만 생성하며 앱이나 main을 변경하지 않는다. 잘못된 결과는 전체 배치를 반려한다. staging 결과는 개발 담당자가 의미·기본형·읽기를 검토한 후에만 별도 PR로 반영한다. 기존 skip/review 기록은 source key/표면형 일치 시 재선별에서 제외하며, review는 검수 후 기록을 별도로 관리한다. 자동 형식 검증은 언어학적 정확도를 보증하지 않는다.

첫 배치 이후 같은 명령으로 다음 배치를 생성한다. gloss와 skip/review ledger를 함께 반영해야 중복 작업을 방지할 수 있다. 동시 작업자는 서로 겹치지 않는 확정 배치를 받아야 한다.
