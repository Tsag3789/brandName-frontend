import Category from "./category";
import { CategoryType } from "@/types/category/category";

export default function Categories({
    categories,
    category,
    setCategory,
}: {
    categories: CategoryType[];
    category: number | null;
    setCategory: React.Dispatch<React.SetStateAction<number | null>>;
}) {
    return (
        <div className="flex flex-col gap-6 border-b border-b-custom-grey pb-4 ">
            <h2>Каталог</h2>
            <div className="flex flex-wrap gap-2">
                {categories.map(({id , name}) => (
                    <Category key={id} text={name} index={id} category={category} setCategory = {setCategory} />
                ))}
            </div>
        </div>
    );
}
