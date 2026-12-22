export const instant = false; // !!!!!!!!!!

import { findProductById } from "@/api/(public)/products/product";
import Product from "./product/product";
import Similiars from "./similiar/similiar";
import { redirect } from "next/navigation";
import { similiars } from "@/api/(public)/products/products";


export default async function ProductPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;

    const product = await findProductById(id);

    if (!product) {
        redirect("/");
    }

    const similiarProducts = await similiars(
        product.category_id,
        product.brand_id,
        product.id,
    );

    console.log(similiarProducts)

    //fetch by id
    //fetch similiar products and it will be infinite scroll

    return (
        <div className="flex flex-col gap-10">
            <Product {...product} />
            <Similiars products={similiarProducts} />
        </div>
    );
}
