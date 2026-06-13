const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/auth");

const {
  createOrderItem,
  getAllOrderItems,
  getSingleOrderItem,
  updateOrderItem,
  deleteOrderItem,
} = require("../controllers/orderItemController");

router.post("/", authMiddleware, createOrderItem);
router.get("/", authMiddleware, getAllOrderItems);
router.get("/:id", authMiddleware, getSingleOrderItem);
router.put("/:id", authMiddleware, updateOrderItem);
router.delete("/:id", authMiddleware, deleteOrderItem);

module.exports = router;