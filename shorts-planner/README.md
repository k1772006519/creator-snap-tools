# 유튜브 링크 숏츠 양산기 Shorts Planner

유튜브 링크 형식을 검증하고, 반응 타임스탬프가 몰린 구간을 우선해 겹치지 않는 구간 계획을 만듭니다. 영상을 내려받거나 자르지는 않으므로 편집은 직접 하셔야 합니다.

Validates a YouTube link and plans non-overlapping segments, prioritizing reaction timestamps. It does not download or cut video.

## 사용법 / How to use

1. 원본 유튜브 링크를 붙여 넣으세요.
2. 원본 길이, 숏츠 구간 길이와 개수를 정하세요.
3. 댓글에서 본 반응 타임스탬프를 넣고 만들기를 누르세요.

예시: 10분 영상 + 반응 1:20, 3분 5초 → 반응 구간을 우선한 30초 구간 5개 계획

주의: 구간 계획만 만듭니다. 영상 다운로드·자르기·편집은 하지 않습니다.

### 결과 활용법

- 계획의 구간 시간대로 원본을 잘라 편집하세요. "구간 시간만 복사" 버튼으로 시간 목록만 복사할 수 있습니다.
- 제목 후보와 자막 첫 줄은 숏츠 제목과 첫 화면 자막으로 쓰세요.
- 자르기 전에 원본 구간을 직접 확인하세요.

### 다른 AI와 함께 쓰기

- 구간 계획을 복사해 다른 AI에 붙여 넣으세요.
- 프롬프트 예시: “이 구간 계획으로 제목과 고정댓글을 만들어 줘.”

1. Paste the original YouTube link.
2. Set the original length, segment length, and count.
3. Add reaction timestamps from comments, then press Generate.

Example: 10-min video plus reactions at 1:20 and 3:05 → five 30-sec segment plans, reactions first

Note: This only plans segments. It does not download, cut, or edit video.

### Using the result

- Cut the original video at the planned segment times. The "Copy segment times" button copies just the time list.
- Use the title idea and first caption line for the Short.
- Watch each segment before cutting.

### Use with another AI

- Copy the segment plan into another AI.
- Prompt example: “Make a title and pinned comment from this segment plan.”

`index.html`을 브라우저에서 열면 바로 사용할 수 있습니다. 인터넷 연결과 API 키가 필요 없습니다. 결과는 복사 버튼이나 .txt 다운로드로 가져가세요.

Open `index.html` in a browser. No internet or API key needed. Copy the result or download it as .txt.

## 한계 / Limits

Muse 공간 버전은 AI 액션 기반이지만 이 GitHub 버전은 브라우저 안 규칙 기반입니다. AI가 아니며, 입력은 외부로 전송되지 않습니다. 개인정보·URL·HTML 태그는 생성 전에 제거합니다.

The Muse Space version uses AI actions; this GitHub version is rule-based in your browser. It is not AI and sends nothing out. Personal info, URLs, and HTML tags are stripped before generation.
