const express = require("express");

const {
    createOrder,
    getMyOrders,
    getOrderById
} = require("../controller/orderController");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Place order
router.post("/", authMiddleware, createOrder);

// Get logged-in user's orders
router.get("/", authMiddleware, getMyOrders);

// Get single order
router.get("/:id", authMiddleware, getOrderById);

module.exports = router;