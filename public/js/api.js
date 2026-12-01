// Shared by the account forms and private dashboard. Session cookies stay HttpOnly.
export let csrfToken = '';

export async function api(url, options = {}) {
  const headers = new Headers(options.headers);
  if (options.body && !(options.body instanceof FormData)) headers.set('Content-Type', 'application/json');
  if (options.method && options.method !== 'GET') headers.set('X-CSRF-Token', csrfToken);
  let response;
  try {
    response = await fetch(url, { ...options, headers, credentials: 'same-origin' });
  } catch {
    throw new Error('Could not reach MyMenu. Check your connection and try again.');
  }
  const data = await response.json().catch(() => ({ error: 'The server returned an unexpected response. Please refresh and try again.' }));
  if (!response.ok) {
    const error = new Error(data.error || 'The request failed. Please try again.');
    error.status = response.status;
    throw error;
  }
  if (data.csrfToken) csrfToken = data.csrfToken;
  return data;
}

export function element(tag, className = '', text = '') {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = text;
  return node;
}
