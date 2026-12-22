import getCategories from "@/api/(public)/categories";
import search from "@/api/(public)/search/search";
import ProductCardContainer from "@/components/productCardContainer";
import Title from "@/components/title";
import { notFound } from "next/navigation";

export default async function CategoryPage({
    params
}: {
    params: Promise<{
        id: string;
    }>
}) {
    const { id } = await params;

    const [categories, products] = await Promise.all([
        getCategories(),
        search({ category: id })
    ]);

    const category = categories.find(
        value => value.id === Number(id)
    );

    if (!category) notFound();

    return (
        <div className="flex flex-col gap-10">
            <Title title={category.name} />
            <ProductCardContainer products={products} />
        </div>
    );
}