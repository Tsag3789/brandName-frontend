import { ApiError } from "@/api/client"
import { cacheLife } from "next/cache"
import { API_URL } from "@/config/api"

export default async function getCategoryImg(category_id : number){
    "use cache"

    cacheLife("hours")

    const result = await fetch(`${API_URL}/category/img/${category_id.toString()}`)

    if (!result.ok){
        throw new ApiError(result.status)
    }

    const data = await result.text();

    return {
        image_url: data ? JSON.parse(data).image_url ?? null : null
    };
}