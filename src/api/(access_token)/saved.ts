import { ApiError } from "../client";
import { ProductCardType } from "@/types/product/product";
import { apiFetch } from ".";
import { API_URL } from "@/config/api";

export async function getSaved(){
    const result = await apiFetch("/saved")

    if (!result.ok){
        throw new ApiError(result.status)
    }

    const data = await result.json()


    return data.saved
    
}

export async function getProductCards(ids : Set<string>) : Promise<ProductCardType[]>{
    if (ids.size === 0) return []

    let array_of_ids = []
    for (const id of ids){
        array_of_ids.push(id)
    }
    
    const query = new URLSearchParams({
        ids : array_of_ids.join(',')
    })

    const result = await fetch(`${API_URL}/products/by-ids?${query.toString()}`)

    if (!result.ok){
        throw new ApiError(result.status)
    }

    const data = await result.json()

    return data.products

}

export async function saveProduct(
    product_id: string,
) {
    const result = await apiFetch(
        `/saved/${product_id}`,
        {
            method: "POST",
        }
    );

    if (!result.ok) {
        throw new ApiError(result.status);
    }
}

export async function unSaveProduct(
    product_id: string,
){
    const result = await apiFetch(`/saved/${product_id}`,{
        method : "DELETE",
    })

    if (!result.ok) {
        throw new ApiError(result.status);
    }

}
