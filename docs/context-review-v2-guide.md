# 문맥 뜻 2차 재검수

alpha.135에서 보류한 3,405개 위치를 다시 확인한다. 원본 data/context-review-v1.json은 수정하지 않는다. 기존 9,620개 문맥 뜻과 사전, 예문 분리 경계도 이 단계에서는 변경하지 않는다.

`node scripts/example-context-review.cjs generate /tmp/context-review-v2`로 고정된 입력을 생성할 수 있다. GitHub Actions "Urara second-pass review queue"의 artifact context-review-v2에는 manifest.json 및 batches/가 포함된다. 명백한 타 문장 내용 혼입, 기본형/읽기 후보 불일치, 일본어 인용 근거 부족, 원래 분리 의심, 기타 검수 요청 순으로 분류하고 각각 N5→N1 순서로 진행한다. 분류는 검수 우선순위이며 확정 오류 수가 아니다.

각 배치에 정확히 한 결과 파일을 data/context-review-results/<배치 파일명>으로 저장한다. 스키마는 {schema:1,batchId,decisions:[...]}. 모든 결정에는 id, start, key, surface, status, reason을 넣는다. 이유는 해당 문장의 근거를 포함한 한국어 240자 이내다.
- gloss: base, reading, gloss, note를 추가. 원문 위치에 맞는 기본형 및 기본형 가나 읽기, 문맥 뜻, 설명을 각각 160자 이내로 작성. 이전 초안을 그대로 신뢰하지 말고 일본어 원문부터 독립적으로 판단한다. 사전 후보 외 기본형도 이유가 명확하면 검수 초안으로 허용한다.
- skip: 기존 사전으로 충분. 문장과 해당 후보가 어떻게 맞는지 기록.
- boundary: 원문 토큰 경계나 후리가나 수정이 필요. 필요한 원래 범위를 이유에 명시. 잘못 분리된 부분에 억지로 의미를 부여하지 않는다.
- defer: 확정할 수 없는 경우. 불확실한 근거를 기록.

검증: `node scripts/example-context-review.cjs validate /tmp/context-review-v2/batches/review-001.json data/context-review-results/review-001.json`. 검증기는 현재 원문/읽기/경계/보류 기록, 보호 평가 표본, 스키마 및 누락·중복을 확인한다. 언어 의미 정확성은 별도 검수 필요. 결과는 앱에 자동 반영하지 않는다. 경계 변경은 별도 회귀 검사 후 반영한다. 
