import { OrderType } from "@/types/order/order";
import Header from "./header";
import OrderProducts from "./orderProducts";


export default function OrderCard({ order }: { order: OrderType }) {
    return (
        <div className="border border-custom-grey p-4 flex flex-col gap-6">
            <Header
                date={order.created_at}
                status={order.status}
                address={order.address}
                orderId={order.id}
                total = {order.total}
            />
            <OrderProducts products={order.products} delivery_price = {order.delivery_price} />
        </div>
    );
}
