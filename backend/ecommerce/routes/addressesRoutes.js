const express = require("express");
const router = express.Router();
const { createAddress, getAddress } = require("../controllers/addressesController");

router.post("/create", createAddress);
router.get("/", getAddress);

module.exports = router;