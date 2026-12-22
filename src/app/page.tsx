import AutoSlider from "@/components/ui/home-slider/auto-slider";
import Category from "@/components/category/category";
import getCategories from "@/api/(public)/categories";

import HomeHeaderSliderComponent from "@/components/cards/homeHeaderSlider";
import SlideContainer from "@/components/containers/slideContainer";
import getCategoryImg from "@/api/(public)/Img/category";
import CarouselSSR from "@/components/carousel";

export default async function Home() {

	const categories = await getCategories();

    const categoriesWithImages = await Promise.all(
        categories.map(async (category) => {
            const image = await getCategoryImg(category.id);

            return {
                ...category,
                img: image?.image_url ?? null
            };
        })
    );
    return (
		<div className="">
			<h1 className="text-center text-4xl font-black mb-4">BrandName</h1>
			<SlideContainer values={categoriesWithImages} />
			<AutoSlider />
			<CarouselSSR />			
		</div>
	)
}



