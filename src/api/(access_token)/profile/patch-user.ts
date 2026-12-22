import { ApiError } from "@/api/client";
import { apiFetch } from "..";

export async function patchUser(
    first_name: string,
    last_name: string,
    phone_number: string,
) {
    const body = {
        ...(first_name !== "" && { first_name }),
        ...(last_name !== "" && { last_name }),
        ...(phone_number !== "" && { phone_number }),
    };

    if (Object.keys(body).length === 0) {
        throw new ApiError("No fields to update");
    }

    const result = await apiFetch("/user", {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
    });

    if (!result.ok) {
        const data = await result.json();
        throw new ApiError(data.message ?? "Failed to update user");
    }

    return result.json();
}