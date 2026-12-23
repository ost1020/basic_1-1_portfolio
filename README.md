# 🙋 오승택 | Portfolio

> 순수 HTML · CSS · JavaScript로 처음부터 만든 반응형 자기소개 웹사이트
> Codyssey AI/SW 기초 — 웹 기초와 프론트엔드 미션

- **배포 URL:** https://ost1020.github.io/basic_1-1_portfolio/
- **저장소:** https://github.com/ost1020/basic_1-1_portfolio

---

## 📸 스크린샷

| 데스크톱 | 모바일 | 다크 모드 |
| :---: | :---: | :---: |
| ![데스크톱 화면](docs/screenshots/desktop.png) | ![모바일 화면](docs/screenshots/mobile.png) | ![다크 모드 화면](docs/screenshots/dark.png) |

---

## 🛠️ 사용 기술

| 구분 | 내용 |
| :--- | :--- |
| 마크업 | HTML5 시맨틱 태그 (`header`, `nav`, `main`, `section`, `article`, `footer`), ARIA 속성 |
| 스타일 | CSS3 (CSS 변수, Flexbox, Grid, 미디어 쿼리, transition, keyframes) |
| 스크립트 | Vanilla JavaScript (ES6+ 모듈, `fetch`, `async/await`, Intersection Observer) |
| 외부 API | GitHub REST API (`/users/ost1020/repos`), Formspree (문의 메일 전송) |
| 배포 | GitHub Pages |
| 외부 리소스 | Google Fonts (Noto Sans KR) — 그 외 라이브러리·프레임워크 미사용 |

---

## ✨ 주요 기능

- **반응형 레이아웃:** 모바일 퍼스트, 브레이크포인트 768px(태블릿) / 1024px(데스크톱)
- **햄버거 메뉴:** 모바일에서 토글, ESC 키와 링크 클릭 시 자동 닫힘
- **부드러운 스크롤:** 앵커 링크 이벤트 위임 + `scrollIntoView`, 고정 헤더 높이만큼 `scroll-padding-top` 보정
- **스크롤 기반 UI:** 네비게이션 배경 변경, 스크롤 탑 버튼
- **다크 모드:** 토글 + localStorage 저장(새로고침 후 유지) + 시스템 설정 감지
- **스크롤 애니메이션:** Intersection Observer 기반 페이드인
- **폼 유효성 검사:** 필수값·이메일 형식·최소 길이 검증, 필드 옆 에러 메시지
- **문의 메일 실제 전송:** Formspree 연동, 전송 중 버튼 비활성화, 실패 시 입력값 유지, 허니팟 스팸 방지
- **GitHub API 연동:** 로딩 / 성공 / 빈 상태 / 에러(재시도) UI, 언어별 필터
- **타이핑 효과:** Hero 이름이 한 글자씩 등장 (코드 포인트 단위 분할)
- **접근성:** `aria-expanded`, `aria-invalid`, `aria-live`, `prefers-reduced-motion` 대응

### 보너스 과제

- [x] 프로젝트 언어별 필터링 (`Array.filter`)
- [x] 타이핑 효과 (`prefers-reduced-motion` 사용자는 건너뜀)
- [x] 폼 실제 전송 (Formspree, 허니팟 스팸 방지)
- [x] 시스템 다크 모드 감지 (`prefers-color-scheme`)

---

## 📏 기준값 (요구사항 명시 항목)

| 항목 | 값 | 위치 |
| :--- | :--- | :--- |
| 네비게이션 배경 변경 | 스크롤 **60px** 이상 | `js/config.js` → `NAV_SCROLL_THRESHOLD` |
| 스크롤 탑 버튼 노출 | 스크롤 **300px** 이상 | `js/config.js` → `SCROLL_TOP_THRESHOLD` |
| Intersection Observer 임계값 | **0.2** (요소의 20%가 보일 때) | `js/config.js` → `REVEAL_THRESHOLD` |
| API 요청 타임아웃 | 8초 | `js/config.js` → `REQUEST_TIMEOUT_MS` |
| API 응답 캐시 | 10분 (sessionStorage) | `js/config.js` → `REPOS_CACHE_TTL_MS` |
| 타이핑 속도 | 글자당 150ms | `js/config.js` → `TYPING_SPEED_MS` |

