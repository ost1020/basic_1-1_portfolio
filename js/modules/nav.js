import { getScrollBehavior } from '../utils/motion.js';

export const initNav = () => {
  const menu = document.querySelector('#nav-menu');
  const hamburger = document.querySelector('#nav-hamburger');
  if (!menu || !hamburger) return;

  // [상태]
  let isMenuOpen = false;

  // [렌더링]
  const render = () => {
    menu.classList.toggle('active', isMenuOpen);
    hamburger.classList.toggle('active', isMenuOpen);
    hamburger.setAttribute('aria-expanded', String(isMenuOpen));
    hamburger.setAttribute('aria-label', isMenuOpen ? '메뉴 닫기' : '메뉴 열기');
  };

  // [상태 변경]
  const setMenuOpen = (next) => {
    isMenuOpen = next;
    render();
  };

  // [이벤트] 햄버거 클릭 → 토글
  hamburger.addEventListener('click', () => setMenuOpen(!isMenuOpen));

  // [이벤트] ESC 키 → 닫기
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isMenuOpen) setMenuOpen(false);
  });

  // [이벤트] 앵커 링크 클릭 → 부드러운 스크롤 (이벤트 위임)
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;

    const targetId = link.getAttribute('href');
    if (targetId === '#') return;

    const target = document.querySelector(targetId);
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({ behavior: getScrollBehavior() });
    history.pushState(null, '', targetId);
    setMenuOpen(false);
  });
};