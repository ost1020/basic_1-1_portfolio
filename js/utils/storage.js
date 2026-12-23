// localStorage는 사생활 보호 모드·저장소 차단 환경에서 SecurityError를 던질 수 있음
export const safeStorage = {
  get(key) {
    try {
      return localStorage.getItem(key);
    } catch (error) {
      console.warn(`[storage] '${key}' 읽기 실패:`, error);
      return null;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, value);
      return true;
    } catch (error) {
      console.warn(`[storage] '${key}' 저장 실패:`, error);
      return false;
    }
  },
};