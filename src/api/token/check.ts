import { cookies } from "next/headers"

export default async function CheckAccessToken(){
    const cookieStore = await cookies()

    const access_token = cookieStore.get("access_token")

    if (!access_token) return false
    return true
}