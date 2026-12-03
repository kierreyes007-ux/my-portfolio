
import axios from "axios";

const API_URL = import.meta.env.VITE_ECOMMERCE_API_URL;

async function checkout(selectedItems) {

    try{
    const response = await axios.post(
        `${API_URL}/order/checkout`,
        { selectedItems },
        { withCredentials: true }
    );

    return response.data;
    }
    catch(err){
        console.log(err.message);
        throw err;
    }
}

async function placeOrder(selectedItems, address_id, payment_method){

    try{
        const response = await axios.post(
            `${API_URL}/order/place-order`,
            {selectedItems, address_id, payment_method},
            {withCredentials: true}
        );
        
        return response.data;
    }catch(err){
        console.log(err.message);
        throw err;
    }
}
async function createPayment(order_id, payment_method){

    try{
        const response = await axios.post(
            `${API_URL}/payment/create`, 
            { order_id, payment_method }, 
            {withCredentials: true}
        );
        return response.data;
    }catch(err){
        console.log(err.message);
        throw err;
    }
}
export { checkout, placeOrder, createPayment };
