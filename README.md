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

## 📁 폴더 구조 (HTML · CSS · JS 분리)

```
basic_1-1_portfolio/
├── index.html               # 구조 (HTML)
├── css/
│   └── style.css            # 표현 (CSS): 디자인 토큰, 레이아웃, 반응형, 다크 테마
├── js/                      # 동작 (JS)
│   ├── app.js               # 진입점: 모든 모듈 초기화 (모듈별 에러 격리)
│   ├── theme-init.js        # 첫 페인트 전 테마 적용 (FOUC 방지, 동기 실행)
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
├── images/
│   └── profile.jpg
└── docs/
    └── screenshots/         # README용 스크린샷
```

- **파일명 기준:** 스타일시트는 미션 요구사항 3번에 명시된 `css/style.css`를 따랐고, JS 진입점은 `js/app.js`입니다.
- **설계 원칙:** 파일 하나가 책임 하나만 갖도록 분리했습니다(SRP). 네트워크 계층(`api/`), 순수 로직(`utils/`), 화면 컨트롤러(`modules/`)가 나뉘어 있어 UI가 바뀌어도 API·검증 코드는 그대로 재사용할 수 있습니다.

---

## 🧱 시맨틱 구조

| 태그 | 사용 위치 | 사용 이유 |
| :--- | :--- | :--- |
| `<header>` | 상단 고정 헤더 | 사이트 로고와 주 메뉴가 들어가는 페이지 머리 영역 (banner 랜드마크) |
| `<nav>` | 헤더 안 메뉴 | 섹션 이동 링크 묶음임을 알림. 스크린리더가 바로 이동 가능 (navigation 랜드마크) |
| `<main>` | Hero ~ Contact | 페이지의 핵심 콘텐츠. 문서당 1개 (main 랜드마크) |
| `<section>` | Hero, About, Skills, Projects, Contact | 제목(`h1`/`h2`)을 가진 주제 단위. `aria-labelledby`로 제목과 연결 |
| `<article>` | GitHub 저장소 카드 | 카드 하나만 떼어 내도 의미가 통하는 독립 콘텐츠 |
| `<footer>` | 저작권, 소셜 링크 | 페이지 꼬리 정보 (contentinfo 랜드마크) |

- 폼 요소는 모두 `<label for>` ↔ `<input id>`로 연결했고, 이미지에는 의미 있는 `alt`를 넣었습니다.

---

## 📱 반응형 디자인 & 모바일 퍼스트

### 브레이크포인트별 적용 구간

| 구간 | 화면 폭 | 적용 스타일 |
| :--- | :--- | :--- |
| 모바일 (기본) | 0 ~ 767px | 미디어 쿼리 밖 기본 스타일. 햄버거 버튼 표시, 메뉴는 드롭다운 패널로 숨김, About 세로 배치, 카드 1열 |
| 태블릿 | 768px ~ | `@media (min-width: 768px)`: 햄버거 숨김, 메뉴 가로 배치, About 사진·글 가로 배치, 푸터 가로 정렬, Hero 글자 확대 |
| 데스크톱 | 1024px ~ | `@media (min-width: 1024px)`: 섹션 여백 확대, 프로필 이미지 확대, Hero 글자 추가 확대 |

프로젝트 카드 그리드는 미디어 쿼리 대신 `repeat(auto-fit, minmax(260px, 1fr))`로 화면 폭에 따라 1열 → 2열 → 3열로 자동 전환됩니다.

### 모바일 퍼스트를 채택한 이유

1. **성능:** 미디어 쿼리 밖 기본 스타일이 가장 작은 화면용입니다. 모바일 기기는 `min-width` 조건이 거짓인 태블릿·데스크톱 블록을 적용하지 않으므로, 데스크톱 스타일을 먼저 적용한 뒤 `max-width`로 되돌리는 방식보다 덮어쓰는 선언이 적습니다. 상대적으로 성능이 낮은 기기가 가장 가벼운 스타일 계산만 하게 됩니다.
2. **진입점:** 작은 화면을 기준으로 시작하면 꼭 필요한 콘텐츠와 기능부터 설계하게 됩니다. 넓은 화면에서는 여유 공간에 레이아웃만 확장하면 되므로(점진적 향상), 화면이 커질수록 기능이 "추가"되는 구조가 됩니다.
3. **유지보수:** 모든 미디어 쿼리가 `min-width` 한 방향으로만 쌓이므로, 특정 구간의 스타일을 찾을 때 "기본 → 768px → 1024px" 순서로만 읽으면 됩니다.

