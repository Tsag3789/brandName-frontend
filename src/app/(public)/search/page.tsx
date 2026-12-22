import search from "@/api/(public)/search/search";
import ProductCardContainer from "@/components/productCardContainer";
import { Suspense } from "react";

type Props = {
    searchParams: Promise<{
        query?: string;
        minPrice?: string;
        maxPrice?: string;
        onSale?: boolean;
        inStock?: boolean;
        sort?: string;
        category?: string;
        rating?: string;
    }>;
};

export default async function SearchPage({ searchParams }: Props) {
    return (
        <div>
            <Suspense fallback={<p>Loading...</p>}>
                <SearchResult searchParams={searchParams} />
            </Suspense>
        </div>
    );
}

async function SearchResult({ searchParams }: Props) {
    const {
        query,
        minPrice,
        maxPrice,
        onSale,
        inStock,
        sort,
        category,
        rating,
    } = await searchParams;

    const products = await search({
        query,
        minPrice,
        maxPrice,
        onSale,
        inStock,
        sort,
        category,
        rating,
    });

    return <ProductCardContainer products={products} />;
}
