"use client";

import {
    ChangeEvent,
    ChangeEventHandler,
    useEffect,
    useRef,
    useState,
} from "react";

import { useAuth } from "@/context/auth-context";

import { otp, verifyOtp } from "@/api/otp/otp";
import { useRouter, useSearchParams } from "next/navigation";

export function Inputs({
    setStep,
}: {
    setStep: React.Dispatch<React.SetStateAction<string>>;
}) {
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");

    const onClickHandler = () => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email.trim())) {
            setError("Зөв мэйл хаяг оруулна уу.");
            return;
        }

        setError("");
        setStep(email);

        otp(email);
    };

    return (
        <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
                <input
                    type="email"
                    placeholder="Мэйл хаяг"
                    value={email}
                    className={`border p-4 rounded-lg focus:outline-none focus:ring-0
                        ${
                            error
                                ? "border-red-500"
                                : "border-custom-grey focus:border-black"
                        }`}
                    onChange={(e) => {
                        setEmail(e.target.value);
                        setError("");
                    }}
                    aria-invalid={!!error}
                />

                {error && <p className="text-sm text-red-500">{error}</p>}
            </div>

            <button
                type="button"
                onClick={onClickHandler}
                className="min-h-13 rounded-sm shadow-product transition-colors duration-200 select-none bg-black cursor-pointer hover:bg-black-hover"
            >
                <p className="text-white">Үргэлжлүүлэх</p>
            </button>
        </div>
    );
}

export function OTPInput({
    email,
    setStep,
}: {
    email: string;
    setStep: React.Dispatch<React.SetStateAction<string>>;
}) {
    const searchParams = useSearchParams();
    const router = useRouter();
    const callbackUrl = searchParams.get("callbackUrl");

    const [otp, setOtp] = useState(["", "", "", "", "", ""]);
    const [error, setError] = useState(0);
    const { setIsAuthenticated } = useAuth();

    const currInputRef = useRef<(HTMLInputElement | null)[]>([]);

    useEffect(() => {
        if (currInputRef.current[0]) {
            currInputRef.current[0].focus();
        }
    }, []);
    useEffect(() => {
        async function verify() {
            const code = otp.join("");

            if (code.length !== otp.length || otp.some((char) => char === "")) {
                return;
            }

            try {
                const valid = await verifyOtp(email, code);

                if (valid) {
                    // Successfully logged in
                    setIsAuthenticated(true);

                    const destination =
                        callbackUrl?.startsWith("/") &&
                        !callbackUrl?.startsWith("//")
                            ? callbackUrl
                            : "/";
                    router.replace(destination);
                    return;
                }

                setError((prev) => prev + 1);
                setOtp(["", "", "", "", "", ""]);

                currInputRef.current[0]?.focus();
            } catch (error) {
                console.error(error);
            }
        }

        verify();
    }, [otp, email]);

    const handleOnChange = (
        e: ChangeEvent<HTMLInputElement>,
        index: number,
    ) => {
        console.log("changing");
        const value = e.target.value;
        setOtp((prev) => {
            const newOtp = [...prev];
            newOtp[index] = value.substring(value.length - 1);
            {
                /* allowing an only one input */
            }
            return newOtp;
        });
        if (index < otp.length - 1) currInputRef.current[index + 1]?.focus();
    };

    const handleKeyDown = (
        e: React.KeyboardEvent<HTMLInputElement>,
        index: number,
    ) => {
        if (e.key !== "Backspace") return;

        if (otp[index] !== "") {
            setOtp((prev) => {
                const newOtp = [...prev];
                newOtp[index] = "";
                return newOtp;
            });
        } else if (index > 0) {
            currInputRef.current[index - 1]?.focus();

            setOtp((prev) => {
                const newOtp = [...prev];
                newOtp[index - 1] = "";
                return newOtp;
            });
        }
    };

    const handleClick = (index: number) => {
        currInputRef.current[index]?.setSelectionRange(1, 1);
    };

    return (
        <div>
            <div className="flex gap-4 ">
                {otp.map((value, index) => {
                    return (
                        <input
                            ref={(el) => {
                                currInputRef.current[index] = el;
                            }}
                            key={index}
                            type="text"
                            value={value}
                            className={`
                                bg-gray-100 border border-custom-grey w-10 h-15 rounded-lg text-center font-bold focus:outline-none focus:ring-0 focus:border-black focus:border-2
                                
                                `}
                            onChange={(e) => handleOnChange(e, index)}
                            onKeyDown={(e) => handleKeyDown(e, index)}
                            onClick={() => handleClick(index)}
                        />
                    );
                })}
            </div>
            {error > 0 && (
                <p className="text-sm text-red-500">
                    Буруу код байна . Дахин оролдоно уу.
                </p>
            )}
            <button
                type="button"
                onClick={() => setStep("email")}
                className="
                            mt-4 min-h-13 w-full
                            rounded-sm
                            border border-custom-grey
                            bg-white text-black
                            text-sm font-medium
                            shadow-product
                            transition-colors duration-200
                            hover:bg-black/[0.03]
                            active:bg-black/[0.06]
                            focus-visible:outline-none
                            focus-visible:ring-2 focus-visible:ring-black
                            cursor-pointer
                        "
            >
                Буцах
            </button>
        </div>
    );
}
