const  pool  = require("../config/db");

async function checkout(req, res){
    const {selectedItems} = req.body;
    if(!Array.isArray(selectedItems) || selectedItems.length === 0){
        return res.status(400).json({error: "Invalid selected item"});
    }
    try{
        const result = await pool.query("SELECT cart.id AS cart_id, cart.quantity, cart.size, cart.color, products.id AS product_id, products.title, products.price, products.image, (cart.quantity * products.price) AS subtotal FROM cart INNER JOIN products ON cart.product_id = products.id WHERE cart.id = ANY($1) AND cart.user_id = $2", [selectedItems, req.userId]);
        if(result.rows.length === 0){
            return res.status(404).json({error: "No product detected"});
        }
        if (result.rows.length !== new Set(selectedItems).size) {
            return res.status(400).json({ error: "Some selected items are invalid" });
        }   
        return res.status(200).json(result.rows);
    }catch(err){
        return res.status(500).json({error: "Internal server error"});
    }
}
async function placeOrder(req, res){
    const {
        cart_id,

    } = req.body;
    
    const client = await pool.connect();

    try{
        await client.query("BEGIN");
        const result = await pool.query("INSERT INTO orders VALUES ()")
    }catch(err){
        console.log(err.message);
        return res.status(500).json({error: "Internal server error"});
    }
}
module.exports = { checkout };