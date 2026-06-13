const db = require("../db");

// Create Order Item
exports.createOrderItem = (req, res) => {
  const { order_id, product_id, quantity, price } = req.body;

  const sql =
    "INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)";

  db.query(
    sql,
    [order_id, product_id, quantity, price],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          status: "error",
          message: err.message,
        });
      }

      res.status(201).json({
        status: "success",
        message: "Order Item Created Successfully",
      });
    }
  );
};

// Get All Order Items
exports.getAllOrderItems = (req, res) => {
  db.query("SELECT * FROM order_items", (err, results) => {
    if (err) {
      return res.status(500).json({
        status: "error",
        message: err.message,
      });
    }

    res.json({
      status: "success",
      data: results,
    });
  });
};

// Get Single Order Item
exports.getSingleOrderItem = (req, res) => {
  db.query(
    "SELECT * FROM order_items WHERE id=?",
    [req.params.id],
    (err, results) => {
      if (err) {
        return res.status(500).json({
          status: "error",
          message: err.message,
        });
      }

      if (results.length === 0) {
        return res.status(404).json({
          status: "error",
          message: "Order Item Not Found",
        });
      }

      res.json({
        status: "success",
        data: results[0],
      });
    }
  );
};

// Update Order Item
exports.updateOrderItem = (req, res) => {
  const { quantity, price } = req.body;

  db.query(
    "UPDATE order_items SET quantity=?, price=? WHERE id=?",
    [quantity, price, req.params.id],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          status: "error",
          message: err.message,
        });
      }

      res.json({
        status: "success",
        message: "Order Item Updated Successfully",
      });
    }
  );
};

// Delete Order Item
exports.deleteOrderItem = (req, res) => {
  db.query(
    "DELETE FROM order_items WHERE id=?",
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
        message: "Order Item Deleted Successfully",
      });
    }
  );
};