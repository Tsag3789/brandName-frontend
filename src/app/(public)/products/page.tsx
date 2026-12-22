export const instant = false;

import { Categories } from "@/components/category/category";
import getCategories from "@/api/(public)/categories";
import { CategoryType } from "@/types/category/category";
import { ProductCardType } from "@/types/product/product";
import { getProducts } from "@/api/(public)/products/products";
import ProductCardContainer from "@/components/productCardContainer";
import Slider from "@/components/slider";
export default async function All() {
    const CATEGORIES = "Каталог";

    const categories: CategoryType[] = await getCategories();
    const products: ProductCardType[] = await getProducts();

    return (
        <div>
            <h1 className="text-center font-black text-[32px] lg:text-[48px]">
                Бүгд
            </h1>
            <Categories category={CATEGORIES} datas={categories} />
            <Slider title="Шинэ" type="recent"  />
            <Slider title="Өндөр үнэлгээтэй" type="rated"  />
            <Slider title="Cerave" brand_id={1}  />
            <Slider title="Нүүр цэвэрлэгч" category_id={1}  />
            
        </div>
    );
}
