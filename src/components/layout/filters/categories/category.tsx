'use client'

export default function Category({
    text,
    category,
    setCategory,
    index
} : {
    text : string,
    category : number | null,
    setCategory: React.Dispatch<React.SetStateAction<number | null>>;
    index : number
}){
    return (
        <button
                onClick={() => setCategory(prev => (prev === index ? null : index))}
                className={`
                    
                    border shadow-product p-2 rounded-2xl cursor-pointer
                    transition-colors duration-200 ease-in-out
                    ${
                        category === index
                            ? "bg-black text-white border-black hover:bg-[#2A2A2A]"
                            : "bg-white text-black border-custom-grey hover:bg-gray-100"
                    }
                    
    `}
            >
                <p className="text-[12px] font-semibold">{text}</p>
        </button>
    )
}