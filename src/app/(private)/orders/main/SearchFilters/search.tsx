import Image from "next/image";

export default function Search({
    search,
    setSearch,
}: {
    search: string;
    setSearch: React.Dispatch<React.SetStateAction<string>>;
}) {
    return (
        <div className="relative flex items-center">
            <input
                type="text"
                placeholder="Захиалга хайх"
                onChange={(e) => setSearch(e.target.value)}
                className="border border-custom-grey shadow-product w-full focus:outline-none p-2 px-15 rounded-4xl"
            />
            <Image
                src="/icons/search.svg"
                alt="search"
                width={20}
                height={20}
                className="absolute top-1/2 -translate-y-1/2 left-4"
            />
        </div>
    );
}
