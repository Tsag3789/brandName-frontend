"use client";

import { useState } from "react";
import Reviews from "./reviews/reviews";

export default function Navigator({
    description,
    ingredients,
    rating,
    reviews 
}: {
    description: string | null;
    ingredients: string | null;
    rating : number,
    reviews : number
}) {
    const DESCRIPTION = 1;
    const INGREDIENTS = 2;
    const REVIEWS = 3;

    const [currentNavigation, setCurrentNavigation] = useState(DESCRIPTION);

    return (
        <section className="flex flex-col gap-4">
            <div className="border-b border-black  flex items-center justify-between py-2">
                <button
                    className={`transition-color duration-200 hover:text-black font-bold cursor-pointer ${currentNavigation === DESCRIPTION ? "text-black" : "text-text-grey"}`}
                    onClick={() => setCurrentNavigation(DESCRIPTION)}
                >
                    Дэлгэрэнгүй
                </button>
                <button
                    className={`transition-color duration-200 hover:text-black font-bold cursor-pointer ${currentNavigation === INGREDIENTS ? "text-black" : "text-text-grey"}`}
                    onClick={() => setCurrentNavigation(INGREDIENTS)}
                >
                    Орц найрлага
                </button>
                <button
                    className={`transition-color duration-200 hover:text-black font-bold cursor-pointer ${currentNavigation === REVIEWS ? "text-black" : "text-text-grey"}`}
                    onClick={() => setCurrentNavigation(REVIEWS)}
                >
                    Сэтгэгдэл
                </button>
            </div>
            <div>
                {currentNavigation === 1 && <p className="font-semibold text-[12px] leading-5">{description}</p>}
                {currentNavigation === 2 && <p className="font-semibold text-[12px] leading-5" >{ingredients}</p>}
                {currentNavigation === 3 && <Reviews rating = {rating} review = {reviews} />}
            </div>
        </section>
    );
}
