'use client'

export default function AddAddress({onModal} : {onModal : () => void}) {
    return (
        <button onClick={onModal} className="flex items-center gap-2 bg-black hover:bg-black-hover rounded-sm px-4 py-1 transition-colors duration-200 cursor-pointer group">
            <svg
                className="transition-transform duration-200 group-hover:scale-105"
                width="21"
                height="21"
                viewBox="0 0 12 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    d="M6 10V2M2 6H10"
                    strokeLinecap="round"
                    stroke="white"
                />
            </svg>

            <p className="text-white transition-colors duration-200">
                Хаяг нэмэх
            </p>
        </button>
    );
}