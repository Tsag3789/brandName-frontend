'use client'

export default function Button({
    text,
    setState,
} : {
    text : string,
    setState : React.Dispatch<React.SetStateAction<string | boolean>>
}){
    return (
        <button >
            <p>{text}</p>
        </button>
    )
}