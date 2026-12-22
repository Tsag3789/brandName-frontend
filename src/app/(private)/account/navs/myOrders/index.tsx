import Link from "next/link";
import { BASE_URL } from "@/config/url";

export default function MyOrders() {
    return (
        <Link href={`${BASE_URL}/orders`} className="transition-shadows cursor-pointer duration-300 shadow-product group border border-custom-grey flex items-center justify-center gap-3 h-12 px-3 rounded-lg hover:bg-gray-50 transition-colors">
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
                        d="M5.5145 1.27029C5.66302 1.18781 5.83011 1.14453 6 1.14453C6.16989 1.14453 6.33698 1.18781 6.4855 1.27029L10.243 3.35729C10.3209 3.40061 10.3858 3.46397 10.431 3.54081C10.4762 3.61764 10.5 3.70516 10.5 3.79429V7.91179C10.5 8.0902 10.4524 8.26537 10.3619 8.41914C10.2714 8.57291 10.1415 8.69968 9.9855 8.78629L6.4855 10.7303C6.33698 10.8128 6.16989 10.8561 6 10.8561C5.83011 10.8561 5.66302 10.8128 5.5145 10.7303L2.0145 8.78579C1.85868 8.69926 1.72882 8.57265 1.63836 8.41907C1.5479 8.2655 1.50013 8.09053 1.5 7.91229V3.79429C1.5 3.70516 1.52382 3.61764 1.56901 3.54081C1.61419 3.46397 1.6791 3.40061 1.757 3.35729L5.5145 1.27029Z"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        stroke="black"
                    />
                    <path
                        d="M1.5 3.5L6 6M6 6L10.5 3.5M6 6V11"
                        strokeLinejoin="round"
                        stroke="black"
                    />
                    <path
                        d="M3.75 4.75L8.25 2.25M3 6.164L4.5 7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        stroke="black"
                    />
                </svg>
            </div>

            <p className="text-sm font-medium whitespace-nowrap">
                Миний захиалга
            </p>
        </Link>
    );
}
