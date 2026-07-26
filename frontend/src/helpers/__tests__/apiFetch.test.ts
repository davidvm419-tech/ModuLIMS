import { afterEach, describe, it, expect, beforeEach, vi } from 'vitest';
import apiFetch from '../apiFetch';
import tokenRefresh from '../tokenRefresher';


// mock the tokenRefresh function
vi.mock('../tokenRefresher', () => ({
  default: vi.fn(),
}));

const mockApiBase = 'http://localhost:8000';

describe('apiFetch', () => {

    beforeEach(() => {
        localStorage.clear();
        vi.clearAllMocks();

        // mock environment variable
        vi.stubEnv('VITE_API_URL', mockApiBase);

        // mock window.location.href
        Object.defineProperty(window, 'location', {
        writable: true,
        value: { href: '' },
        });
    });

    afterEach(() => {
        vi.unstubAllEnvs();
        vi.restoreAllMocks();
    });
    
  it('makes a GET request with authorization header if accessToken exists', async () => {
    localStorage.setItem('accessToken', 'test-access-token');

    const mockResponse = new Response(JSON.stringify({ data: 'samples' }), { status: 200 });
    const fetchSpy = vi.fn().mockResolvedValue(mockResponse);
    vi.stubGlobal('fetch', fetchSpy);

    const response = await apiFetch('samples');

    expect(fetchSpy).toHaveBeenCalledWith(`${mockApiBase}/samples/`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer test-access-token',
      },
    });

    expect(response.status).toBe(200);
  });

  it('serializes body data when method is POST', async () => {
    const mockData = { name: 'Cafeína', quantity: '100 tabletas' };
    const mockResponse = new Response(JSON.stringify({ success: true }), { status: 201 });
    const fetchSpy = vi.fn().mockResolvedValue(mockResponse);
    vi.stubGlobal('fetch', fetchSpy);

    await apiFetch('samples', 'POST', mockData);

    expect(fetchSpy).toHaveBeenCalledWith(`${mockApiBase}/samples/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(mockData),
    });
  });

  it('refreshes token on 401 and retries original request with new valid tokens', async () => {
    localStorage.setItem('accessToken', 'expired-access-token');

    // mock tokenRefresh function returns true
    vi.mocked(tokenRefresh).mockImplementation(async ()  => {
      localStorage.setItem('accessToken', 'new-access-token');
      return true;
    })

    const first401Response = new Response(null, { status: 401 });
    const retried200Response = new Response(JSON.stringify({ data: 'success' }), { status: 200 });

    // mock sequential fetch calls: 1. Original (401), 2. Refresh (200), 3. Retry original (200)
    const fetchSpy = vi.fn()
      .mockResolvedValueOnce(first401Response)
      .mockResolvedValueOnce(retried200Response);

    vi.stubGlobal('fetch', fetchSpy);

    const response = await apiFetch('samples');

    // verify tokenRefresh function was called
    expect(tokenRefresh).toHaveBeenCalledTimes(1);

    // check that original request is retried with the updated token
    expect(fetchSpy).toHaveBeenNthCalledWith(2, `${mockApiBase}/samples/`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer new-access-token',
      },
    });

    expect(response.status).toBe(200);
  });

  it('clears storage and redirects to /login when token refresh fails', async () => {
    localStorage.setItem('accessToken', 'expired-access-token');
    
    // mock a failed refresh
    vi.mocked(tokenRefresh).mockResolvedValue(false);
    
    const response401 = new Response(null, { status: 401 });
    

    const fetchSpy = vi.fn()
      .mockResolvedValue(response401);

    vi.stubGlobal('fetch', fetchSpy);

    await apiFetch('samples');

    expect(tokenRefresh).toHaveBeenCalledTimes(1);
    expect(localStorage.length).toBe(0);
    expect(window.location.href).toBe('/login');
  });
});
