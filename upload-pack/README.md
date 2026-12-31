# 업로드팩뚝딱 UploadPack

업로드 직전 필요한 글자 수 표시 제목 후보, 설명란 초안, 해시태그, 고정댓글 후보, 썸네일 문구를 한 번에 만듭니다.

Makes title ideas with character counts, a description draft, hashtags, pinned comment ideas, and thumbnail phrases for upload time.

## 사용법 / How to use

1. 영상 주제를 한 줄로 적으세요.
2. 키워드와 플랫폼, 언어를 고르세요.
3. 만들기를 누르고 항목별 복사 버튼으로 가져가세요.

예시: 주제 “제주 카페 투어” → 글자 수가 표시된 제목 후보와 설명란 초안

주의: 설명란의 대괄호 부분은 장소·날짜처럼 직접 채워야 하는 자리입니다.

### 결과 활용법

- 제목 후보는 글자 수를 보고 골라 제목란에 붙이세요. "제목만 복사" 버튼을 쓰면 제목만 복사됩니다.
- 설명란 초안의 대괄호를 채운 뒤 해시태그를 아래에 붙이세요.
- 인스타그램과 틱톡은 제목 후보를 캡션 첫 줄로 쓰면 됩니다.

### 다른 AI와 함께 쓰기

- 업로드팩을 복사해 다른 AI에 붙여 넣으세요.
- 프롬프트 예시: “이 제목 후보 중 클릭될 만한 하나를 골라 이유를 알려 줘.”

1. Write your video topic in one line.
2. Add keywords and pick the platform and language.
3. Press Generate and take each part with its copy button.

Example: Topic “Jeju cafe tour” → title ideas with character counts and a description draft

Note: The bracketed part of the description is yours to fill in, such as place and date.

### Using the result

- Check the character counts, pick a title, and paste it into the title field. The "Copy titles only" button copies just the titles.
- Fill in the bracketed part, then paste the hashtags underneath.
- On Instagram and TikTok, use a title idea as the first caption line.

### Use with another AI

- Copy the upload pack into another AI.
- Prompt example: “Pick the most clickable of these titles and say why.”

`index.html`을 브라우저에서 열면 바로 사용할 수 있습니다. 인터넷 연결과 API 키가 필요 없습니다. 결과는 복사 버튼이나 .txt 다운로드로 가져가세요.

Open `index.html` in a browser. No internet or API key needed. Copy the result or download it as .txt.

단축어 링크: 주소 뒤에 `?topic=...&platform=instagram&language=ko`처럼 필드 값을 붙이면 자동으로 채워지고 실행됩니다. 값은 URL 인코딩하세요.

Shortcut link: append field values like `?topic=...&platform=instagram&language=ko` and the page fills them in and runs. URL-encode the values.

## 한계 / Limits

Muse 공간 버전은 AI 액션 기반이지만 이 GitHub 버전은 브라우저 안 규칙 기반입니다. AI가 아니며, 입력은 외부로 전송되지 않습니다. 개인정보·URL·HTML 태그는 생성 전에 제거합니다. 없는 숫자나 사건은 만들지 않으며, 입력에 있는 숫자만 유지합니다.

The Muse Space version uses AI actions; this GitHub version is rule-based in your browser. It is not AI and sends nothing out. Personal info, URLs, and HTML tags are stripped before generation. It invents no numbers or events; only numbers from your input are kept.
