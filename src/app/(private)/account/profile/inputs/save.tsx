"use client";

import { patchUser } from "@/api/(access_token)/profile/patch-user";
import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Save({
    firstName,
    lastName,
    phoneNumber,
}: {
    firstName: string;
    lastName: string;
    phoneNumber: string;
}) {
    const router = useRouter();
    const { setUser } = useAuth();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const onClickHandler = async () => {
        try {
            setLoading(true);
            setError("");

            await patchUser(firstName, lastName, phoneNumber);
            setUser((prev) => {
                if (!prev) return prev;

                return {
                    ...prev,
                    ...(firstName !== "" && { first_name: firstName }),
                    ...(lastName !== "" && { last_name: lastName }),
                    ...(phoneNumber !== "" && { phone_number: phoneNumber }),
                };
            });
            router.refresh();
        } catch (err) {
            setError(err instanceof Error ? err.message : "Update failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <button
                onClick={onClickHandler}
                disabled={loading}
                className="
                    absolute top-0 right-0
                    px-4 min-h-10 rounded-sm shadow-product
                    transition-colors duration-200
                    bg-black cursor-pointer hover:bg-black-hover
                    disabled:opacity-50 disabled:cursor-not-allowed
                "
            >
                <p className="text-white font-medium text-[12px]">
                    {loading ? "Шинэчилж байна..." : "Шинэчлэх"}
                </p>
            </button>

            {error && <p className="text-red-500 text-sm">{error}</p>}
        </>
    );
}
