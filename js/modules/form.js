import { validators, validateAll } from '../utils/validators.js';
import { sendContactMessage, FormSubmitError } from '../api/formspree.js';

const FIELDS = Object.keys(validators); // ['name', 'email', 'message']

const STATUS = {
  IDLE: 'idle',
  SUBMITTING: 'submitting',
  SUCCESS: 'success',
  ERROR: 'error',
};

const SUCCESS_MESSAGE = '메시지가 전송되었습니다. 감사합니다! 🙌';
const SUBMITTING_MESSAGE = '메시지를 보내는 중...';
const BUTTON_LABEL = { DEFAULT: 'Send', SUBMITTING: '보내는 중...' };

const createFieldMap = (initialValue) =>
  Object.fromEntries(FIELDS.map((field) => [field, initialValue]));

export const initForm = () => {
  const form = document.querySelector('#contact-form');
  const statusEl = document.querySelector('#form-status');
  const submitBtn = document.querySelector('#form-submit');
  const honeypotEl = document.querySelector('#website');
  if (!form || !statusEl || !submitBtn) return;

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
    touched: createFieldMap(false),
    status: STATUS.IDLE,
    submitError: '',
  };

  // [렌더링]
  const render = () => {
    const { status, submitError } = state;
    const isSubmitting = status === STATUS.SUBMITTING;

    FIELDS.forEach((field) => {
      const showError = state.touched[field] && Boolean(state.errors[field]);
      errorEls[field].textContent = showError ? state.errors[field] : '';
      inputs[field].classList.toggle('is-invalid', showError);
      inputs[field].setAttribute('aria-invalid', String(showError));
    });

    const statusText = {
      [STATUS.IDLE]: '',
      [STATUS.SUBMITTING]: SUBMITTING_MESSAGE,
      [STATUS.SUCCESS]: SUCCESS_MESSAGE,
      [STATUS.ERROR]: submitError,
    };
    statusEl.textContent = statusText[status];
    statusEl.classList.toggle('form__status--success', status === STATUS.SUCCESS);
    statusEl.classList.toggle('form__status--error', status === STATUS.ERROR);

    submitBtn.disabled = isSubmitting;
    submitBtn.textContent = isSubmitting ? BUTTON_LABEL.SUBMITTING : BUTTON_LABEL.DEFAULT;
    form.setAttribute('aria-busy', String(isSubmitting));
  };

  // [상태 변경]
  const setState = (patch) => {
    Object.assign(state, patch);
    render();
  };

  const updateField = (field, value) => {
    state.values[field] = value;
    state.errors[field] = validators[field](value);
    // 입력을 다시 시작하면 이전 성공/실패 메시지는 숨김 (전송 중에는 유지)
    if (state.status !== STATUS.SUBMITTING) state.status = STATUS.IDLE;
    render();
  };

  const isKnownField = (name) => FIELDS.includes(name);

  // [이벤트] input
  form.addEventListener('input', (event) => {
    const { name, value } = event.target;
    if (!isKnownField(name)) return;
    updateField(name, value);
  });

  // [이벤트] focusout
  form.addEventListener('focusout', (event) => {
    const { name } = event.target;
    if (!isKnownField(name)) return;
    state.touched[name] = true;
    render();
  });

  // [이벤트] submit
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (state.status === STATUS.SUBMITTING) return; // 중복 전송 방지

    state.errors = validateAll(state.values);
    state.touched = createFieldMap(true);

    const firstInvalidField = FIELDS.find((f) => state.errors[f]);
    if (firstInvalidField) {
      setState({ status: STATUS.IDLE });
      inputs[firstInvalidField].focus();
      return;
    }

    setState({ status: STATUS.SUBMITTING, submitError: '' });

    try {
      const { name, email, message } = state.values;
      await sendContactMessage({
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
        honeypot: honeypotEl?.value ?? '',
      });

      form.reset();
      setState({
        values: createFieldMap(''),
        errors: createFieldMap(''),
        touched: createFieldMap(false),
        status: STATUS.SUCCESS,
      });
    } catch (error) {
      console.error('[form] 전송 실패:', error);
      // 실패 시 입력값은 유지 → 사용자가 다시 쓰지 않고 재전송 가능
      setState({
        status: STATUS.ERROR,
        submitError:
          error instanceof FormSubmitError ? error.message : '알 수 없는 오류가 발생했어요.',
      });
    }
  });

  render();
};