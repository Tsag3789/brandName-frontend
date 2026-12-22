"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./auth-context";
import { getCart } from "@/api/(access_token)/cart";

type CartItem = {
    id: string;
    quantity: number;
};
type BackendCartItem = {
    product_id: string;
    quantity: number;
};
type Cart = Map<string, number>;

type CartContextType = {
    cart: Cart;
    setCart: React.Dispatch<React.SetStateAction<Cart>>;
    cartLoading: boolean;
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
    const [cart, setCart] = useState<Cart>(() => new Map());
    const [cartLoading, setCartLoading] = useState(true);

    const { isAuthenticated, loading } = useAuth();

    // Load cart
    useEffect(() => {
        if (loading) return;

        let cancelled = false;

        async function loadCart() {
            setCartLoading(true);

            try {
                const storedCart = localStorage.getItem("cart");

                let guestCart: CartItem[] = storedCart ? JSON.parse(storedCart) : [];

                

                if (isAuthenticated) {
                    // Authenticated user: fetch backend cart
                    const backendCart : BackendCartItem[] = await getCart();
                    
                    console.log(`Backend cart : ${backendCart}`)

                    if (cancelled) return;

                    const map = new Map<string, number>();

                    // Add guest cart items
                    for (const item of guestCart) {
                        map.set(
                            item.id,
                            (map.get(item.id) ?? 0) + item.quantity,
                        );
                    }

                    // Merge backend cart items
                    for (const item of backendCart) {
                        console.log(`backendCart's item : ${item}`)
                        map.set(
                            item.product_id,
                            (map.get(item.product_id) ?? 0) + item.quantity,
                        );
                    }

                    setCart(map);
                } else {
                    // Guest user
                    if (!cancelled) {
                        setCart(
                            new Map(
                                guestCart.map((item) => [
                                    item.id,
                                    item.quantity,
                                ]),
                            ),
                        );
                    }
                }
            } catch (error) {
                console.error("Failed to load cart:", error);
            } finally {
                if (!cancelled) {
                    setCartLoading(false);
                }
            }
        }

        loadCart();

        return () => {
            cancelled = true;
        };
    }, [isAuthenticated, loading]);

    // Save guest cart to localStorage
    useEffect(() => {
        if (loading || isAuthenticated || cartLoading) return;

        let data: CartItem[] = []

        for (const [id , quantity] of cart){
            data.push({id,quantity})
        }

        localStorage.setItem("cart", JSON.stringify(data));
    }, [cart, isAuthenticated, loading, cartLoading]);

    return (
        <CartContext.Provider
            value={{
                cart,
                setCart,
                cartLoading,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);

    if (!context) {
        throw new Error("useCart must be used within CartProvider");
    }

    return context;
}
