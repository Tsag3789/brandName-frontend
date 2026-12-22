"use client";

import { AddressType } from "@/types/address/address"; 

type AddressCardProps = AddressType & {
    onEdit?: (id: string) => void;
    onDelete?: (id: string) => void;
};

export default function AddressCard({
    id,
    name,
    phone_number,
    city,
    district,
    khoroo,
    additional_info,
    onEdit,
    onDelete,
}: AddressCardProps) {
    return (
        <div
            className={`border rounded-lg p-4 transition-all
                
                        border-custom-grey hover:border-gray-400
                }`}
        >
            <div className="flex items-center justify-between">
                <h2 className="font-bold">{name}</h2>

                <div className="flex items-center gap-3">
                    {/* Edit Button */}
                    <button
                        type="button"
                        onClick={(e) => {
                            e.stopPropagation();
                            onEdit?.(id);
                        }}
                        className="cursor-pointer border border-custom-grey rounded-full p-1 transition-all duration-200 hover:shadow-product hover:scale-105"
                        aria-label="Edit address"
                    >
                        <svg
                            width="15"
                            height="15"
                            viewBox="0 0 10 10"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <g clipPath="url(#clip0_493_3300)">
                                <path
                                    d="M1.80542 6.68815L6.90417 1.58898C7.1056 1.39622 7.37451 1.28999 7.6533 1.29303C7.93209 1.29608 8.19861 1.40816 8.39579 1.60528C8.59296 1.8024 8.70512 2.06889 8.70824 2.34768C8.71137 2.62648 8.60521 2.89541 8.4125 3.0969L3.31292 8.19607C3.19658 8.31241 3.04841 8.39171 2.88708 8.42398L1.25 8.75148L1.5775 7.11398C1.60977 6.95265 1.68907 6.80448 1.80542 6.68815Z"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    stroke="black"
                                />
                                <path
                                    d="M6.04102 2.71094L7.29102 3.96094"
                                    stroke="black"
                                />
                            </g>
                            <defs>
                                <clipPath id="clip0_493_3300">
                                    <rect width="10" height="10" fill="white" />
                                </clipPath>
                            </defs>
                        </svg>
                    </button>

                    {/* Delete Button */}
                    <button
                        type="button"
                        onClick={(e) => {
                            e.stopPropagation();
                            onDelete?.(id);
                        }}
                        className="cursor-pointer border border-custom-grey rounded-full p-1 transition-all duration-200 hover:shadow-product hover:scale-105"
                        aria-label="Delete address"
                    >
                        <svg
                            className="transition-transform duration-200 hover:scale-105"
                            width="15"
                            height="15"
                            viewBox="0 0 12 12"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <g clipPath="url(#clip0_491_3093)">
                                <path
                                    d="M0.666016 2.66797H10.666M4.66602 5.16797V7.66797M6.66602 5.16797V7.66797M1.66602 2.66797H9.66602L8.87602 9.77797C8.84894 10.0227 8.73255 10.2488 8.54914 10.413C8.36573 10.5772 8.1282 10.668 7.88202 10.668H3.45002C3.20383 10.668 2.9663 10.5772 2.78289 10.413C2.59948 10.2488 2.4831 10.0227 2.45602 9.77797L1.66602 2.66797ZM3.33852 1.24147C3.41939 1.06995 3.54737 0.924967 3.70752 0.823424C3.86767 0.721881 4.05339 0.667967 4.24302 0.667969H7.08902C7.27873 0.667872 7.46456 0.721742 7.6248 0.82329C7.78505 0.924839 7.9131 1.06988 7.99402 1.24147L8.66602 2.66797H2.66602L3.33852 1.24147Z"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    stroke="#FD5C5C"
                                />
                            </g>
                            <defs>
                                <clipPath id="clip0_491_3093">
                                    <rect width="12" height="12" fill="white" />
                                </clipPath>
                            </defs>
                        </svg>
                    </button>
                </div>
            </div>

            <div className="mt-2 text-sm space-y-1">
                <p>{phone_number}</p>
                <p>
                    {city}, {district}, {khoroo}
                </p>
                <p className="text-gray-500">{additional_info}</p>
            </div>
        </div>
    );
}
