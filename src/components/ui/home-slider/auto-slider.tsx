"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function AutoSlider() {
    const imgs: string[] = [
        "/slider/a1.jpg",
        "/slider/acne.jpg",
        "/slider/anti-age.jpg",
        "/slider/body-care.jpg",
        "/slider/cleansers.jpg",
    ];

    const [currIdx, setCurrIdx] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrIdx((prev) => (prev + 1) % imgs.length);
        }, 4000);

        return () => clearInterval(interval);
    }, [imgs.length]);

    return (
        <div className="relative w-full h-100 md:h-110 rounded-2xl overflow-hidden z-0">
            {imgs.map((img, index) => (
                <div
                    key={img}
                    className={`absolute inset-0 transition-all duration-1000 ease-in-out
                        ${
                            currIdx === index
                                ? "opacity-100 scale-100"
                                : "opacity-0 scale-105"
                        }`}
                >
                    <Image
                        src={img}
                        alt="Slider image"
                        fill
                        priority={index === 0}
                        sizes="100vw"
                        className="object-cover object-center"
                    />
                </div>
            ))}
        </div>
    );
}
