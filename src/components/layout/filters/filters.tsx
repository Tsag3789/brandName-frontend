"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

import Title from "./title";
import Search from "./search";
import StockAndSale from "./stock&sale";
import Categories from "./categories/categories";
import { PriceInputs, PriceSlider, PriceButtons } from "./price";
import Rating from "./rating/main";
import { useRouter } from "next/navigation";

export default function Filters({
    categories,
    setOpenFilter,
}: {
    categories: { id: number; name: string }[];
    setOpenFilter: React.Dispatch<React.SetStateAction<boolean>>;
}) {
    const [portalContainer, setPortalContainer] = useState<HTMLElement | null>(
        null,
    );

    const router = useRouter()

    const [search, setSearch] = useState("");

    const [inStock, setInStock] = useState(false);
    const [onSale, setOnSale] = useState(false);

    const [minPrice, setMinPrice] = useState(0);
    const [maxPrice, setMaxPrice] = useState(1000000);

    const [priceSort, setPriceSort] = useState("");

    const [category, setCategory] = useState<number | null>(null);

    const [star, setStar] = useState(0);

    useEffect(() => {
        setPortalContainer(document.body);
    }, []);
    if (!portalContainer) return null;

    function clearFilters() {
        setSearch("");
        setInStock(false);
        setOnSale(false);
        setMinPrice(0);
        setMaxPrice(1_000_000);
        setPriceSort("");
        setCategory(null);
        setStar(0);
    }

    const handleSearch = () => {
        const params = new URLSearchParams();

        if (search.trim()) params.set("query", search.trim());

        if (inStock) params.set("inStock", "true");
        if (onSale) params.set("onSale", "true");

        if (minPrice > 0) params.set("minPrice", minPrice.toString());
        if (maxPrice < 1_000_000) params.set("maxPrice", maxPrice.toString());

        if (priceSort) params.set("sort", priceSort);

        if (category !== null) params.set("category", category.toString());

        if (star > 0) params.set("rating", star.toString());

        setOpenFilter(false)

        router.push(`/search?${params.toString()}`);
    };

    return createPortal(
        <div
            onClick={() => setOpenFilter(false)}
            className={`
                size-full
                fixed
                inset-0
                z-100
                bg-black/10
                animate-[fadeIn_200ms_ease-out]
        
                `}
        >
            <div
                onClick={(e) => e.stopPropagation()}
                className={`
                    fixed
                    bg-white
                    h-5/6
                    inset-x-2
                    bottom-3
                    rounded-3xl
                    overflow-y-auto
                    overscroll-contain
                    scrollbar-none

                    transition-all
                    duration-300
                    ease-out

                    animate-[slideFromBottom_300ms_ease-out]
                    
                    md:inset-0
                    md:size-full
                    md:rounded-none

                    lg:left-20
                    lg:w-120
                    lg:rounded-3xl
                    lg:h-auto
                    lg:inset-y-2
                    lg:animate-[slideFromLeft_300ms]
                    
                    
                `}
            >
                <div
                    className={`
                        flex
                        flex-col
                        gap-6
                        mx-4
                    `}
                >
                    <Title setOpenFilter={setOpenFilter} />
                    <Search setSearch={setSearch} />
                    <StockAndSale
                        inStock={inStock}
                        onSale={onSale}
                        setInStock={setInStock}
                        setOnSale={setOnSale}
                    />
                    <div className="flex flex-col gap-8 border-b border-b-custom-grey pb-4">
                        <h2 className="font-medium">Үнэ</h2>
                        <PriceSlider
                            minPrice={minPrice}
                            maxPrice={maxPrice}
                            setMaxPrice={setMaxPrice}
                            setMinPrice={setMinPrice}
                        />
                        <PriceInputs
                            minPrice={minPrice}
                            maxPrice={maxPrice}
                            setMaxPrice={setMaxPrice}
                            setMinPrice={setMinPrice}
                        />
                        <PriceButtons
                            priceSort={priceSort}
                            setPriceSort={setPriceSort}
                        />
                    </div>
                    <Categories
                        categories={categories}
                        category={category}
                        setCategory={setCategory}
                    />
                    <Rating star={star} setStar={setStar} />

                    <div
                        className={`
                            sticky
                            bottom-0
                            flex
                            gap-4
                            inset-x-0
                            bg-white
                            py-4
                            
                            rounded-t-2xl

                        `}
                    >
                        <button
                            onClick={clearFilters}
                            className={`
                                transition-colors duration-200
                                hover:bg-[#E5E8EA]
                                cursor-pointer
                                w-1/2
                                h-15
                                rounded-2xl
                                bg-[#F2F4F5]
                                text-center
                            `}
                        >
                            <p className="font-semibold">Цэвэрлэх</p>
                        </button>
                        <button
                            onClick={handleSearch}
                            className={`
                                transition-colors duration-200
                                hover:bg-black-hover
                                cursor-pointer
                                w-1/2
                                h-15
                                rounded-2xl
                                bg-black
                                text-center
                            `}
                        >
                            <p className="font-semibold text-white">Хайх</p>
                        </button>
                    </div>
                </div>
            </div>
        </div>,
        portalContainer,
    );
}
