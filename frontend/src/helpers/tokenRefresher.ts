//base api
const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export default async function tokenRefresh(): Promise<boolean> {

    const refreshToken = localStorage.getItem('refreshToken'); // get token from local storage


    if (!refreshToken) {
        return false;
    }

    try {
      
        // call the refresh token api
        const response = await fetch(`${apiBase}/api/token/refresh/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ refresh: refreshToken}),
        });

        if (response.ok) {
            const data = await response.json();

            // save the new tokens on storage and safeguard in case token rotation is disabled
            localStorage.setItem('accessToken', data.access);

            if (data.refresh) {
                localStorage.setItem('refreshToken', data.refresh);
            }

            return true;
        }

    } catch (err) {
        console.error(`Error refreshing token: ${err}`)

    }
    return false;
}