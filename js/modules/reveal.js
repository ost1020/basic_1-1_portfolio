import { REVEAL_THRESHOLD } from '../config.js';

// 높이가 너무 큰 요소는 20%가 화면에 들어오지 못해 영영 안 보일 수 있으므로
// 섹션 전체 대신 크기가 작은 블록 단위로 관찰
const REVEAL_TARGETS = '.section__title, .about__content, .skills__list, .contact__form';

export const initReveal = () => {
  const targets = document.querySelectorAll(REVEAL_TARGETS);
  if (!('IntersectionObserver' in window) || targets.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      target.classList.add('is-visible');
      observer.unobserve(target); // 한 번 보였으면 관찰 해제
    });
  }, { threshold: REVEAL_THRESHOLD });

  targets.forEach((el) => {
    el.classList.add('reveal');
    observer.observe(el);
  });
};