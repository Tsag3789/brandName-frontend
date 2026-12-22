import { API_URL } from "@/config/api";

export async function otp(email: string) {
    const result = await fetch(`${API_URL}/auth`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
    });

    const data = await result.json();

    if (!result.ok) {
        throw new Error(data.message);
    }

    return data;
}

export async function verifyOtp(email : string , code : string){
    const result = await fetch(`${API_URL}/auth/verify` , {
        method : "POST",
        headers : {
            "Content-Type" : "application/json",
        },
        credentials : "include",
        body : JSON.stringify({
            email,
            code
        })
    })

    

    const data = await result.json()

    if (!result.ok){
        throw new Error(data.message)
    }

    return data
}
