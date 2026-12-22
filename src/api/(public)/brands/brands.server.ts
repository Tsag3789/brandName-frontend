import "server-only";
import { cacheLife } from "next/cache";
import { API_URL } from "@/config/api";

export async function getBrands() {
    "use cache";
    cacheLife("hours");

    const result = await fetch(`${API_URL}/brands`);

    if (!result.ok) throw new Error("Failed to fetch brands");

    return result.json();
}