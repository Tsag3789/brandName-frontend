import { UUID , Timestamp } from "..";

export type CartItem = {
    id : string,
    quantity : number,
}

export type CartProduct = {
    id : string,
    name : string,
    brand_name : string,
    price : number,
    quantity : number,
    sale_by_percent : number,
    saled_price : number,
    img : string,
}

export type ProductOfCartType = {
    id : string,
    name : string,
    stock : number,
    brand_name : string,
    price : number,
    sale_by_percent : number,
    img : string

}

export type Cart = {
    id: UUID;
    user_id: UUID;
    product_id: UUID;
    quantity: number;
    created_at: Timestamp;
    updated_at: Timestamp;
};