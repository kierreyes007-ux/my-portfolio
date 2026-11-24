
import { useOrderContext } from "../../context/orderContext";

function Order(){
    const { order, placedOrder } = useOrderContext();   
    console.log(placedOrder?.order) 
    console.log(placedOrder?.items) 
    const currency = new Intl.NumberFormat("en-PH", {
        style: "currency",
        currency: "PHP"
        });
    return(
        <div className="w-full min-h-screen bg-gray-100 px-4">
            <p className=" text-3xl font-semi-bold py-4 text-center">Your Order</p>
            <div className="grid md:grid-cols-[80%_1fr] grid-cols-[70%_1fr] gap-2">
            <div className="rounded-2xl bg-white w-full mx-6 px-4 py-4">
                <div className=" px-10 py-3">
                <p>What you ordered</p>
                </div>
                <div className="py-4">
                    {placedOrder?.items?.map((prod) => (
                        <div key={prod?.id} className="w-full">
                            <div className="flex w-full">
                            <img src={prod?.image} className="h-25 w-25"/>
                            <div className="flex flex-col pl-3 mx-4 py-4 px-10 w-full">   
                            <p className="line-clamp-2 hover:line-clamp-none">{prod?.title}</p>
                            
                            <p>{prod?.color ?`Color: ${prod?.color}` : ""} <span>{prod?.size ? `Size: ${prod?.size}` : ""}</span> <span className="font-bold text-xs">QTY: <span className="ml-1 text-base">{prod?.quantity}</span></span></p>
                            </div>
                            </div>
                        </div>
                    ))}

                </div>
            </div>
            <div className="px-5 bg-white rounded-xl py-4 w-full h-full flex flex-col items-center justify-center bg-neutral-100">
                <p>Details</p>
                <p>Total: {currency.format(placedOrder?.order?.total)}</p>
            </div>
            </div>
        </div>
    )
}
export default Order;