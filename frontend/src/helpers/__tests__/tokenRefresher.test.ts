import { afterEach, describe, it, expect, beforeEach, vi } from 'vitest';
import tokenRefresh from '../tokenRefresher';


const mockApiBase = 'http://localhost:8000';

describe('tokenRefresh', () => {

    beforeEach(() => {
        localStorage.clear();
        vi.clearAllMocks();

        // mock environment variable
        vi.stubEnv('VITE_API_URL', mockApiBase);
    });

    afterEach(() => {
        vi.unstubAllEnvs();
        vi.restoreAllMocks();
    });
    
  it('return false if no refresh token exists', async () => {
    const response = await  tokenRefresh();
    expect(response).toBe(false);
  });

  it('updates tokens on local storage and get a valid response', async () => {
    localStorage.setItem('refreshToken', 'valid-refresh-token');

    const mockRefreshResponse = new Response(
        JSON.stringify({
            access: 'new-access-token',
            refresh: 'new-refresh-token',
        }),
        { status: 200 }
    );

    const fetchSpy = vi.fn().mockResolvedValue(mockRefreshResponse);
    vi.stubGlobal('fetch', fetchSpy);

    const response = await tokenRefresh();

    // check API endpoint call
    expect(fetchSpy).toHaveBeenCalledWith(`${mockApiBase}/api/token/refresh/`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ refresh: 'valid-refresh-token' }),
    });

    // Verify storage updates and true return
    expect(response).toBe(true);
    expect(localStorage.getItem('accessToken')).toBe('new-access-token');
    expect(localStorage.getItem('refreshToken')).toBe('new-refresh-token');
  });

  it('returns false when the refresh request fails', async () => {
        localStorage.setItem('refreshToken', 'invalid-refresh-token');

        const mockFailedResponse = new Response(null, { status: 401 });

        const fetchSpy = vi.fn().mockResolvedValue(mockFailedResponse);
        vi.stubGlobal('fetch', fetchSpy);

        const response = await tokenRefresh();

        expect(response).toBe(false);
    });

    it('catches network errors and returns false', async () => {
        localStorage.setItem('refreshToken', 'valid-refresh-token');

        // Simulate network failure
        const fetchSpy = vi.fn().mockRejectedValue(new Error('Network failure'));
        vi.stubGlobal('fetch', fetchSpy);

        const response = await tokenRefresh();

        expect(response).toBe(false);
    });

});
