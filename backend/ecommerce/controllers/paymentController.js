const { createPaymentRequest } = require("../services/xenditService");
const  pool  = require("../config/db");
async function createPayment(req, res){
   try{
     const { order_id, payment_method } = req.body;

     if(!order_id || !payment_method){
        return res.status(400).json({error: "Order ID and payment method are required"});
     }
     if(!["GCASH", "QRPH"].includes(payment_method)){
        return res.status(400).json({error: "Invalid payment method"});
     }

     const orderResult = await pool.query("SELECT id, user_id, total, payment_method, payment_status FROM orders WHERE id = $1 AND user_id = $2", [order_id, req.userId]);

     if(orderResult.rows.length === 0){
        return res.status(404).json({error: "Order not found"})
     }

     const order = orderResult.rows[0];

     if(order.payment_method !== payment_method){
        return res.status(400).json({error: "Payment method does not match the order"});
     }

     if(order.payment_status !== "PENDING"){
        return res.status(400).json({error: "Order is not eligible for payment"});
     }
     const amount = Number(order.total);

     if(!Number.isFinite(amount) ||  amount <= 0){
      return res.status(400).json({error: "Invalid order amount"});
     }

     const referenceId = `order_${order.id}`;

     const requestBody ={
      reference_id: referenceId,
      type: "PAY",
      country: "PH",
      currency: "PHP",
      request_amount: amount,
      capture_method: "AUTOMATIC",
      channel_code: payment_method,
      description: `Payment for order #${order.id}`,
      metadata: {
         order_id: String(order.id)
      }
     };

     if (payment_method === "GCASH") {
    requestBody.channel_properties = {
        success_return_url: `${process.env.CLIENT_URL}/projects/e-commerce/payment-result`,
        failure_return_url: `${process.env.CLIENT_URL}/projects/e-commerce/payment-result`
    };
   }

   const paymentResponse = await createPaymentRequest(requestBody);
   console.log(JSON.stringify(paymentResponse, null, 2));

   return res.status(200).json({message: "Payment request created", payment: paymentResponse});

   }catch(err){
        console.log(err.message);
         console.error("Xendit status:", err.response?.status);
    console.error("Xendit error:", err.response?.data);
    console.error("Error message:", err.message);
        return res.status(500).json({error: "Internal server error"});
   }


}

async function paymentWebhook(req, res) {
    try {
        console.log("Xendit webhook endpoint reached");
        const callbackToken = req.headers["x-callback-token"];

        if (callbackToken !== process.env.XENDIT_WEBHOOK_TOKEN) {
            return res.status(401).json({
                error: "Invalid webhook token"
            });
        }

        const { event, data } = req.body;

        console.log("Xendit webhook event:", event);
        console.log("Payment data:", data);
        
        if(event !== "payment.capture" || data.status !== "SUCCEEDED"){
            return res.status(200).json({message: "payment not successful or not applicable"});
        }

        const orderId = data.metadata?.order_id;

        if(!orderId){
            return res.status(400).json({error: "Orde ID missing from payment data"});
        }

        const orderResult = await pool.query("SELECT id, total, payment_method, payment_status FROM orders WHERE id = $1", [orderId]);

        if(orderResult.rows.length === 0){
            console.error("Order not found:", orderId);
            return res.status(200).json({message: "Order not found: webhook acknowledged"});
        }
        const order = orderResult.rows[0];
        const paymentAmount = Number(data.request_amount);
        const orderAmount = Number(order.total);

        if(paymentAmount !== orderAmount){
            console.error("Payment amount mismatch", {paymentAmount, orderAmount});

            return res.status(400).json({error: "Payment amount does not match order total"});
        }

        if(data.reference_id !== `order_${order.id}` ||
            data.currency !== "PHP" ||
            data.channel_code !== order.payment_method
        ){
            console.error("Payment details do not match the order");
            return res.status(200).json({message: "Payment details mismatch: webhook acknowledged"});
        }

        if (order.payment_status === "PAID") {
            return res.status(200).json({
                message: "Payment already confirmed"
            }); 
        }

        if (order.payment_status !== "PENDING") {
            return res.status(200).json({
                message: "Order is not awaiting payment"
            });
        }

        const updateResult = await pool.query("UPDATE orders set payment_status = $1 WHERE id = $2 AND payment_status = $3 RETURNING id", ["PAID", order.id, "PENDING"]);

        if (updateResult.rows.length === 0) {
            return res.status(200).json({
                message: "Order was already processed or payment status changed"
            });
        }

        console.log(`Order ${order.id} payment confirmed: PAID`);


        return res.status(200).json({
            message: "Webhook received"
        });

    } catch (err) {
        console.error("Webhook error:", err.message);

        return res.status(500).json({
            error: "Internal server error"
        });
    }
}

module.exports = { createPayment, paymentWebhook };