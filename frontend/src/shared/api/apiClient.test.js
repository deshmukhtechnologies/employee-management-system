import { afterEach, describe, expect, it, vi } from 'vitest';
import { ApiError, apiGet } from './apiClient.js';

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('apiGet', () => {
  it('returns a successful JSON response', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      headers: new Headers({ 'content-type': 'application/json' }),
      json: async () => ({ status: 'UP' }),
    }));

    await expect(apiGet('/health')).resolves.toEqual({ status: 'UP' });
  });

  it('surfaces Problem Details responses as typed API errors', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: false,
      status: 401,
      headers: new Headers({ 'content-type': 'application/problem+json' }),
      json: async () => ({ detail: 'Authentication required' }),
    }));

    await expect(apiGet('/private')).rejects.toMatchObject({
      name: 'ApiError',
      message: 'Authentication required',
      status: 401,
    });
    await expect(apiGet('/private')).rejects.toBeInstanceOf(ApiError);
  });
});
