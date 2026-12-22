import Search from "./search"
import Status from "./status"

export default function SearchFilters({
    search,
    setSearch,
    status,
    setStatus
} : {
    search : string,
    setSearch : React.Dispatch<React.SetStateAction<string>>,
    status : string,
    setStatus : React.Dispatch<React.SetStateAction<string>>
}){
    return (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <Search search = {search} setSearch = {setSearch} />
            <Status status = {status} setStatus = {setStatus} />
        </div>
    )
}