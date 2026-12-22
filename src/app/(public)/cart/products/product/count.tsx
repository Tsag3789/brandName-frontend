"use client";

import { useCart } from "@/context/cart-context";
import { CartProduct } from "@/types/cart/cart";
import { add, decreaseCart, remove } from "@/api/(access_token)/cart";
import { useContext } from "react";
import { LoadingContext } from "../../page";

export default function Count({
    id,
    quantity,
    setProducts,
}: {
    id: string;
    quantity: number;
    setProducts: React.Dispatch<React.SetStateAction<CartProduct[]>>;
}) {
    const { setCart } = useCart();

    const context = useContext(LoadingContext);

    if (!context) {
        throw new Error("LoadingContext Provider is missing");
    }

    const { setLoading } = context;

    const decrease = async () => {
        setLoading(true)
        let deleted = false;

        setCart((prev) => {
            const cart = new Map(prev);
            const quantity = cart.get(id) ?? 0;

            if (quantity <= 1) {
                cart.delete(id);
                deleted = true;
            } else {
                cart.set(id, quantity - 1);
            }

            return cart;
        });

        try {
            if (deleted) {
                await remove(id);
            } else await decreaseCart(id);

            setProducts((prev) =>
                prev
                    .filter(
                        (product) =>
                            !(product.id === id && product.quantity === 1),
                    )
                    .map((product) =>
                        product.id === id
                            ? { ...product, quantity: product.quantity - 1 }
                            : product,
                    ),
            );
        } catch (error) {
            if (deleted) {
                setCart((prev) => {
                    const map = new Map(prev);

                    map.set(id, 1);

                    return map;
                });
            } else {
                setCart((prev) => {
                    const map = new Map(prev);

                    map.set(id, map.get(id)! + 1);

                    return map;
                });
            }

            throw error;
        } finally {
            setLoading(false)
        }
    };

    const increase = async () => {
        setLoading(true)
        setProducts((prev) =>
            prev.map((product) =>
                product.id === id
                    ? { ...product, quantity: product.quantity + 1 }
                    : product,
            ),
        );

        setCart((prev) => {
            const cart = new Map(prev);
            const quantity = cart.get(id) ?? 0;

            cart.set(id, quantity + 1);

            return cart;
        });

        try {
            await add(id);
        } catch (error) {
            setProducts((prev) =>
                prev.map((product) => {
                    if (product.id === id) {
                        return { ...product, quantity: quantity - 1 };
                    }
                    return product;
                }),
            );

            setCart((prev) => {
                const cart = new Map(prev);

                cart.set(id, cart.get(id)! - 1);

                return cart;
            });
        } finally {
            setLoading(false)
        }
    };

    return (
        <div className="flex items-center gap-4 border border-custom-grey shadow-product rounded-sm p-1 select-none">
            <button onClick={decrease} className="cursor-pointer">
                {quantity <= 1 ? (
                    <svg
                        className="transition-transform duration-200 hover:scale-105"
                        width="15"
                        height="15"
                        viewBox="0 0 12 12"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <g clipPath="url(#clip0_491_3093)">
                            <path
                                d="M0.666016 2.66797H10.666M4.66602 5.16797V7.66797M6.66602 5.16797V7.66797M1.66602 2.66797H9.66602L8.87602 9.77797C8.84894 10.0227 8.73255 10.2488 8.54914 10.413C8.36573 10.5772 8.1282 10.668 7.88202 10.668H3.45002C3.20383 10.668 2.9663 10.5772 2.78289 10.413C2.59948 10.2488 2.4831 10.0227 2.45602 9.77797L1.66602 2.66797ZM3.33852 1.24147C3.41939 1.06995 3.54737 0.924967 3.70752 0.823424C3.86767 0.721881 4.05339 0.667967 4.24302 0.667969H7.08902C7.27873 0.667872 7.46456 0.721742 7.6248 0.82329C7.78505 0.924839 7.9131 1.06988 7.99402 1.24147L8.66602 2.66797H2.66602L3.33852 1.24147Z"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                stroke="#FD5C5C"
                            />
                        </g>
                        <defs>
                            <clipPath id="clip0_491_3093">
                                <rect width="12" height="12" fill="white" />
                            </clipPath>
                        </defs>
                    </svg>
                ) : (
                    <svg
                        className="transition-transform duration-200 hover:scale-105"
                        width="15"
                        height="15"
                        viewBox="0 0 12 12"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M10 6H2"
                            strokeLinecap="round"
                            stroke="black"
                        />
                    </svg>
                )}
            </button>
            <p className="font-semibold">{quantity}</p>
            <button onClick={increase} className="cursor-pointer">
                <svg
                    className="transition-transform duration-200 hover:scale-105"
                    width="20"
                    height="20"
                    viewBox="0 0 12 12"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M6 10V6M6 6V2M6 6H10M6 6H2"
                        strokeLinecap="round"
                        stroke="black"
                    />
                </svg>
            </button>
        </div>
    );
}
