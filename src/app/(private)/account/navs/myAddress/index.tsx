import Link from "next/link";
import { BASE_URL } from "@/config/url";

export default function MyAddress() {
    return (
        <Link href={`${BASE_URL}/account/address`} className="transition-shadows cursor-pointer duration-300 shadow-product group border border-custom-grey flex items-center justify-center gap-3 h-12 px-3 rounded-lg hover:bg-gray-50 transition-colors">
            <div className=" bg-custom-grey rounded-full size-9 flex items-center justify-center shrink-0">
            
                <svg
                    width="18"
                    height="18"
                    viewBox="0 0 12 12"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="transition-transform duration-300 group-hover:scale-110"
                >
                    <path
                        d="M7.5 5C7.5 5.82843 6.82843 6.5 6 6.5C5.17157 6.5 4.5 5.82843 4.5 5C4.5 4.17157 5.17157 3.5 6 3.5C6.82843 3.5 7.5 4.17157 7.5 5Z"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        stroke="black"
                    />
                    <path
                        d="M6 1C4.93913 1 3.92172 1.42143 3.17157 2.17157C2.42143 2.92172 2 3.93913 2 5C2 5.946 2.201 6.565 2.75 7.25L6 11L9.25 7.25C9.799 6.565 10 5.946 10 5C10 3.93913 9.57857 2.92172 8.82843 2.17157C8.07828 1.42143 7.06087 1 6 1Z"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        stroke="black"
                    />
                </svg>
            </div>

            <p className="text-sm font-medium whitespace-nowrap">
                Миний хаяг
            </p>
        </Link>
    );
}
