import { initTheme } from './modules/theme.js';
import { initNav } from './modules/nav.js';
import { initScroll } from './modules/scroll.js';
import { initReveal } from './modules/reveal.js';
import { initForm } from './modules/form.js';
import { initProjects } from './modules/projects.js';
import { initTyping } from './modules/typing.js';            // ① 추가

const initializers = [
  initTheme,
  initNav,
  initScroll,
  initReveal,
  initForm,
  initProjects,
  initTyping,                                              // ② 추가
];

// 한 모듈이 실패해도 나머지 기능은 살아 있도록 격리 (Graceful Degradation)
initializers.forEach((init) => {
  try {
    init();
  } catch (error) {
    console.error(`[${init.name}] 초기화 실패:`, error);
  }
});