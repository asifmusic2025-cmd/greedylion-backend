const db = require("../db");

// Create Category
exports.createCategory = (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({
      status: "error",
      message: "Category name is required",
    });
  }

  const sql = "INSERT INTO categories (name) VALUES (?)";

  db.query(sql, [name], (err, result) => {
    if (err) {
      return res.status(500).json({
        status: "error",
        message: err.message,
      });
    }

    res.status(201).json({
      status: "success",
      message: "Category Created Successfully",
      categoryId: result.insertId,
    });
  });
};

// Get All Categories
exports.getAllCategories = (req, res) => {
  const sql = "SELECT * FROM categories";

  db.query(sql, (err, result) => {
    if (err) {
      return res.status(500).json({
        status: "error",
        message: err.message,
      });
    }

    res.json({
      status: "success",
      data: result,
    });
  });
};

// Get Single Category
exports.getSingleCategory = (req, res) => {
  const { id } = req.params;

  const sql = "SELECT * FROM categories WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      return res.status(500).json({
        status: "error",
        message: err.message,
      });
    }

    if (result.length === 0) {
      return res.status(404).json({
        status: "error",
        message: "Category Not Found",
      });
    }

    res.json({
      status: "success",
      data: result[0],
    });
  });
};

// Update Category
exports.updateCategory = (req, res) => {
  const { id } = req.params;
  const { name } = req.body;

  const sql = "UPDATE categories SET name = ? WHERE id = ?";

  db.query(sql, [name, id], (err, result) => {
    if (err) {
      return res.status(500).json({
        status: "error",
        message: err.message,
      });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({
        status: "error",
        message: "Category Not Found",
      });
    }

    res.json({
      status: "success",
      message: "Category Updated Successfully",
    });
  });
};

// Delete Category
exports.deleteCategory = (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM categories WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      return res.status(500).json({
        status: "error",
        message: err.message,
      });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({
        status: "error",
        message: "Category Not Found",
      });
    }

    res.json({
      status: "success",
      message: "Category Deleted Successfully",
    });
  });
};