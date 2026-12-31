# 자막뚝딱 CaptionSnap

대본과 전체 길이를 넣으면 문장 길이 비율로 시간을 나눠 SRT와 VTT를 만듭니다. 실제 음성 타이밍과 다를 수 있어 편집 프로그램에서 확인하세요. Whisper 음성 인식은 오프라인 단일 파일 조건 때문에 포함하지 않았습니다.

Paste a script and duration to get SRT/VTT timed proportionally to sentence length. Check timing in your editor. Speech recognition is not included.

## 사용법 / How to use

1. 대본 전체를 그대로 붙여 넣으세요.
2. 영상 전체 길이와 한 줄 글자 수를 정하세요.
3. 만들기를 누르면 SRT와 VTT 자막이 나옵니다.

예시: “안녕하세요. 오늘은 제주를 봅니다!”와 30초 → 문장마다 시간 구간이 붙은 자막

주의: 음성을 듣고 받아쓰지 않습니다. 시간은 문장 길이 비율로 나누니 편집 프로그램에서 확인하세요.

### 결과 활용법

- SRT 부분만 복사해 파일 이름을 .srt로 저장하세요. ‘SRT만 복사’·‘VTT만 복사’ 버튼으로 필요한 형식만 바로 복사할 수 있고, ‘예시 채우기’·‘지우기’ 버튼과 결과 글자 수·줄 수 표시가 있습니다.
- 유튜브 스튜디오 자막 업로드나 편집 프로그램 자막 트랙에 넣으세요.
- VTT는 웹 플레이어용입니다. 둘 중 필요한 하나만 쓰면 됩니다.

### 다른 AI와 함께 쓰기

- 결과를 복사해 ChatGPT·제미나이·클로드에 붙여 넣으세요.
- 프롬프트 예시: “이 자막을 자연스럽게 다듬어 줘. 시간 구간은 그대로 둬.”

1. Paste your full script as spoken.
2. Set the total video length and characters per line.
3. Press Generate to get SRT and VTT captions.

Example: “Hello. Today we see Jeju!” plus 30 sec → captions with a time range per sentence

Note: It does not transcribe audio. Timing is split by sentence length, so check it in your editor.

### Using the result

- Copy only the SRT part and save it with a .srt file name. Use the Copy SRT only / Copy VTT only buttons, Fill example, Clear, and the result character/line count.
- Upload it in YouTube Studio captions or your editor's caption track.
- VTT is for web players. Use whichever one you need.

### Use with another AI

- Copy the result into ChatGPT, Gemini, or Claude.
- Prompt example: “Polish these captions naturally. Keep the time ranges as they are.”

`index.html`을 브라우저에서 열면 바로 사용할 수 있습니다. 인터넷 연결과 API 키가 필요 없습니다. 결과는 복사 버튼이나 .txt 다운로드로 가져가세요.

Open `index.html` in a browser. No internet or API key needed. Copy the result or download it as .txt.

## 한계 / Limits

Muse 공간 버전은 AI 액션 기반이지만 이 GitHub 버전은 브라우저 안 규칙 기반입니다. AI가 아니며, 입력은 외부로 전송되지 않습니다. 개인정보·URL·HTML 태그는 생성 전에 제거합니다.

The Muse Space version uses AI actions; this GitHub version is rule-based in your browser. It is not AI and sends nothing out. Personal info, URLs, and HTML tags are stripped before generation.
