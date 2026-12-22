"use client";

import { createContext, useEffect, useState } from "react";
import Products from "./products";
import Total from "./total/total";
import Address from "./address";
import { useCart } from "@/context/cart-context";
import { getProductCards } from "@/api/(public)/cart/cart";
import { CartProduct } from "@/types/cart/cart";
import Image from "next/image";
import { AddressType } from "@/types/address/address";
import { getAddresses } from "@/api/(access_token)/address/address";

type loadingContext = {
    loading: boolean;
    setLoading: React.Dispatch<React.SetStateAction<boolean>>;
};

export const LoadingContext = createContext<loadingContext | null>(null);

export default function Cart() {
    //fetch
    const { cart, cartLoading } = useCart();
    const [products, setProducts] = useState<CartProduct[]>([]);

    const [addresses, setAddresses] = useState<AddressType[]>([]);

    const [loading, setLoading] = useState(false);

    useEffect(() => {
        async function fetchCart() {
            const result: CartProduct[] = await getProductCards(cart);

            setProducts(result);
        }
        if (!cartLoading) {
            fetchCart();
        }
    }, [cartLoading]);

    useEffect(() => {
        async function fetchAddresses() {
            const result = await getAddresses();
            setAddresses(result);
        }

        fetchAddresses();
    }, []);

    const [address, setAddress] = useState<string>("");

    let total = 0;
    let sales_total = 0;

    for (const product of products) {
        total += product.price * product.quantity;
        sales_total += (product.price - product.saled_price) * product.quantity;
        console.log(product.brand_name);
    }


    const paymentHandler = () => {
        if (address === "" || !address){
            return
        }
        
    }

    return (
        <>
            {cart.size > 0 ? (
                <div className="flex flex-col gap-10 pb-10 ">
                    <h1 className="text-center font-black text-[32px] lg:text-[48px]">
                        Сагс
                    </h1>
                    <div className="flex flex-col gap-4 lg:flex-row lg:w-full ">
                        <LoadingContext.Provider
                            value={{ loading, setLoading }}
                        >
                            <div className="lg:border lg:border-custom-grey lg:rounded-lg lg:py-5 lg:px-2 lg:w-4/6 lg:shadow-product">
                                <Products
                                    products={products}
                                    setProducts={setProducts}
                                />
                            </div>
                        </LoadingContext.Provider>
                        <div className="flex flex-col gap-10 lg:flex-1 lg:gap-4 min-w-0">
                            <Total total={total} sales_total={sales_total} />
                            <Address
                                addresses={addresses}
                                address={address}
                                setAddress={setAddress}
                                setAddresses={setAddresses}
                            />
                            <button
                                disabled={loading}
                                className={`fixed inset-x-2 bottom-15 min-h-13 rounded-lg cursor-pointer shadow-product transition-colors duration-200 lg:static ${
                                    loading
                                        ? "bg-black-hover cursor-not-allowed"
                                        : "bg-black hover:bg-black-hover"
                                }`}
                            >
                                <p className="text-white font-bold text-[20px]">
                                    {loading ? "Түр хүлээнэ үү" : "Төлбөр хийх"}
                                </p>
                            </button>
                        </div>
                    </div>
                    {/* fetch saved products */}
                </div>
            ) : (
                <div className="min-h-[60vh] w-full flex flex-col items-center justify-center px-4 py-12 text-center">
                    <Image
                        src="/cart/emptyBlackBasket.jpg"
                        alt="Empty shopping basket"
                        width={250}
                        height={250}
                        className="w-40 h-40 sm:w-52 sm:h-52 md:w-60 md:h-60 object-contain mix-blend-multiply"
                    />

                    <p className="mt-5 text-base sm:text-lg font-semibold text-neutral-800">
                        Таны сагс одоогоор хоосон байна.
                    </p>

                    <p className="mt-2 max-w-sm text-sm  text-text-grey leading-relaxed">
                        Таалагдсан бүтээгдэхүүнээ сонгон сагсандаа нэмээрэй.
                    </p>
                </div>
            )}
        </>
    );
}
