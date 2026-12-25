const RAW_BASE = (import.meta.env.VITE_API_BASE_URL || '').trim().replace(/\/+$/, '');

export function buildApiUrl(path) {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${RAW_BASE}${normalized}`;
}

export class ApiError extends Error {
  constructor(message, { status = 0, code = 'NETWORK_ERROR', details = null } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(buildApiUrl(path), {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
    });
  } catch {
    throw new ApiError('Unable to reach the backend server. Make sure the Express API is running.');
  }

  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok || payload?.success === false) {
    const fallbackMessage =
      response.status === 502 || response.status === 504
        ? 'Backend server is not responding. Make sure the Express API is running on port 5000.'
        : response.status === 503
          ? 'The message database is currently offline. Please try again later or email directly.'
          : response.status === 404
            ? 'API endpoint was not found. Make sure the Express backend is running and proxied.'
            : `Request failed (HTTP ${response.status}).`;

    throw new ApiError(payload?.error?.message || fallbackMessage, {
      status: response.status,
      code: payload?.error?.code || 'REQUEST_FAILED',
      details: payload?.error?.details || null,
    });
  }

  return payload;
}

export function fetchPortfolio(signal) {
  return request('/api/portfolio', { method: 'GET', signal });
}

export function fetchProjectsByStack(stack, signal) {
  const query = stack && stack !== 'all' ? `?stack=${encodeURIComponent(stack)}` : '';
  return request(`/api/projects${query}`, { method: 'GET', signal });
}

export function fetchSkillsByLayer(layer, signal) {
  const query = layer && layer !== 'all' ? `?layer=${encodeURIComponent(layer)}` : '';
  return request(`/api/skills${query}`, { method: 'GET', signal });
}

export function askPortfolioAssistant(question, source = 'inline') {
  return request('/api/assistant/ask', {
    method: 'POST',
    body: JSON.stringify({ question, source }),
  });
}

export function submitInquiry(data) {
  return request('/api/inquiries', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}
