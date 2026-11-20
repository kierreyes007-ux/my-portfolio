import {
    ArrowLeft
} from "lucide-react";
import { useState, useEffect } from "react";
import { useProfile } from "../../context/profileContext";
import { fetchRegions, fetchProvinces, fetchCities, fetchBarangays } from "../../services/locationService";

function AddressForm({showForm, setShowForm}){
    const [regions, setRegions] = useState([]);
    const [provinces, setProvinces] = useState([]);
    const [cities, setCities] = useState([]);
    const [barangays, setBarangays] = useState([]);
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [postal_code, setPostalCode] = useState("");
    const [street_name, setStreetName] = useState("");
    const [label, setLabel] = useState("Home");
    const [is_default, setIsDefault] = useState(false);
    const [landmark, setLandmark] = useState("");


    const [region, setRegion] = useState("");
    const [province, setProvince] = useState("");
    const [city, setCity] = useState("");
    const [barangay, setBarangay] = useState("");
    const selectedRegion = regions.find(item => item.code === region);
    const selectedProvince = provinces.find(item => item.code === province);
    const selectedCity = cities.find(item => item.code === city);
    const selectedBarangay = barangays.find(item => item.code === barangay);
    const { addAddress } = useProfile();

    async function handleSubmit(e){
        e.preventDefault();
        if (
            !name?.trim() ||
            !phone?.trim() ||
            !selectedRegion?.code ||
            !selectedRegion?.name ||
            !selectedProvince?.code ||
            !selectedProvince?.name ||
            !selectedCity?.code ||
            !selectedCity?.name ||
            !selectedBarangay?.code ||
            !selectedBarangay?.name ||
            !postal_code?.trim() ||
            !street_name?.trim() ||
            !label ||
            typeof is_default !== "boolean"
        ) return;
        try{
            addAddress(name, phone, selectedRegion.code, selectedRegion.name, selectedProvince.code, selectedProvince.name, selectedCity.code, selectedCity.name, selectedBarangay.code, selectedBarangay.name, postal_code, street_name, label, is_default, landmark);
            setShowForm(false);
            
        }catch(err){
            console.log(err.message);
        }
    }

    useEffect(() => {
        async function getRegions(){
            try{
                const regionData = await fetchRegions();
                setRegions(regionData.data);
            }catch(err){
                console.log(err);
            }
        }
        getRegions();
    }, [])

    useEffect(()=>{
        if(!region) return;
        async function getProvinces(regionCode){
            try{
                const data = await fetchProvinces(regionCode);
                setProvinces(data.data);
            }catch(err){
                console.log(err);
            }
        }
        getProvinces(region);
    },[region])

    useEffect(() => {
        if(!province) return;
        async function getCities(provinceCode){
            try{
                const data = await fetchCities(provinceCode);
                setCities(data.data);
            }catch(err){
                console.log(err);
            }
        }
        getCities(province);
    },[province])

    useEffect(() => {
        if(!city) return;
        async function getBarangays(cityCode){
            try{
                const data = await fetchBarangays(cityCode);
                setBarangays(data.data);
            }catch(err){
                console.log(err);
            }
        }
        getBarangays(city);
    }, [city])

    return(
        <div className="fixed inset-0 z-50 bg-gray-100 flex flex-col gap-2 overflow-y-auto">
            <div className="flex items-center gap-2 bg-white py-3 px-2 ">
                <button onClick={() => setShowForm(false)}><ArrowLeft className="h-8 w-11"/></button>
                <p>New Address</p>
            </div>

            <div className="px-2 py-4 bg-white w-full bg-gray-100 flex justify-center md:bg-gray-100">
              <div className="w-full md:max-w-3xl bg-white px-4 py-6 rounded-xl ">
                <p className="py-4">Address</p>

                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 ">

                    <input className="border-neutral-300 rounded-md px-3 py-2 w-full"
                    type="text" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)}/>

                    <input className="border-neutral-300 rounded-md px-3 py-2 w-full"
                    type="text" placeholder="Phone Number" value={phone} onChange={(e) => setPhone(e.target.value)} />

                    <select
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    className="w-full rounded-md border border-neutral-300 px-3 py-2 md:col-span-2"
                    >
                    <option value="">Select region</option>
                    {regions.map((item, index) => (
                        <option key={item.code} value={item.code}>
                        {item.name}
                        </option>
                    ))}
                    </select>

                    <select
                        className="border-neutral-300 rounded-md px-3 py-2 w-full"
                        value={province}
                        onChange={(e) => setProvince(e.target.value)}
                    >
                        <option value="">Select province</option>
                        {provinces.map((item) => (
                            <option key={item.code} value={item.code}>
                                {item.name}
                            </option>
                        ))}
                        
                    </select>

                    <select
                        className="border-neutral-300 rounded-md px-3 py-2 w-full"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                    >
                        <option value="">Select city</option>
                        {cities.map((item) => (
                            <option key={item.code} value={item.code}>
                                {item.name}
                            </option>
                        ))}
                        
                    </select>
                    
                    <select
                        className="border-neutral-300 rounded-md px-3 py-2 w-full"
                        value={barangay}
                        onChange={(e) => setBarangay(e.target.value)}
                    >
                        <option value="">Select Barangay</option>
                        {barangays.map((item) => (
                            <option key={item.code} value={item.code}>
                                {item.name}
                            </option>
                        ))}
                        
                    </select>

                    <input
                        className="border-neutral-300 rounded-md px-3 py-2 w-full"
                        type="text"
                        placeholder="Postal Code"
                        value={postal_code}
                        onChange={(e) => setPostalCode(e.target.value)}
                    />

                    <input
                        className="border-neutral-300 rounded-md px-3 py-2 w-full md:col-span-2"
                        type="text"
                        placeholder="House No. / Street"
                        value={street_name}
                        onChange={(e) => setStreetName(e.target.value)}
                    />

                    <input
                        className="border-neutral-300 rounded-md px-3 py-2 w-full md:col-span-2"
                        type="text"
                        placeholder="Landmark (Optional)"
                        value={landmark}
                        onChange={(e) => setLandmark(e.target.value)}

                    />

                    <div className="w-full md:col-span-2 flex items-center justify-center py-4 ">
                    <button type="submit" className="border p-2 rounded-full px-4 w-full">Submit</button>
                    </div>
                </form>
              </div>
            </div>
          
        </div>
    )
}
export default AddressForm;