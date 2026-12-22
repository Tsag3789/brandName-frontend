export const instant = false;

import Title from "@/components/title";
import SavedProducts from "./saved";


export default function Saved() {


    return (
        <div>
            <Title title="Хадгалагдсан" />
            <SavedProducts />
            {/* Shows saved products as cards */}

        </div>
    );
}