import Link from "next/link"
import Image from "next/image"

export default function NavigateArrow({
    link
} : {
    link : string
}){

    return (
        <Link href={link} className="rounded-full border border-custom-grey transition-all duration-300 hover:scale-110 hover:shadow-2xl">
            
            <Image src={`/right-arrow.svg`} alt="right arrow" width={15} height={15} />
        
        </Link>
    )
}