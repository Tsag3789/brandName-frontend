import getCategoryImg from "@/api/(public)/Img/category";
import Card from "./card";

export default function HomeHeaderSliderComponent({
    category,
}: {
    category: { id: number; name: string; img : string };
}) {


    return <Card id={category.id} img = {category.img} name = {category.name} />
}
