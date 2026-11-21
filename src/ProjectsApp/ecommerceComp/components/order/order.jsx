
import { useOrderContext } from "../../context/orderContext";

function Order(){
    const { order, placedOrder } = useOrderContext();    
    return(
        <div className="w-full min-h-screen bg-gray-100">
            <p className=" text-3xl font-semi-bold py-4 text-center">Your Order</p>
            <div className="rounded-2xl bg-white w-full mx-6 px-4 py-4">
                <p>What you ordered</p>
                <div className="">
                    {order?.map((prod) => (
                        <div key={prod?.id} className="">
                            <div className="flex">
                            <img src={prod?.image} className="h-25 w-25"/>
                            <div className="flex flex-col">   
                            <p>{prod.title}</p>
                            <p>Color: {prod.color}</p>
                            </div>
                            </div>
                        </div>
                    ))}

                </div>
            </div>
        </div>
    )
}
export default Order;