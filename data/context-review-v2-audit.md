# 2차 문맥 검수 통합 전 감사

97개 결과를 별도 브랜치에 모아 기존 canonical validator와 추가 전수 검사로 검증한다. main과 원래 PR은 변경하지 않는다.

원본: PR #26 head 3cc077975ba599b8d6bec070da86c0b60597006c; 008은 #24 head 67e55f123a75983d6750089b8dab68233e5b1d11, 009는 #25 head b649ebc909b868dc20fb46cd5a6f9bee22e47cb3에서 그대로 복사했다.

실행: node scripts/example-context-review-audit.cjs data/context-review-results /tmp/context-audit/report.json

기존 검증기로 배치 digest, 원문, 보호 평가 표본, 위치, 스키마를 확인하고, 전체 3,405 위치의 누락/중복 및 원문 substring을 추가 확인한다. 결과를 glossFlagged / glossUnflagged / skipFlagged / skipUnflagged / boundary / defer로 분리한다. 입력 파일 SHA256과 판단 및 원문을 보고서에 기록한다.

의심 신호: 주변 한자 유입, 표면형과 기본형 한자 불일치, 짧은 토큰에 긴 기본형, 읽기 첫 글자 차이, 후보 읽기 차이, 원문과 인용 불일치, 한국어 후보 없는 skip. 정상 활용 및 표기 변형도 포함될 수 있으므로 확정 오류 수가 아니다. 신호가 없는 데이터도 독립 의미 검수 대상이다. boundary/defer 자동 반영 금지. 이 브랜치에서는 앱 통합/배포하지 않는다.

CI의 context-review-v2-audit artifact에서 전체 보고서를 확인한다.

## 2단계: 배치 간 오염 감지 및 반영 후보 준비

실행: `node scripts/example-context-review-stage.cjs /tmp/context-audit/report.json /tmp/context-audit/staged.json`

기존 감사 결과에 포함된 실제 일본어 예문과 판단 설명을 이용해서 97개 배치의 모든 쌍과 위치 차이 -3~+3을 비교한다. 설명의 일본어 3글자 연속 부분 문자열이 공유되는 비율/건수와 각자 원문에만 존재하는 근거를 이용한다. 6개 이상, 비교 행의 30% 이상 일치해야 의심 쌍으로 기록하며 방향 근거가 불확실하면 두 배치를 모두 격리한다. 이 기준은 휴리스틱이며 고립된 오류, 큰 위치 이동, 일본어 인용이 없는 오류를 놓칠 수 있다.

검증한 원본 audit artifact: 17160129835 (run 50154604485). 063/064의 40행 중 35행에서 설명이 유사했으며 공유 일본어 표현이 063의 원문에서만 나타나는 행 26개, 064의 원문에서만 나타나는 행 0개였다. 예: 064의 出さず (赤字を出さず) 설명이 063의 励んだ (勉強に励んだ)에 붙일 설명을 담고 있었다. 064의 전체 40행을 격리하고 원본 결과를 보존한다.

| 분류 | 건수 |
|---|---:|
| gloss 후보 (독립 의미 검수 전) | 1634 |
| skip 후보 (독립 의미 검수 전) | 406 |
| gloss 의심 | 772 |
| skip 의심 | 11 |
| boundary | 490 |
| defer | 52 |
| 격리 (064) | 40 |
| 합계 | 3405 |

격리 이전 064 구성: glossFlagged 30, glossUnflagged 3, skipFlagged 3, skipUnflagged 4. 격리 후 의심 신호는 읽기 첫 글자 차이 592, 후보 읽기 차이 167, 주변 한자 유입 16, 짧은 토큰과 긴 기본형 14, 원문과 인용 불일치 11, 한국어 후보 없는 skip 11, 표면형·기본형 한자 불일치 4 (중복 가능).

staged.json에는 전체 원문/ID/위치/기존 판단, 근거가 포함된 교차 배치 비교, 격리된 전 항목, 레벨별 개수, 후보 50개(JLPT N5~N1 × gloss/skip × 각 5개)의 결정적 초기 검수 표본을 저장한다. 모든 표본은 pending이며 publicationAllowed=false이다. 원문·표현 범위·사전 후보까지 독립 검수하지 않은 뜻은 앱에 합치지 않는다. 예를 들어 무경고 표본 立った(アメリカへ立った)는 일반 출발 의미의 표기 発つ와 원문 차이가 있어 주의가 필요하고, だって(ものだって)는 인용 기능을 일반적인 접속 표현과 구별해야 한다.

다음 단계: 064의 40개를 원본 canonical 항목에서 독립적으로 재작성하고 기존 validator로 검증; 무경고 후보와 의심 큐의 의미 검수; boundary/defer는 토큰 범위 검증 후 별도 처리. 기존 원본 및 앱 코드는 수정하지 않았다.


## 3단계: 배치 064 원문 기반 복구

기준 canonical batch: run 50172202669의 artifact 17171807106, batches/review-064.json (batchId 5776391d1070ec59c528ccd336b22ef020d5b1c3112e5660c170c52ae29c4396). 각 40행을 id:start와 표면형으로 직접 대조하고 일본어 원문·한국어 문장 번역·기존 사전 후보를 근거로 새로 판단했다. 원래 배치의 ID, 시작 위치, key, surface 및 batchId는 그대로 유지한다. gloss의 기본형 및 읽기는 canonical 사전 후보에 있는 쌍만 사용했다.

오염된 원본은 data/context-review-quarantine/review-064.original.json에 그대로 보존한다 (SHA256 9a51a7ba6dd04e0bbc087aa41de366daee79994e78f850a992998cbcf16eb439). 활성 검수 파일 data/context-review-results/review-064.json만 복구 결과로 교체하며 다른 배치, 원본 예문, 앱 런타임 및 main은 수정하지 않는다.

- 새 판단: gloss 37개, skip 3개 (働き, なった, 待ってる).
- 예시: 出さず는 적자를 내지 않고, 乱した는 동요시키다, 不服を唱えた의 唱えた는 이의를 제기했다, 交渉은 이 예문에서 접촉·교류.
- 사전 원형 する와 활용형(して/させて/された 등)의 첫 읽기 차이로 인해 10개 gloss가 기존 검사에서 계속 경고된다. 실제 사역·수동·희망·연결형을 검토했으나 휴리스틱 정책은 완화하지 않고 추가 검수 큐에 유지한다.
- 복구 결과의 로컬 감사 미리보기: gloss 후보 1661, skip 후보 409, gloss 의심 782, skip 의심 11, boundary 490, defer 52, 격리 0 (합계 3405). 기존 063/064 교차 배치 중복 신호는 더 이상 검출되지 않는다. 실제 CI가 canonical validator를 포함하여 전수 검사를 다시 수행한다.

이는 원문 기준의 새 AI 언어 판단이자 검수 후보이며 인간 검수나 배포 승인이 아니다. publicationAllowed=false 정책을 유지한다.
