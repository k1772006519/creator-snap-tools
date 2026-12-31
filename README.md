# 크리에이터 도구 모음 Creator Snap Tools

**바로 써 보기 / Try it now: https://k1772006519.github.io/creator-snap-tools/**

오프라인으로 동작하는 단일 HTML 크리에이터 도구 모음입니다. 각 폴더의 `index.html`을 브라우저에서 열면 바로 사용할 수 있습니다. 인터넷 연결, 서버, API 키가 필요 없습니다.

Offline single-file HTML tools for creators. Open any folder's `index.html` in a browser. No internet, server, or API key needed.

## 도구 목록 / Tools

| 폴더 Folder | 도구 Tool | 하는 일 What it does |
|---|---|---|
| `caption-snap` | 자막뚝딱 CaptionSnap | 대본 → SRT·VTT 자막 / Script to SRT/VTT |
| `shorts-planner` | 유튜브 링크 숏츠 양산기 Shorts Planner | 링크·반응 타임스탬프 → 구간 계획 / Segment plan |
| `thumbnail-snap` | 썸네일뚝딱 ThumbnailSnap | 썸네일 문구 후보 / Thumbnail phrases |
| `script-snap` | 대본뚝딱 ScriptSnap | 구간별 대본 구조 / Timed script structure |
| `comment-snap` | 댓글뚝딱 CommentSnap | 댓글 답글 후보 / Reply ideas |
| `hashtag-snap` | 해시태그뚝딱 HashtagSnap | 해시태그 세트 / Hashtag sets |
| `summary-snap` | 요약뚝딱 SummarySnap | 원문 요약·챕터 / Summary and chapters |

## 정직한 차이 / Honest difference

Muse 공간 버전은 AI 액션 기반이지만, 이 GitHub 버전은 브라우저 안에서 규칙 기반으로 동작합니다. AI인 척하지 않습니다. 입력은 브라우저 밖으로 전송되지 않으며, 이메일·전화번호·URL·HTML 태그는 생성 전에 제거합니다.

The Muse Space versions use AI actions; these GitHub versions are rule-based in your browser. They do not pretend to be AI. Input never leaves the browser, and emails, phone numbers, URLs, and HTML tags are stripped before generation.

## 검증 / Verification

Node.js가 있으면 아래 명령으로 핵심 로직 테스트를 실행할 수 있습니다. 정상 입력, 빈 입력, 경계값, 개인정보가 섞인 입력, 한국어·영어 입력을 검사합니다.

```bash
node tests/run-tests.mjs
```

실제 브라우저 클립보드 권한과 파일 다운로드 동작은 브라우저마다 다를 수 있습니다. 복사 실패 시 결과를 직접 선택해 복사할 수 있게 안내합니다.

Clipboard permission and download behavior vary by browser. If copy is blocked, the tool tells you to select the result manually.
