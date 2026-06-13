const verifyToken = require("./middleware/auth");
const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const orderRoutes = require("./routes/orderRoutes");
const orderItemRoutes = require("./routes/orderItemRoutes");
const cartRoutes = require("./routes/cartRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const productRoutes = require("./routes/productRoutes");

require("dotenv").config();

const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/orders", orderRoutes);
app.use("/api/order-items", orderItemRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/products", productRoutes);

/* =========================
   Home Route
========================= */

app.get("/", (req, res) => {
  res.json({
    status: "success",
    message: "GreedyLion Backend Running"
  });
});

/* =========================
   Register API
========================= */

app.post("/api/register", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({
        status: "error",
        message: "All fields are required"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const sql =
      "INSERT INTO users (username, email, password) VALUES (?, ?, ?)";

    db.query(
      sql,
      [username, email, hashedPassword],
      (err, result) => {
        if (err) {
          return res.status(500).json({
            status: "error",
            message: "Database Error"
          });
        }

        res.json({
          status: "success",
          message: "User Registered Successfully"
        });
      }
    );
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message
    });
  }
});

/* =========================
   Login API
========================= */

app.post("/api/login", (req, res) => {
  const { email, password } = req.body;

  const sql = "SELECT * FROM users WHERE email = ?";

  db.query(sql, [email], async (err, result) => {
    if (err) {
      return res.status(500).json({
        status: "error",
        message: "Database Error"
      });
    }

    if (result.length === 0) {
      return res.status(401).json({
        status: "error",
        message: "User Not Found"
      });
    }

    const user = result[0];

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(401).json({
        status: "error",
        message: "Invalid Password"
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d"
      }
    );

    res.json({
      status: "success",
      message: "Login Successful",
      token
    });
  });
});

/* =========================
   Protected Profile Route
========================= */

app.get("/api/profile", verifyToken, (req, res) => {
  res.json({
    status: "success",
    message: "Protected Route Accessed",
    user: req.user
  });
});

/* =========================
   Start Server
========================= */

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});