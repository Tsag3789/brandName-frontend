const API_URL = "http://localhost:4000";

let refreshPromise: Promise<boolean> | null = null;

async function refreshSession(): Promise<boolean> {
    if (!refreshPromise) {
        refreshPromise = fetch(`${API_URL}/auth/refresh`, {
            method: "POST",
            credentials: "include",
        })
            .then((response) => response.ok)
            .catch(() => false)
            .finally(() => {
                refreshPromise = null;
            });
    }

    return refreshPromise;
}

export async function apiFetch(
    endpoint: string,
    options: RequestInit = {},
): Promise<Response> {
    const makeRequest = () =>
        fetch(`${API_URL}${endpoint}`, {
            ...options,
            credentials: "include",
        });

    let response = await makeRequest();

    if (response.status !== 401) {
        return response;
    }

    const refreshed = await refreshSession();

    if (!refreshed) {
        return response;
    }

    // Retry original request once
    response = await makeRequest();

    return response;
}
