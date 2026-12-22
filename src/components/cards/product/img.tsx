import Image from "next/image";
import SaleBadge from "./icons/sale";
import Save from "./icons/save";
import { ProductCardType } from "@/types/product/product";

const TEMPIMG = "/products/mens.jpg"

export default function Img({
    image,
    salePercent,
    id
}: {
    image: string | null;
    salePercent: number;
    id : string
}) {
    return (
        <div className="relative rounded-lg overflow-hidden">
            {salePercent > 0 && <SaleBadge salePercent={salePercent} />}

            <Image
                src={TEMPIMG}
                alt="product img"
                width={1000}
                height={1000}
                className="transition-transform duration-200 size-full object-cover group-hover:scale-110"
                unoptimized
            />
            <Save id={id} />
        </div>
    );
}
