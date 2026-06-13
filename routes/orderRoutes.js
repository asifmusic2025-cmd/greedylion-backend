const express = require("express");
const router = express.Router();

const {
  createOrder,
  getAllOrders,
  getSingleOrder,
  updateOrder,
  deleteOrder,
} = require("../controllers/orderController");

const authMiddleware = require("../middleware/auth");

// Create Order
router.post("/", authMiddleware, createOrder);

// Get All Orders
router.get("/", authMiddleware, getAllOrders);

// Get Single Order
router.get("/:id", authMiddleware, getSingleOrder);

// Update Order Status
router.put("/:id", authMiddleware, updateOrder);

// Delete Order
router.delete("/:id", authMiddleware, deleteOrder);

module.exports = router;