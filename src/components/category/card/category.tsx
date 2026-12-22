import Link from "next/link";
import Image from "next/image";

const categoryColors: Record<number, string> = {
    1: "bg-[#BA405A]",
    2: "bg-[#9EA6AC]",
    3: "bg-[#00337A]",
    4: "bg-[#CE5F01]",
    5: "bg-[#9DB798]",
    6: "bg-[#91A49B]",
    7: "bg-[#5F4DA0]",
    8: "bg-[#AD1521]",
    9: "bg-[#356B73]",
    10: "bg-[#426B85]",
    11: "bg-[#405A78]",
    12: "bg-[#555C85]",
    13: "bg-[#66577D]",
    14: "bg-[#65516F]",
    15: "bg-[#76566D]",
    16: "bg-[#795B62]",
    17: "bg-[#625D55]",
    18: "bg-[#515C68]",
};

export default function CategoryCard({
    category,
    id,
}: {
    category: string;
    id: number;
}) {
    return (
        <Link
            href={`/category/${id.toString()}`}
            className={`w-[calc(50%-8px)] sm:w-[calc(33.333%-11px)] lg:w-[calc(25%-12px)] 
                min-w-0 h-auto flex flex-col gap-2 sm:gap-4 
                overflow-hidden rounded-xl p-2 cursor-pointer 
                transition-all duration-200 hover:brightness-95 ${categoryColors[id]}`}>
            <div className="flex gap-3">
                <div className="aspect-square flex-1 rounded-2xl overflow-hidden">
                    <Image
                        src="/products/eye care.jpg"
                        alt="product img"
                        width={1000}
                        height={1000}
                        className="size-full object-cover"
                    />
                </div>
                <div className="aspect-square flex-1 rounded-2xl overflow-hidden">
                    <Image
                        src="/products/lip care.jpg"
                        alt="product img"
                        width={100}
                        height={100}
                        className="size-full object-cover"
                    />
                </div>
            </div>
            <p className="text-white text-sm font-semibold">{category}</p>
        </Link>
    );
}
