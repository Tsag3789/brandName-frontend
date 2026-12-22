import Image from "next/image"

export default function Avatar(){
    return (
        <div className="flex justify-center">
            <span>
                <Image src="/pfp.jpg" alt="avatar" width={125} height={125} className="rounded-full"/>
            </span>
        </div>
    )
}