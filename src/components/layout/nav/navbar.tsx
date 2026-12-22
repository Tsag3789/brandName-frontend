import Link from "next/link";
import Image from "next/image";
import Save from "../../icons/save";
import Search from "../search";
import Cart from "./cart";
import { CategoryType } from "@/types/category/category";
import getCategories from "@/api/(public)/categories";


const home = "/nav/home.svg";
const cart = "/nav/cart.svg";
const profile = "/nav/person.svg";
const search = "/nav/search.svg";
const shampoo = "/nav/shampoo.svg";
const logo = "/logo.svg"

export default async function Navbar() {

    const categories : CategoryType[] = await getCategories()

    return (
        <header className="relative z-50">
            <nav
                className="
                    flex
                    bg-white
                    h-13
                    fixed left-0 bottom-0 border border-custom-grey w-full gap-10 items-center  rounded-t-3xl py-2 shadow-nav
                    lg:left-0
                    lg:flex-col
                    lg:w-15
                    lg:h-full
                    lg:rounded-none
                    lg:rounded-tr-3xl
                    lg:rounded-br-3xl
                    lg:justify-between
        
                    
                    
                "
            >
                <Link href="http://localhost:3000/" className="">
                    <Image src={logo} alt="logo" width={50} height={50} className="hidden transition-transform duration-300 hover:scale-110 lg:block" />
                </Link>
                <div className="flex w-full -translate-x-5 justify-evenly items-center lg:flex-col lg:justify-center lg:gap-10 lg:translate-none">
                    <span className="relative group transition-all duration-300">
                        <span className="
                            
                                absolute
                                border
                                border-custom-grey
                                py-2 px-3
                                rounded-4xl
                                invisible
                                opacity-0
                                group-hover:opacity-100
                                group-hover:visible
                                bottom-15 left-1/2 -translate-x-1/2
                                bg-white
                                lg:bottom-1/2
                                lg:translate-y-1/2
                                lg:translate-x-10
                            ">
                                <p className="text-xs">Нүүр</p>
                        </span>
                        <Link href="http://localhost:3000/">
                        <Image src={home} alt="home" width={32} height={32} className="transition-transform duration-300 group-hover:scale-110" />
                        </Link>
                    </span>

                    <span className="relative group transition-all duration-300">
                        <span className="
                            
                                absolute
                                border
                                border-custom-grey
                                py-2 px-3
                                rounded-4xl
                                invisible
                                opacity-0
                                group-hover:opacity-100
                                group-hover:visible
                                bottom-15 left-1/2 -translate-x-1/2
                                bg-white
                                lg:bottom-1/2
                                lg:translate-y-1/2
                                lg:translate-x-10
                            ">
                                <p className="text-xs">Хадгалагдсан</p>
                        </span>
                        <Link href="http://localhost:3000/saved">
                            <Save type="nav" />
                        </Link>
                    </span>
                    
                    <Cart />

                    
                    
                    <Search categories = {categories} />
                    

                    <span className="relative group transition-all duration-300">
                        <span className="
                                absolute
                                border
                                border-custom-grey
                                py-2 px-3
                                rounded-4xl
                                invisible
                                opacity-0
                                group-hover:opacity-100
                                group-hover:visible
                                bottom-15 left-1/2 -translate-x-1/2
                                bg-white
                                lg:bottom-1/2
                                lg:translate-y-1/2
                                lg:translate-x-10
                            ">
                                <p className="text-xs">Бүгд</p>
                        </span>
                        <Link href="http://localhost:3000/products">
                            <Image
                                src={shampoo}
                                alt="all products"
                                width={32}
                                height={32}
                                className="transition-transform duration-300 group-hover:scale-110"
                            />
                        </Link>
                    </span>
                

                
                    <span className="relative group transition-all duration-300 lg:hidden">
                        <span className="
                                absolute
                                border
                                border-custom-grey
                                py-2 px-3
                                rounded-4xl
                                invisible
                                opacity-0
                                group-hover:opacity-100
                                group-hover:visible
                                bottom-15 left-1/2 -translate-x-1/2
                                bg-white
                                lg:bottom-1/2
                                lg:left-20
                                lg:translate-y-1/2
                            ">
                                <p className="text-xs">Би</p>
                        </span>
                        <Link href="http://localhost:3000/account">
                            <Image src={profile} alt="profile" width={32} height={32} className="transition-transform duration-300 group-hover:scale-110"/>
                        </Link>
                    </span>
                </div>
                <span className="relative group transition-all duration-300 hidden lg:block">
                        <span className="
                                absolute
                                border
                                border-custom-grey
                                py-2 px-3
                                rounded-4xl
                                invisible
                                opacity-0
                                group-hover:opacity-100
                                group-hover:visible
                                bottom-15 left-1/2 -translate-x-1/2
                                bg-white
                                lg:bottom-1/2
                                lg:left-20
                                lg:translate-y-1/2
                            ">
                                <p className="text-xs">Би</p>
                        </span>
                        <Link href="http://localhost:3000/account">
                            <Image src={profile} alt="profile" width={32} height={32} className="transition-transform duration-300 group-hover:scale-110"/>
                        </Link>
                </span>
                
            </nav>
        </header>
    );
}
