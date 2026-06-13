const db = require("../db");

// Create Product
exports.createProduct = (req, res) => {
  const { name, price, description, category_id } = req.body;

  const sql =
    "INSERT INTO products (name, price, description, category_id) VALUES (?, ?, ?, ?)";

  db.query(
    sql,
    [name, price, description, category_id],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          status: "error",
          message: "Database Error",
        });
      }

      res.json({
        status: "success",
        message: "Product Added Successfully",
      });
    }
  );
};

// Get All Products
exports.getAllProducts = (req, res) => {
  const sql = `
    SELECT
      products.id,
      products.name,
      products.price,
      products.description,
      products.created_at,
      products.category_id,
      categories.name AS category_name
    FROM products
    LEFT JOIN categories
    ON products.category_id = categories.id
  `;

  db.query(sql, (err, result) => {
    if (err) {
      return res.status(500).json({
        status: "error",
        message: "Database Error",
      });
    }

    res.json({
      status: "success",
      products: result,
    });
  });
};

// Get Single Product
exports.getSingleProduct = (req, res) => {
  const { id } = req.params;

  const sql = `
    SELECT
      products.id,
      products.name,
      products.price,
      products.description,
      products.created_at,
      products.category_id,
      categories.name AS category_name
    FROM products
    LEFT JOIN categories
    ON products.category_id = categories.id
    WHERE products.id = ?
  `;

  db.query(sql, [id], (err, result) => {
    if (err) {
      return res.status(500).json({
        status: "error",
        message: "Database Error",
      });
    }

    if (result.length === 0) {
      return res.status(404).json({
        status: "error",
        message: "Product Not Found",
      });
    }

    res.json({
      status: "success",
      product: result[0],
    });
  });
};

// Update Product
exports.updateProduct = (req, res) => {
  const { id } = req.params;
  const { name, price, description, category_id } = req.body;

  const sql =
    "UPDATE products SET name=?, price=?, description=?, category_id=? WHERE id=?";

  db.query(
    sql,
    [name, price, description, category_id, id],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          status: "error",
          message: "Database Error",
        });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({
          status: "error",
          message: "Product Not Found",
        });
      }

      res.json({
        status: "success",
        message: "Product Updated Successfully",
      });
    }
  );
};

// Delete Product
exports.deleteProduct = (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM products WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      return res.status(500).json({
        status: "error",
        message: "Database Error",
      });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({
        status: "error",
        message: "Product Not Found",
      });
    }

    res.json({
      status: "success",
      message: "Product Deleted Successfully",
    });
  });
};