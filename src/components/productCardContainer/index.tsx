import { ProductCardType } from "@/types/product/product";
import ProductCard from "../cards/product/product";

export default function ProductCardContainer({
    products
} : {
    products : ProductCardType[]
}) {
    return (
        <div
            className=" grid gap-4 justify-center
                            grid-cols-[repeat(auto-fill,minmax(152px,1fr))]
                            md:grid-cols-[repeat(auto-fill,minmax(192px,1fr))] "
        >
            {products.map((product) => (
                <ProductCard key={product.id} {...product} />
            ))}
        </div>
    );
}