---

## 🎨 CSS 변수 (디자인 토큰)

`:root`에 색상·폰트·간격을 변수로 정의하고, 모든 컴포넌트가 이 변수만 참조합니다.

| 종류 | 대표 변수 | 재사용 예 |
| :--- | :--- | :--- |
| 색상 | `--color-primary`, `--color-bg`, `--color-surface`, `--color-error` | 버튼 배경, 카드 배경, 링크 hover, 폼 에러 테두리 |
| 폰트 | `--font-base`, `--fs-sm` ~ `--fs-hero` | `body` 기본 폰트, 섹션 제목, 카드 설명 |
| 간격 | `--space-xs` ~ `--space-xl` | 섹션 패딩, Flex/Grid `gap`, 폼 그룹 간격 |
| 기타 | `--radius`, `--header-height`, `--transition` | 카드·버튼 모서리, 고정 헤더 보정, 모든 hover 전환 |

```css
.btn--primary { background-color: var(--color-primary); }
.project-card { background-color: var(--color-surface); box-shadow: var(--shadow-card); }
```

다크 모드는 `[data-theme="dark"], .dark-mode` 선택자에서 **같은 이름의 변수 값만 재정의**하므로, 컴포넌트 CSS를 하나도 고치지 않고 전체 색이 바뀝니다.

---

## 📐 Flexbox vs Grid

| | Flexbox | Grid |
| :--- | :--- | :--- |
| 차원 | 1차원 (가로 또는 세로 한 축) | 2차원 (행 + 열) |
| 기준 | 콘텐츠 크기에 맞춰 공간 분배 | 틀(트랙)을 먼저 정하고 콘텐츠 배치 |
| 이 프로젝트 | 네비게이션 (로고 ↔ 메뉴 양 끝 정렬), 버튼 그룹, 스킬 태그, 폼 | 프로젝트 카드 목록 |
| 선택 이유 | 네비는 "한 줄 안에서 양 끝 정렬" 문제라 `justify-content: space-between` 한 줄로 해결 | 카드는 행과 열이 함께 늘어나야 해서 `auto-fit` + `minmax`로 열 개수를 브라우저가 계산 |

---

## ✨ 주요 기능 & 인터랙션

| 기능 | 트리거 (이벤트) | 효과 | 파일 |
| :--- | :--- | :--- | :--- |
| 햄버거 메뉴 | 햄버거 `click`, `Escape` 키, 메뉴 링크 클릭 | `classList.toggle('active')`로 메뉴 열고 닫기, 아이콘 X 전환, `aria-expanded` 갱신 | `nav.js` |
| 부드러운 스크롤 | 앵커 링크 `click` (이벤트 위임) | `preventDefault()` 후 `scrollIntoView({ behavior: 'smooth' })` | `nav.js` |
| 네비 배경 변경 | `scroll` | 60px 이상에서 `.scrolled` 추가 → 배경색 + 블러 | `scroll.js` |
| 스크롤 탑 버튼 | `scroll` / 버튼 `click` | 300px 이상에서 `.visible` 추가, 클릭 시 맨 위로 이동 | `scroll.js` |
| 스크롤 애니메이션 | 요소가 화면에 20% 진입 (Intersection Observer) | `.is-visible` 추가 → 아래에서 위로 페이드인, 이후 관찰 해제 | `reveal.js` |
| 다크 모드 | 토글 `click`, OS 테마 변경 | 클래스·속성 변경 + localStorage 저장 (아래 참고) | `theme.js` |
| 타이핑 효과 | 페이지 로드 | Hero 이름이 150ms 간격으로 한 글자씩 등장 | `typing.js` |
| 폼 검증·전송 | `input`, `focusout`, `submit` | 인라인 에러, 전송 중 버튼 비활성화, 성공·실패 메시지 | `form.js` |
| 프로젝트 목록 | 페이지 로드, 재시도·필터 `click` | GitHub API 상태별 화면 전환, 언어별 필터 | `projects.js` |

### 다크 모드 구현 방식

```js
root.classList.toggle('dark-mode', isDark); // 클래스 토글
root.dataset.theme = theme;                 // data-theme 속성 (요구사항의 [data-theme="dark"] 변수용)
safeStorage.set('theme', theme);            // localStorage 저장 → 새로고침 후 유지
```

