import StarRating from "@/components/ui/start-ratings/star";



export default function Ratings({
    rating,
    review,
}: {
    rating: number;
    review: number;
}) {
    const ratingBreakdown = [
        { stars: 5, count: 1150, percentage: 92 },
        { stars: 4, count: 80, percentage: 6.4 },
        { stars: 3, count: 15, percentage: 1.2 },
        { stars: 2, count: 4, percentage: 0.32 },
        { stars: 1, count: 1, percentage: 0.08 },
    ];
    return (
        <div className="flex gap-4">
            <div>
                <h1 className="text-[2rem] font-bold">{rating}</h1>
                <StarRating rating={rating} />
                <p className="text-[12px] whitespace-nowrap">{review} үнэлгээ</p>
            </div>
            <div className="w-full">
                {ratingBreakdown.map((curr, index) => (
                    <BarRating
                        key={index}
                        star={curr.stars}
                        percentage={curr.percentage}
                    />
                ))}
            </div>
        </div>
    );
}

function BarRating({ star, percentage }: { star: number; percentage: number }) {
    return (
        <div className="flex items-center gap-3 w-full">
            <span className="w-4 shrink-0 text-xs font-bold">{star}</span>

            <div className="flex-1 min-w-0 h-3 rounded-full bg-gray-200">
                <div
                    className="h-full rounded-full bg-black"
                    style={{ width: `${percentage}%` }}
                />
            </div>
        </div>
    );
}
