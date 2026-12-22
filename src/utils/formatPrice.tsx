

export default function formatPriceWithTugrug(price : number) {
    return new Intl.NumberFormat('en-US').format(price) + '₮'
}

export function formatPriceString(price : string){
    return new Intl.NumberFormat('en-US').format(Number(price))
}

export function formatPrice(price : number){
    return new Intl.NumberFormat('en-US').format(price)
}