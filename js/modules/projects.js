import { EXCLUDED_REPOS } from '../config.js';
import { fetchRepos, GitHubApiError } from '../api/github.js';
import { escapeHTML } from '../utils/escape.js';

const STATUS = {
  IDLE: 'idle',
  LOADING: 'loading',
  SUCCESS: 'success',
  EMPTY: 'empty',
  ERROR: 'error',
};
const ALL = 'all';
const NO_LANGUAGE = '기타';

// ---------- 데이터 변환: API 원본 → 화면용 모델 ----------
const toProject = ({
  name,
  description,
  html_url: url,
  language,
  stargazers_count: stars,
  forks_count: forks,
  updated_at: updatedAt,
}) => ({
  name,
  description: description ?? '아직 설명이 없는 저장소예요.',
  url,
  language: language ?? NO_LANGUAGE,
  stars,
  forks,
  updatedAt,
});

const formatDate = (isoString) =>
  new Date(isoString).toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

// ---------- 템플릿 ----------
const createCardHTML = ({ name, description, url, language, stars, forks, updatedAt }) => `
  <article class="project-card">
    <h3 class="project-card__title">
      <a href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(name)}</a>
    </h3>
    <p class="project-card__desc">${escapeHTML(description)}</p>
    <div class="project-card__meta">
      <span>💻 ${escapeHTML(language)}</span>
      <span>⭐ ${stars}</span>
      <span>🍴 ${forks}</span>
    </div>
    <div class="project-card__meta">
      <time datetime="${escapeHTML(updatedAt)}">🕒 ${formatDate(updatedAt)}</time>
    </div>
  </article>
`;

const createFilterHTML = (languages, activeFilter) =>
  [ALL, ...languages]
    .map((lang) => {
      const isActive = lang === activeFilter;
      const label = lang === ALL ? '전체' : lang;
      return `
        <button type="button" class="filter-btn${isActive ? ' active' : ''}"
                data-filter="${escapeHTML(lang)}" aria-pressed="${isActive}">
          ${escapeHTML(label)}
        </button>`;
    })
    .join('');

const STATUS_HTML = {
  [STATUS.LOADING]: () => `
    <div class="spinner" aria-hidden="true"></div>
    <p>프로젝트를 불러오는 중...</p>
  `,
  [STATUS.EMPTY]: () => `<p>표시할 프로젝트가 없습니다.</p>`,
  [STATUS.ERROR]: (message) => `
    <p><strong>프로젝트를 불러올 수 없습니다.</strong></p>
    <p>${escapeHTML(message)}</p>
    <button type="button" class="btn btn--outline" data-action="retry">다시 시도</button>
  `,
};

// ---------- 컨트롤러 ----------
export const initProjects = () => {
  const section = document.querySelector('#projects');
  const filterEl = document.querySelector('#projects-filter');
  const statusEl = document.querySelector('#projects-status');
  const gridEl = document.querySelector('#projects-grid');
  if (!section || !filterEl || !statusEl || !gridEl) return;

  // [상태]
  const state = {
    status: STATUS.IDLE,
    projects: [],
    filter: ALL,
    errorMessage: '',
  };

  // [파생 데이터] 상태에서 계산되는 값은 따로 저장하지 않음
  const getLanguages = () => [...new Set(state.projects.map(({ language }) => language))].sort();
  const getVisibleProjects = () =>
    state.filter === ALL
      ? state.projects
      : state.projects.filter(({ language }) => language === state.filter);

  // [렌더링] status 값 하나가 화면 전체 모양을 결정
  const render = () => {
    const { status, filter, errorMessage } = state;
    const isSuccess = status === STATUS.SUCCESS;

    gridEl.setAttribute('aria-busy', String(status === STATUS.LOADING));
    statusEl.innerHTML = isSuccess ? '' : (STATUS_HTML[status]?.(errorMessage) ?? '');
    filterEl.innerHTML = isSuccess ? createFilterHTML(getLanguages(), filter) : '';
    gridEl.innerHTML = isSuccess ? getVisibleProjects().map(createCardHTML).join('') : '';
  };

  // [상태 변경] 모든 변경은 여기로
  const setState = (patch) => {
    Object.assign(state, patch);
    render();
  };

  const loadProjects = async () => {
    if (state.status === STATUS.LOADING) return; // 중복 요청 방지

    setState({ status: STATUS.LOADING, errorMessage: '' });

    try {
      const repos = await fetchRepos();
      const projects = repos
        .filter(({ name, fork }) => !fork && !EXCLUDED_REPOS.includes(name))
        .map(toProject);

      setState({
        status: projects.length > 0 ? STATUS.SUCCESS : STATUS.EMPTY,
        projects,
        filter: ALL,
      });
    } catch (error) {
      console.error('[projects] 로드 실패:', error);
      setState({
        status: STATUS.ERROR,
        errorMessage:
          error instanceof GitHubApiError ? error.message : '알 수 없는 오류가 발생했어요.',
      });
    }
  };

  // [이벤트] 재시도 버튼 (innerHTML로 매번 새로 생기므로 위임 필수)
  statusEl.addEventListener('click', (event) => {
    if (event.target.closest('[data-action="retry"]')) loadProjects();
  });

  // [이벤트] 필터 버튼
  filterEl.addEventListener('click', (event) => {
    const button = event.target.closest('.filter-btn');
    if (!button) return;
    const { filter } = button.dataset;
    if (filter === state.filter) return;
    setState({ filter });
  });

  loadProjects();
};