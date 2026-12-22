import RatingBtn from "./rating";

export default function Rating({
    star,
    setStar
} : {
    star : number,
    setStar : React.Dispatch<React.SetStateAction<number>>
}){

    return (
        <div className="flex flex-col gap-6">
            <h2>Үнэлгээ</h2>
            <div className="flex gap-4">
                <RatingBtn star = {star} setStar = {setStar} index = {0} />
                <RatingBtn star = {star} setStar = {setStar} index = {3} />
                <RatingBtn star = {star} setStar = {setStar} index = {4} />
            </div>
        </div>
    )
}