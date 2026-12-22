"use client";
import { Brand } from "@/types/brand/brand";
import { ProductCardType } from "@/types/product/product";
import { useEffect, useRef, useState } from "react";
import Carousel from "../category/slider/carousel/carousel";
import { LeftArrow, RightArrow } from "../icons/arrows";
import ProductCard from "../cards/product/product";
import { getProductsByBrandId } from "@/api/(public)/brands/brands.client";

export default function CarouselCSR({ brands }: { brands: Brand[] }) {
    console.log(brands)

    const [currBrandId, setCurrBrandId] = useState(brands[0].id);

    const [products, setProducts] = useState<ProductCardType[]>([]);

    useEffect(() => {
        async function fetchProducts() {
            const result = await getProductsByBrandId(currBrandId);
            setProducts(result);
        }

        fetchProducts();
    }, [currBrandId , brands]);

    const sliderRef = useRef<HTMLDivElement>(null);

    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(false);

    const canScroll = () => {
        const slider = sliderRef.current;
        if (!slider) return;

        setCanScrollLeft(slider.scrollLeft > 0);

        setCanScrollRight(
            slider.scrollLeft + slider.clientWidth < slider.scrollWidth - 1,
        );
    };

    useEffect(() => {
        const slider = sliderRef.current;
        if (!slider) return;

        canScroll();

        slider.addEventListener("scroll", canScroll);
        window.addEventListener("resize", canScroll);

        return () => {
            slider.removeEventListener("scroll", canScroll);
            window.removeEventListener("resize", canScroll);
        };
    }, [products]);

    return (
        <div className="relative">
            <Carousel categories={brands} setCurrIdx={setCurrBrandId} />
            {canScrollLeft && <LeftArrow sliderRef={sliderRef} />}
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
