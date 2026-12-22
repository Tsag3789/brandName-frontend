export default async function logout() {
    const response = await fetch("http://localhost:4000/auth/logout", {
        method: "DELETE",
        credentials: "include",
    });

    if (!response.ok) {
        throw new Error("Logout failed");
    }
}
