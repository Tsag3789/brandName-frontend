import { ApiError } from "@/api/client";
import { AddressType } from "@/types/address/address";
import { apiFetch } from "..";

export type AddressInput = Omit<AddressType, "id">;

export async function getAddresses(){
    const response = await apiFetch("/address")
    if (!response.ok) {
        throw new ApiError(response.status);
    }
    return response.json();
}


// CREATE
export async function addAddress(address: AddressInput): Promise<AddressType> {
    const response = await apiFetch("/address", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(address),
    });

    if (!response.ok) {
        throw new ApiError(response.status);
    }

    return response.json();
}

// UPDATE
export async function updateAddress(
    id: string,
    address: AddressInput,
): Promise<AddressType> {
    const response = await apiFetch(`/address/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(address),
    });

    if (!response.ok) {
        throw new ApiError(response.status);
    }

    return response.json();
}

// DELETE
export async function deleteAddress(id: string): Promise<void> {
    const response = await apiFetch(`/address/${id}`, {
        method: "DELETE",
    });

    if (!response.ok) {
        throw new ApiError(response.status);
    }
}
