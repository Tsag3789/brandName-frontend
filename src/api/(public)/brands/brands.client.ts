export async function getProductsByBrandId(brand_id: number) {
    const result = await fetch(
        `http://localhost:4000/brands/${brand_id}/products`
    );

    if (!result.ok) throw new Error("Failed to fetch products");

    return result.json();
}