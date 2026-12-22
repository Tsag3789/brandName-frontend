export type OrderStatus =
    | "PENDING"
    | "CANCELLED"
    | "DELIVERED";

export type ProductOfOrderType = {
    id : string , 
    img : string , 
    brand : string , 
    name : string , 
    quantity : number,
    price : number,
    saled_price : number,
}

export type AddressOfOrderType = {
    city : string,
    district : string,
    khoroo : string,
    additional_info : string,
}

export type OrderType = {
    id : string , 
    status : OrderStatus,
    total : number,
    delivery_price : number,
    created_at : string,
    products : ProductOfOrderType[],
    address : AddressOfOrderType
}