


export default function formatStock(stock : number){
    if (stock <= 0) return "Дууссан"
    if (stock <= 5) return `${stock}`
    if (stock >= 100) return "100+"

    return `${Math.floor(stock / 10) * 10}+`
}