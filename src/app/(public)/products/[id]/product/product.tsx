"use client";

import Images from "./img/img";
import Info from "./info/info";
import Navigator from "./navigator/navigator";
import { useEffect, useRef, useState } from "react";
import { AddToCart, Save } from "./info/buttons";
import Count from "./count";
import { ProductPageType } from "@/types/product/product";


export default function ProductPage({
    id,
    brand_name,
    name,
    price,
    sale_by_percent,
    stock,
    reviews,
    rating,
    images,
    description,
    ingredients,
}: ProductPageType) {
    const [quantity , setQuantity ] = useState(1)

    const parentRef = useRef<HTMLDivElement>(null);
    const rightRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const parent = parentRef.current;
        const right = rightRef.current;

        if (!parent || !right) return;

        const scrollContent = (delta: number): void => {
            const max = right.scrollHeight - right.clientHeight;
            const current = right.scrollTop;

            const next = Math.max(0, Math.min(max, current + delta));
            const consumed = next - current;
            const remaining = delta - consumed;

            right.scrollTop = next;

            if (remaining !== 0) {
                window.scrollBy(0, remaining);
            }
        };

        const handleWheel = (e: WheelEvent): void => {
            if (e.deltaY === 0) return;

            e.preventDefault();
            scrollContent(e.deltaY);
        };

        let lastY = 0;

        const handleTouchStart = (e: TouchEvent): void => {
            if (e.touches.length !== 1) return;
            lastY = e.touches[0].clientY;
        };

        const handleTouchMove = (e: TouchEvent): void => {
            if (e.touches.length !== 1) return;

            e.preventDefault();

            const currentY = e.touches[0].clientY;
            const delta = lastY - currentY;

            lastY = currentY;
            scrollContent(delta);
        };

        parent.addEventListener("wheel", handleWheel, {
            passive: false,
        });

        parent.addEventListener("touchstart", handleTouchStart, {
            passive: true,
        });

        parent.addEventListener("touchmove", handleTouchMove, {
            passive: false,
        });

        return () => {
            parent.removeEventListener("wheel", handleWheel);
            parent.removeEventListener("touchstart", handleTouchStart);
            parent.removeEventListener("touchmove", handleTouchMove);
        };
    }, []);

    return (
        <div
            ref={parentRef}
            className="flex flex-col gap-10  md:h-175 md:flex-row"
        >
            <Images img={images} />

            <div
                ref={rightRef}
                className="flex min-h-0 flex-1 flex-col gap-10 overflow-y-auto scrollbar-none"
            >
                <Info
                    brand={brand_name}
                    name={name}
                    price={price}
                    sale={sale_by_percent}
                    reviews={reviews}
                    rating={rating}
                />

                <Count stock={stock} quantity={quantity} setQuantity={setQuantity} />

                <div className="flex flex-col gap-4">
                    <AddToCart id={id} stock = {stock} quantity = {quantity} />
                    <Save id={id} />
                </div>

                <Navigator
                    description={description}
                    ingredients={ingredients}
                    rating={rating}
                    reviews={reviews}
                />
            </div>
        </div>
    );
}
