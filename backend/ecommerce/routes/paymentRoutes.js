const express = require("express");
const router = express.Router();
const { createPayment, paymentWebhook } = require("../controllers/paymentController");

const {authenticateToken} = require("../middleware/authMiddleware");

router.post("/create", authenticateToken, createPayment);
router.post("/webhook", paymentWebhook);

module.exports = router;

