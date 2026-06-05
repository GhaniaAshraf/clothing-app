const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 3000;

app.get("/", (req, res) => {
  res.json({ message: "Humes App API is running" });
});

/* USERS: SIGNUP / LOGIN */

app.post("/signup", async (req, res) => {
  try {
    const { full_name, email, password } = req.body;

    if (!full_name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const [existing] = await db.query("SELECT * FROM users WHERE email = ?", [email]);

    if (existing.length > 0) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const [result] = await db.query(
      "INSERT INTO users (full_name, email, password) VALUES (?, ?, ?)",
      [full_name, email, password]
    );

    res.json({
      message: "Signup successful",
      user: {
        id: result.insertId,
        full_name,
        email
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const [rows] = await db.query(
      "SELECT * FROM users WHERE email = ? AND password = ?",
      [email, password]
    );

    if (rows.length === 0) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const user = rows[0];

    res.json({
      message: "Login successful",
      user: {
        id: user.id,
        full_name: user.full_name,
        email: user.email
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* PRODUCTS CRUD */

app.get("/products", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM products ORDER BY id DESC");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/products", async (req, res) => {
  try {
    const { name, category, price, description, image_url } = req.body;

    const [result] = await db.query(
      "INSERT INTO products (name, category, price, description, image_url) VALUES (?, ?, ?, ?, ?)",
      [name, category, price, description, image_url]
    );

    res.json({ message: "Product added", id: result.insertId });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put("/products/:id", async (req, res) => {
  try {
    const { name, category, price, description, image_url } = req.body;
    const { id } = req.params;

    await db.query(
      "UPDATE products SET name=?, category=?, price=?, description=?, image_url=? WHERE id=?",
      [name, category, price, description, image_url, id]
    );

    res.json({ message: "Product updated" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete("/products/:id", async (req, res) => {
  try {
    await db.query("DELETE FROM products WHERE id=?", [req.params.id]);
    res.json({ message: "Product deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* CATEGORIES CRUD */

app.get("/categories", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM categories ORDER BY id DESC");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/categories", async (req, res) => {
  try {
    const { name } = req.body;
    const [result] = await db.query("INSERT INTO categories (name) VALUES (?)", [name]);
    res.json({ message: "Category added", id: result.insertId });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put("/categories/:id", async (req, res) => {
  try {
    const { name } = req.body;
    await db.query("UPDATE categories SET name=? WHERE id=?", [name, req.params.id]);
    res.json({ message: "Category updated" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete("/categories/:id", async (req, res) => {
  try {
    await db.query("DELETE FROM categories WHERE id=?", [req.params.id]);
    res.json({ message: "Category deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* CART CRUD */

app.get("/cart/:user_id", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM cart WHERE user_id=? ORDER BY id DESC", [
      req.params.user_id
    ]);

    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/cart", async (req, res) => {
  try {
    const { user_id, product_id, product_name, product_price, quantity } = req.body;

    const [result] = await db.query(
      "INSERT INTO cart (user_id, product_id, product_name, product_price, quantity) VALUES (?, ?, ?, ?, ?)",
      [user_id, product_id, product_name, product_price, quantity]
    );

    res.json({ message: "Item added to cart", id: result.insertId });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put("/cart/:id", async (req, res) => {
  try {
    const { quantity } = req.body;

    await db.query("UPDATE cart SET quantity=? WHERE id=?", [quantity, req.params.id]);

    res.json({ message: "Cart item updated" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete("/cart/:id", async (req, res) => {
  try {
    await db.query("DELETE FROM cart WHERE id=?", [req.params.id]);
    res.json({ message: "Cart item deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});