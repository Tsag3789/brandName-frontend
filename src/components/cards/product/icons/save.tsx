"use client";

import { useEffect, useState } from "react";
import { isMobileDevice } from "@/utils/isMobile";
import { useSaved } from "@/context/saved-context";
import useSave from "@/hooks/save";

export default function Save({id} : {id : string}) {
    const { saved } = useSaved()
    const save = useSave()

    const [isMobile] = useState(isMobileDevice());

    const isSaved = saved.has(id)
    

    return (
        <button
            onClick={(e) => {
                e.preventDefault(); // prevents the browser's default link navigation
                e.stopPropagation(); //prevents parent click handlers from executing
                save(id , isSaved)

                //save it on account
            }}
            className={`
                    ${isSaved ? `flex` : isMobile ? `flex` : `hidden`}

                    group/save-btn
                    absolute bottom-3 right-3 z-10
                    
                    group-hover:flex
                    items-center justify-center
                    rounded-full p-1
                    

                    bg-[#C5C5C5]/50
                    cursor-pointer

                    transition-color
                    duration-200

                    hover:bg-[#A0A0A0]/50
            `}
        >
            <svg
                className="transition-transform duration-200 group-hover/save-btn:scale-110"
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
            >
                <title>heart</title>
                <path
                    fill={isSaved ? "white" : "none"}
                    stroke="white"
                    strokeDasharray="30"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 8c0 0 0 0 -0.76 -1c-0.88 -1.16 -2.18 -2 -3.74 -2c-2.49 0 -4.5 2.01 -4.5 4.5c0 0.93 0.28 1.79 0.76 2.5c0.81 1.21 8.24 9 8.24 9M12 8c0 0 0 0 0.76 -1c0.88 -1.16 2.18 -2 3.74 -2c2.49 0 4.5 2.01 4.5 4.5c0 0.93 -0.28 1.79 -0.76 2.5c-0.81 1.21 -8.24 9 -8.24 9"
                >
                    <animate
                        fill="freeze"
                        attributeName="stroke-dashoffset"
                        dur="0.6s"
                        values="30;0"
                    />
                </path>
            </svg>
        </button>
    );
}
