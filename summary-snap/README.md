# 요약뚝딱 SummarySnap

자주 등장하는 단어가 많은 문장을 골라 요약합니다. 추출 요약이라 원문에 없는 내용은 만들지 않으며, 챕터는 원문 타임스탬프만 사용합니다.

Extractive summary: picks sentences with frequent terms, invents nothing, and uses only source timestamps for chapters.

## 사용법 / How to use

1. 대본이나 자막 원문을 붙여 넣으세요. 타임스탬프가 있으면 그대로 두세요.
2. 핵심 포인트 수와 챕터 포함 여부를 정하세요.
3. 만들기를 누르면 한 줄 요약·요약·핵심 포인트가 나옵니다.

예시: “00:00 시작 … 01:30 노을 …” 원문 → 요약과 00:00·01:30 챕터

주의: 원문 문장을 골라 요약합니다. 원문에 없는 내용은 만들지 않고, 챕터는 원문 타임스탬프만 씁니다.

### 결과 활용법

- 요약은 설명란 맨 위에, 챕터는 설명란 아래에 붙이세요.
- 한 줄 요약은 고정댓글이나 커뮤니티 글 첫 줄로 쓰세요. "한 줄 요약만 복사" 버튼으로 따로 복사할 수 있습니다.
- 챕터 시간은 원본과 맞는지 한 번 확인하세요.

### 다른 AI와 함께 쓰기

- 요약 결과를 복사해 다른 AI에 붙여 넣으세요.
- 프롬프트 예시: “이 요약을 커뮤니티 글 말투로 바꿔 줘.”

1. Paste your script or captions, keeping any timestamps.
2. Set key points and whether to include chapters.
3. Press Generate for a one-line summary, summary, and key points.

Example: Source with “00:00 Start … 01:30 Sunset …” → summary plus 00:00 and 01:30 chapters

Note: It picks sentences from your source, invents nothing, and chapters use only source timestamps.

### Using the result

- Put the summary at the top of the description and chapters below it.
- Use the one-line summary as a pinned comment or community post opener. The "Copy one-line summary" button copies just that line.
- Check chapter times against the video once.

### Use with another AI

- Copy the summary into another AI.
- Prompt example: “Rewrite this summary as a friendly community post.”

`index.html`을 브라우저에서 열면 바로 사용할 수 있습니다. 인터넷 연결과 API 키가 필요 없습니다. 결과는 복사 버튼이나 .txt 다운로드로 가져가세요.

Open `index.html` in a browser. No internet or API key needed. Copy the result or download it as .txt.

## 한계 / Limits

Muse 공간 버전은 AI 액션 기반이지만 이 GitHub 버전은 브라우저 안 규칙 기반입니다. AI가 아니며, 입력은 외부로 전송되지 않습니다. 개인정보·URL·HTML 태그는 생성 전에 제거합니다.

The Muse Space version uses AI actions; this GitHub version is rule-based in your browser. It is not AI and sends nothing out. Personal info, URLs, and HTML tags are stripped before generation.
