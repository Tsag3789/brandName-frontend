import StarRating from "@/components/ui/start-ratings/star"

type reviewType = {
    id : number,
    name : string,
    rating : number,
    date : string,
    comment : string
}


export default function Comments({reviews} : {reviews : reviewType[]}){
    return (
        <div className="flex flex-col gap-4">
            {reviews.map(review => <Comment key={review.id} review={review} />)}
        </div>
    )
}

function Comment({review} : {review : reviewType}){
    return (
        <div className="flex flex-col gap-2 w-full border border-custom-grey p-2 rounded-2xl">
            <StarRating rating={review.rating}/>
            <p className="text-[12px] leading-4.25">{review.comment}</p>
            <div className="flex gap-4">
                <p className="text-[12px] text-text-grey">{review.name}</p>
                <p className="text-[12px] text-text-grey">{review.date}</p>
            </div>
        </div>
    )
}