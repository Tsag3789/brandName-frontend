"use client";

import Image from "next/image";
import {Inputs , OTPInput} from "./input";
import { useState } from "react";

export default function LoginOrRegister() {
    const [step, setStep] = useState("email");

    return (
        <div className="fixed inset-0 flex flex-col gap-6 justify-center items-center border">
            {step === "email" ? (
                <>
                    <div className="flex flex-col justify-center items-center">
                        <Image
                            src="/logo.svg"
                            alt="logo"
                            width={100}
                            height={100}
                        />
                        <div className="text-center">
                            <h1 className="font-bold text-[24px] lg:text-[32px]">Нэвтрэх</h1>
                            <p className="font-medium text-text-grey text-[12px] lg:text-[14px]">
                                бүртгүүлэх
                            </p>
                        </div>
                    </div>
                    <Inputs setStep = {setStep} />
                    <p className="text-[12px] text-center text-text-grey font-medium">
                        Үргэлжлүүлэхийн тулд бидний нууцлалын бодлого болон
                        үйлчилгээний нөхцөлтэй танилцаарай.
                    </p>{" "}
                </>
            ) : (
                <>
                    <div className="flex flex-col justify-center items-center">
                        <Image
                                src="/email_notification.svg"
                                alt="logo"
                                width={100}
                                height={100}
                            />
                        <div className="text-center">
                                <h1 className="font-bold text-[24px] lg:text-[32px]">Баталгаажуулалт</h1>
                                <p className="font-medium text-text-grey text-[12px]">
                                    Таны {step} хаягт илгээсэн 6 оронтой кодыг хийнэ үү.
                                </p>
                            </div>
                    </div>
                    <OTPInput email = {step} setStep = {setStep} />

                </>

            )}
        </div>
    );
}
