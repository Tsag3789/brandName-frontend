import Link from "next/link";
import type { Dispatch, SetStateAction } from "react";
import Image from "next/image";
import { ProductOfCartType } from "@/constants/products";
import Remove from "./remove";
import Count from "./count";
import Save from "./save";
import formatPriceWithTugrug from "@/utils/formatPrice";
import { BASE_URL } from "@/config/url";
import { CartProduct } from "@/types/cart/cart";

export type ProductType = CartProduct & {
    setProducts: Dispatch<SetStateAction<CartProduct[]>>;
};

export default function Product({
    id,
    brand_name,
    name,
    price,
    sale_by_percent,

    img,
    quantity,
    setProducts,
}: ProductType) {
    const saled_price = ((100 - sale_by_percent) * price) / 100;
    return (
        <div className="flex w-full gap-2 ">
            <Link href={`${BASE_URL}/products/${id}`}>
                <Image src={img} alt="product image" width={115} height={115} className="rounded-sm h-auto" unoptimized />
            </Link>
            <div className="w-full">
                <div className="flex justify-between w-full">
                    <Link href={`${BASE_URL}/products/${id}`}>
                        <p className="font-medium text-[12px] text-text-grey ">
                            {brand_name}
                        </p>
                    </Link>
                    <Remove id={id} setProducts={setProducts} />
                </div>
                <Link href={`${BASE_URL}/products/${id}`}>
                    <h1 className="font-bold text-[14px] mb-4">
                        {name}
                    </h1>
                </Link>
                <div className="flex justify-between">
                    <div className="flex gap-2">
                        <Count
                            id={id}
                            quantity={quantity}
                            setProducts={setProducts}
                        />
                        <Save id={id} />
                    </div>
                    {sale_by_percent > 0 ? (
                        <div className="flex flex-col-reverse">
                            <p className="text-[12px] font-bold md:text-[14px]">
                                {formatPriceWithTugrug(saled_price)}
                            </p>
                            <p className="text-[10px] font-bold text-text-grey line-through md:text-xs">
                                {formatPriceWithTugrug(price)}
                            </p>
                        </div>
                    ) : (
                        <p className="text-[12px] flex items-center font-bold text-black md:text-[14px]">
                            {formatPriceWithTugrug(price)}
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}
