import {
  GITHUB_USERNAME,
  REQUEST_TIMEOUT_MS,
  REPOS_CACHE_TTL_MS,
} from '../config.js';

const API_BASE = 'https://api.github.com';
const CACHE_KEY = `github-repos:${GITHUB_USERNAME}`;

// UI에 보여 줄 메시지와 원인 정보를 함께 담는 커스텀 에러
export class GitHubApiError extends Error {
  constructor(message, { status = null, isRateLimit = false } = {}) {
    super(message);
    this.name = 'GitHubApiError';
    this.status = status;
    this.isRateLimit = isRateLimit;
  }
}

// ---------- 캐시 (sessionStorage: 탭을 닫으면 사라짐) ----------
const readCache = () => {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const { savedAt, data } = JSON.parse(raw);
    if (Date.now() - savedAt > REPOS_CACHE_TTL_MS) return null;
    return data;
  } catch {
    return null; // 손상된 캐시·저장소 차단 → 캐시 없이 진행
  }
};

const writeCache = (data) => {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ savedAt: Date.now(), data }));
  } catch {
    // 저장 실패는 기능에 치명적이지 않으므로 무시
  }
};

// ---------- HTTP 에러 분류 ----------
const formatResetTime = (resetHeader) => {
  const resetSeconds = Number(resetHeader);
  if (!Number.isFinite(resetSeconds)) return null;
  return new Date(resetSeconds * 1000).toLocaleTimeString('ko-KR', {
    hour: '2-digit',
    minute: '2-digit',
  });
};

const toApiError = (response) => {
  const { status, headers } = response;
  const isRateLimit =
    (status === 403 || status === 429) && headers.get('x-ratelimit-remaining') === '0';

  if (isRateLimit) {
    const resetTime = formatResetTime(headers.get('x-ratelimit-reset'));
    const when = resetTime ? `${resetTime} 이후에` : '잠시 후';
    return new GitHubApiError(
      `GitHub API 요청 한도(시간당 60회)를 초과했어요. ${when} 다시 시도해 주세요.`,
      { status, isRateLimit: true }
    );
  }
  if (status === 404) {
    return new GitHubApiError('GitHub 사용자를 찾을 수 없어요.', { status });
  }
  return new GitHubApiError(`서버 응답 오류가 발생했어요. (HTTP ${status})`, { status });
};

// ---------- 공개 API ----------
export const fetchRepos = async () => {
  const cached = readCache();
  if (cached) return cached;

  const url = `${API_BASE}/users/${encodeURIComponent(GITHUB_USERNAME)}/repos?sort=updated&per_page=100`;

  let response;
  try {
    response = await fetch(url, {
      headers: { Accept: 'application/vnd.github+json' },
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
  } catch (error) {
    // fetch는 HTTP 에러(4xx/5xx)가 아니라 "응답 자체를 못 받았을 때"만 reject됨
    if (error.name === 'TimeoutError') {
      throw new GitHubApiError('응답이 너무 늦어요. 네트워크 상태를 확인해 주세요.');
    }
    throw new GitHubApiError('네트워크에 연결할 수 없어요. 인터넷 연결을 확인해 주세요.');
  }

  if (!response.ok) throw toApiError(response);

  const data = await response.json();
  if (!Array.isArray(data)) {
    throw new GitHubApiError('예상하지 못한 응답 형식이에요.');
  }

  writeCache(data);
  return data;
};