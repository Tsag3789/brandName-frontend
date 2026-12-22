import { ApiError } from "@/api/client"
import { cacheLife } from "next/cache"


export default async function getCategoryImg(category_id : number){
    "use cache"

    cacheLife("hours")

    const result = await fetch(`http://localhost:4000/category/img/${category_id.toString()}`)

    if (!result.ok){
        throw new ApiError(result.status)
    }

    return {
        image_url: result?.image_url ?? null
    };
}