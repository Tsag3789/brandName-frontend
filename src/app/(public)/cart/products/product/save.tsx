"use client";

import SaveIcon from "@/components/icons/save";
import { useSaved } from "@/context/saved-context";
import useSave from "@/hooks/save";

export default function Save({ id }: { id: string }) {
    const { saved } = useSaved();

    const isSaved = saved.has(id);
    const save = useSave();

    return (
        <button
            onClick={() => save(id, isSaved)}
            className="border group border-custom-grey  rounded-sm flex justify-center items-center gap-2 cursor-pointer shadow-product p-1"
        >
            <SaveIcon type="cart" isSaved={isSaved} />
            <p className="text-[10px] font-semibold">{isSaved ? "Хадгалсан" :"Хадгалах"}</p>
        </button>
    );
}
