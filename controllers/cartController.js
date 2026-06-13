const db = require("../db");

// Create Cart Item
exports.createCartItem = (req, res) => {
  const { product_id, quantity } = req.body;
  const user_id = req.user.id;

  const sql =
    "INSERT INTO cart (user_id, product_id, quantity) VALUES (?, ?, ?)";

  db.query(
    sql,
    [user_id, product_id, quantity],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          status: "error",
          message: err.message,
        });
      }

      res.status(201).json({
        status: "success",
        message: "Cart Item Added Successfully",
      });
    }
  );
};

// Get All Cart Items
exports.getAllCartItems = (req, res) => {
  db.query("SELECT * FROM cart", (err, result) => {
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

// Get Single Cart Item
exports.getSingleCartItem = (req, res) => {
  db.query(
    "SELECT * FROM cart WHERE id=?",
    [req.params.id],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          status: "error",
          message: err.message,
        });
      }

      if (result.length === 0) {
        return res.status(404).json({
          status: "error",
          message: "Cart Item Not Found",
        });
      }

      res.json({
        status: "success",
        data: result[0],
      });
    }
  );
};

// Update Cart Item
exports.updateCartItem = (req, res) => {
  const { quantity } = req.body;

  db.query(
    "UPDATE cart SET quantity=? WHERE id=?",
    [quantity, req.params.id],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          status: "error",
          message: err.message,
        });
      }

      res.json({
        status: "success",
        message: "Cart Item Updated Successfully",
      });
    }
  );
};

// Delete Cart Item
exports.deleteCartItem = (req, res) => {
  db.query(
    "DELETE FROM cart WHERE id=?",
    [req.params.id],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          status: "error",
          message: err.message,
        });
      }

      res.json({
        status: "success",
        message: "Cart Item Deleted Successfully",
      });
    }
  );
};