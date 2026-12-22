"use client";
import { getProductCards } from "@/api/(access_token)/saved";
import ProductCardContainer from "@/components/productCardContainer";
import { useSaved } from "@/context/saved-context";
import { useEffect, useState } from "react";
import { ProductCardType } from "@/types/product/product";
import Link from "next/link";

export default function SavedProducts() {
    const { saved } = useSaved();

    const [products, setProducts] = useState<ProductCardType[]>([]);

    useEffect(() => {
        async function fetchProducts() {
            const result = await getProductCards(saved);
            setProducts(result);
        }

        fetchProducts();
    }, [saved]);

    return (
        <>
            {products.length > 0 ? (
                <ProductCardContainer products={products} />
            ) : (
                <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                    <h2 className="font-bold text-[20px] mb-4">Хадгалагдсан</h2>
                    <p className="font-semibold text-[14px] text-text-grey text-center">
                        Бүтээгдэхүүн дээрх зүрхэн дээр дарж хадгалаарай.
                    </p>

                    <Link
                        href="/"
                        className="inline-flex items-center justify-center mt-4 min-w-32 min-h-11 rounded-lg bg-black text-white font-semibold transition-colors duration-300 hover:bg-black-hover"
                    >
                        Нүүр
                    </Link>
                </div>
            )}
        </>
    );
}
