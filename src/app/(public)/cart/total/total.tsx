import formatPriceWithTugrug from "@/utils/formatPrice";

export default function Total({
    total,
    sales_total,
}: {
    total: number;
    sales_total: number;
}) {
    const delivery_cost = 10000;

    return (
        <div className="border border-custom-grey rounded-lg shadow-product">
            <div className="mx-10 lg:mx-4">
                <div className="border-b">
                    <h1 className="text-center font-black text-2xl py-2">
                        Нийт
                    </h1>
                </div>

                <div className="flex flex-col gap-2 py-2 border-b">
                    <div className="flex justify-between">
                        <p className="font-medium">Бүтээгдэхүүн</p>
                        <p className="font-medium">{formatPriceWithTugrug(total)}</p>
                    </div>
                    <div className="flex justify-between">
                        <p className="font-medium">Хүргэлт</p>
                        <p className="font-medium">{formatPriceWithTugrug(delivery_cost)}</p>
                    </div>
                    <div className="flex justify-between">
                        <p className="font-medium text-[#C65D4B]">Хямдрал</p>
                        <p className="font-medium text-[#C65D4B]">{formatPriceWithTugrug(sales_total)}</p>
                    </div>
                </div>

                <div className="flex justify-between py-2">
                    <p className="font-bold">Нийт</p>
                    <p className="font-bold">
                        {formatPriceWithTugrug(
                            total + delivery_cost - sales_total,
                        )}
                    </p>
                </div>
            </div>
        </div>
    );
}
