import { NAV_SCROLL_THRESHOLD, SCROLL_TOP_THRESHOLD } from '../config.js';
import { getScrollBehavior } from '../utils/motion.js';

export const initScroll = () => {
  const header = document.querySelector('#header');
  const scrollTopBtn = document.querySelector('#scroll-top');
  if (!header || !scrollTopBtn) return;

  let isTicking = false;

  // [렌더링] 상태(scrollY) → 클래스 반영
  const render = () => {
    const { scrollY } = window;
    header.classList.toggle('scrolled', scrollY >= NAV_SCROLL_THRESHOLD);
    scrollTopBtn.classList.toggle('visible', scrollY >= SCROLL_TOP_THRESHOLD);
    isTicking = false;
  };

  // [이벤트] scroll — 프레임당 최대 1회만 렌더링
  window.addEventListener('scroll', () => {
    if (isTicking) return;
    isTicking = true;
    requestAnimationFrame(render);
  }, { passive: true });

  // [이벤트] 스크롤 탑 클릭
  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: getScrollBehavior() });
  });

  // 새로고침 시 브라우저가 스크롤 위치를 복원하는 경우 대비
  render();
};