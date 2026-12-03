const axios = require("axios");
async function createPaymentRequest(requestBody){
    const response = await axios.post("https://api.xendit.co/v3/payment_requests", requestBody, 
        {
            auth: {
                username: process.env.XENDIT_SECRET_KEY,
                password: ""
            },
            headers: {
                "api-version": "2024-11-11" 
            }
        }
    );
     return response.data;
}

module.exports = { createPaymentRequest };