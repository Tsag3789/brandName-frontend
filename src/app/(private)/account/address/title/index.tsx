import AddAddress from "./addAddress"

export default function Title({onModal} : {onModal : () => void}){
    return (
        <div className="flex items-center justify-between mt-2">
            <h1 className="font-black text-3xl">Миний хаяг</h1>
            <AddAddress onModal = {onModal} />
        </div>
    )
}