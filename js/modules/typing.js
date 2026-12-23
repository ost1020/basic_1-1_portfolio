import { TYPING_SPEED_MS } from '../config.js';

export const initTyping = () => {
  const el = document.querySelector('#hero-typing');
  if (!el) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const chars = Array.from(el.textContent.trim()); // 코드 포인트 단위 분할
  if (reducedMotion || chars.length === 0) return;

  // 스크린리더는 완성된 문장을 한 번에 읽도록
  const heading = el.closest('h1');
  heading?.setAttribute('aria-label', heading.textContent.replace(/\s+/g, ' ').trim());

  el.textContent = '';
  el.classList.add('is-typing');

  let index = 0;
  const timer = setInterval(() => {
    index += 1;
    el.textContent = chars.slice(0, index).join('');
    if (index >= chars.length) {
      clearInterval(timer);
      el.classList.remove('is-typing');
    }
  }, TYPING_SPEED_MS);
};