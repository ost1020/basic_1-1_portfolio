import { FORMSPREE_ENDPOINT, REQUEST_TIMEOUT_MS } from '../config.js';

const ENDPOINT_PATTERN = /^https:\/\/formspree\.io\/f\/[A-Za-z0-9]+$/;

export class FormSubmitError extends Error {
  constructor(message, { status = null } = {}) {
    super(message);
    this.name = 'FormSubmitError';
    this.status = status;
  }
}

// Formspree 에러 응답 형식: { errors: [{ message: '...' }] }
const readErrorDetail = async (response) => {
  try {
    const { errors } = await response.json();
    return Array.isArray(errors) ? errors.map(({ message }) => message).join(', ') : '';
  } catch {
    return ''; // 본문이 JSON이 아니어도 원래 에러 처리는 계속
  }
};

export const sendContactMessage = async ({ name, email, message, honeypot = '' }) => {
  if (!ENDPOINT_PATTERN.test(FORMSPREE_ENDPOINT)) {
    throw new FormSubmitError('폼 전송 설정이 완료되지 않았어요. (Formspree 엔드포인트 확인)');
  }

  let response;
  try {
    response = await fetch(FORMSPREE_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json', // 없으면 Formspree가 감사 페이지로 리다이렉트(HTML) 응답
      },
      body: JSON.stringify({
        name,
        email,                     // Formspree가 자동으로 회신 주소(Reply-To)로 사용
        message,
        _subject: `[포트폴리오 문의] ${name}님`,
        _gotcha: honeypot,         // 값이 있으면 Formspree가 스팸으로 처리
      }),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
  } catch (error) {
    if (error.name === 'TimeoutError') {
      throw new FormSubmitError('응답이 너무 늦어요. 잠시 후 다시 시도해 주세요.');
    }
    throw new FormSubmitError('네트워크에 연결할 수 없어요. 인터넷 연결을 확인해 주세요.');
  }

  if (response.ok) return;

  if (response.status === 429) {
    throw new FormSubmitError('요청이 너무 많아요. 잠시 후 다시 시도해 주세요.', { status: 429 });
  }

  const detail = await readErrorDetail(response);
  throw new FormSubmitError(
    `메시지 전송에 실패했어요.${detail ? ` (${detail})` : ''}`,
    { status: response.status }
  );
};