- `classList.toggle(이름, force)`의 두 번째 인자로 현재 상태(boolean)에 맞춰 클래스를 붙이거나 떼므로, JS 상태와 DOM이 어긋나지 않습니다.
- 우선순위: **사용자가 저장한 값 > 시스템 설정(`prefers-color-scheme`) > 라이트**.
- `js/theme-init.js`가 `<head>`에서 CSS보다 먼저 같은 클래스·속성을 적용해 새로고침 시 깜빡임(FOUC)을 막습니다.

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

## 📝 폼 유효성 검사 규칙

| 필드 | 검증 규칙 | 에러 메시지 예시 |
| :--- | :--- | :--- |
| 이름 | 필수, 앞뒤 공백 제거 후 2자 이상 | `이름을 입력해 주세요.` / `이름은 2자 이상 입력해 주세요.` |
| 이메일 | 필수, 형식 `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/` | `이메일을 입력해 주세요.` / `올바른 이메일 형식이 아닙니다. (예: name@example.com)` |
| 메시지 | 필수, 앞뒤 공백 제거 후 10자 이상 | `메시지를 입력해 주세요.` / `메시지는 10자 이상 입력해 주세요. (현재 5자)` |

- **표시 시점:** 처음엔 조용히 있다가, 필드를 벗어났을 때(`focusout`)나 제출을 시도한 뒤부터 입력할 때마다 실시간으로 표시합니다(`touched` 상태).
- **제출:** `event.preventDefault()`로 새로고침을 막고, 에러가 있으면 첫 번째 에러 필드로 포커스를 옮깁니다. 통과하면 Formspree로 전송하고 성공 메시지를 표시합니다. 전송에 실패하면 입력값을 유지합니다.

---

## 🔄 이벤트 → 상태 → 렌더링 흐름

모든 모듈은 같은 구조를 따릅니다.

```
[이벤트] 리스너 ──▶ [상태 변경] setState / set 함수 ──▶ [렌더링] render()
                         │                                   │
                  상태는 한 객체에서 중앙 관리          DOM 반영은 render() 한 곳에서만
```

- **state:** 화면을 결정하는 값만 담은 단일 객체입니다. 이벤트 핸들러는 DOM을 직접 건드리지 않습니다.
- **setState(patch):** 상태를 바꾸는 유일한 통로입니다. `Object.assign`으로 바뀐 값만 합친 뒤 곧바로 `render()`를 호출하므로, "상태는 바뀌었는데 화면은 그대로"인 불일치가 생기지 않습니다.
- **render():** 현재 상태만 보고 화면을 다시 그립니다. 이 구조는 React의 `useState` + 재렌더링을 직접 구현한 것과 같습니다.
- **파생 데이터:** 언어 목록·필터 결과처럼 상태에서 계산할 수 있는 값은 따로 저장하지 않고 매번 계산해, 원본과 어긋나는 동기화 버그를 막습니다.

| # | 이벤트 | 상태 | 렌더링 결과 |
| :---: | :--- | :--- | :--- |
| 1 | 테마 토글 클릭 / OS 테마 변경 | `theme: 'light' \| 'dark'` | `.dark-mode` 클래스 + `data-theme` 변경 → CSS 변수 전체 교체 |
| 2 | 햄버거 클릭 / ESC / 링크 클릭 | `isMenuOpen: boolean` | 메뉴 표시, X 아이콘, `aria-expanded` |
| 3 | scroll | `scrollY` | 헤더 배경, 스크롤 탑 버튼 노출 |
| 4 | input / focusout / submit | `values`, `errors`, `touched`, `status: idle → submitting → success \| error` | 에러 메시지, 빨간 테두리, 버튼 비활성화, 성공·실패 메시지 |
| 5 | 페이지 로드 / 재시도 클릭 | `status: idle → loading → success \| empty \| error` | 스피너 / 카드 / 빈 메시지 / 에러 + 재시도 버튼 |
| 6 | 필터 버튼 클릭 | `filter: 'all' \| 언어` | 해당 언어 카드만 표시 |

---

## 🌐 GitHub API 연동

### 상태별 화면 전환

| 상태 | 전환 조건 | 화면 |
| :--- | :--- | :--- |
| `loading` | 페이지 로드 또는 재시도 클릭 직후 | 스피너 + "프로젝트를 불러오는 중..." |
| `success` | 응답 성공 + 표시할 저장소 1개 이상 | 언어 필터 버튼 + 카드 그리드 |
| `empty` | 응답 성공 + 포크·포트폴리오 자신을 제외하니 0개 | "표시할 프로젝트가 없습니다." |
| `error` | 네트워크 실패, 타임아웃, HTTP 에러 | "프로젝트를 불러올 수 없습니다." + 원인 + **다시 시도** 버튼 |

