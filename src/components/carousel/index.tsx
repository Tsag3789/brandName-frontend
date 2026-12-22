import { getBrands } from "@/api/(public)/brands/brands.server";
import CarouselCSR from "./carousel";


export default async function CarouselSSR(){
    {/* For now brand */}

    const brands = await getBrands()

    return (<CarouselCSR brands={brands} />)


}