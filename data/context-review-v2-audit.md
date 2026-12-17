# 2차 문맥 검수 통합 전 감사

97개 결과를 별도 브랜치에 모아 기존 canonical validator와 추가 전수 검사로 검증한다. main과 원래 PR은 변경하지 않는다.

원본: PR #26 head 3cc077975ba599b8d6bec070da86c0b60597006c; 008은 #24 head 67e55f123a75983d6750089b8dab68233e5b1d11, 009는 #25 head b649ebc909b868dc20fb46cd5a6f9bee22e47cb3에서 그대로 복사했다.

실행: node scripts/example-context-review-audit.cjs data/context-review-results /tmp/context-audit/report.json

기존 검증기로 배치 digest, 원문, 보호 평가 표본, 위치, 스키마를 확인하고, 전체 3,405 위치의 누락/중복 및 원문 substring을 추가 확인한다. 결과를 glossFlagged / glossUnflagged / skipFlagged / skipUnflagged / boundary / defer로 분리한다. 입력 파일 SHA256과 판단 및 원문을 보고서에 기록한다.

의심 신호: 주변 한자 유입, 표면형과 기본형 한자 불일치, 짧은 토큰에 긴 기본형, 읽기 첫 글자 차이, 후보 읽기 차이, 원문과 인용 불일치, 한국어 후보 없는 skip. 정상 활용 및 표기 변형도 포함될 수 있으므로 확정 오류 수가 아니다. 신호가 없는 데이터도 독립 의미 검수 대상이다. boundary/defer 자동 반영 금지. 이 브랜치에서는 앱 통합/배포하지 않는다.

CI의 context-review-v2-audit artifact에서 전체 보고서를 확인한다.
