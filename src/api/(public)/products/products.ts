import { ApiError } from "../../client";
import { ProductCardType } from "@/types/product/product";

type GetProductsResponse = {
    products: ProductCardType[];
};

export async function getProducts(): Promise<ProductCardType[]> {
    const result = await fetch("http://localhost:4000/products");

    if (!result.ok) {
        throw new ApiError(result.status);
    }

    const data: GetProductsResponse = await result.json();

    return data.products;
}



export async function getProductsByCategory(
    category_id: number,
): Promise<ProductCardType[]> {

    const params = new URLSearchParams({
        category_id: String(category_id),
    });

    const result = await fetch(
        `http://localhost:4000/products/by-category?${params.toString()}`
    );

    if (!result.ok) {
        throw new ApiError(result.status);
    }

    const data: GetProductsResponse = await result.json();

    return data.products;
}

export async function getTopProducts(limit?: number) {
    const params = new URLSearchParams();

    if (limit !== undefined) {
        params.set('limit', limit.toString());
    }

    const result = await fetch(
        `http://localhost:4000/products/top?${params.toString()}`
    );

    if (!result.ok) {
        throw new ApiError(result.status);
    }

    return result.json();
}

export async function getRecent(limit? : number){
    const params = new URLSearchParams();

    if (limit !== undefined) {
        params.set('limit', limit.toString());
    }

    const result = await fetch(
        `http://localhost:4000/products/recent?${params.toString()}`
    );

    if (!result.ok) {
        throw new ApiError(result.status);
    }

    return result.json();
}

export async function similiars(category_id : number , brand_id : number , excludeId : string){
    const params = new URLSearchParams({

    })

    params.set('category' , category_id.toString())
    params.set('brand' , brand_id.toString())
    params.set('excludeId' , excludeId)

    const result = await fetch(`http://localhost:4000/products/similiars?${params.toString()}`)

    if (!result.ok) {
        throw new ApiError(result.status);
    }

    const products = await result.json()
    return products

}
