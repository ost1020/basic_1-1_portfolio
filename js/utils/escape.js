const HTML_ESCAPE_MAP = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

// innerHTML에 외부 데이터를 넣기 전 반드시 통과시킬 것
export const escapeHTML = (value) =>
  String(value).replace(/[&<>"']/g, (char) => HTML_ESCAPE_MAP[char]);