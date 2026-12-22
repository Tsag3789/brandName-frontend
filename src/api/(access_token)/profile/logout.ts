import { API_URL } from "@/config/api";

export default async function logout() {
    const response = await fetch(`${API_URL}/auth/logout`, {
        method: "DELETE",
        credentials: "include",
    });

    if (!response.ok) {
        throw new Error("Logout failed");
    }
}
