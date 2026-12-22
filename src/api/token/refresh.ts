

export async function refreshToken(
    signal?: AbortSignal,
) {
    try {
        const res = await fetch("http://localhost:4000/auth/refresh", {
            method: "POST",
            credentials: "include",
            signal,
        });

        return res

    } catch (error) {
        // Don't treat an intentional abort as a refresh failure.
        if (error instanceof Error && error.name === "AbortError") {
            throw error;
        }

        return null;
    }
}
