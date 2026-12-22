"use client";

import { isMobileDevice } from "@/utils/isMobile";
import { useEffect, useRef, useState } from "react";
import { LeftArrow, RightArrow } from "../icons/arrows";
import HomeHeaderSliderComponent from "../cards/homeHeaderSlider";
import { ProductCardType } from "@/types/product/product";
import { Brand } from "@/types/brand/brand";
import ProductCard from "../cards/product/product";

type BrandWithImg = Brand & {
    img: string;
};

export default function SlideContainer({
    values,
}: {
    values: BrandWithImg[] | ProductCardType[];
}) {
    const sliderRef = useRef<HTMLDivElement>(null);

    const [isMobile] = useState(isMobileDevice());

    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(false);

    const checkScroll = () => {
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

        checkScroll();

        slider.addEventListener("scroll", checkScroll);
        window.addEventListener("resize", checkScroll);

        return () => {
            slider.removeEventListener("scroll", checkScroll);
            window.removeEventListener("resize", checkScroll);
        };
    }, [values]);

    const isBrand = (
        value: BrandWithImg | ProductCardType,
    ): value is BrandWithImg => {
        return !("price" in value);
    };

    return (
        <div className="relative group/imgContainer mb-6">
            {!isMobile && canScrollLeft && (
                <LeftArrow sliderRef={sliderRef} hideUntilHover />
            )}

            {!isMobile && canScrollRight && (
                <RightArrow sliderRef={sliderRef} hideUntilHover />
            )}

            <div
                className={`relative flex overflow-x-scroll scrollbar-none gap-4 md:gap-7 lg:gap-10 ${isBrand(values[0]) && "gap-10" }`}
                ref={sliderRef}
            >
                {values.map((value, index) => {
                    if (isBrand(value))
                        return (
                            <HomeHeaderSliderComponent
                                category={value}
                                key={index}
                            />
                        );
                    return <ProductCard key={value.id} {...value} />;
                })}
            </div>
        </div>
    );
}
