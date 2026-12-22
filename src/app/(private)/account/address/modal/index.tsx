"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AddressType } from "@/types/address/address";
import { useAuth } from "@/context/auth-context";

type FormData = Omit<AddressType, "id">;

type AddAddressModalProps = {
    editingAddress?: AddressType | null;
    onClose: () => void;
    onSave: (data: FormData) => void | Promise<void>;
};

const emptyForm: FormData = {
    name: "",
    phone_number: "",
    city: "",
    district: "",
    khoroo: "",
    additional_info: "",
};

export default function AddAddressModal({
    editingAddress,
    onClose,
    onSave,
}: AddAddressModalProps) {
    const [portalContainer, setPortalContainer] = useState<HTMLElement | null>(
        null,
    );

    const [form, setForm] = useState<FormData>(emptyForm);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState("");

    const isEditing = Boolean(editingAddress);

    const { user } = useAuth();

    // Initialize portal
    useEffect(() => {
        setPortalContainer(document.body);
    }, []);

    // Populate form when editing
    useEffect(() => {
        if (editingAddress) {
            const { id, ...addressData } = editingAddress;

            setForm({
                ...addressData,
                additional_info: addressData.additional_info ?? "",
            });
        } else {
            setForm({
                ...emptyForm,
                phone_number: user?.phone_number ?? "",
            });
        }

        setError("");
    }, [editingAddress, user]);

    const handleChange = (
        e: React.ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >,
    ) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // Allow only 8 digits in the phone number
    const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value.replace(/\D/g, "").slice(0, 8);

        setForm((prev) => ({
            ...prev,
            phone_number: value,
        }));
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (form.phone_number.length !== 8) {
            setError("Утасны дугаар 8 оронтой байх ёстой.");
            return;
        }

        setIsSubmitting(true);
        setError("");

        try {
            await onSave(form);
        } catch {
            setError("Хадгалахад алдаа гарлаа. Дахин оролдоно уу.");
        } finally {
            setIsSubmitting(false);
        }
    };

    if (!portalContainer) return null;

    const inputClass = `
        w-full h-12 px-3
        rounded-xl
        border border-custom-grey
        bg-white
        text-sm text-gray-700
        outline-none
        transition-all duration-200
        hover:border-gray-400
        focus:border-black
        focus:ring-2 focus:ring-black/5
        placeholder:text-gray-400
    `;

    const labelClass = "block text-sm font-medium mb-2";

    const cities = [
        "Улаанбаатар",
        "Архангай",
        "Баян-Өлгий",
        "Баянхонгор",
        "Булган",
        "Говь-Алтай",
        "Говьсүмбэр",
        "Дархан-Уул",
        "Дорноговь",
        "Дорнод",
        "Дундговь",
        "Завхан",
        "Орхон",
        "Өвөрхангай",
        "Өмнөговь",
        "Сүхбаатар",
        "Сэлэнгэ",
        "Төв",
        "Увс",
        "Ховд",
        "Хөвсгөл",
        "Хэнтий",
    ];

    const SelectArrow = () => (
        <svg
            className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400"
            width="14"
            height="14"
            viewBox="0 0 12 12"
            fill="none"
        >
            <path
                d="M2 4L6 8L10 4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );

    return createPortal(
        <div
            onClick={() => {
                if (!isSubmitting) onClose();
            }}
            className="
                fixed inset-0 z-100
                flex items-center justify-center
                bg-black/40
                p-4
            "
        >
            <div
                onClick={(e) => e.stopPropagation()}
                className="
                    w-full max-w-xl
                    max-h-[90vh]
                    overflow-y-auto
                    scrollbar-none
                    rounded-2xl
                    bg-white
                    p-5 md:p-7
                "
            >
                {/* Header */}
                <div className="flex items-center justify-between mb-7">
                    <div>
                        <h2 className="text-xl font-semibold">
                            {isEditing ? "Хаяг засах" : "Шинэ хаяг нэмэх"}
                        </h2>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={isSubmitting}
                        className={`
                    group

                    border
                    border-custom-grey
                    p-2
                    rounded-full
                    transition-shadow
                    duration-300
                    hover:shadow-product

                    cursor-pointer

                `}
                    >
                        <svg
                            className="transition:transform duration-300 group-hover:scale-110"
                            width="25"
                            height="25"
                            viewBox="0 0 25 25"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M19.4369 2.24882C19.6522 2.02123 19.9109 1.8391 20.1978 1.71321C20.4846 1.58732 20.7938 1.52021 21.1071 1.51585C21.4203 1.5115 21.7312 1.56998 22.0215 1.68785C22.3117 1.80572 22.5754 1.98058 22.7969 2.20209C23.0185 2.42361 23.1933 2.68729 23.3112 2.97754C23.4291 3.26779 23.4875 3.57872 23.4832 3.89197C23.4788 4.20521 23.4117 4.5144 23.2858 4.80126L15.883 12.4293C15.8739 12.4384 15.8667 12.4491 15.8618 12.461C15.8569 12.4729 15.8543 12.4856 15.8543 12.4984C15.8543 12.5113 15.8569 12.524 15.8618 12.5359C15.8667 12.5477 15.8739 12.5585 15.883 12.5676L22.7502 19.4348C22.9708 19.6517 23.1462 19.9102 23.2664 20.1953C23.3866 20.4804 23.4491 20.7865 23.4504 21.0959C23.4517 21.4052 23.3917 21.7118 23.2739 21.9979C23.1562 22.284 22.9829 22.544 22.7642 22.7628C22.5454 22.9816 22.2855 23.1549 21.9994 23.2727C21.7134 23.3906 21.4068 23.4506 21.0974 23.4494C20.788 23.4482 20.4819 23.3857 20.1968 23.2656C19.9117 23.1455 19.6532 22.9701 19.4361 22.7496L12.569 15.8824C12.5599 15.8733 12.5491 15.8661 12.5373 15.8612C12.5254 15.8563 12.5127 15.8537 12.4998 15.8537C12.487 15.8537 12.4743 15.8563 12.4624 15.8612C12.4505 15.8661 12.4398 15.8733 12.4307 15.8824L5.56349 22.7496C5.34653 22.9702 5.08805 23.1456 4.80295 23.2658C4.51786 23.386 4.21179 23.4485 3.9024 23.4498C3.59301 23.4511 3.28642 23.3911 3.00033 23.2733C2.71423 23.1556 2.45429 22.9823 2.23549 22.7635C2.01669 22.5448 1.84337 22.2849 1.72552 21.9988C1.60767 21.7128 1.54762 21.4062 1.54885 21.0968C1.55007 20.7874 1.61254 20.4813 1.73265 20.1962C1.85276 19.9111 2.02813 19.6525 2.24865 19.4355L9.11584 12.5684C9.12493 12.5593 9.13215 12.5485 9.13707 12.5366C9.14199 12.5248 9.14453 12.5121 9.14453 12.4992C9.14453 12.4864 9.14199 12.4736 9.13707 12.4618C9.13215 12.4499 9.12493 12.4391 9.11584 12.4301L2.24865 5.56288C1.81497 5.12219 1.573 4.52798 1.57545 3.90969C1.57789 3.2914 1.82455 2.69912 2.2617 2.26187C2.69885 1.82462 3.29107 1.57781 3.90936 1.57522C4.52765 1.57263 5.12191 1.81446 5.56271 2.24804L12.4299 9.11523C12.439 9.12432 12.4497 9.13154 12.4616 9.13646C12.4735 9.14138 12.4862 9.14392 12.499 9.14392C12.5119 9.14392 12.5246 9.14138 12.5365 9.13646C12.5483 9.13154 12.5591 9.12432 12.5682 9.11523L19.4369 2.24882Z"
                                fill="#707070"
                            />
                        </svg>
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    {/* Address name */}
                    <div>
                        <label className={labelClass}>Хаягийн нэр</label>

                        <input
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            placeholder="Жишээ нь: Гэр, Ажил"
                            className={inputClass}
                            required
                        />
                    </div>

                    <div>
                        <label className={labelClass}>Утасны дугаар</label>

                        <input
                            name="phone_number"
                            type="tel"
                            inputMode="numeric"
                            value={form.phone_number}
                            onChange={handlePhoneChange}
                            placeholder="99112233"
                            className={inputClass}
                            maxLength={8}
                            required
                        />
                    </div>

                    {/* City */}
                    <div>
                        <label className={labelClass}>Аймаг / Хот</label>

                        <div className="relative">
                            <select
                                name="city"
                                value={form.city}
                                onChange={handleChange}
                                className={`${inputClass} appearance-none pr-10 cursor-pointer`}
                                required
                            >
                                <option value="" disabled>
                                    Аймаг / Хот сонгох
                                </option>

                                {cities.map((city) => (
                                    <option key={city} value={city}>
                                        {city}
                                    </option>
                                ))}
                            </select>

                            <SelectArrow />
                        </div>
                    </div>

                    {/* District and khoroo */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className={labelClass}>Сум / Дүүрэг</label>

                            <input
                                name="district"
                                value={form.district}
                                onChange={handleChange}
                                placeholder="Сум / Дүүрэг"
                                className={inputClass}
                                required
                            />
                        </div>

                        <div>
                            <label className={labelClass}>Баг / Хороо</label>

                            <input
                                name="khoroo"
                                value={form.khoroo}
                                onChange={handleChange}
                                placeholder="Баг / Хороо"
                                className={inputClass}
                                required
                            />
                        </div>
                    </div>

                    {/* Additional information */}
                    <div>
                        <label className={labelClass}>Дэлгэрэнгүй хаяг</label>

                        <textarea
                            name="additional_info"
                            value={form.additional_info}
                            onChange={handleChange}
                            placeholder="Байр, орц, давхар, тоот, орцны код гэх мэт..."
                            rows={3}
                            className="
                                w-full
                                rounded-xl
                                border border-custom-grey
                                p-3
                                text-sm text-gray-700
                                placeholder:text-gray-400
                                outline-none
                                resize-none
                                transition-all duration-200
                                hover:border-gray-400
                                focus:border-black
                                focus:ring-2 focus:ring-black/5
                            "
                        />
                    </div>

                    {/* Error */}
                    {error && (
                        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                            {error}
                        </p>
                    )}

                    {/* Footer */}
                    <div className="flex gap-3 pt-2">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={isSubmitting}
                            className="
                                w-1/2 h-13
                                rounded-xl
                                bg-[#F2F4F5]
                                hover:bg-[#E5E8EA]
                                transition-colors duration-200
                                cursor-pointer
                                font-semibold
                            "
                        >
                            Болих
                        </button>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="
                                w-1/2 h-13
                                rounded-xl
                                bg-black
                                hover:bg-black-hover
                                transition-colors duration-200
                                cursor-pointer
                                text-white font-semibold
                                disabled:opacity-50
                            "
                        >
                            {isSubmitting
                                ? "Хадгалж байна..."
                                : isEditing
                                  ? "Өөрчлөлт хадгалах"
                                  : "Хаяг хадгалах"}
                        </button>
                    </div>
                </form>
            </div>
        </div>,
        portalContainer,
    );
}