`status` 문자열 하나로 관리해서, boolean 여러 개(`isLoading`, `isError`)를 쓸 때 생기는 "로딩 중이면서 에러" 같은 불가능한 조합을 원천 차단했습니다.

### 오류 유형별 처리

| 유형 | 판별 방법 | 사용자 메시지 |
| :--- | :--- | :--- |
| 타임아웃 | `AbortSignal.timeout(8000)` → `TimeoutError` | 응답이 너무 늦어요. 네트워크 상태를 확인해 주세요. |
| 네트워크 실패 | `fetch` 자체가 reject (오프라인, DNS 실패 등) | 네트워크에 연결할 수 없어요. |
| 레이트 리밋 | `403`/`429` + `x-ratelimit-remaining: 0` | 요청 한도(시간당 60회)를 초과했어요. `HH:MM` 이후에 다시 시도해 주세요. |
| 사용자 없음 | `404` | GitHub 사용자를 찾을 수 없어요. |
| 기타 HTTP 오류 | `response.ok === false` | 서버 응답 오류가 발생했어요. (HTTP 코드) |
| 응답 형식 이상 | 응답이 배열이 아님 | 예상하지 못한 응답 형식이에요. |

> `fetch`는 403·404 같은 HTTP 에러에도 **resolve**됩니다. 그래서 `response.ok`를 직접 검사해 에러를 던집니다.

### 데이터 → 카드 변환 과정

```
API 원본 배열 ──filter──▶ 포크·자기 자신 제외 ──map(toProject)──▶ 화면용 모델 ──map(createCardHTML)──▶ HTML 문자열 ──▶ innerHTML
```

| 함수 | 역할 |
| :--- | :--- |
| `toProject` | 구조분해 할당으로 API의 snake_case 필드(`html_url`, `stargazers_count`)를 camelCase 화면용 모델로 바꾸고, 설명·언어가 없을 때 기본값을 채움 |
| `createCardHTML` | 화면용 모델 1개를 템플릿 리터럴로 `<article class="project-card">` HTML로 변환. 외부 데이터는 모두 `escapeHTML`을 거쳐 XSS를 방어 |
| `getVisibleProjects` | 현재 `filter` 상태로 `Array.filter`를 적용한 결과를 매번 계산 |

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

