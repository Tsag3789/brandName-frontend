import { ApiError } from "@/api/client";
import { apiFetch } from "..";

export async function getUser(signal?: AbortSignal) {
    const response = await apiFetch("/user", {
        cache: "no-store",
        signal,
    });

    const data = await response.json();

    if (!response.ok) {
        throw new ApiError(data.message);
    }

    return data;
}