import { THEME_STORAGE_KEY } from '../config.js';
import { safeStorage } from '../utils/storage.js';

const THEMES = { LIGHT: 'light', DARK: 'dark' };
const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');

// 우선순위: 사용자가 저장한 값 > 시스템 설정 > 라이트
const getInitialTheme = () => {
  const saved = safeStorage.get(THEME_STORAGE_KEY);
  if (saved === THEMES.LIGHT || saved === THEMES.DARK) return saved;
  return darkQuery.matches ? THEMES.DARK : THEMES.LIGHT;
};

export const initTheme = () => {
  const toggleBtn = document.querySelector('#theme-toggle');
  if (!toggleBtn) return;

  // [상태]
  let theme = getInitialTheme();

  // [렌더링] 상태 → DOM 반영
  const render = () => {
    const isDark = theme === THEMES.DARK;
    const root = document.documentElement;
    root.classList.toggle('dark-mode', isDark); // 클래스 토글
    root.dataset.theme = theme;                 // [data-theme="dark"] 변수용
    toggleBtn.textContent = isDark ? '☀️' : '🌙';
    toggleBtn.setAttribute('aria-label', isDark ? '라이트 모드로 전환' : '다크 모드로 전환');
  };

  // [상태 변경] 반드시 이 함수를 거쳐서만 상태를 바꿈
  const setTheme = (next, { persist }) => {
    theme = next;
    render();
    if (persist) safeStorage.set(THEME_STORAGE_KEY, theme);
  };

  // [이벤트] 버튼 클릭
  toggleBtn.addEventListener('click', () => {
    const next = theme === THEMES.DARK ? THEMES.LIGHT : THEMES.DARK;
    setTheme(next, { persist: true });
  });

  // [이벤트] OS 테마 변경 — 사용자가 직접 고른 적 없을 때만 따라감
  darkQuery.addEventListener('change', ({ matches }) => {
    if (safeStorage.get(THEME_STORAGE_KEY)) return;
    setTheme(matches ? THEMES.DARK : THEMES.LIGHT, { persist: false });
  });

  render();
};