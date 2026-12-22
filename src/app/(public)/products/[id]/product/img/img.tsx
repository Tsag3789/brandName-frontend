"use client";

import Image from "next/image";

import { Swiper, SwiperSlide } from "swiper/react";
import { LeftArrow , RightArrow } from "@/components/icons/arrows";

import "swiper/css";
import "swiper/css/navigation"

import { useRef, useState } from "react";
import type { Swiper as SwiperType } from "swiper";

export default function Images({ img }: { img: string[] }) {

    const [currIdx , setCurrIdx ] = useState(0)

    const swiperRef = useRef<SwiperType | null>(null)

    return (
        <div className="flex md:w-[55%] gap-5 justify-center items-center">
            <div className="hidden lg:flex flex-col w-50 items-center justify-center gap-2">
                {img.map((image, index) => (
                    <div key={index} onClick={() => {
                        swiperRef.current?.slideToLoop(index)
                    }}>
                        <Image
                            src={image}
                            alt={`image of product ${index}`}
                            width={100}
                            height={100}
                            className={`
                                    border-2
                                    transition-colors duration-200 hover:border-black
                                    ${index === currIdx ? `border-black` : `border-custom-grey`}
                                    w-15 h-15 rounded-sm 
                                
                                    cursor-pointer
                            `}
                            unoptimized
                        />
                    </div>
                ))}
            </div>
            <Swiper
                onSwiper={(swiper) => swiperRef.current = swiper}
                breakpoints={{
                    768 : {
                        slidesPerView : 1
                    },

                    
                }}
                slidesPerView={1.7} 
                spaceBetween={12} 
                centeredSlides={true}
                onSlideChange={(swiper) => setCurrIdx(swiper.realIndex)}
                className="relative group/imgContainer rounded-xl max-h-full md:max-w-full md:h-auto"
            >
                <LeftArrow sliderRef={swiperRef} hideUntilHover />
                <RightArrow sliderRef={swiperRef} hideUntilHover />
                
                {img.map((image, index) => (
                    <SwiperSlide key={index}>
                        <Image
                            src={image}
                            alt="image of product"
                            width={1000}
                            height={1000}
                            className="max-h-full object-cover rounded-xl md:object-contain"
                            unoptimized
                        />
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
}
