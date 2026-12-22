const statuses = [
    { label: "Бүгд", value: "" },
    { label: "Хүргэгдсэн", value: "DELIVERED" },
    { label: "Цуцлагдсан", value: "CANCELLED" },
    { label: "Хүлээгдэж буй", value: "PENDING" },
];

export default function Status({
    status,
    setStatus
}: {
    status: string;
    setStatus: React.Dispatch<React.SetStateAction<string>>;
}) {
    return (
        <div className="flex flex-wrap gap-2">
            {statuses.map((item) => {
                const isSelected = status === item.value;

                return (
                    <button
                        key={item.value}
                        onClick={() => setStatus(item.value)}
                        className={`
                            rounded-[4px] border border-custom-grey px-4 py-2
                            text-black transition-all duration-200
                            cursor-pointer
                            ${
                                isSelected
                                    ? "bg-black text-white shadow-product"
                                    : "hover:bg-black hover:text-white hover:shadow-product"
                            }
                        `}
                    >
                        {item.label}
                    </button>
                );
            })}
        </div>
    );
}