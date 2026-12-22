import { API_URL } from "@/config/api";

export async function refreshToken(
    signal?: AbortSignal,
) {
    try {
        const res = await fetch(`${API_URL}/auth/refresh`, {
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
