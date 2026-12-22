'use client'

import { useAddToCart } from "@/hooks/addToCart"

export default function AddToCart({
    id,
    stock
}: {
    id: string,
    stock: number
}) {
    const addToCart = useAddToCart();

    const isOutOfStock = stock <= 0;

    return (
        <div>
            <button
                disabled={isOutOfStock}
                onClick={() => addToCart(id)}
                className={`w-full border rounded-xs mt-3 py-2 select-none transition-colors duration-200 lg:mt-4
                    ${isOutOfStock
                        ? "cursor-auto bg-black"
                        : "cursor-pointer hover:bg-black group/button"
                    }`}
            >
                <p className={`text-[14px] font-medium lg:text-[16px]
                    ${!isOutOfStock ? "group-hover/button:text-white" : "text-white"}
                `}>
                    {isOutOfStock ? "Дууссан" : "Сагслах"}
                </p>
            </button>
        </div>
    );
}