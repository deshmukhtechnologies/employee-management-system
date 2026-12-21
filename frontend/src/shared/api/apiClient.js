const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL || '/api/v1').replace(/\/+$/, '');

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

export async function apiGet(path) {
  const response = await fetch(`${apiBaseUrl}${path}`, {
    method: 'GET',
    headers: { Accept: 'application/json' },
  });
  const contentType = response.headers.get('content-type') || '';
  const isJson = contentType.includes('application/json') || contentType.includes('+json');
  const payload = isJson ? await response.json() : null;

  if (!response.ok) {
    throw new ApiError(
      payload?.detail || `Request failed with status ${response.status}`,
      response.status,
    );
  }

  return payload;
}
