# 크리에이터 도구 모음 Creator Snap Tools

**바로 써 보기 / Try it now: https://k1772006519.github.io/creator-snap-tools/**

오프라인으로 동작하는 단일 HTML 크리에이터 도구 10개 모음입니다. 대표 도구 풀팩뚝딱은 주제 하나로 제목부터 해시태그까지 한 번에 만듭니다. 시리 단축어·빅스비 단축 명령으로 말 한마디에 도구를 열 수도 있습니다. 각 폴더의 `index.html`을 브라우저에서 열면 바로 사용할 수 있습니다. 인터넷 연결, 서버, API 키가 필요 없습니다.

Ten offline single-file HTML tools for creators. The featured FullPackSnap turns one topic into everything from titles to hashtags. You can also open them by voice with Siri Shortcuts and Bixby quick commands. Open any folder's `index.html` in a browser. No internet, server, or API key needed.

## 도구 목록 / Tools

| 폴더 Folder | 도구 Tool | 분야 Category | 하는 일 What it does |
|---|---|---|---|
| `full-pack` | 풀팩뚝딱 FullPackSnap (대표 Featured) | 영상 Video | 주제 하나 → 제목·썸네일 문구·대본 구조·설명란·해시태그 / One topic to a full pack |
| `upload-pack` | 업로드팩뚝딱 UploadPackSnap | 영상 Video | 제목·설명란·해시태그·고정댓글 업로드 준비 / Upload-ready title, description, hashtags, pinned comment |
| `hook-snap` | 후킹뚝딱 HookSnap | 영상 Video | 첫 3초 후킹 문구 후보 / First-three-seconds hook lines |
| `caption-snap` | 자막뚝딱 CaptionSnap | 영상 Video | 대본 → SRT·VTT 자막 / Script to SRT/VTT |
| `shorts-planner` | 유튜브 링크 숏츠 양산기 Shorts Planner | 영상 Video | 링크·반응 타임스탬프 → 구간 계획 / Segment plan |
| `thumbnail-snap` | 썸네일뚝딱 ThumbnailSnap | 영상 Video | 썸네일 문구 후보 / Thumbnail phrases |
| `script-snap` | 대본뚝딱 ScriptSnap | 영상 Video | 구간별 대본 구조 / Timed script structure |
| `comment-snap` | 댓글뚝딱 CommentSnap | 영상·SNS Video/SNS | 댓글 답글 후보 / Reply ideas |
| `hashtag-snap` | 해시태그뚝딱 HashtagSnap | 영상·SNS Video/SNS | 해시태그 세트 / Hashtag sets |
| `summary-snap` | 요약뚝딱 SummarySnap | 영상·글쓰기 Video/Writing | 원문 요약·챕터 / Summary and chapters |

지금은 영상 분야 중심이며 SNS·글쓰기 분야 도구도 있고, 앞으로 업무 등 다른 분야로 넓혀 갑니다.

Video is the main category today, with SNS and writing tools already included; more categories such as work are on the way.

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

## 단축어 갤러리 / Shortcut gallery

말 한마디로 도구 열기 — 시리 단축어와 빅스비 단축 명령으로 도구를 열 수 있습니다. 주소 뒤에 `?필드=값`을 붙이면 입력란이 채워지고 결과가 자동으로 나옵니다.

Open a tool with one phrase — connect Siri Shortcuts or Bixby quick commands. Add `?field=value` to a tool URL and the inputs are filled in and the result runs automatically.

예 / Example: `full-pack/?topic=제주 카페 투어&keywords=노을, 바다&platform=youtube&language=ko&duration=60`

| 도구 Tool | 파라미터 Parameters |
|---|---|
| 풀팩뚝딱 FullPackSnap | `topic`, `keywords`, `platform`, `language`, `duration` |
| 업로드팩뚝딱 UploadPackSnap | `topic`, `keywords`, `platform`, `language` |
| 후킹뚝딱 HookSnap | `topic`, `keywords`, `platform`, `language`, `count` |
| 자막뚝딱 CaptionSnap | `script`, `duration`, `maxChars` |
| 숏츠 양산기 Shorts Planner | `url`, `topic`, `duration`, `segment`, `count`, `signals` |
| 썸네일뚝딱 ThumbnailSnap | `topic`, `keywords`, `count`, `language` (`ko`/`en`/`both`) |
| 대본뚝딱 ScriptSnap | `topic`, `keywords`, `duration`, `language` (`ko`/`en`/`both`) |
| 댓글뚝딱 CommentSnap | `comment`, `purpose` (`thanks`/`question`/`calm`), `count`, `language` (`ko`/`en`/`both`) |
| 해시태그뚝딱 HashtagSnap | `topic`, `keywords`, `platform` (`youtube`/`instagram`/`tiktok`), `count`, `language` (`ko`/`en`) |
| 요약뚝딱 SummarySnap | `text`, `points`, `chapters` (`1`/`0`) |

시리 단축어: 단축어 앱에서 "입력 요청" → "URL 열기"에 링크를 넣고 입력값 부분만 단축어 변수로 교체 → 시리에게 말할 이름 정하기. 예: "시리야, 해시태그 만들어 줘"

Siri Shortcut: in the Shortcuts app, add "Ask for Input", then "Open URL" with your link, replacing just the input value with the shortcut variable, then name it with the phrase you will say. E.g. "Hey Siri, make hashtags"

빅스비 단축 명령: 빅스비 설정 → 단축 명령 → 새 명령 추가 → 링크 열기 동작 등록 → 명령 문구 저장. 예: "하이 빅스비, 해시태그 열어 줘". 갤럭시 제미나이도 같은 링크를 열 수 있습니다.

Bixby quick command: Bixby settings → Quick commands → add a command → set the action to open your link → save your phrase. E.g. "Hi Bixby, open hashtags". Gemini on Galaxy can open the same link too.

체험 페이지의 "단축어 갤러리" 섹션에서 대표 레시피 6개(풀팩·업로드팩·후킹·해시태그·자막·요약)의 연결 링크를 복사하거나, 링크 빌더로 직접 만들 수 있습니다. 만든 단축어를 공유해 주시면 갤러리에 올려 드립니다.

Copy a connect link from the six featured recipes (FullPack, UploadPack, Hook, Hashtag, Caption, Summary) in the "Shortcut gallery" section of the demo page, or build your own with the link builder. Share a shortcut you made and we will feature it in the gallery.
