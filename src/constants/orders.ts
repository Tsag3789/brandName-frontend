
export type OrderStatus =
    | "Бүгд"
    | "Хүргэгдсэн"
    | "Цуцлагдсан"
    | "Хүлээгдэж буй"

export type OrderProductType = {
    id: number
    name: string
    brand: string
    img: string
    quantity: number
    price: number
}

export type OrderType = {
    id: string
    date: string
    status: Exclude<OrderStatus, "Бүгд">
    shipTo: string
    products: OrderProductType[]
    shippingFee: number
    totalPrice: number
}

export const orders: OrderType[] = [
    {
        id: "ORD-20261204-001",
        date: "2026.12.04",
        status: "Хүргэгдсэн",
        shipTo: "УБ хот, Сүхбаатар дүүрэг, 8-р хороо, Бага тойруу, 12-р байр, 34 тоот",
        products: [
            {
                id: 1,
                name: "Moisturising Cream",
                brand: "CeraVe",
                img: "/products/mens.jpg",
                quantity: 2,
                price: 24000,
            },
            {
                id: 2,
                name: "Niacinamide 10% + Zinc 1%",
                brand: "The Ordinary",
                img: "/products/mens.jpg",
                quantity: 1,
                price: 35000,
            },
        ],
        shippingFee: 5000,
        totalPrice: 88000,
    },
    {
        id: "ORD-20261203-002",
        date: "2026.12.03",
        status: "Хүлээгдэж буй",
        shipTo: "УБ хот, Хан-Уул дүүрэг, 15-р хороо, Их Монголын гудамж, 45-р байр",
        products: [
            {
                id: 3,
                name: "Advanced Snail 96 Mucin Power Essence",
                brand: "COSRX",
                img: "/products/mens.jpg",
                quantity: 1,
                price: 52000,
            },
            {
                id: 4,
                name: "Daily UV Defense Sunscreen",
                brand: "Beauty of Joseon",
                img: "/products/mens.jpg",
                quantity: 2,
                price: 42000,
            },
        ],
        shippingFee: 5000,
        totalPrice: 141000,
    },
    {
        id: "ORD-20261202-003",
        date: "2026.12.02",
        status: "Цуцлагдсан",
        shipTo: "УБ хот, Баянзүрх дүүрэг, 26-р хороо, Олимп хотхон, 8-р байр",
        products: [
            {
                id: 5,
                name: "Hydrating Facial Cleanser",
                brand: "CeraVe",
                img: "/products/mens.jpg",
                quantity: 1,
                price: 38000,
            },
            {
                id: 6,
                name: "Glycolic Acid 7% Exfoliating Toner",
                brand: "The Ordinary",
                img: "/products/mens.jpg",
                quantity: 1,
                price: 45000,
            },
        ],
        shippingFee: 5000,
        totalPrice: 88000,
    },
    {
        id: "ORD-20261130-004",
        date: "2026.11.30",
        status: "Хүргэгдсэн",
        shipTo: "УБ хот, Баянгол дүүрэг, 6-р хороо, 10-р хороолол, 25-р байр",
        products: [
            {
                id: 7,
                name: "Centella Asiatica Soothing Cream",
                brand: "SKIN1004",
                img: "/products/mens.jpg",
                quantity: 1,
                price: 46000,
            },
            {
                id: 8,
                name: "Madagascar Centella Ampoule",
                brand: "SKIN1004",
                img: "/products/mens.jpg",
                quantity: 2,
                price: 39000,
            },
        ],
        shippingFee: 5000,
        totalPrice: 129000,
    },
]
