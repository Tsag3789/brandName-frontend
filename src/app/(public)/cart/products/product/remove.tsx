'use client'
import { Dispatch, SetStateAction, useContext } from "react";
import { ProductOfCartType } from "@/constants/products";
import { CartProduct } from "@/types/cart/cart";
import { useCart } from "@/context/cart-context";
import { LoadingContext } from "../../page";
import { remove } from "@/api/(access_token)/cart";

export default function Remove({
    id,
    setProducts,
}: {
    id: string;
    setProducts: Dispatch<SetStateAction<CartProduct[]>>;
}) {

    const { setCart } = useCart()

    const context = useContext(LoadingContext)

    if (!context) throw new Error("CONTEXT must be child of provider");

    const {setLoading} = context

    const onClickHandler = async () => {
        try{
            setLoading(true)

            await remove(id)
        
            setProducts((prev) =>
                prev.filter((product) => product.id !== id),
            )
            setCart(prev => {
                const cart = new Map(prev)

                cart.delete(id)

                return cart
                
            })
        } catch(error){
            throw error
        } finally {
            setLoading(false)
        }
    }

    return (
        <button
            onClick={onClickHandler}
            className={`
                    group
                    
                    border
                    border-custom-grey
                    
                    flex
                    justify-center
                    items-center

                    rounded-full
                    transition-shadow
                    duration-300
                    hover:shadow-product

                    size-5
                    cursor-pointer
                    
                `}
        >
            
            <svg
                width="10"
                height="10"
                viewBox="0 0 7 7"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="transition:transform duration-300 group-hover:scale-110"
            >
                <g clipPath="url(#clip0_491_3062)">
                    <path
                        d="M5.44226 0.631076C5.50254 0.56735 5.57498 0.516356 5.6553 0.481105C5.73562 0.445855 5.82219 0.427064 5.9099 0.425845C5.99761 0.424625 6.08467 0.441001 6.16594 0.474004C6.24721 0.507007 6.32104 0.555968 6.38306 0.617992C6.44509 0.680017 6.49405 0.753846 6.52705 0.835117C6.56006 0.916387 6.57643 1.00345 6.57521 1.09116C6.57399 1.17886 6.5552 1.26544 6.51995 1.34576C6.4847 1.42608 6.43371 1.49852 6.36998 1.55879L4.44717 3.48161C4.44462 3.48415 4.4426 3.48716 4.44122 3.49049C4.43985 3.49381 4.43914 3.49737 4.43914 3.50097C4.43914 3.50456 4.43985 3.50812 4.44122 3.51145C4.4426 3.51477 4.44462 3.51779 4.44717 3.52033L6.36998 5.44314C6.43174 5.50389 6.48086 5.57626 6.51451 5.65609C6.54816 5.73592 6.56567 5.82162 6.56604 5.90825C6.5664 5.99487 6.54961 6.08072 6.51663 6.16082C6.48365 6.24093 6.43513 6.31371 6.37389 6.37498C6.31264 6.43624 6.23986 6.48477 6.15976 6.51777C6.07967 6.55077 5.99383 6.56758 5.9072 6.56724C5.82057 6.5669 5.73486 6.54941 5.65503 6.51578C5.57519 6.48214 5.50281 6.43304 5.44204 6.37129L3.51923 4.44848C3.51669 4.44594 3.51367 4.44392 3.51035 4.44254C3.50703 4.44116 3.50347 4.44045 3.49987 4.44045C3.49628 4.44045 3.49271 4.44116 3.48939 4.44254C3.48607 4.44392 3.48305 4.44594 3.48051 4.44848L1.5577 6.37129C1.49695 6.43305 1.42458 6.48218 1.34475 6.51583C1.26492 6.54947 1.17922 6.56699 1.09259 6.56735C1.00596 6.56771 0.920121 6.55092 0.840014 6.51794C0.759907 6.48496 0.687123 6.43645 0.62586 6.3752C0.564596 6.31395 0.516065 6.24118 0.483067 6.16108C0.450069 6.08098 0.433256 5.99514 0.433599 5.90851C0.433941 5.82188 0.451432 5.73618 0.485063 5.65634C0.518693 5.57651 0.567798 5.50412 0.629544 5.44336L2.55236 3.52054C2.5549 3.518 2.55692 3.51499 2.5583 3.51167C2.55968 3.50834 2.56039 3.50478 2.56039 3.50118C2.56039 3.49759 2.55968 3.49403 2.5583 3.49071C2.55692 3.48738 2.5549 3.48437 2.55236 3.48183L0.629544 1.55901C0.508114 1.43562 0.440362 1.26924 0.441047 1.09612C0.441731 0.922998 0.510796 0.75716 0.633198 0.634729C0.7556 0.512299 0.921421 0.443194 1.09454 0.442469C1.26766 0.441744 1.43406 0.509456 1.55748 0.630857L3.48029 2.55367C3.48283 2.55622 3.48585 2.55824 3.48917 2.55961C3.4925 2.56099 3.49606 2.5617 3.49965 2.5617C3.50325 2.5617 3.50681 2.56099 3.51013 2.55961C3.51345 2.55824 3.51647 2.55622 3.51901 2.55367L5.44226 0.631076Z"
                        fill="#707070"
                    />
                </g>
                <defs>
                    <clipPath id="clip0_491_3062">
                        <rect width="7" height="7" fill="white" />
                    </clipPath>
                </defs>
            </svg>
        </button>
    );
}
