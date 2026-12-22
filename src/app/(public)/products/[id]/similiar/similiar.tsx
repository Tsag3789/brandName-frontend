import ProductCard from "@/components/cards/product/product";
import ProductCardContainer from "@/components/productCardContainer";
import { ProductCardType } from "@/types/product/product";

export default function Similiars({
    products,
}: {
    products: ProductCardType[];
}) {
    return (
        <div className="flex flex-col gap-4">
            <h1 className="font-bold text-2xl">Төстэй бүтээгдэхүүн</h1>
            <ProductCardContainer products={products} />
        </div>
    );
}
