const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/auth");

const {
  createCategory,
  getAllCategories,
  getSingleCategory,
  updateCategory,
  deleteCategory,
} = require("../controllers/categoryController");

router.post("/", authMiddleware, createCategory);
router.get("/", getAllCategories);
router.get("/:id", getSingleCategory);
router.put("/:id", authMiddleware, updateCategory);
router.delete("/:id", authMiddleware, deleteCategory);

module.exports = router;