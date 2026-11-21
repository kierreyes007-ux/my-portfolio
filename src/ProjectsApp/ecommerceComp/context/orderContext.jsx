
import { useState, createContext, useContext } from "react";
import { checkout, placeOrder } from "../services/orderService";

const OrderContext = createContext();

export function OrderProvider({ children }) {

    const [order, setOrder] = useState([]);
    const [placedOrder, setPlacedOrder] = useState(null);
    const [selectedPayment, setSelectedPayment] = useState("cod");
    const [loading, setLoading] = useState(false);

    async function loadCheckout(selectedItems) {
        try {
            setLoading(true);

            const data = await checkout(selectedItems);

            setOrder(data);
            return true;

        } catch (err) {
            console.error("Checkout loading failed:", err);
            setOrder([]);
            return false;

        } finally {
            setLoading(false);
        }
    }
    async function loadPlaceOrder(selectedItems, address_id, payment_method){
        try{
            const data = await placeOrder(selectedItems, address_id, payment_method)
            setPlacedOrder(data);
        }catch(err){
            console.error("Placing order failed", err);
        }
    }
    function clearCheckout() {
        setOrder([]);
    }

    const value = {
        order,
        placedOrder,
        loadCheckout,
        clearCheckout,
        loadPlaceOrder,
        selectedPayment,
        setSelectedPayment,
        loading
    };

    return (
        <OrderContext.Provider value={value}>
            {children}
        </OrderContext.Provider>
    );
}

export function useOrderContext() {
    return useContext(OrderContext);
}
