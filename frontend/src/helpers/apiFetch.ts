// helper function to check valid tokens
import tokenRefresh from "./tokenRefresher";

//base api
const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export default async function apiFetch(endpoint: string, method: string = 'GET', fetchData?: any): Promise<Response> {

    let token = localStorage.getItem('accessToken'); // get token from local storage
    const headers: Record<string, string> = { // construct the request headers
        'Content-Type': 'application/json'
    };

    if (token) {
        headers['Authorization'] = `Bearer ${token}`; // add token to headers authorization
    }

    const options: RequestInit = { // construct an options for the fetch second argument, RequestInit is a build in type for the request contents
        method: method.toUpperCase(),
        headers: headers,
    };

    if (fetchData && options.method !== 'GET') {
        options.body = JSON.stringify(fetchData); // add data if the method is not get
    }

    try {
        // first try on the endpoint call 
        let response = await fetch(`${apiBase}/${endpoint}/`, options);
        
        // if access tokens expires try to refresh the token
        if (response.status === 401) {
                
            // call the refresh token api
            const refreshResponse = await tokenRefresh();

            if (refreshResponse) {
                const updatedToken = localStorage.getItem('accessToken');

                // update headers with new token and retry the original fetch
                headers['Authorization'] = `Bearer ${updatedToken}`;
                options.headers = headers;

                response = await fetch(`${apiBase}/${endpoint}/`, options);
                
            // return user to login in case that refresh token is not found
            } else {
                localStorage.clear()
                window.location.href = '/login';
            }
        }

        return response;

    } catch (err) {
        console.error(`API fetch error: ${err}`)
        throw err;

    }
}
