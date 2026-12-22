"use client";

export default function Input({
    type,
    placeholder,
    value,
    setValue,
}: {
    type: string;
    placeholder: string;
    value: string;
    setValue?: React.Dispatch<React.SetStateAction<string>>;
}) {
    return (
        <div className="relative w-full">
            <input
                id={placeholder}
                type={type}
                maxLength={type === "tel" ? 8 : undefined}
                inputMode={
                    type === "number" || type === "tel" ? "numeric" : undefined
                }
                pattern={
                    type === "number" || type === "tel" ? "[0-9]*" : undefined
                }
                value={value}
                onChange={(e) => {
                    if (type === "tel") {
                        setValue?.(e.target.value.replace(/\D/g, ""));

                        return;
                    }

                    setValue?.(e.target.value);
                }}
                className="peer w-full border border-custom-grey z-0 p-2 focus:ring-0 focus:outline-none"
            />
            <label
                htmlFor={placeholder}
                className={`
                    absolute text-gray-500
                    z-10 bg-background px-1
                    select-none
                    ${
                        value === ""
                            ? `transition-all duration-300
                        text-[14px] 
                        cursor-text
                        top-1/2
                        -translate-y-1/2
                        left-2
                        peer-focus:bottom-full
                        peer-focus:translate-y-1/2
                        peer-focus:left-1
                        peer-focus:-top-4
                        peer-focus:text-[10px]
                        peer-focus:cursor-default
                        `
                            : `
                        text-[10px]
                        bottom-full
                        translate-y-1/2
                        left-1
                    `
                    }

                `}
            >
                {placeholder}
            </label>
        </div>
    );
}
