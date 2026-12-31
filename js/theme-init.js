// <head>에서 CSS보다 먼저 동기 실행: 첫 페인트 전에 테마 확정
(() => {
  try {
    const saved = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = saved === 'dark' || saved === 'light' ? saved : (prefersDark ? 'dark' : 'light');
    document.documentElement.dataset.theme = theme;
        document.documentElement.classList.toggle('dark-mode', theme === 'dark');
  }
  
  catch {
    // 저장소 차단 환경 → theme.js가 이어서 처리
  }
})();