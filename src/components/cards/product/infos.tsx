import StarRating from "@/components/ui/start-ratings/star";
import formatPrice from "@/utils/formatPrice";
type InfoType = {
    brand: string;
    name: string;
    price: number;
    sale: number;
    reviews: number;
    rating: number;
};

export default function Infos({
    brand,
    name,
    price,
    sale,
    reviews,
    rating,
}: InfoType) {
    const sale_price = (price * sale) / 100;
    return (
        <div className="flex flex-col gap-2">
            <div className="flex flex-col leading-4 ">
                <p className="whitespace-nowrap text-[12px]">{brand}</p>
                <h3 className="whitespace-nowrap font-semibold text-[14px] lg:text-[16px]">
                    {name}
                </h3>
                <div className="flex items-center gap-2 lg:gap-3">
                    <StarRating rating={rating} />
                    <p className="text-[12px]">({reviews})</p>
                </div>
            </div>
            <span className="flex gap-2 text-[14px] font-medium lg:text-[16px]">
                <p>{formatPrice(price - sale_price)}</p>
                {sale !== 0 && (
                    <p className="text-text-grey line-through whitespace-nowrap">
                        {formatPrice(price)}
                    </p>
                )}
            </span>
        </div>
    );
}
