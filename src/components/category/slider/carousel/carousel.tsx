"use client";

import { useRef } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import { CategoryType } from "@/types/category/category";
import { Brand } from "@/types/brand/brand";

export default function Carousel({
    categories,
    setCurrIdx,
}: {
    categories: CategoryType[] | Brand[];
    setCurrIdx: React.Dispatch<React.SetStateAction<number>>;
}) {
    //call setActive index

    const swiperRef = useRef<SwiperType | null>(null);

    return (
        <div className="w-full overflow-hidden touch-pan-y carousel-text-fade">
            <Swiper
                onSwiper={(swiper) => {
                    swiperRef.current = swiper;
                }}
                onSlideChange={(swiper) => {
                    setCurrIdx(categories[swiper.realIndex].id);
                }}
                slidesPerView="auto"
                centeredSlides={true}
                spaceBetween={64}
                loop={true}
                simulateTouch={true}
                allowTouchMove={true}
                touchEventsTarget="container"
                className="w-full"
            >
                {categories.map((category, index) => (
                    <SwiperSlide
                        key={category.id}
                        className="
                            
                        
                            w-fit!
                            text-gray-300
                            transition-colors
                            duration-300
                            [&.swiper-slide-active]:text-black
                        
                        "
                    >
                        <h2
                            onClick={() =>
                                swiperRef.current?.slideToLoop(index)
                            }
                            className="whitespace-nowrap cursor-pointer text-[clamp(2.625rem,10vw,6rem)] font-black hover:text-black"
                        >
                            {category.name}
                        </h2>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
}
