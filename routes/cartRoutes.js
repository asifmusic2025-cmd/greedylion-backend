const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/auth");

const {
  createCartItem,
  getAllCartItems,
  getSingleCartItem,
  updateCartItem,
  deleteCartItem,
} = require("../controllers/cartController");

router.post("/", authMiddleware, createCartItem);
router.get("/", authMiddleware, getAllCartItems);
router.get("/:id", authMiddleware, getSingleCartItem);
router.put("/:id", authMiddleware, updateCartItem);
router.delete("/:id", authMiddleware, deleteCartItem);

module.exports = router;