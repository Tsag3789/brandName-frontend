export const products = [
    {
        id: 1,
        brand: "Nike",
        name: "Air Max 270",
        price: 450000,
        sale: 20,
        reviews: 1240,
        rating: 5,
        img: "/products/mens.jpg",
    },
    {
        id: 2,
        brand: "Adidas",
        name: "Ultraboost Light",
        price: 520000,
        sale: 15,
        reviews: 890,
        rating: 1.3,
        img: "/products/mens.jpg",
    },
    {
        id: 3,
        brand: "Puma",
        name: "RS-X Sneakers",
        price: 350000,
        sale: 25,
        reviews: 675,
        rating: 4.3,
        img: "/products/mens.jpg",
    },
    {
        id: 4,
        brand: "New Balance",
        name: "574 Classic",
        price: 390000,
        sale: 10,
        reviews: 2100,
        rating: 4.9,
        img: "/products/mens.jpg",
    },
    {
        id: 5,
        brand: "Converse",
        name: "Chuck Taylor All Star",
        price: 280000,
        sale: 0,
        reviews: 3200,
        rating: 4.7,
        img: "/products/mens.jpg",
    },
    {
        id: 6,
        brand: "Vans",
        name: "Old Skool",
        price: 320000,
        sale: 15,
        reviews: 1560,
        rating: 2.75,
        img: "/products/mens.jpg",
    },
    {
        id: 7,
        brand: "Reebok",
        name: "Classic Leather",
        price: 310000,
        sale: 20,
        reviews: 540,
        rating: 3.8,
        img: "/products/mens.jpg",
    },
    {
        id: 8,
        brand: "Asics",
        name: "Gel-Kayano 30",
        price: 580000,
        sale: 10,
        reviews: 780,
        rating: 1.7,
        img: "/products/mens.jpg",
    },
    {
        id: 9,
        brand: "Jordan",
        name: "Air Jordan 1 Retro",
        price: 650000,
        sale: 30,
        reviews: 4500,
        rating: 2.3,
        img: "/products/mens.jpg",
    },
    {
        id: 10,
        brand: "Under Armour",
        name: "HOVR Phantom 3",
        price: 490000,
        sale: 15,
        reviews: 430,
        rating: 3.1,
        img: "/products/mens.jpg",
    },
];

export type ProductType = {
    id: number;
    brand: string;
    name: string;
    price: number;
    sale: number;
    reviews: number;
    rating: number;
    img: string;
};

export const productsOfCart = [
    {
        id: 1,
        brand: "Nike",
        name: "Air Max 270",
        price: 450000,
        sale: 20,
        reviews: 1240,
        rating: 5,
        img: "/products/mens.jpg",
        quantity : 1,
    },
    {
        id: 2,
        brand: "Adidas",
        name: "Ultraboost Light",
        price: 520000,
        sale: 0,
        reviews: 890,
        rating: 1.3,
        img: "/products/mens.jpg",
        quantity : 1,
    },
    {
        id: 3,
        brand: "Puma",
        name: "RS-X Sneakers",
        price: 350000,
        sale: 25,
        reviews: 675,
        rating: 4.3,
        img: "/products/mens.jpg",
        quantity : 1,
    },
    {
        id: 4,
        brand: "New Balance",
        name: "574 Classic",
        price: 390000,
        sale: 10,
        reviews: 2100,
        rating: 4.9,
        img: "/products/mens.jpg",
        quantity : 1,
    },
    {
        id: 5,
        brand: "Converse",
        name: "Chuck Taylor All Star",
        price: 280000,
        sale: 0,
        reviews: 3200,
        rating: 4.7,
        img: "/products/mens.jpg",
        quantity : 1,
    },
    {
        id: 6,
        brand: "Vans",
        name: "Old Skool",
        price: 320000,
        sale: 15,
        reviews: 1560,
        rating: 2.75,
        img: "/products/mens.jpg",
        quantity : 1,
    },
    {
        id: 7,
        brand: "Reebok",
        name: "Classic Leather",
        price: 310000,
        sale: 20,
        reviews: 540,
        rating: 3.8,
        img: "/products/mens.jpg",
        quantity : 1,
    },
    {
        id: 8,
        brand: "Asics",
        name: "Gel-Kayano 30",
        price: 580000,
        sale: 10,
        reviews: 780,
        rating: 1.7,
        img: "/products/mens.jpg",
        quantity : 1,
    },
    {
        id: 9,
        brand: "Jordan",
        name: "Air Jordan 1 Retro",
        price: 650000,
        sale: 30,
        reviews: 4500,
        rating: 2.3,
        img: "/products/mens.jpg",
        quantity : 1,
    },
    {
        id: 10,
        brand: "Under Armour",
        name: "HOVR Phantom 3",
        price: 490000,
        sale: 15,
        reviews: 430,
        rating: 3.1,
        img: "/products/mens.jpg",
        quantity : 1,
    },
];

export type ProductOfCartType = {
    id: number;
    brand: string;
    name: string;
    price: number;
    sale: number;
    reviews: number;
    rating: number;
    quantity:number;
    img: string;
};

