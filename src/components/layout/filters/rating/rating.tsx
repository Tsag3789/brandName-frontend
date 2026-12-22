

export default function RatingBtn({
    star,
    setStar,
    index
} : {
    index : number,
    star : number,
    setStar : React.Dispatch<React.SetStateAction<number>>
}){
    

    return (
        <button
                onClick={() => setStar(prev => prev === index ? 0 : index)}
                className={`
                    flex gap-1 justify-center items-center
                    border shadow-product px-5 py-2.5 rounded-2xl cursor-pointer
                    transition-colors duration-200 ease-in-out
                    ${
                        star === index
                            ? "bg-black text-white border-black hover:bg-[#2A2A2A]"
                            : "bg-white text-black border-custom-grey hover:bg-gray-100"
                    }
                    
    `}
            >
                {index !== 0 &&
                    <svg
                            key={star}
                            width="15"
                            height="15"
                            viewBox="0 0 24 24"
                            
                        >
                            

                            <path
                                className={`transition-color duration-200 ease-in-out ${star === index ? "fill-white" : "fill-black"}`}
                                d="M12 2 L15.1 8.6 L22.3 9.6 L17.1 14.7 L18.3 22 L12 18.6 L5.7 22 L6.9 14.7 L1.7 9.6 L8.9 8.6 Z"
                                fill="black"
                            />
                    </svg>
                }
                <p className="text-[12px] font-semibold">{`${index === 0 ? "Бүгд" : index + "+"}`}</p>
        </button>
    )
}