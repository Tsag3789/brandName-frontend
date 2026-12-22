import { ApiError } from "@/api/client";
import { ProductCardType } from "@/types/product/product";
import { SearchFilters } from "@/types/search/search";

export default async function search(
    filters: SearchFilters,
): Promise<ProductCardType[]> {
    const params = new URLSearchParams();

    if (filters.query !== undefined) params.set("query", filters.query);
    if (filters.minPrice !== undefined)
        params.set("minPrice", filters.minPrice);
    if (filters.maxPrice !== undefined)
        params.set("maxPrice", filters.maxPrice);
    if (filters.onSale !== undefined)
        params.set("onSale", String(filters.onSale));
    if (filters.inStock !== undefined)
        params.set("inStock", String(filters.inStock));
    if (filters.sort) params.set("sort", filters.sort);
    if (filters.category) params.set("category", filters.category);
    if (filters.brand) params.set("brand" , filters.brand)
    if (filters.rating !== undefined) params.set("rating", filters.rating);

    console.log(`Here are filters ---> ${JSON.stringify(filters)}`);

    console.log(`query -> ${filters.query}`);
    console.log(`minPrice -> ${filters.minPrice}`);
    console.log(`maxPrice -> ${filters.maxPrice}`);
    console.log(`onSale -> ${filters.onSale}`);
    console.log(`inStock -> ${filters.inStock}`);
    console.log(`sort -> ${filters.sort}`);
    console.log(`category -> ${filters.category}`);
    console.log(`rating -> ${filters.rating}`);

    console.log(`params -> ${params.toString()}`)


    console.log(`URL : http://localhost:4000/products/search?${params.toString()}`)
    const result = await fetch(`http://localhost:4000/products/search?${params.toString()}`)



    if (!result.ok){
        throw new ApiError(result.status)
    }

    const products = await result.json()

    return products
}
