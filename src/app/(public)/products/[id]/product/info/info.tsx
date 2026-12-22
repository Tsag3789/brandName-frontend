import StarRating from "@/components/ui/start-ratings/star"
import formatPrice from "@/utils/formatPrice"
import { AddToCart , Save } from "./buttons"

export default function Info({
    brand,
    name,
    price,
    sale,
    reviews,
    rating,
    
}: {
    brand : string ,
    name : string,
    price : number,
    sale : number,
    reviews : number,
    rating : number,
    
}){

    const saled_price = (100 - sale) * price / 100

    return (
        <div className="w-full flex flex-col gap-10 min-w-0">
            <div className="flex flex-col leading-tight ">
                <p className="text-text-grey font-bold ">{brand}</p>
                <p className="font-bold text-2xl">{name}</p>
                {reviews > 0 && <div className="flex gap-4">
                    <StarRating rating={rating}  />
                    <p className="text-[12px] ">({reviews})</p>
                </div>}
            </div>
            {sale > 0 ? <div className="flex flex-col gap-2">
                    <div className="bg-black rounded-2xl w-15" >
                        <p className="text-white text-center font-bold text-[12px]" >{sale}%</p>
                    </div>
                    <div className="flex gap-2">
                        <p className="text-2xl font-bold">{formatPrice(saled_price)}</p>
                        <p className="text-2xl font-bold text-text-grey line-through">{formatPrice(price)}</p>
                    </div>
                
            </div> : <p className="text-2xl font-bold">{formatPrice(price)}</p>}
        </div>
    )
}