const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

// CSS의 prefers-reduced-motion 처리는 JS 스크롤에는 적용되지 않으므로 별도로 분기
export const getScrollBehavior = () => (reducedMotionQuery.matches ? 'auto' : 'smooth');