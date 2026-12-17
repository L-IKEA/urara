# 문맥 뜻 연속 작업 v1 (Dot)

작업 대상은 고정 입력 브랜치 `context-campaign-v1`의 `data/context-campaign/manifest.json`에 있는 순서대로 처리한다. 첫 배치 `batch-n5-001.json`은 기존과 완전히 동일하다. 각 배치의 입력은 같은 브랜치의 `data/context-campaign/batches/<file>`. 작성 스키마와 판단 기준은 main의 `docs/context-annotation-guide.md`를 따른다.

- 우선 검토 16,912표현(N5→N1), 이후 후순위 12,323표현(N5→N1). 총 29,235개의 출현 위치를 gloss/skip/review로 각각 한 번 판단한다. 같은 문장이 여러 배치에 있어도 대상 위치는 겹치지 않는다. 사전 미연결 7,509개는 별도 boundary-review.json이며 이 캠페인에서는 번역하지 않는다.
- 결과는 단일 작업 브랜치 `work/context-campaign-v1`의 `data/context-results/<file>`에 저장한다. 첫 배치는 이미 존재하는 `work/context-n5-001`의 결과를 재사용한다. main 또는 입력 브랜치에 커밋하지 않는다.
- 결과 브랜치의 main 대상 Draft PR을 하나만 유지한다. PR의 GitHub Actions 'Urara context campaign progress'는 고정 입력/원문을 기준으로 모든 제출 파일의 형식, 대상 위치, 누락, 중복, checksum을 검사한다. 실행 로그의 CAMPAIGN_STATUS에서 next, invalid, completedBatches, totals, byTier, byLevel을 확인한다.
- next에 해당하는 배치를 이어서 작성한다. 파일이 저장되고 검증이 통과하면 다음 배치를 진행하며 사용자에게 매번 승인을 요청하지 않는다. 여러 배치를 처리해도 각 결과 파일은 별도 체크포인트로 저장한다. 실패 파일만 수정하고 이미 유효한 파일을 덮어쓰지 않는다. 다음 실행에서 PR 결과와 manifest를 먼저 확인하고 재개한다.
- 검증 실패, 접근 제한, 불확실한 표현은 각각 오류 파일 수정/상태 보고/review로 처리한다. 형식 검사를 통과했다고 언어학적 검수가 끝난 것은 아니다. 모든 결과는 AI 초안이다. 새 단어, 원문, 분리 데이터, 앱, 평가 데이터는 수정하지 않는다.
- 우선 검토 완료 시 요약 보고 후 후순위도 이어서 처리한다. 일정 간격(예: 10개 배치 또는 한 급수 완료)으로 진척도와 오류를 보고하되 응답을 기다리지 않는다. 전체 complete=true이면 결과 수, skip/review 수, 미해결 오류를 보고한다. 별도 개발 검수 전에는 PR 병합 금지.
- 실행 환경이 중단되면 기존 결과 파일을 보존한다. 도구 접근/실행 한계로 다음 배치를 시작할 수 없는 경우 중단 사유와 next를 정확히 기록한다. 이 저장소 체계는 Dot 자체의 연속 실행을 보장하지 않는다.

로컬 개발자 검증: 입력 브랜치를 checkout한 디렉터리에서 `node scripts/example-context-campaign.cjs status data/context-campaign /절대경로/결과저장소/data/context-results`. 완료 판정은 유효한 파일의 모든 대상이 결정되었음을 의미하며, 앱 반영 여부와는 무관하다. 입력은 고정되어 있으므로 이후 main의 원문·분리 결과가 바뀌면 반영 단계에서 현재 데이터와 다시 검증한다.
