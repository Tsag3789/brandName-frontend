import Link from "next/link";
import Img from "./img";
import Infos from "./infos";
import AddToCart from "./addToCart";
import { ProductCardType } from "@/types/product/product";
import { BASE_URL } from "@/config/url";


export default function ProductCard({
    id,
    brand_name,
    name,
    price,
    sale_by_percent,
    reviews,
    rating,
    image_url,
    stock
}: ProductCardType) {
    return (
        <div className="w-38 md:w-48">
            <Link href={`${BASE_URL}/products/${id}`} className="group flex flex-col w-38 overflow-hidden gap-1 md:w-48" >
                    <Img image={image_url} salePercent={sale_by_percent} id = {id}  />
                    <Infos
                        brand={brand_name}
                        name={name}
                        price={price}
                        sale={sale_by_percent}
                        reviews={reviews}
                        rating={rating}
                    />
            </Link>
            <AddToCart id = {id} stock={stock} />
        </div>
    );
}