위의 [Flexbox vs Grid](#-flexbox-vs-grid) 표를 참고하세요. 한 축 정렬(네비)은 Flexbox, 행과 열이 함께 늘어나는 목록(카드)은 Grid를 사용했습니다.
</details>

<details>
<summary><b>Q3. querySelector와 addEventListener의 흐름은? 이벤트 위임은 왜 썼나요?</b></summary>

1. `querySelector('#id')`로 DOM 트리에서 요소 노드의 참조를 가져옵니다.
2. `addEventListener('click', handler)`로 해당 노드에 콜백을 등록합니다.
3. 이벤트가 발생하면 브라우저가 이벤트 객체를 만들어 캡처링 → 타깃 → 버블링 순으로 전파하고, 등록된 콜백을 호출합니다.

이 프로젝트는 버블링을 활용한 **이벤트 위임**을 사용합니다. 부모 한 곳에 리스너를 두고 `event.target.closest()`로 실제 클릭 대상을 찾습니다.

- **사례 1 (재시도·필터 버튼):** 이 버튼들은 상태가 바뀔 때마다 `innerHTML`로 새로 만들어집니다. 버튼마다 리스너를 붙이면 렌더링할 때마다 다시 등록해야 하고, 지워진 버튼의 리스너 정리도 신경 써야 합니다. 부모(`#projects-status`, `#projects-filter`)에 리스너를 **한 번만** 등록하면 중복 등록 문제가 아예 생기지 않습니다.
- **사례 2 (앵커 링크):** 네비 메뉴 4개와 Hero CTA 2개를 `document`의 리스너 하나로 처리합니다. 링크가 추가돼도 코드 수정이 필요 없습니다.
- **사례 3 (폼):** `input`, `focusout`, `submit`을 모두 `form` 하나에서 처리합니다. `blur`는 버블링되지 않아 `focusout`을 사용했습니다.
</details>

<details>
<summary><b>Q4. 화살표 함수, 구조분해 할당, map/filter가 왜 필요한가요?</b></summary>

- **화살표 함수:** 짧은 콜백을 간결하게 쓰고, 자신만의 `this`를 만들지 않아 바깥 스코프의 `this`를 그대로 씁니다.
- **구조분해 할당:** 객체에서 필요한 값만 꺼내고 이름도 바꿀 수 있습니다. 예: `({ html_url: url, stargazers_count: stars }) => ...`
- **map / filter:** 원본 배열을 바꾸지 않고 새 배열을 반환합니다(불변성). 데이터 변환(API 응답 → 카드 HTML)과 선별(언어 필터)을 선언적으로 표현할 수 있습니다.
</details>

<details>
<summary><b>Q5. fetch와 async/await로 상태를 어떻게 표현했나요?</b></summary>

위의 [GitHub API 연동](#-github-api-연동) 섹션의 상태 전환표와 오류 유형표를 참고하세요. `await fetchRepos()`를 `try/catch`로 감싸, 성공하면 `success`/`empty`, 예외가 나면 `error` 상태로 전환합니다.
</details>

<details>
<summary><b>Q6. 하나의 기능에서 이벤트 → 상태 → DOM 업데이트는 어떻게 연결되나요?</b></summary>

다크 모드를 예로 들면:

1. **이벤트:** 토글 버튼 `click`
2. **상태 변경:** `setTheme('dark')` → `theme` 변수 갱신 + localStorage 저장
3. **렌더링:** `render()`가 `<html>`에 `.dark-mode` 클래스와 `data-theme="dark"`를 설정하고 버튼 아이콘·라벨 갱신
4. **결과:** CSS의 다크 테마 선택자가 매칭되어 변수 값이 바뀌고, 캐스케이드를 타고 전체 화면 색이 바뀜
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
- **해결:** 파일명을 `profile.jpg`로 바꾸고 경로 수정. 원본 2.3MB를 `sips -Z 480`으로 리사이즈해 약 49KB로 줄임
- **참고:** macOS 파일 시스템은 대소문자를 구분하지 않지만, GitHub Pages 서버는 구분함

### 3. 배포 직후 새 기능이 안 보임

- **원인:** GitHub Pages는 `Cache-Control: max-age=600`으로 응답함. 브라우저가 이전 JS 파일을 최대 10분간 캐시해 새 모듈을 불러오지 않음
- **해결:** 강력 새로고침(`Cmd + Shift + R`) 또는 개발자 도구 Network 탭의 `Disable cache`

### 4. 개발 중 GitHub API 레이트 리밋 위험

- **원인:** Live Server가 저장할 때마다 새로고침 → 비인증 요청 한도(시간당 60회)를 빠르게 소모
- **해결:** API 응답을 sessionStorage에 10분간 캐시

### 5. 다크 모드 새로고침 시 깜빡임 (FOUC)

- **원인:** `type="module"` 스크립트는 HTML 파싱 후 실행되므로, 저장된 테마가 적용되기 전 라이트 화면이 잠깐 그려짐
- **해결:** `<head>`에서 CSS보다 먼저 실행되는 작은 동기 스크립트(`js/theme-init.js`)로 테마를 미리 적용
- **트레이드오프:** 이 파일만 `defer` 없이 동기 실행됨. 수백 바이트 수준이라 렌더링 지연은 무시할 만하며, 깜빡임 제거 효과가 더 크다고 판단함

### 6. 닫는 태그 삭제로 레이아웃이 조용히 깨짐

- **증상:** 콘솔 에러 없이 About 섹션의 사진과 문단이 가로 3칸으로 배치됨
- **원인:** 문구를 고치다 `<div class="about__text">` 여는 태그가 지워짐. HTML 파서는 짝이 맞지 않는 태그를 에러 없이 자동 보정해 DOM 구조만 바뀜
- **해결:** 래퍼 태그 복구. 커밋 전 `git diff`로 `-`/`+` 줄 수가 의도와 같은지 확인하는 습관을 들임

---

## 🚀 로컬 실행

```bash
git clone git@github.com:ost1020/basic_1-1_portfolio.git
cd basic_1-1_portfolio
# VS Code에서 index.html 우클릭 → Open with Live Server
```

> ES 모듈(`type="module"`)은 `file://`에서 CORS 정책으로 차단되므로 반드시 HTTP 서버(Live Server)로 실행해야 합니다.
