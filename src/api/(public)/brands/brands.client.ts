
import { API_URL } from "@/config/api";
export async function getProductsByBrandId(brand_id: number) {
    const result = await fetch(
        `${API_URL}/brands/${brand_id}/products`
    );

    if (!result.ok) throw new Error("Failed to fetch products");

    return result.json();
}