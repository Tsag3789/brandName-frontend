
import { AddressOfOrderType } from "@/types/order/order";
import formatPriceWithTugrug from "@/utils/formatPrice";

const statusLabels = {
    PENDING: "Хүлээгдэж байна",
    CANCELLED: "Цуцлагдсан",
    DELIVERED: "Хүргэгдсэн",
} as const;

const statusStyles = {
    PENDING: {
        dot: "bg-amber-500",
        text: "text-amber-700",
    },
    CANCELLED: {
        dot: "bg-red-600",
        text: "text-red-700",
    },
    DELIVERED: {
        dot: "bg-green-600",
        text: "text-green-700",
    },
} as const;

export default function Header({
    orderId,
    date,
    status,
    address,
    total,
}: {
    orderId: string;
    date: string;
    address: AddressOfOrderType;
    status: keyof typeof statusLabels;
    total: number;
}) {
    const formattedDate = new Intl.DateTimeFormat("mn-MN", {
        year: "numeric",
        month: "long",
        day: "numeric",
    }).format(new Date(date));

    const addressText = [
        address.city,
        address.district,
        address.khoroo,
        address.additional_info,
    ]
        .filter(Boolean)
        .join(", ");

    return (
        <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
                <span
                    className={`w-2 h-2 rounded-full ${statusStyles[status].dot}`}
                />

                <p
                    className={`text-sm font-medium ${statusStyles[status].text}`}
                >
                    {statusLabels[status]}
                </p>
            </div>

            <div className="flex justify-between gap-4 flex-wrap">
                <div>
                    <p className="font-bold text-text-grey text-[12px]">
                        Захиалгын дугаар
                    </p>
                    <h2 className="font-bold text-[14px]">{orderId}</h2>
                </div>

                <div>
                    <p className="font-bold text-text-grey text-[12px]">
                        Захиалсан өдөр
                    </p>
                    <h2 className="font-bold text-[14px]">
                        {formattedDate}
                    </h2>
                </div>

                <div>
                    <p className="font-bold text-text-grey text-[12px]">
                        Хаяг
                    </p>
                    <h2 className="font-bold text-[14px]">
                        {addressText}
                    </h2>
                </div>

                <div>
                    <p className="font-bold text-text-grey text-[12px]">
                        Нийт
                    </p>
                    <h2 className="font-bold text-[14px]">
                        {formatPriceWithTugrug(total)}
                    </h2>
                </div>
            </div>
        </div>
    );
}