---

## 📁 폴더 구조

```
basic_1-1_portfolio/
├── index.html
├── css/
│   └── style.css            # 디자인 토큰, 레이아웃, 반응형, 다크 테마
├── docs/
│   └── screenshots/         # README용 스크린샷
├── js/
│   ├── theme-init.js        # 첫 페인트 전 테마 적용 (FOUC 방지, 동기 실행)
│   ├── main.js              # 진입점: 모듈 초기화 (모듈별 에러 격리)
│   ├── config.js            # 기준값 상수
│   ├── api/
│   │   ├── github.js        # GitHub API 통신, 에러 분류, 캐시
│   │   └── formspree.js     # 문의 메일 전송, 에러 분류
│   ├── modules/
│   │   ├── theme.js         # 다크 모드
│   │   ├── nav.js           # 햄버거 메뉴, 부드러운 스크롤
│   │   ├── scroll.js        # 네비 배경, 스크롤 탑
│   │   ├── reveal.js        # 스크롤 애니메이션
│   │   ├── form.js          # 폼 유효성 검사, 전송 상태
│   │   ├── projects.js      # 프로젝트 상태 머신, 필터
│   │   └── typing.js        # Hero 타이핑 효과
│   └── utils/
│       ├── storage.js       # localStorage 안전 래퍼
│       ├── motion.js        # 모션 최소화 설정 감지
│       ├── validators.js    # 폼 검증 순수 함수
│       └── escape.js        # HTML 이스케이프 (XSS 방어)
└── images/
    └── profile.jpg
```

**설계 원칙:** 파일 하나가 책임 하나만 갖도록 분리했습니다(SRP). 네트워크 계층(`api/`), 순수 로직(`utils/`), 화면 컨트롤러(`modules/`)가 나뉘어 있어 UI가 바뀌어도 API·검증 코드는 그대로 재사용할 수 있습니다.

---

## 🔄 이벤트 → 상태 → 렌더링 흐름

모든 모듈은 같은 구조를 따릅니다.

```
[이벤트] 리스너 → [상태 변경] set 함수 → [렌더링] render() 한 곳에서만 DOM 반영
```

| # | 이벤트 | 상태 | 렌더링 결과 |
| :---: | :--- | :--- | :--- |
| 1 | 테마 토글 클릭 / OS 테마 변경 | `theme: 'light' \| 'dark'` | `<html data-theme>` 변경 → CSS 변수 전체 교체 |
| 2 | 햄버거 클릭 / ESC / 링크 클릭 | `isMenuOpen: boolean` | 메뉴 표시, X 아이콘, `aria-expanded` |
| 3 | scroll | `scrollY` | 헤더 배경, 스크롤 탑 버튼 노출 |
| 4 | input / focusout / submit | `values`, `errors`, `touched`, `status: idle → submitting → success \| error` | 에러 메시지, 빨간 테두리, 버튼 비활성화, 성공·실패 메시지 |
| 5 | 페이지 로드 / 재시도 클릭 | `status: idle → loading → success \| empty \| error` | 스피너 / 카드 / 빈 메시지 / 에러 + 재시도 버튼 |
| 6 | 필터 버튼 클릭 | `filter: 'all' \| 언어` | 해당 언어 카드만 표시 |

---

## 💡 핵심 개념 Q&A

<details>
<summary><b>Q1. 시맨틱 태그를 왜 쓰고, 어떤 기준으로 구조를 설계했나요?</b></summary>

`div`는 의미가 없는 상자지만, 시맨틱 태그는 브라우저·스크린리더·검색 엔진에게 영역의 역할을 알려 줍니다. 스크린리더 사용자는 `header`, `nav`, `main`, `footer` 같은 랜드마크로 영역 사이를 바로 이동할 수 있습니다.

