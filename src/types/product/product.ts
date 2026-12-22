import { UUID , Timestamp } from "..";

export type Product = {
    id: UUID;
    name: string;
    brand_id: UUID;

    price: number;
    stock: number;
    sale_by_percent: number;

    description: string | null;
    ingredients: string | null;

    created_at: Timestamp;
    updated_at: Timestamp;
};



export type ProductCardType = {
    id: string;
    name: string;
    price: number;
    sale_by_percent: number;
    reviews: number;
    rating: number;
    brand_name: string;
    image_url: string | null;
    stock : number;
};

export type ProductPageType = {
    id: string;
    name: string;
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