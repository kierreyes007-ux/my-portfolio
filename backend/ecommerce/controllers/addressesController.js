const pool = require("../config/db");

async function createAddress(req, res){

    const { 
        recipient_name, 
        phone, 
        region_code, 
        region_name, 
        province_code, 
        province_name, 
        city_code, 
        city_name, 
        barangay_code, 
        barangay_name, 
        postal_code, 
        street_name, 
        label, 
        is_default,
        landmark } = req.body;

        if(
        !recipient_name || 
        !phone ||
        !region_code ||
        !region_name ||
        !province_code ||
        !province_name ||
        !city_code ||
        !city_name ||
        !barangay_code ||
        !barangay_name ||
        !postal_code ||
        !street_name ||
        !label ) 
        {
            return res.status(400).json({error: "All required fields must be provided"});
        }

        if(typeof is_default !== "boolean") {
            return res.status(400).json({error: "is_default must be boolean"});
        }
        if (!recipient_name?.trim()) {
        return res.status(400).json({
            error: "Recipient name is required"
        });
        }
    

    try{
        const result = await pool.query("INSERT INTO addresses (user_id, recipient_name, phone, region_code, region_name, province_code, province_name, city_code, city_name, barangay_code, barangay_name, postal_code, street_name, label, is_default, landmark) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16) RETURNING *", [req.userId, recipient_name, phone, region_code, region_name, province_code, province_name, city_code, city_name, barangay_code, barangay_name, postal_code, street_name, label, is_default, landmark])
        return res.status(201).json({message: "Address created!"});
    }catch(err){
        console.log(err.message);
        return res.status(500).json({error: "Internal server error"});
    }
}

async function getAddress(req, res) {

    try{
        const result = await pool.query("SELECT id, recipient_name, phone, region_name, province_name, city_name, barangay_name, postal_code, street_name, label, is_default FROM addresses WHERE user_id = $1", [req.userId])
        return res.status(200).json(result.rows);
    }catch(err){
        console.log(err.message);
        return res.status(500).json({error: "Internal server error"});
    }
}
module.exports = { createAddress, getAddress };