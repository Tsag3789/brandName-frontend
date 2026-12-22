"use client";

import formatStock from "@/utils/formatStock";

export default function Count({
    quantity,
    setQuantity,
    stock,
}: {
    quantity: number;
    setQuantity: React.Dispatch<React.SetStateAction<number>>;
    stock: number;
}) {
    const decrease = () => {
        setQuantity((prev) => Math.max(1, prev - 1));
    };

    const increase = () => {
        setQuantity((prev) => Math.min(stock, prev + 1));
    };

    return (
        <div className="flex flex-col gap-2">
            <h1 className="font-bold text-[14px] md:text-[12px]">Тоо ширхэг</h1>
            <div className="flex gap-10 items-center">
                <div className="flex items-center gap-4 border border-custom-grey shadow-product rounded-sm p-2 px-5 select-none">
                    {/* Decrease Button */}
                    <button
                        onClick={decrease}
                        disabled={quantity <= 1}
                        className={`transition-all duration-200 ${
                            quantity <= 1
                                ? "cursor opacity-30"
                                : "cursor-pointer hover:scale-105 active:scale-95"
                        }`}
                    >
                        <svg
                            className="transition-transform duration-200"
                            width="15"
                            height="15"
                            viewBox="0 0 12 12"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M10 6H2"
                                strokeLinecap="round"
                                stroke="black"
                            />
                        </svg>
                    </button>

                    {/* Quantity */}
                    <p className="font-semibold min-w-4 text-center">{quantity}</p>

                    {/* Increase Button */}
                    <button
                        onClick={increase}
                        disabled={quantity >= stock}
                        className={`transition-all duration-200 ${
                            quantity >= stock
                                ? "cursor opacity-30"
                                : "cursor-pointer hover:scale-105 active:scale-95"
                        }`}
                    >
                        <svg
                            className="transition-transform duration-200"
                            width="20"
                            height="20"
                            viewBox="0 0 12 12"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M6 10V2M2 6H10"
                                strokeLinecap="round"
                                stroke="black"
                            />
                        </svg>
                    </button>
                </div>
                <div className="flex gap-4">
                    <p className="text-[14px] font-medium">Үлдэгдэл:</p>
                    <p className="text-[14px] font-medium">{formatStock(stock)}</p>
                </div>
            </div>
        </div>
    );
}
