

export default function SaleBadge({salePercent} : {salePercent : number}){
    return (
        <span className="absolute left-1 top-1 bg-black rounded-xl w-10 z-10 py-0.5">
            <p className="text-[10px] font-medium text-center text-white" >{salePercent}%</p>
        </span>
    )
}