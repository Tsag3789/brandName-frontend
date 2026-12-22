import Ratings from "./ratings";
import Comments from "./comments";


export default function Reviews({
    rating,
    review
} : {
    rating : number,
    review : number
}) {
    //fetch from db about reviews by id

    const reviews = [
        {
            id: 1,
            name: "Sarah Johnson",
            rating: 5,
            date: "2026-11-24",
            comment:
                "I've been using this serum for three weeks and my skin feels so much softer and hydrated. It absorbs quickly without leaving a sticky feeling.",
        },
        {
            id: 2,
            name: "Emily Carter",
            rating: 4,
            date: "2026-11-19",
            comment:
                "Really nice lightweight formula. My skin feels moisturized throughout the day, and I love how easily it layers with my other skincare products.",
        },
        {
            id: 3,
            name: "Olivia Martinez",
            rating: 5,
            date: "2026-11-15",
            comment:
                "The texture is amazing and a little goes a long way. I've noticed my skin looks smoother and more refreshed since adding this to my routine.",
        },
        {
            id: 4,
            name: "Jessica Williams",
            rating: 3,
            date: "2026-11-10",
            comment:
                "The serum feels nice and lightweight. It provides good hydration, but I haven't noticed a huge difference in my skin yet.",
        },
        {
            id: 5,
            name: "Sophia Anderson",
            rating: 5,
            date: "2026-11-05",
            comment:
                "I love how gentle this feels on my skin. It doesn't feel greasy and works beautifully underneath moisturizer and sunscreen.",
        },
        {
            id: 6,
            name: "Ava Thompson",
            rating: 4,
            date: "2026-10-29",
            comment:
                "Nice consistency, absorbs quickly, and doesn't leave any residue. The product itself is lovely.",
        },
        {
            id: 7,
            name: "Mia Robinson",
            rating: 2,
            date: "2026-10-22",
            comment:
                "The formula feels pleasant, but unfortunately it wasn't quite right for my skin. I didn't notice much improvement in hydration.",
        },
        {
            id: 8,
            name: "Charlotte Davis",
            rating: 5,
            date: "2026-10-18",
            comment:
                "A lovely serum with a lightweight texture. My skin feels soft and comfortable after application.",
        },
    ];

    return (
        <div className="flex flex-col gap-8">
            <Ratings rating={rating} review={review} />
            <Comments reviews = {reviews} />
        </div>
    )
}
