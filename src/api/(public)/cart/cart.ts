import { ApiError } from "@/api/client";
import { CartProduct, ProductOfCartType } from "@/types/cart/cart";
import { API_URL } from "@/config/api";
type GetProductsResponse = {
    products: ProductOfCartType[];
};

export async function getProductCards(
    cart: Map<string, number>
): Promise<CartProduct[]> {

    const ids = Array.from(cart.keys());

    if (ids.length === 0) return [];

    const query = new URLSearchParams({
        ids: ids.join(","),
    });

    console.log(`ids : ${ids}`)

    const result = await fetch(
        `${API_URL}/products/by-ids/cart?${query.toString()}`
    );

    if (!result.ok) {
        throw new ApiError(result.status);
    }

    const data: GetProductsResponse = await result.json();

    return data.products.map((product) => ({
        ...product,
        quantity: cart.get(product.id) ?? 0,
        saled_price:
            ((100 - product.sale_by_percent) * product.price) / 100,
    }));
}