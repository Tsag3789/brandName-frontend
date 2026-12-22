

"use client";

import { useEffect, useState } from "react";
import Input from "@/components/ui/input/input";
import Save from "./save";

export default function Inputs() {
    const { user } = useAuth();

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");

    // Initialize/synchronize inputs when user data becomes available.
    useEffect(() => {
        if (!user) return;

        setFirstName(user.first_name ?? "");
        setLastName(user.last_name ?? "");
        setPhoneNumber(user.phone_number ?? "");
    }, [user]);

    // Derive this directly instead of storing it in state.
    const isChanged =
        firstName !== (user?.first_name ?? "") ||
        lastName !== (user?.last_name ?? "") ||
        (phoneNumber !== (user?.phone_number ?? "") && phoneNumber.length === 8);

    return (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <Input
                type="text"
                placeholder="Нэр"
                value={firstName}
                setValue={setFirstName}
            />

            <Input
                type="text"
                placeholder="Овог"
                value={lastName}
                setValue={setLastName}
            />

            <Input
                type="tel"
                placeholder="Утасны дугаар"
                value={phoneNumber}
                setValue={setPhoneNumber}
            />

            <LockedEmail email={user?.email ?? ""} />

            {isChanged && (
                <Save
                    firstName={firstName !== (user?.first_name ?? "") ? firstName : ""}
                    lastName={lastName !== (user?.last_name ?? "") ? lastName : ""}
                    phoneNumber={phoneNumber !== (user?.phone_number ?? "") ? phoneNumber : ""}
                />
            )}
        </div>
    );
}

import Image from "next/image";

import { useAuth } from "@/context/auth-context";

export function LockedEmail({ email }: { email: string }) {
    return (
        <div className="relative w-full">
            <div className="relative flex w-full items-center border border-custom-grey z-0 p-2.5 pr-10">
                <span className="truncate text-sm">{email}</span>

                <Image
                    src="/lock.svg"
                    alt="Locked"
                    width={18}
                    height={18}
                    className="absolute right-3"
                />
            </div>

            <label
                className="
                    absolute -top-2 left-2 z-10
                    bg-background px-1
                    text-[10px] text-gray-500
                    select-none
                "
            >
                Мэйл хаяг
            </label>
        </div>
    );
}
