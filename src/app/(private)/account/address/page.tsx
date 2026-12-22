"use client";

import { useEffect, useState } from "react";
import AddAddressModal from "./modal";

import {
    addAddress,
    updateAddress,
    deleteAddress,
    getAddresses,
} from "@/api/(access_token)/address/address";

import type { AddressType, AddressInput } from "@/types/address/address";
import AddressCard from "./address";

type MyAddressProps = {
    addresses: AddressType[];
};

export default function MyAddress() {
    const [addressList, setAddressList] = useState<AddressType[]>([]);

    const [openModal, setOpenModal] = useState(false);
    const [editingAddress, setEditingAddress] = useState<AddressType | null>(
        null,
    );

    const [error, setError] = useState("");

    // Open modal for creating an address
    const onAdd = () => {
        setEditingAddress(null);
        setError("");
        setOpenModal(true);
    };

    // Open modal for editing an existing address
    const onEdit = (id: string) => {
        const address = addressList.find((item) => item.id === id);

        if (!address) return;

        setEditingAddress(address);
        setError("");
        setOpenModal(true);
    };

    // Close modal
    const onClose = () => {
        setOpenModal(false);
        setEditingAddress(null);
    };

    // Create or update an address
    const onSave = async (data: AddressInput) => {
        setError("");

        try {
            if (editingAddress) {
                // UPDATE
                const updatedAddress = await updateAddress(
                    editingAddress.id,
                    data,
                );

                setAddressList((prev) =>
                    prev.map((address) =>
                        address.id === updatedAddress.id
                            ? updatedAddress
                            : address,
                    ),
                );
            } else {
                // CREATE
                const newAddress = await addAddress(data);

                setAddressList((prev) => [...prev, newAddress]);
            }

            onClose();
        } catch (err) {
            console.error("Failed to save address:", err);
            setError("Хаяг хадгалахад алдаа гарлаа. Дахин оролдоно уу.");
            throw err;
        }
    };

    // Delete an address
    const onDelete = async (id: string) => {
        

        try {
            await deleteAddress(id);

            setAddressList((prev) =>
                prev.filter((address) => address.id !== id),
            );
        } catch (err) {
            console.error("Failed to delete address:", err);
            setError("Хаяг устгахад алдаа гарлаа. Дахин оролдоно уу.");
        }
    };

    useEffect(() => {
        
        async function fetchAddresses(){
            const addresses = await getAddresses()
            setAddressList(addresses)
        }

        fetchAddresses()
    } , [])
    

    return (
        <section className="w-full">
            <div className="mb-6 flex items-center justify-between">
                <h2 className="text-xl font-semibold">Миний хаягууд</h2>

                {addressList.length > 0 && <button
                    type="button"
                    onClick={onAdd}
                    className="rounded-sm cursor-pointer bg-black px-4 py-2 text-sm text-white transition hover:bg-neutral-800"
                >
                    Хаяг нэмэх
                </button>}
            </div>

            {error && (
                <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
                    {error}
                </p>
            )}

            {addressList.length === 0 ? (
                <div className="rounded-xl py-12 text-center">
                    <p className="mb-4 text-sm text-neutral-500">
                        Та одоогоор хадгалсан хаяггүй байна.
                    </p>

                    <button
                        type="button"
                        onClick={onAdd}
                        className="rounded-sm border border-black px-4 py-2 text-sm transition hover:bg-black hover:text-white cursor-pointer"
                    >
                        Хаяг нэмэх
                    </button>
                </div>
            ) : (
                <div className="grid gap-4">
                    {addressList.map((address) => (
                        <AddressCard key={address.id} {...address} onDelete={onDelete} onEdit={onEdit}  />
                    ))}
                </div>
            )}

            {openModal && (
                <AddAddressModal
                    editingAddress={editingAddress}
                    onClose={onClose}
                    onSave={onSave}
                />
            )}
        </section>
    );
}
