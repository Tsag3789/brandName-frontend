import MyOrders from "./myOrders"
import MyAddress from "./myAddress"
import Logout from "./logout"

export default function Navs(){
    return (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <MyOrders />
            <MyAddress />
            <Logout />
        </div>
    )
}