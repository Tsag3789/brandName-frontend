import { OrderType } from "@/types/order/order"
import OrderCard from "./order"

export default function Orders({
    orders
} : {
    orders : OrderType[]
}){
    console.log("ORDERS:", orders);

    orders.forEach((order) => {
        console.log({
            orderId: order.id,
            address: order.address,
        });
    });

    return (
        <div className="flex flex-col gap-10">
            {orders.map(order => <OrderCard key={order.id} order = {order} />)}
        </div>
    )
}