import { ApiError } from "../client";
import { API_URL } from "@/config/api";

type Category = {
    id: number;
    name: string;
};

type GetCategoriesResponse = {
    categories: Category[];
};

import { cacheLife } from "next/cache";

export default async function getCategories(): Promise<Category[]> {
    "use cache";

    cacheLife("hours");

    const result = await fetch(`${API_URL}/category`);

    if (!result.ok) {
        throw new ApiError(result.status);
    }

    const data: GetCategoriesResponse = await result.json();

    return data.categories;
}