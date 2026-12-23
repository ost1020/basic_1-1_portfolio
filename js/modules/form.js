import { validators, validateAll } from '../utils/validators.js';

const FIELDS = Object.keys(validators); // ['name', 'email', 'message']
const SUCCESS_MESSAGE = '메시지가 전송되었습니다. 감사합니다! 🙌';

// 필드별 초기값 객체 생성 헬퍼: createFieldMap('') → { name: '', email: '', message: '' }
const createFieldMap = (initialValue) =>
  Object.fromEntries(FIELDS.map((field) => [field, initialValue]));

export const initForm = () => {
  const form = document.querySelector('#contact-form');
  const successMsg = document.querySelector('#form-success');
  if (!form || !successMsg) return;

  const inputs = Object.fromEntries(FIELDS.map((f) => [f, form.querySelector(`#${f}`)]));
  const errorEls = Object.fromEntries(FIELDS.map((f) => [f, form.querySelector(`#${f}-error`)]));

  if (FIELDS.some((f) => !inputs[f] || !errorEls[f])) {
    console.warn('[form] 폼 필드 또는 에러 요소가 누락되었습니다.');
    return;
  }

  // [상태]
  const state = {
    values: createFieldMap(''),
    errors: createFieldMap(''),
    touched: createFieldMap(false), // 사용자가 한 번이라도 건드렸는지
    status: 'idle',                 // 'idle' | 'success'
  };

  // [렌더링] 상태 → DOM
  const render = () => {
    FIELDS.forEach((field) => {
      const showError = state.touched[field] && Boolean(state.errors[field]);
      errorEls[field].textContent = showError ? state.errors[field] : '';
      inputs[field].classList.toggle('is-invalid', showError);
      inputs[field].setAttribute('aria-invalid', String(showError));
    });
    successMsg.textContent = state.status === 'success' ? SUCCESS_MESSAGE : '';
  };

  // [상태 변경] 필드 하나 갱신
  const updateField = (field, value) => {
    state.values[field] = value;
    state.errors[field] = validators[field](value);
    state.status = 'idle'; // 다시 입력을 시작하면 성공 메시지 숨김
    render();
  };

  const markTouched = (field) => {
    state.touched[field] = true;
    render();
  };

  const resetState = () => {
    state.values = createFieldMap('');
    state.errors = createFieldMap('');
    state.touched = createFieldMap(false);
  };

  const isKnownField = (name) => FIELDS.includes(name);

  // [이벤트] input — 타이핑할 때마다 값과 에러를 실시간 갱신 (이벤트 위임)
  form.addEventListener('input', (event) => {
    const { name, value } = event.target;
    if (!isKnownField(name)) return;
    updateField(name, value);
  });

  // [이벤트] focusout — 필드를 벗어나는 순간부터 에러 노출 시작
  form.addEventListener('focusout', (event) => {
    const { name } = event.target;
    if (!isKnownField(name)) return;
    markTouched(name);
  });

  // [이벤트] submit
  form.addEventListener('submit', (event) => {
    event.preventDefault(); // 페이지 새로고침(기본 제출 동작) 차단

    state.errors = validateAll(state.values);
    state.touched = createFieldMap(true); // 제출 시도 = 전부 건드린 것으로 간주

    const firstInvalidField = FIELDS.find((f) => state.errors[f]);

    if (firstInvalidField) {
      state.status = 'idle';
      render();
      inputs[firstInvalidField].focus(); // 첫 번째 에러 필드로 포커스 이동
      return;
    }

    form.reset();
    resetState();
    state.status = 'success';
    render();
  });

  render();
};