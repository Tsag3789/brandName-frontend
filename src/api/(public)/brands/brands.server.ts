import "server-only";
import { cacheLife } from "next/cache";

export async function getBrands() {
    "use cache";
    cacheLife("hours");

    const result = await fetch("http://localhost:4000/brands");

    if (!result.ok) throw new Error("Failed to fetch brands");

    return result.json();
}