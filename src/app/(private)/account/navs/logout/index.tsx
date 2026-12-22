'use client'

import logout from "@/api/(access_token)/profile/logout";
import { useAuth } from "@/context/auth-context";

import { useRouter } from "next/navigation";

export default function Logout() {

    const router = useRouter()

    const { setIsAuthenticated } = useAuth()

    const onClickHandler = async () => {
        await logout()

        setIsAuthenticated(false)

        window.location.href = "/";

    }

    return (
        <button 
            onClick={onClickHandler}

            className="
                group cursor-pointer
                border border-[#FD5C5C]
                text-[#FD5C5C]
                flex items-center justify-center gap-3
                h-12 px-4 rounded-lg
                transition-all duration-300 ease-in-out
                hover:bg-[#FD5C5C]
                hover:text-white
                hover:shadow-md
            ">
            <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="transition-transform duration-300 group-hover:scale-110"
            >
                <path
                    d="M13.3327 10.8346V9.16797H5.83268V6.66797L1.66602 10.0013L5.83268 13.3346V10.8346H13.3327Z"
                    fill="currentColor"
                />
                <path
                    d="M16.6667 2.5H9.16667C8.2475 2.5 7.5 3.2475 7.5 4.16667V7.5H9.16667V4.16667H16.6667V15.8333H9.16667V12.5H7.5V15.8333C7.5 16.7525 8.2475 17.5 9.16667 17.5H16.6667C17.5858 17.5 18.3333 16.7525 18.3333 15.8333V4.16667C18.3333 3.2475 17.5858 2.5 16.6667 2.5Z"
                    fill="currentColor"
                />
            </svg>

            <p className="text-sm font-medium whitespace-nowrap">
                Гарах
            </p>
        </button>
    );
}
