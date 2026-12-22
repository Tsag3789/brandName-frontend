import { ApiError } from "@/api/client";
import { apiFetch } from "..";
import { OrderType } from "@/types/order/order";

export default async function getOrders(
    search: string = "",
    status: string = "",
    signal?: AbortSignal
): Promise<OrderType[]> {
    const params = new URLSearchParams();

    if (search.trim()) params.set("query", search.trim());
    if (status) params.set("status", status);

    const result = await apiFetch(`/orders?${params.toString()}`, {
        signal,
    });

    if (!result.ok) {
        const errorText = await result.text();

        console.error("Orders API error:", {
            status: result.status,
            body: errorText,
        });

        throw new ApiError(result.status);
    }

    return result.json();
}