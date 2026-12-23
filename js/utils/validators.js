// 실무 수준의 실용적 이메일 패턴 (RFC 5322 완전 준수는 비현실적)
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const NAME_MIN_LENGTH = 2;
export const MESSAGE_MIN_LENGTH = 10;

// 규칙: 통과하면 '' (빈 문자열), 실패하면 에러 메시지 반환
export const validators = {
  name: (value) => {
    const trimmed = value.trim();
    if (!trimmed) return '이름을 입력해 주세요.';
    if (trimmed.length < NAME_MIN_LENGTH) return `이름은 ${NAME_MIN_LENGTH}자 이상 입력해 주세요.`;
    return '';
  },

  email: (value) => {
    const trimmed = value.trim();
    if (!trimmed) return '이메일을 입력해 주세요.';
    if (!EMAIL_PATTERN.test(trimmed)) return '올바른 이메일 형식이 아닙니다. (예: name@example.com)';
    return '';
  },

  message: (value) => {
    const trimmed = value.trim();
    if (!trimmed) return '메시지를 입력해 주세요.';
    if (trimmed.length < MESSAGE_MIN_LENGTH) {
      return `메시지는 ${MESSAGE_MIN_LENGTH}자 이상 입력해 주세요. (현재 ${trimmed.length}자)`;
    }
    return '';
  },
};

// 전체 필드 일괄 검증 → { name: '', email: '...', message: '' }
export const validateAll = (values) =>
  Object.fromEntries(
    Object.entries(validators).map(([field, validate]) => [field, validate(values[field] ?? '')])
  );