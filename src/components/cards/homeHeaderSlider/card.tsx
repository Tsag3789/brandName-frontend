import Image from "next/image";
import Link from "next/link";
import { BASE_URL } from "@/config/url";
export default function Card({
    id,
    name,
    img,
}: {
    id: number;
    name: string;
    img: string;
}) {
    return (
        <Link href={`${BASE_URL}/category/${id}`} className="flex h-10 items-center gap-2">
            <Image
                src={img ?? "/products/lip care.jpg"}
                alt="img of category"
                width={100}
                height={100}
                unoptimized
                className="object-fill rounded-full w-7 h-7"
            />
            <p className="font-semibold whitespace-nowrap text-[14px] lg:text-[16px] tracking-tight">{name}</p>
        </Link>
    );
}
