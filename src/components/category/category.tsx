import Link from "next/link";
import Image from "next/image";
import CategoryCard from "./card/category";
import Slider from "./slider/slider";
import { CategoryType } from "@/types/category/category";
import { BASE_URL } from "@/config/url";

export default function Category({
    category,
    categories
}: {
    category: string;
    categories : CategoryType[]
}) {
    


    return (
        <div className="flex flex-col gap-4 mt-12">
            <CategoryName category={category} />
            <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-3">
                {categories.map((data) => (
                    <CategoryCard
                        key={data.id}
                        category={data.name}
                        id = {data.id}

                    />
                ))}
            </div>
            <Slider categories={categories} />
        </div>
    );
}


export function Categories({
    category,
    datas
} : {
    category : string,
    datas : CategoryType[]
}){
    return (
        <div className="flex flex-col gap-4 mb-10">
            <h1 className="font-bold">{category}</h1>
            <div className="flex flex-wrap gap-4">
                {datas.map((data, index) => (
                    <CategoryCard
                        key={index}
                        category={data.name}
                        id={data.id}
                    />
                ))}
            </div>
        </div>
    )
}


export function CategoryName({ category }: { category: string }) {
    return (
        <Link href={`${BASE_URL}/products`} className="flex gap-2 items-center">
            <h2 className="font-semibold">{category}</h2>
            <span className="rounded-[50%] w-4 h-4 items-center bg-custom-grey">
                <Image
                    src="/right-arrow.svg"
                    alt="right arrow"
                    width={20}
                    height={20}
                />
            </span>
        </Link>
    );
}