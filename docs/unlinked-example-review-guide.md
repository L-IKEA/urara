# 예문 미연결 표현 검수 규격 (alpha.137)
개발 전용입니다. 작업용 PR에서만 검수 결과를 저장합니다. 기존 예문/어휘/앱/학습 기록/배포 파일은 수정하지 않습니다.

## 입력 및 작업 순서
- 고정 런타임: main `85552f485f4f2eac6ee953ea91714cb90bc7a498` (alpha.137).
- `data/unlinked-queue/manifest.json` 및 `data/unlinked-queue/batches/batch-NNN.json`이 작업 입력입니다.
- 사전 또는 문법 후보가 없는 **출현 위치**를 전수 검사한 후, 이미 문맥 뜻이 표시되는 위치와 기존 평가 보호 문장을 작업 목록에서 제외합니다. 표면형과 정규화 독음으로만 그룹화합니다. 그룹은 동일한 의미임을 보증하지 않으며 자동 후보 분류도 정답이 아닙니다.
- 제보 재현 2건(小節, ふけっ)을 우선 배치하고 이후 출현 빈도 순으로 정렬합니다. 각 그룹에는 모든 출현 위치 및 3개 이내 대표 예문, 앞뒤 토큰이 있습니다. 자주 나오는 표현에서 용례가 서로 다를 수 있으므로 추가 문장 ID는 `docs/examples*.js`에서 확인하세요. 모든 위치에 의미를 추측하거나 이전 검수 메모를 무비판적으로 채택하지 마세요.
- 결과 파일 `data/unlinked-results/batch-NNN.json`에 각 그룹별 결정 하나를 같은 배치 ID로 저장합니다. 결과가 확실하지 않다면 hold로 남기고 다음 그룹으로 진행합니다. 결과는 제안이며 앱에는 자동 반영되지 않습니다.

## 결과 JSON
```json
{"schema":1,"batchId":"입력 파일의 batchId","decisions":[{"groupId":"입력 그룹 ID","status":"hold","reason":"한국어로 보류 이유 작성"}]}
```
모든 입력 그룹에 정확히 하나의 결정을 작성합니다. status는 propose(검토 제안), hold(불확실), skip(명백히 학습 뜻이 불필요한 이유) 중 하나입니다. propose에는 proposals 배열이 필요합니다. hold/skip에는 proposals를 넣지 않습니다. reason은 한국어로 작성합니다. 아래 ref는 실제 입력에 있는 {id,key,start}를 그대로 사용합니다. 예시 문자열은 실제 배치에 맞게 대체합니다.

- **lexicon**: 기존 사전/활용형을 먼저 확인하고, 실제 어휘 누락/표기 변이만 보충 후보로 제안합니다. `{"type":"lexicon","base":"耽る","reading":"ふける","pos":"v5r","gloss":"몰두하다, 빠지다, 잠기다","aliases":["ふける"],"evidence":[ref],"note":"老ける와 동음이의어임"}`. 품사는 명시 근거에 따라 n, v1, v5r 등 기존 코드 형식을 사용합니다. 여러 문맥이 섞이면 보편 뜻을 억지로 확정하지 않습니다. 표기 변이·활용형 표면을 별개 기본형으로 추가하지 않습니다.
- **boundary**: 실제 위치에만 제안합니다. `{"type":"boundary","ref":ref,"from":start,"to":end,"pieces":["ふけった"],"reason":"ふけっ와 た를 결합해야 함"}`. from/to는 UTF-16 원문 오프셋, 기존 토큰 경계와 정확히 맞아야 합니다. pieces를 이어 붙이면 원문 범위와 완전히 일치해야 하며 기존 후리가나 단위를 쪼개지 않습니다. 경계 개선과 어휘 누락 둘 다라면 같은 group의 proposals에 두 종류를 작성합니다.
- **context**: 경계가 정상이고 특정 문맥에서만 확실한 뜻이 필요한 경우 `{"type":"context","ref":ref,"base":"小節","reading":"しょうせつ","gloss":"(음악의) 마디","note":"12마디 블루스에서의 음악 용어"}`. 잘못 분리된 조각에는 붙이지 마세요.
- **reading**: 원문의 독음 불일치나 근거 부족 `{"type":"reading","ref":ref,"reason":"원문 독음·표기 확인 필요"}`. 원문 자체를 수정하지 않습니다.

## 검사
```sh
node scripts/unlinked-example-queue.cjs validate data/unlinked-queue/batches/batch-001.json data/unlinked-results/batch-001.json
node scripts/unlinked-example-queue.cjs status data/unlinked-queue data/unlinked-results
```
배치 해시, 그룹 ID, 원문 키, 실제 토큰 위치 중복·누락, 한국어 필드, 원문 변경 및 후리가나 손상, 잘못된 배치 파일을 검출합니다. 형식 검사는 번역 정확도를 인증하지 않습니다. 후속 개발자가 독립적으로 의미를 검수하고 실제 브라우저 연결률과 기존 문맥 뜻 회귀를 확인한 뒤 별도 통합 PR을 만들어야 합니다. 기존 원문, 어휘 ID, 학습 기록, 평가 보호 문장에는 직접 변경하지 않습니다.
