import { ProductOfCartType } from "@/constants/products";
import Product from "./product";
import { CartProduct } from "@/types/cart/cart";

export default function Products({
    products,
    setProducts,
}: {
    products: CartProduct[];
    setProducts: React.Dispatch<React.SetStateAction<CartProduct[]>>;
}) {
    return (
        <div className="flex flex-col gap-4">
            {products.map((product) => (
                <Product
                    key={product.id}
                    {...product}
                    setProducts={setProducts}
                />
            ))}
            
        </div>
    );
}
