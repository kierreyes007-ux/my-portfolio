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
        selectedItems,   
        address_id,
        payment_method

        } = req.body;

        if (!Array.isArray(selectedItems) || selectedItems.length === 0) {
        return res.status(400).json({ error: "Invalid selected items" });
        }

        if (!address_id || !payment_method) {
            return res.status(400).json({ error: "Missing order information" });
        }

        if (!["COD", "GCASH", "QRPH"].includes(payment_method)) {
            return res.status(400).json({ error: "Invalid payment method" });
        }
        
        const client = await pool.connect();

        try{
            await client.query("BEGIN");
            const result = await client.query(`SELECT cart.id, cart.product_id, cart.quantity, cart.size, cart.color, products.price, products.title, products.image, products.category, products.description FROM cart INNER JOIN products on cart.product_id = products.id WHERE cart.id = ANY($1) and cart.user_id = $2`, [selectedItems, req.userId]);

            if (result.rows.length !== new Set(selectedItems).size) {
                await client.query("ROLLBACK");
                return res.status(400).json({
                    error: "Some selected items are invalid"
                });
            }

            if (selectedItems.length !== new Set(selectedItems).size) {
                await client.query("ROLLBACK");

                return res.status(400).json({
                    error: "Duplicate cart items detected"
                });
            }
            const total = result.rows.reduce((sum, item) => {
                return sum + (Number(item.quantity) * Number(item.price))
            }, 0);

            const addressResult = await client.query(
                "SELECT id FROM addresses WHERE id = $1 AND user_id = $2",
                [address_id, req.userId]
            );

            if (addressResult.rows.length === 0) {
                await client.query("ROLLBACK");
                return res.status(400).json({
                    error: "Invalid delivery address"
                });
            }

            const orderResult = await client.query("INSERT into orders ( user_id, address_id, total, status, payment_method, payment_status ) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *", [req.userId, address_id, total, "PENDING", payment_method, "PENDING" ]);

            const newOrder = orderResult.rows[0];

            for (const item of result.rows) {
                await client.query(
                    `INSERT INTO order_items (
                        order_id,
                        product_id,
                        quantity,
                        price,
                        size,
                        color
                    )
                    VALUES ($1, $2, $3, $4, $5, $6)`,
                    [
                        newOrder.id,
                        item.product_id,
                        item.quantity,
                        item.price,
                        item.size,
                        item.color
                    ]
                );
            }

            await client.query(
                "DELETE FROM cart WHERE id = ANY($1) AND user_id = $2",
                [selectedItems, req.userId]
            );

            await client.query("COMMIT");

           if (payment_method === "COD") {
                return res.status(201).json({
                    message: "Order placed successfully",
                    order: newOrder,
                    items: result.rows
                });
            }
            return res.status(200).json({
                message: "Online payment required",
                order: newOrder,
                items: result.rows,
                payment_method
            });
            

        }catch(err){
            try {
                    await client.query("ROLLBACK");
                } catch (rollbackError) {
                    console.error("Rollback failed:", rollbackError.message);
                }

                console.error(err.message);

                return res.status(500).json({
                    error: "Internal server error"
                });
        }finally{
            client.release();
        }
    }
module.exports = { checkout, placeOrder };