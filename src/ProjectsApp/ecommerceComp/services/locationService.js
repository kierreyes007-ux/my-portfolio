import axios from "axios";
const BASE_URL = "https://psgc.cloud/api/v2";

async function fetchRegions(){
    try{
        const response = await axios.get(`${BASE_URL}/regions`);
        return response.data;
    }catch(err){
        console.log(err.message);
        throw err;

    }
}
async function fetchProvinces(regionCode) {
    try{
        const response = await axios.get(`${BASE_URL}/regions/${regionCode}/provinces`)
        return response.data;
    }catch(err){
        console.log(err.message);
        throw err;
    }
}
async function fetchCities(provinceCode){
    try{
        const response = await axios.get(`${BASE_URL}/provinces/${provinceCode}/cities-municipalities`);
        return response.data;
    }catch(err){
        console.log(err.message);
        throw err;
    }
}
async function fetchBarangays(cityCode){
    try{
        const response = await axios.get(`${BASE_URL}/cities-municipalities/${cityCode}/barangays`);
        return response.data;
    }catch(err){
        console.log(err.message);
        throw err;
    }
}

export { fetchRegions, fetchProvinces, fetchCities, fetchBarangays };