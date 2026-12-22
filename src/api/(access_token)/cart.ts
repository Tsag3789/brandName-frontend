import { CartItem } from "@/types/cart/cart";
import { refreshToken } from "../token/refresh";

type dataResponse = {
    cart: CartItem[];
};

import { ApiError } from "../client";
import { apiFetch } from ".";


export async function getCart(
): Promise<CartItem[]> {

    const result = await apiFetch("/cart");

    if (!result.ok) {
        throw new ApiError(result.status);
    }

    const data: dataResponse = await result.json();

    console.log(data.cart)

    return data.cart;
}

export async function add(product_id : string , quantity? : number){

    const params = new URLSearchParams

    if (quantity) params.set("quantity" , quantity.toString());
    else params.set("quantity" , "1")




    const result = await apiFetch(`/cart/${product_id}?${params.toString()}` , {
        method : "POST"
    })

    if (!result.ok) {
        throw new ApiError(result.status);
    }
}

export async function decreaseCart(product_id : string){
    const result = await apiFetch(`/cart/${product_id}` , {
        method : "PATCH"
    })

    if (!result.ok) {
        throw new ApiError(result.status);
    }
}

export async function remove(product_id : string){
    const result = await apiFetch(`/cart/${product_id}` , {
        method : "DELETE"
    })

    if (!result.ok) {
        throw new ApiError(result.status);
    }
}
