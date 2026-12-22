export default function Search({
    setSearch,
}: {
    setSearch: React.Dispatch<React.SetStateAction<string>>;
}) {
    return (
        <input
            className={`
                border
                border-custom-grey
                p-4
                rounded-3xl
                focus:outline-none
                focus:ring-0
                w-full
                shadow-product
            `}
            type="text"
            placeholder="Хайх"
            onChange={(e) => setSearch(e.target.value)}
        />
    );
}
