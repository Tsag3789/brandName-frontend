import { ProductCardType } from "@/types/product/product";
import NavigateArrow from "../icons/navigate-arrow";
import { getProductsByBrandId } from "@/api/(public)/brands/brands.client";
import {
    getProductsByCategory,
    getRecent,
    getTopProducts,
} from "@/api/(public)/products/products";
import SlideContainer from "../containers/slideContainer";

export default async function Slider({
    title,
    category_id,
    brand_id,
    type,
}: {
    title: string;
    category_id?: number;
    brand_id?: number;
    type?: string;
}) {
    let link;
    let products: ProductCardType[] = [];

    if (category_id) {
        link = `/category/${category_id}`;
        products = await getProductsByCategory(category_id);
        console.log(`PRODUCTS : ${products}`)
        for (const product of products) console.log(`PRODUCT : ${product.price}`)
    } else if (brand_id) {
        link = `/brand/${brand_id}`;
        products = await getProductsByBrandId(brand_id);
    } else if (type === "rated") {
        products = await getTopProducts(15);
    } else if (type === "recent") {
        products = await getRecent(15);
    }

    return (
        <div>
            <div className="flex gap-2 items-center mb-4">
                <h1 className="font-semibold md:text-lg">{title}</h1>
                {link && <NavigateArrow link={link} />}
            </div>
            <SlideContainer values={products} />
        </div>
    );
}
