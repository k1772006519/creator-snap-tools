# 후킹뚝딱 HookSnap

유형별 첫 3초 후킹 후보, 추천 후킹, 말하는 순서·화면 자막을 만듭니다.

Makes first-3-seconds hook ideas by type, a recommended hook, and a speaking order with on-screen captions.

## 사용법 / How to use

1. 영상 주제를 한 줄로 적으세요.
2. 키워드와 플랫폼, 언어를 고르세요.
3. 후킹 개수를 정하고 만들기를 누르세요. 비우면 9개로 만듭니다.

예시: 주제 “자취생 냉장고 정리” → 질문형·호기심형 등 유형별 후킹 후보

주의: 후킹은 약속입니다. 영상 안에서 실제로 보여주는 내용과 맞춰 고르세요.

### 결과 활용법

- 추천 후킹을 첫 장면에 말하고 짝 자막을 화면에 띄우세요. "추천 후킹 복사" 버튼을 쓰면 추천 후킹만 복사됩니다.
- 말하는 순서대로 촬영하면 후킹에서 마무리 질문까지 이어집니다.
- 다른 유형 후보는 다음 영상 후킹으로 아껴 두세요.

### 다른 AI와 함께 쓰기

- 후킹 후보를 복사해 다른 AI에 붙여 넣으세요.
- 프롬프트 예시: “이 후킹 후보를 내 말투로 바꾸고 가장 강한 하나를 골라 줘.”

1. Write your video topic in one line.
2. Add keywords and pick the platform and language.
3. Set how many hooks and press Generate. Leave it empty for 9.

Example: Topic “Fridge reset” → hook ideas by type, such as question and curiosity

Note: A hook is a promise. Pick one your video actually delivers on.

### Using the result

- Say the recommended hook over the first shot with its caption on screen. The "Copy recommended hook" button copies just that hook.
- Film in the speaking order to flow from hook to closing question.
- Save the other types for your next video.

### Use with another AI

- Copy the hook ideas into another AI.
- Prompt example: “Rewrite these hooks in my voice and pick the strongest one.”

`index.html`을 브라우저에서 열면 바로 사용할 수 있습니다. 인터넷 연결과 API 키가 필요 없습니다. 결과는 복사 버튼이나 .txt 다운로드로 가져가세요.

Open `index.html` in a browser. No internet or API key needed. Copy the result or download it as .txt.

단축어 링크: 주소 뒤에 `?topic=...&platform=youtube&language=ko&count=9`처럼 필드 값을 붙이면 자동으로 채워지고 실행됩니다. 값은 URL 인코딩하세요.

Shortcut link: append field values like `?topic=...&platform=youtube&language=ko&count=9` and the page fills them in and runs. URL-encode the values.

## 한계 / Limits

Muse 공간 버전은 AI 액션 기반이지만 이 GitHub 버전은 브라우저 안 규칙 기반입니다. AI가 아니며, 입력은 외부로 전송되지 않습니다. 개인정보·URL·HTML 태그는 생성 전에 제거합니다. 없는 숫자나 사건은 만들지 않으며, 입력에 있는 숫자만 유지합니다.

The Muse Space version uses AI actions; this GitHub version is rule-based in your browser. It is not AI and sends nothing out. Personal info, URLs, and HTML tags are stripped before generation. It invents no numbers or events; only numbers from your input are kept.
