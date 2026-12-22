
import { useId } from "react";

export default function StarRating({ rating }: { rating: number }) {
    const uniqueId = useId();

    const starPath =
        "M12 2 L15.1 8.6 L22.3 9.6 L17.1 14.7 L18.3 22 L12 18.6 L5.7 22 L6.9 14.7 L1.7 9.6 L8.9 8.6 Z";

    const safeRating = Math.max(0, Math.min(5, rating));

    return (
        <div className="stars flex items-center">
            {[1, 2, 3, 4, 5].map((star) => {
                const fill = Math.max(
                    0,
                    Math.min(1, safeRating - (star - 1))
                );

                const gradientId = `${uniqueId}-star-${star}`;

                return (
                    <svg
                        key={star}
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        
                    >
                        <defs>
                            <linearGradient id={gradientId}>
                                <stop offset={`${fill * 100}%`} stopColor="black" />
                                <stop offset={`${fill * 100}%`} stopColor="grey" />
                            </linearGradient>
                        </defs>

                        <path
                            d={starPath}
                            fill={`url(#${gradientId})`}
                        />
                    </svg>
                );
            })}
        </div>
    );
}
