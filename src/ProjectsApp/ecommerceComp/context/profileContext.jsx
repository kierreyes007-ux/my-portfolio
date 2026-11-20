import { useState, useEffect, createContext, useContext } from "react";
import { fetchAddress, createAddress } from "../services/profileService";
import { useAuthContext } from "./authContext";
const ProfileContext = createContext();

export function ProfileProvider({children}){
    const [addresses, setAddresses] = useState([]);
    const { user } = useAuthContext();
    async function getAddress(){
        try{
            const data = await fetchAddress();
            setAddresses(data);
        }catch(err){
            console.log(err);
        }
    }
   
    async function addAddress(recipient_name, phone, region_code, region_name, province_code, province_name, city_code, city_name, barangay_code, barangay_name, postal_code, street_name, label, is_default, landmark){
        try{
            const data = await createAddress(recipient_name, phone, region_code, region_name, province_code, province_name, city_code, city_name, barangay_code, barangay_name, postal_code, street_name, label, is_default, landmark);

            await getAddress();

        }catch(err){
            console.log(err);
        }
    }

    useEffect(() => {
        if(user){
        getAddress();
        }
    }, [user])


    const value = {
        addresses, 
        addAddress,
    };
    return(
        <ProfileContext.Provider value={value}>
            {children}
        </ProfileContext.Provider>
    )
}

export function useProfile(){
    return useContext(ProfileContext);
}