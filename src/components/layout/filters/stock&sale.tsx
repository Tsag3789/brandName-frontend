"use client";

export default function StockAndSale({
    inStock,
    setInStock,

    onSale,
    setOnSale,
}: {
    inStock: boolean;
    onSale: boolean;
    setInStock: React.Dispatch<React.SetStateAction<boolean>>;
    setOnSale: React.Dispatch<React.SetStateAction<boolean>>;
}) {
    return (
        <div className="flex gap-4 border-b border-b-custom-grey pb-4">
            <button
                onClick={() => setInStock((prev) => !prev)}
                className={`
                    border shadow-product p-2 rounded-2xl cursor-pointer
                    transition-colors duration-200 ease-in-out
                    ${
                        inStock
                            ? "bg-black text-white border-black hover:bg-[#2A2A2A]"
                            : "bg-white text-black border-custom-grey hover:bg-gray-100"
                    }
                    
    `}
            >
                <p className="text-[12px] font-semibold">Бэлэн байгаа</p>
            </button>
            <button
                onClick={() => setOnSale((prev) => !prev)}
                className={`
                    border shadow-product p-2 rounded-2xl cursor-pointer
                    transition-colors duration-200 ease-in-out
                    ${
                        onSale
                            ? "bg-black text-white border-black hover:bg-[#2A2A2A]"
                            : "bg-white text-black border-custom-grey hover:bg-gray-100"
                    }
                    
    `}
            >
                <p className="text-[12px] font-semibold">Хямдралтай</p>
            </button>
        </div>
    );
}
