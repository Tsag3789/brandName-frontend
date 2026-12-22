"use client";
import SaveIcon from "@/components/icons/save";
import { useSaved } from "@/context/saved-context";
import { useAddToCart } from "@/hooks/addToCart";
import useSave from "@/hooks/save";
import { useRef, useState } from "react";

export function AddToCart({
    id,
    stock,
    quantity,
}: {
    id: string;
    stock: number;
    quantity: number;
}) {
    const isOutOfStock = stock <= 0;
    const addToCart = useAddToCart();



    return (
        <button
            onClick={() => addToCart(id, quantity)}
            disabled={isOutOfStock}
            className={`min-h-13 rounded-sm shadow-product transition-colors duration-200 select-none ${
                isOutOfStock
                    ? "bg-black-hover cursor"
                    : "bg-black cursor-pointer hover:bg-black-hover"
            }`}
        >
            <p className="text-white">{isOutOfStock ? "Дууссан" : "Сагслах"}</p>
        </button>
    );
}

export function Save({ id }: { id: string }) {
    const {saved} = useSaved()
    const save = useSave();

    const [loading , setLoading ] = useState(false)


    const isSaved = saved.has(id)

    async function handleSave() {
        if (loading) return;

        setLoading(true);

        try {
            await save(id, isSaved);
        } finally {
            setLoading(false);
        }
    }

    return (
        <button
            disabled = {loading}
            onClick={handleSave}
            className="border group border-custom-grey min-h-13 rounded-sm flex justify-center items-center gap-2 cursor-pointer shadow-product select-none"
        >
            <SaveIcon type="" isSaved = {isSaved} />
            <p>{isSaved ? "Хадгалсан" : "Хадгалах"}</p>
        </button>
    );
}