- 페이지 전체에서 한 번만 등장하는 큰 영역 → `header`, `main`, `footer`
- 제목(`h2`)이 있는 주제 단위 → `section` (+ `aria-labelledby`로 제목과 연결)
- 따로 떼어 내도 의미가 통하는 독립 콘텐츠 → `article` (GitHub 저장소 카드)
</details>

<details>
<summary><b>Q2. Flexbox와 Grid의 차이와 선택 기준은?</b></summary>

- **Flexbox:** 1차원(한 축) 배치. 콘텐츠 크기를 기준으로 공간을 나눕니다. → 네비게이션(로고 ↔ 메뉴 양 끝 정렬), 버튼 그룹, 스킬 태그
- **Grid:** 2차원(행 + 열) 배치. 레이아웃 틀을 먼저 정하고 콘텐츠를 배치합니다. → 프로젝트 카드 목록

`grid-template-columns: repeat(auto-fit, minmax(260px, 1fr))`을 쓰면 브라우저가 컨테이너 폭에 맞춰 열 개수를 스스로 계산하므로, 미디어 쿼리 없이도 1열 → 2열 → 3열로 반응합니다.
</details>

<details>
<summary><b>Q3. querySelector와 addEventListener의 흐름은?</b></summary>

1. `querySelector('#id')`로 DOM 트리에서 요소 노드의 참조를 가져옵니다.
2. `addEventListener('click', handler)`로 해당 노드에 콜백을 등록합니다.
3. 이벤트가 발생하면 브라우저가 이벤트 객체를 만들어 캡처링 → 타깃 → 버블링 순으로 전파하고, 등록된 콜백을 호출합니다.

이 프로젝트는 버블링을 활용한 **이벤트 위임**을 사용합니다. 부모 한 곳에 리스너를 두고 `event.target.closest()`로 실제 클릭 대상을 찾기 때문에, `innerHTML`로 나중에 생성되는 버튼(재시도·필터)도 별도 등록 없이 동작합니다.
</details>

<details>
<summary><b>Q4. 화살표 함수, 구조분해 할당, map/filter가 왜 필요한가요?</b></summary>

- **화살표 함수:** 짧은 콜백을 간결하게 쓰고, 자신만의 `this`를 만들지 않아 바깥 스코프의 `this`를 그대로 씁니다.
- **구조분해 할당:** 객체에서 필요한 값만 꺼내고 이름도 바꿀 수 있습니다. 예: `({ html_url: url, stargazers_count: stars }) => ...`
- **map / filter:** 원본 배열을 바꾸지 않고 새 배열을 반환합니다(불변성). 데이터 변환(API 응답 → 카드 HTML)과 선별(언어 필터)을 선언적으로 표현할 수 있습니다.
</details>

<details>
<summary><b>Q5. fetch와 async/await로 상태를 어떻게 표현했나요?</b></summary>

`status` 문자열 하나로 상태를 관리합니다(`idle → loading → success | empty | error`). boolean 여러 개(`isLoading`, `isError`)를 쓰면 "로딩 중이면서 에러" 같은 불가능한 조합이 생길 수 있기 때문입니다.

- `fetch`는 응답을 아예 못 받았을 때만 reject됩니다. 403·404도 resolve되므로 `response.ok`를 직접 검사해 에러를 던집니다.
- 403 응답 중 `x-ratelimit-remaining: 0` 헤더가 있으면 레이트 리밋으로 판별하고, `x-ratelimit-reset` 시각을 안내합니다.
- `AbortSignal.timeout()`으로 8초 타임아웃을 걸어 무한 로딩을 막습니다.
</details>

<details>
<summary><b>Q6. 하나의 기능에서 이벤트 → 상태 → DOM 업데이트는 어떻게 연결되나요?</b></summary>

다크 모드를 예로 들면:

