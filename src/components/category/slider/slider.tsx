"use client";
import { useRef, useState, useEffect } from "react";
import Carousel from "./carousel/carousel";
import ProductCard from "@/components/cards/product/product";
import { LeftArrow, RightArrow } from "@/components/icons/arrows";
import { isMobileDevice } from "@/utils/isMobile";
import { CategoryType } from "@/types/category/category";
import { getProductsByCategory } from "@/api/(public)/products/products";

import { ProductCardType } from "@/types/product/product";

export default function Slider({ categories }: { categories: CategoryType[] }) {
    const [currIdx, setCurrIdx] = useState(0);
    const [isMobile] = useState(isMobileDevice());
    //fetch product card from database about 10 of them when currIdx changes
    console.log(`IsMobile : ${isMobile}`)

    const [products, setProducts] = useState<ProductCardType[]>([]);

    useEffect(() => {
        console.log("Current index:", currIdx);
        console.log("Current category:", categories[currIdx]);

        async function getProducts() {
            const result = await getProductsByCategory(categories[currIdx].id);

            console.log("Fetched:", result);

            setProducts(result);
        }

        getProducts();
    }, [currIdx, categories]);

    const sliderRef = useRef<HTMLDivElement>(null);

    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(false);

    const checkScroll = () => {
        const slider = sliderRef.current;
        if (!slider) return;

        setCanScrollLeft(slider.scrollLeft > 0);

        setCanScrollRight(
            slider.scrollLeft + slider.clientWidth < slider.scrollWidth - 1,
        );

        console.log(`canScrollLeft : ${canScrollLeft}`)
        console.log(`canScrollRight : ${canScrollRight}`)
    };

    useEffect(() => {
        const slider = sliderRef.current;
        if (!slider) return;

        checkScroll();

        slider.addEventListener("scroll", checkScroll);
        window.addEventListener("resize", checkScroll);


        

        return () => {
            slider.removeEventListener("scroll", checkScroll);
            window.removeEventListener("resize", checkScroll);
        };
    }, [products]);

    return (
        <div className="relative flex flex-col gap-8">
            <Carousel categories={categories} setCurrIdx={setCurrIdx} />
            {!isMobile && canScrollLeft && <LeftArrow sliderRef={sliderRef} />}
            {canScrollRight && <RightArrow sliderRef={sliderRef} />} 
                      
            <div
                className="relative flex overflow-x-scroll scrollbar-none gap-4 lg:gap-6"
                ref={sliderRef}
            >
                
                

                {products.map((product) => (
                    <ProductCard key={product.id} {...product} />
                ))}
            </div>
        </div>
    );
}
