'use client'

import { addAddress } from "@/api/(access_token)/address/address";
import AddAddressModal from "@/app/(private)/account/address/modal";
import { AddressInput, AddressType } from "@/types/address/address";
import { useState } from "react";

export default function AddAddress({
    setAddresses
} : {
    setAddresses : React.Dispatch<React.SetStateAction<AddressType[]>>
}) {

    const [openModal , setOpenModal ] = useState(false)

    const onSave = async (data : AddressInput) => {
        const result = await addAddress(data)
        setAddresses(prev => [...prev , result])
        onClose()
    }

    const onClose = () => {
        setOpenModal(false)
    }

    return (
        <div>
            <p onClick={() => setOpenModal(true)} className="inline-block px-3 py-2 text-text-grey font-semibold text-[14px] underline decoration-current underline-offset-4 cursor-pointer hover:text-black transition-colors duration-200">
                Хаяг нэмэх
            </p>
            {openModal && <AddAddressModal onClose={onClose} onSave={onSave} />}
        </div>
    );
}
