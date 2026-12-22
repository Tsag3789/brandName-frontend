import { add } from "@/api/(access_token)/cart";
import { useCart } from "@/context/cart-context";

export function useAddToCart() {
    const { setCart } = useCart();

    async function addToCart(id: string , quantity? : number) {
        setCart((prev) => {
            const map = new Map(prev);

            map.set(id, (map.get(id) ?? 0) + (quantity ?? 1));

            return map;
        });
        try{
            await add(id , quantity)
        }catch(error){
            setCart(prev => {
                const map = new Map(prev)

                map.set(id , map.get(id)! - (quantity ?? 1))

                return map
            })
        }
        
    }

    return addToCart;
}