1. **이벤트:** 토글 버튼 `click`
2. **상태 변경:** `setTheme('dark')` → `theme` 변수 갱신 + localStorage 저장
3. **렌더링:** `render()`가 `<html data-theme="dark">`를 설정하고 버튼 아이콘·라벨 갱신
4. **결과:** CSS의 `[data-theme="dark"]` 선택자가 매칭되어 변수값이 바뀌고, 캐스케이드를 타고 전체 화면 색이 바뀜

이벤트 핸들러는 DOM을 직접 건드리지 않고 상태만 바꿉니다. 이 구조는 React의 `useState` + 재렌더링을 직접 구현한 것과 같습니다.
</details>

---

## 🔥 트러블슈팅

### 1. Git 저장소가 상위 폴더에 잘못 생성됨

- **증상:** `git status`에 `../.DS_Store`, `../입학연수/`처럼 상위 폴더 파일이 보임
- **원인:** 예전에 `codyssey` 폴더에서 실행한 `git init`이 남아 있었음. Git은 현재 폴더부터 부모 방향으로 올라가며 `.git`을 찾기 때문에 엉뚱한 저장소를 잡음
- **해결:** `git rev-parse --show-toplevel`로 저장소 루트를 확인하고, 커밋이 없는 상위 `.git` 제거
- **교훈:** Git 명령 전에 프롬프트의 현재 폴더와 저장소 루트를 확인하기

### 2. 프로필 이미지 404

- **증상:** 배포 사이트에서 프로필 이미지가 깨짐
- **원인:** `src="images/IMG_7725.JPG/"`처럼 경로 끝에 `/`가 붙어 브라우저가 파일이 아닌 디렉토리로 요청함
- **해결:** 파일명을 `profile.jpg`로 바꾸고 경로 수정. 원본 2.3MB를 `sips -Z 480`으로 리사이즈해 로딩 속도 개선
- **참고:** macOS 파일 시스템은 대소문자를 구분하지 않지만, GitHub Pages 서버는 구분함. 로컬에서 되던 `.JPG` / `.jpg` 혼용이 배포 후 404가 될 수 있음

### 3. 배포 직후 새 기능이 안 보임

- **증상:** push 후 Pages 배포가 끝났는데 Projects 섹션이 비어 있음
- **원인:** GitHub Pages는 `Cache-Control: max-age=600`으로 응답함. 브라우저가 이전 `main.js`, `config.js`를 최대 10분간 캐시해 새 모듈을 불러오지 않음
- **해결:** 강력 새로고침(`Cmd + Shift + R`) 또는 개발자 도구 Network 탭의 `Disable cache`

### 4. 개발 중 GitHub API 레이트 리밋 위험

- **원인:** Live Server가 저장할 때마다 새로고침 → 비인증 요청 한도(시간당 60회)를 빠르게 소모
- **해결:** API 응답을 sessionStorage에 10분간 캐시

### 5. 다크 모드 새로고침 시 깜빡임 (FOUC)

- **원인:** `type="module"` 스크립트는 HTML 파싱 후 실행되므로, 저장된 테마가 적용되기 전 라이트 화면이 잠깐 그려짐
- **해결:** `<head>`에서 CSS보다 먼저 실행되는 작은 동기 스크립트(`js/theme-init.js`)로 테마 속성을 미리 적용
- **트레이드오프:** 이 파일만 `defer` 없이 동기 실행됨. 수백 바이트 수준이라 렌더링 지연은 무시할 만하며, 깜빡임 제거 효과가 더 크다고 판단함

---

## 🚀 로컬 실행

```bash
git clone git@github.com:ost1020/basic_1-1_portfolio.git
cd basic_1-1_portfolio
# VS Code에서 index.html 우클릭 → Open with Live Server
```

> ES 모듈(`type="module"`)은 `file://`에서 CORS 정책으로 차단되므로 반드시 HTTP 서버(Live Server)로 실행해야 합니다.
