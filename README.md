# Urara v0.3.1

개인용 한국어 일본어 학습 앱. 프레임워크나 외부 서버 없이 실행 가능한 PWA 소스입니다.

## 실행 및 설치

1. ZIP 압축 해제 후 `docs/index.html`을 브라우저에서 열면 기본 기능을 체험할 수 있습니다. 파일 직접 열기는 PWA 설치/서비스워커를 지원하지 않으며 저장도 브라우저에 따라 다릅니다.
2. PC에서 Python 3이 있다면 프로젝트 폴더에서 `python -m http.server 8080 --directory docs` 실행 후 http://localhost:8080 접속. 오프라인 캐시는 최초 로딩 후 생성됩니다.
3. 스마트폰 설치: `docs` 폴더의 내용을 HTTPS 정적 호스팅(예: GitHub Pages)에 배포하고 갤럭시 Chrome에서 주소를 엽니다. 메뉴 → 홈 화면에 추가 또는 앱 설치. 최초 접속과 캐시 설치 후 오프라인 학습 가능. 일반 LAN HTTP 주소는 서비스워커를 지원하지 않습니다.
4. 설정에서 JSON 백업을 정기적으로 내보내세요. 브라우저 데이터 삭제나 앱 삭제 시 기록이 사라질 수 있습니다.

## 기능

- 한국어 기본 802개 자체 작성 학습용 단어. 영어 보충 7123개는 설정에서 선택적으로 포함. 급수는 비공식 추정입니다.
- 한자 뜻, 한자 발음, 히라가나 뜻, 소리 뜻, 객관식의 유형별 기록.
- 후리가나 토글, 일본어 TTS (브라우저/OS 일본어 음성 필요; 오프라인 보장 없음).
- 단순 간격 반복: 모름 10분, 애매함 최소 0.5일/기존 간격 1.2배, 앎 최소 1일/2.5배, 최대 365일. FSRS는 미구현.
- 일일 목표, 최근 7일 통계, 검색 및 50개 단위 페이지, TSV 단어 추가, JSON 백업/복원.
- 예문, 한자 획순, 문법·독해·청해 모의고사 미구현.

## APK 전환 준비

Capacitor 8용 설정 파일을 포함했습니다. Android SDK/JDK/Android Studio 및 호환 Node.js 환경을 준비합니다. 공식 환경 안내: https://capacitorjs.com/docs/getting-started/environment-setup

프로젝트 루트에서:

```sh
npm install
npx cap add android
npx cap sync android
npx cap open android
```

Android Studio에서 debug APK 빌드 또는 서명된 APK 생성. 소스 변경 후 `npx cap sync android`로 반영합니다. 이 저장소에는 Android 네이티브 프로젝트/빌드된 APK가 없으며 Android에서 실제 테스트하지 않았습니다. 앱 아이콘 및 네이티브 TTS/파일 저장은 APK 단계에서 별도 점검해야 합니다. PWA 학습 기록은 APK로 자동 동기화되지 않으므로 JSON 백업/복원 방식으로 이전합니다(네이티브 WebView 파일 선택/다운로드 구현 점검 필요).

## 파일

- `docs/index.html`, `style.css`, `app.js`: UI 및 학습 로직
- `docs/words.js`: 어휘 데이터
- `docs/manifest.webmanifest`, `sw.js`, 아이콘: PWA 설치 및 캐시
- `capacitor.config.json`, `package.json`: APK 전환용 설정
- `sample-words.tsv`: 추가 단어 파일 예시

데이터 확장 시 공개 자료의 라이선스 및 정확성을 검토해야 합니다. 기존 상용 앱의 콘텐츠는 사용하지 않았습니다.

## Urara 변경 사항
- 벚꽃 테마, 연속 학습, XP 및 트레이너 레벨, 취약 단어 필터. XP는 응답당 10점, 200점마다 레벨 상승. 시험 실력 점수가 아닙니다. 취약 필터는 한 유형이라도 복습 간격이 1일 미만인 단어입니다.
- 기존 Kotoba JSON 백업 호환. 같은 출처의 이전 저장 키도 읽습니다.
- 기존 HTML/CSS/JS 유지. React/TypeScript와 FSRS는 미적용. 공식 캐릭터 이미지/음성 없음.

## GitHub Pages
Settings → Pages → Deploy from a branch → main /docs → Save. 예상 주소: https://l-ikea.github.io/urara/ (활성화 후 확인).

## v0.3 어휘 확충
- 기존 160개 단어의 ID 및 학습 기록 저장 형식을 유지하고 N1을 추가했습니다.
- 한국어 뜻과 읽기는 자체 작성된 학습용 초안이며 전문 사전 대조 검수는 미완료입니다. 상용 앱 데이터는 복제하지 않았습니다.
- 동일 급수·표기 중복, 필수 필드, 신규 읽기 문자, 기존 ID 보존을 검사했습니다.
- N5~N1 전체 시험 대비 목록, 예문, 품사, FSRS는 아직 미완성입니다.

## v0.3.1 공개 데이터 통합
- 한국어 자체 작성 242개 추가. 기존 560개 ID와 한국어 뜻 보존.
- OpenJLPT의 표기·읽기 정확 일치 686개에 품사 및 참고 급수 메타데이터 추가. 뜻 검수 완료를 의미하지 않습니다.
- 영어 보충 어휘 7123개는 기본 비활성화. 동일 표기·읽기 중복 제외. 영어 객관식 보기와 한국어 보기를 혼합하지 않습니다.
- 데이터 출처 및 라이선스: docs/data-sources.html 및 DATA-NOTICE.md. 파생 공개 데이터 CC BY-SA 4.0. 예문은 가져오지 않았습니다.
- 고정 업스트림 커밋: 0d1d3410bec90bd4098a7c72de820543cb4f707c
- 한국어 뜻 전문 검수 및 전체 번역 미완료.
