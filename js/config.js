// 기준값을 한곳에 모아 README와 코드가 어긋나지 않게 관리
export const NAV_SCROLL_THRESHOLD = 60;   // px: 네비 배경 변경 기준
export const SCROLL_TOP_THRESHOLD = 300;  // px: 스크롤 탑 버튼 노출 기준
export const REVEAL_THRESHOLD = 0.2;      // Intersection Observer 임계값
export const THEME_STORAGE_KEY = 'theme';

// GitHub API
export const GITHUB_USERNAME = 'ost1020';
export const EXCLUDED_REPOS = ['basic_1-1_portfolio']; // 포트폴리오 자기 자신은 제외
export const REQUEST_TIMEOUT_MS = 8000;                // 8초 안에 응답 없으면 실패 처리
export const REPOS_CACHE_TTL_MS = 10 * 60 * 1000;      // 10분 캐시 (레이트 리밋 보호)
export const TYPING_SPEED_MS = 150;

// Formspree (보너스 3: 폼 실제 전송)
export const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xwlbwnzk';