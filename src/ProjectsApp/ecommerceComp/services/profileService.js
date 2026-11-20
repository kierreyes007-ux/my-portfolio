import axios from "axios";
const API_URL = import.meta.env.VITE_ECOMMERCE_API_URL;
async function fetchAddress(){
    try{
        const response = await axios.get(`${API_URL}/address`, {withCredentials: true});
        return response.data;

    }catch(err){
        console.log(err.message);
        throw err;
    }
}

async function createAddress(recipient_name, phone, region_code, region_name, province_code, province_name, city_code, city_name, barangay_code, barangay_name, postal_code, street_name, label, is_default, landmark){
    try{
        const response = await axios.post(`${API_URL}/address/create`, {recipient_name, phone, region_code, region_name, province_code, province_name, city_code, city_name, barangay_code, barangay_name, postal_code, street_name, label, is_default, landmark}, {withCredentials: true});
        return response.data;
    }catch(err){
        console.log(err.message);
        throw err;
    }
}

export { fetchAddress, createAddress };
