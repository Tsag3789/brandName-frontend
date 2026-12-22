import { ApiError } from "@/api/client"
import { API_URL } from "@/config/api";
type ProductType = {
    id: string;
    name: string;
    brand_id: number;
    category_id: number;
    brand_name: string;
    price: number;
    stock: number;
    sale_by_percent: number;
    description: string | null;
    ingredients: string | null;
    reviews: number;
    rating: number;
    images: string[];
};

type GetProductResponse = {
    product : {
        id: string;
        name: string;
        brand_id: number;
        category_id: number;
        brand_name: string;
        price: number;
        stock: number;
        sale_by_percent: number;
        description: string | null;
        ingredients: string | null;
        reviews: number;
        rating: number;
        images: string[];
    }
}

export async function findProductById(id : string) : Promise<ProductType | null> {

    const result = await fetch(`${API_URL}/products/${id}`)

    if (!result.ok){
        throw new ApiError(result.status)
    }

    const data : GetProductResponse = await result.json()

    return data.product
}