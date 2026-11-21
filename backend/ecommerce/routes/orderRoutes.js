const express = require("express");
const router = express.Router();
const { checkout, placeOrder } = require("../controllers/orderController");

router.post("/checkout", checkout);
router.post("/place-order", placeOrder)

module.exports = router;

