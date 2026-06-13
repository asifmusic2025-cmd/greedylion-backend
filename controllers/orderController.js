const db = require("../db");

// Create Order
exports.createOrder = (req, res) => {
  const { total_amount } = req.body;
  const user_id = req.user.id;

  if (!total_amount) {
    return res.status(400).json({
      status: "error",
      message: "Total amount is required",
    });
  }

  const sql =
    "INSERT INTO orders (user_id, total_amount) VALUES (?, ?)";

  db.query(sql, [user_id, total_amount], (err, result) => {
    if (err) {
      return res.status(500).json({
        status: "error",
        message: err.message,
      });
    }

    res.status(201).json({
      status: "success",
      message: "Order Created Successfully",
      orderId: result.insertId,
    });
  });
};

// Get All Orders
exports.getAllOrders = (req, res) => {
  const sql = "SELECT * FROM orders";

  db.query(sql, (err, result) => {
    if (err) {
      return res.status(500).json({
        status: "error",
        message: err.message,
      });
    }

    res.json({
      status: "success",
      orders: result,
    });
  });
};

// Get Single Order
exports.getSingleOrder = (req, res) => {
  const { id } = req.params;

  const sql = "SELECT * FROM orders WHERE id = ?";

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
        message: "Order Not Found",
      });
    }

    res.json({
      status: "success",
      order: result[0],
    });
  });
};

// Update Order Status
exports.updateOrder = (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const sql =
    "UPDATE orders SET status = ? WHERE id = ?";

  db.query(sql, [status, id], (err, result) => {
    if (err) {
      return res.status(500).json({
        status: "error",
        message: err.message,
      });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({
        status: "error",
        message: "Order Not Found",
      });
    }

    res.json({
      status: "success",
      message: "Order Updated Successfully",
    });
  });
};

// Delete Order
exports.deleteOrder = (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM orders WHERE id = ?";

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
        message: "Order Not Found",
      });
    }

    res.json({
      status: "success",
      message: "Order Deleted Successfully",
    });
  });
};