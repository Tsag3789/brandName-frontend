"use client";
import { formatPrice } from "@/utils/formatPrice";

const MAX = 1000000


export function PriceInputs({
    minPrice,
    maxPrice,
    setMinPrice,
    setMaxPrice,
}: {
    minPrice: number;
    maxPrice: number;
    setMinPrice: React.Dispatch<React.SetStateAction<number>>;
    setMaxPrice: React.Dispatch<React.SetStateAction<number>>;
}) {
    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement>,
        setState: React.Dispatch<React.SetStateAction<number>>,
    ) => {
        const nonFixedPrice : string = e.target.value

        let fixedPrice : string = "";

        for (const char of nonFixedPrice){
            if (char === ',') continue;
            fixedPrice += char
        }

        const price = Number(fixedPrice)

        if (price > MAX) setState(MAX);
        else setState(Math.min(MAX,price));
    };

    return (
        <div className="flex gap-4 items-center justify-between">
            {/* Minimum price */}
            <div className="relative size-full">
                <input
                    className="
                border w-full border-custom-grey
                text-center py-1 pr-7 rounded-lg
                focus:outline-none focus:ring-0
            "
                    type="text"
                    inputMode="numeric"
                    value={formatPrice(minPrice)}
                    onChange={(e) => handleChange(e, setMinPrice)}
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                    ₮
                </span>
            </div>

            <div className="bg-custom-grey h-1 w-10 rounded-full" />

            {/* Maximum price */}
            <div className="relative size-full">
                <input
                    className="
                            border w-full border-custom-grey
                            text-center py-1 pr-7 rounded-lg
                            focus:outline-none focus:ring-0
                        "
                    type="text"
                    inputMode="numeric"
                    value={formatPrice(maxPrice)}
                    onChange={(e) => handleChange(e, setMaxPrice)}
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                    ₮
                </span>
            </div>
        </div>
    );
}

export function PriceSlider({
    minPrice,
    maxPrice,
    setMinPrice,
    setMaxPrice,
}: {
    minPrice: number;
    maxPrice: number;
    setMinPrice: React.Dispatch<React.SetStateAction<number>>;
    setMaxPrice: React.Dispatch<React.SetStateAction<number>>;
}) {
    const min = 0;
    const max = 1000000;
    const step = 1000;

    const left = (minPrice / max) * 100;
    const right = 100 - ((maxPrice - min) / (max - min)) * 100;

    return (
        <div className="w-full space-y-5">
            {/* Slider container */}
            <div className="relative flex h-6 w-full items-center">
                {/* Background track */}
                <div
                    className="
                    absolute
                    inset-x-0
                    h-1.5
                    rounded-full
                    bg-gray-200
                "
                />

                {/* Active track */}
                <div
                    style={{
                        left: `${left}%`,
                        right: `${right}%`,
                    }}
                    className="
                        absolute
                        h-1.5
                        rounded-full
                        bg-black
                    "
                />

                {/* Minimum input */}
                <input
                    type="range"
                    min={min}
                    max={max}
                    step={step}
                    value={minPrice}
                    aria-label="Minimum price"
                    onChange={(e) => {
                        const value = Number(e.target.value);
                        setMinPrice(Math.min(value, maxPrice - step));
                    }}
                    className="
                        cursor-pointer
                        pointer-events-none
                        absolute
                        inset-0
                        z-30
                        m-0
                        h-full
                        w-full
                        appearance-none
                        bg-transparent
                        [&::-webkit-slider-runnable-track]:bg-transparent
                        [&::-moz-range-track]:bg-transparent
                        [&::-webkit-slider-thumb]:pointer-events-auto
                        [&::-webkit-slider-thumb]:size-5
                        [&::-webkit-slider-thumb]:appearance-none
                        [&::-webkit-slider-thumb]:rounded-full
                        [&::-webkit-slider-thumb]:border-2
                        [&::-webkit-slider-thumb]:border-white
                        [&::-webkit-slider-thumb]:bg-black
                        [&::-webkit-slider-thumb]:shadow
                        [&::-moz-range-thumb]:pointer-events-auto
                        [&::-moz-range-thumb]:size-4
                        [&::-moz-range-thumb]:rounded-full
                        [&::-moz-range-thumb]:border-2
                        [&::-moz-range-thumb]:border-white
                        [&::-moz-range-thumb]:bg-black
                    "
                />

                {/* Maximum input */}
                <input
                    type="range"
                    min={min}
                    max={max}
                    step={step}
                    value={maxPrice}
                    aria-label="Maximum price"
                    onChange={(e) => {
                        const value = Number(e.target.value);
                        setMaxPrice(Math.max(value, minPrice + step));
                    }}
                    className="
                        cursor-pointer
                        pointer-events-none
                        absolute
                        inset-0
                        z-20
                        m-0
                        h-full
                        w-full
                        appearance-none
                        bg-transparent
                        [&::-webkit-slider-runnable-track]:bg-transparent
                        [&::-moz-range-track]:bg-transparent
                        [&::-webkit-slider-thumb]:pointer-events-auto
                        [&::-webkit-slider-thumb]:size-5
                        [&::-webkit-slider-thumb]:appearance-none
                        [&::-webkit-slider-thumb]:rounded-full
                        [&::-webkit-slider-thumb]:border-2
                        [&::-webkit-slider-thumb]:border-white
                        [&::-webkit-slider-thumb]:bg-black
                        [&::-webkit-slider-thumb]:shadow
                        [&::-moz-range-thumb]:pointer-events-auto
                        [&::-moz-range-thumb]:size-4
                        [&::-moz-range-thumb]:rounded-full
                        [&::-moz-range-thumb]:border-2
                        [&::-moz-range-thumb]:border-white
                        [&::-moz-range-thumb]:bg-black
                    "
                />
            </div>
        </div>
    );
}



type Props = {
    priceSort: string;
    setPriceSort: React.Dispatch<React.SetStateAction<string>>;
};

export function PriceButtons({ priceSort, setPriceSort }: Props) {
    return (
        <div className="flex gap-4">
            <button
                onClick={() =>
                    setPriceSort(prev =>
                        prev === "price_asc" ? "" : "price_asc"
                    )
                }
                className={`
                    w-1/2 border shadow-product p-2 rounded-2xl cursor-pointer
                    transition-colors duration-200 ease-in-out
                    ${
                        priceSort === "price_asc"
                            ? "bg-black text-white border-black hover:bg-black-hover"
                            : "bg-white text-black border-custom-grey hover:bg-gray-100"
                    }
                `}
            >
                <p className="text-[12px] font-semibold">Үнэ өсөхөөр</p>
            </button>

            <button
                onClick={() =>
                    setPriceSort(prev =>
                        prev === "price_desc" ? "" : "price_desc"
                    )
                }
                className={`
                    w-1/2 border shadow-product p-2 rounded-2xl cursor-pointer
                    transition-colors duration-200 ease-in-out
                    ${
                        priceSort === "price_desc"
                            ? "bg-black text-white border-black hover:bg-black-hover"
                            : "bg-white text-black border-custom-grey hover:bg-gray-100"
                    }
                `}
            >
                <p className="text-[12px] font-semibold">Үнэ буурахаар</p>
            </button>
        </div>
    );
}

