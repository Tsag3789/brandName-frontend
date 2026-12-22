import Image from "next/image";
import { OrderProductType } from "@/constants/orders";
import formatPriceWithTugrug from "@/utils/formatPrice";
import { ProductOfOrderType } from "@/types/order/order";

export default function OrderProduct({
    product,
}: {
    product: ProductOfOrderType;
}) {
    return (
        <div className="flex w-full gap-2">
            <Image
                src={product.img}
                alt="product image"
                width={85}
                height={85}
                className="rounded-sm h-auto"
                unoptimized
            />

            <div className="flex flex-col justify-between w-full">
                <div>
                    <p className="font-medium text-[12px] text-text-grey">
                        {product.brand}
                    </p>

                    <h1 className="font-bold text-[14px]">{product.name}</h1>
                </div>

                <div className="flex justify-between items-end">
                    <p className="text-[12px] text-text-grey">
                        Тоо ширхэг: {product.quantity}
                    </p>

                    {product.saled_price > 0 ? (
                        <div className="flex flex-col-reverse">
                            <p className="text-[12px] font-bold md:text-[14px]">
                                {formatPriceWithTugrug(product.saled_price)}
                                {product.quantity > 1 &&
                                    ` x ${product.quantity}ш = ${formatPriceWithTugrug(product.saled_price * product.quantity)}`}
                            </p>
                            <p className="text-[10px] font-bold text-text-grey line-through md:text-xs">
                                {formatPriceWithTugrug(product.price)}
                            </p>
                        </div>
                    ) : (
                        <p className="text-[12px] flex items-center font-bold text-black md:text-[14px]">
                            {formatPriceWithTugrug(product.price)}
                            {product.quantity > 1 &&
                                ` x ${product.quantity}ш = ${formatPriceWithTugrug(product.price * product.quantity)}`}
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}
