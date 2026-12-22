"use client";

import OrderProduct from "./orderProduct";
import { useState } from "react";
import Image from "next/image";
import formatPriceWithTugrug from "@/utils/formatPrice";
import { ProductOfOrderType } from "@/types/order/order";

export default function OrderProducts({
    delivery_price,
    products,
}: {
    delivery_price : number
    products: ProductOfOrderType[];
}) {
    const [isOpen, setIsOpen] = useState(true);

    return (
        <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
                <h2 className="font-bold text-[14px]">
                    {products.length > 1 ? "Бүтээгдэхүүнүүд" : "Бүтээгдэхүүн"}
                </h2>
                <Image
                    onClick={() => setIsOpen((prev) => !prev)}
                    src="/icons/down.svg"
                    alt="expand"
                    width={15}
                    height={15}
                    className={`
                        transition-transform duration-200
                        cursor-pointer

                        
                        ${isOpen ? "rotate-180" : "rotate-0"}
                    `}
                />
            </div>

            {isOpen && (
                <div className="flex flex-col gap-4">
                    {products.map((product) => (
                        <OrderProduct key={product.id} product={product} />
                    ))}
                    <div className="flex justify-between">
                        <p className="font-bold text-[14px]">Хүргэлт</p>
                        <p className="text-[12px] font-bold md:text-[14px]">
                            {formatPriceWithTugrug(delivery_price)}
                        </p>
                    </div>
                </div>
            )}

        
        </div>
    );
}
