const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const dbModule = require("./database"); // <-- your database.js

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Helper to get database connection
let db = null;
dbModule.connect().then(connection => {
  db = connection;
  console.log("App connected to database");
}).catch(err => {
  console.error("Failed to connect to database:", err);
});

/* =========================
   HEALTH CHECK
========================= */
app.get("/api/health", (req, res) => {
  res.json({ ok: true });
});

/* =========================
   AUTHENTICATION ENDPOINTS
========================= */

// Register endpoint
app.post("/api/users/register/", async (req, res) => {
  try {
    const { full_name, email, phone, role, password } = req.body;

    // Check if user already exists
    const checkSql = "SELECT id FROM users WHERE email = ?";
    const [existing] = await db.execute(checkSql, [email]);

    if (existing.length > 0) {
      return res.status(400).json({ detail: "Email already registered" });
    }

    // Insert new user (in production, hash the password with bcrypt)
    const sql = `
      INSERT INTO users (full_name, email, phone, role, password)
      VALUES (?, ?, ?, ?, ?)
    `;

    const [result] = await db.execute(sql, [full_name, email, phone, role, password]);

    res.json({
      success: true,
      userId: result.insertId,
      message: "Registration successful"
    });
  } catch (err) {
    console.error("Registration Error:", err);
    res.status(500).json({ detail: "Registration failed" });
  }
});

// Get current user info
app.get("/api/users/me/", async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ detail: "Authentication required" });
    }

    const token = authHeader.substring(7);
    
    // Decode token (simplified - in production use JWT verify)
    const decoded = Buffer.from(token, 'base64').toString('utf-8');
    const [userId] = decoded.split(':');

    // Get user from database
    const sql = "SELECT id, email, full_name, phone, role FROM users WHERE id = ?";
    const [users] = await db.execute(sql, [userId]);

    if (users.length === 0) {
      return res.status(401).json({ detail: "User not found" });
    }

    res.json(users[0]);
  } catch (err) {
    console.error("Get User Error:", err);
    res.status(401).json({ detail: "Invalid token" });
  }
});

/* =========================
   LOGIN (DEMO – keep for now)
========================= */
app.post("/api/login", (req, res) => {
  const { username, password } = req.body;

  // Demo users (can move to DB later)
  if (username === "seller1" && password === "pass123") {
    return res.json({ success: true, user: { id: 1, role: "seller" } });
  }
  if (username === "buyer1" && password === "pass123") {
    return res.json({ success: true, user: { id: 2, role: "buyer" } });
  }
  if (username === "delivery1" && password === "pass123") {
    return res.json({ success: true, user: { id: 3, role: "delivery" } });
  }

  res.json({ success: false, message: "Invalid credentials" });
});

/* =========================
   ADD PRODUCT (SELLER)
   👉 SAVES TO MYSQL with IMAGE SUPPORT
========================= */
app.post("/api/catalog/products/", async (req, res) => {
  try {
    const { name, price, quantity, seller_id, category, description, imageUrl } = req.body;

    // Auto-generate image URL if not provided
    let finalImageUrl = imageUrl;
    if (!finalImageUrl || finalImageUrl.trim() === '') {
      finalImageUrl = generateProductImage(name, category || 'general');
    }

    const sql = `
      INSERT INTO products (seller_id, name, price, stock, category, description, image_url)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    const [result] = await db.execute(sql, [seller_id, name, price, quantity, category, description, finalImageUrl]);

    res.json({
      success: true,
      productId: result.insertId,
      product: {
        id: result.insertId,
        seller_id,
        name,
        price,
        stock: quantity,
        category,
        description,
        imageUrl: finalImageUrl
      }
    });
  } catch (err) {
    console.error("MySQL Insert Error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// Helper function to generate realistic product images
function generateProductImage(productName, category) {
  const categoryImageMap = {
    'shoes': 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop',
    'sneakers': 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop',
    'electronics': 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&h=400&fit=crop',
    'laptop': 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&h=400&fit=crop',
    'computer': 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&h=400&fit=crop',
    'clothing': 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=400&fit=crop',
    'shirt': 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=400&fit=crop',
    't-shirt': 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=400&fit=crop',
    'accessories': 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=400&fit=crop',
    'watch': 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=400&fit=crop',
    'sports': 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600&h=400&fit=crop',
    'fitness': 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600&h=400&fit=crop',
    'books': 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=600&h=400&fit=crop',
    'book': 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=600&h=400&fit=crop',
    'home': 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=600&h=400&fit=crop',
    'furniture': 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=600&h=400&fit=crop',
    'beauty': 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&h=400&fit=crop',
    'cosmetics': 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&h=400&fit=crop',
    'toys': 'https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=600&h=400&fit=crop',
    'toy': 'https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=600&h=400&fit=crop',
    'food': 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop',
    'grocery': 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop',
    'phone': 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=400&fit=crop',
    'mobile': 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=400&fit=crop',
    'headphones': 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=400&fit=crop',
    'camera': 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600&h=400&fit=crop',
    'bag': 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=400&fit=crop',
    'backpack': 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=400&fit=crop'
  };
  
  const categoryLower = (category || '').toLowerCase();
  const nameLower = (productName || '').toLowerCase();
  
  for (const key in categoryImageMap) {
    if (categoryLower.includes(key) || nameLower.includes(key)) {
      return categoryImageMap[key];
    }
  }
  
  return 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=400&fit=crop';
}

/* =========================
   GET ALL PRODUCTS
   👉 READS FROM MYSQL with IMAGE SUPPORT
========================= */
app.get("/api/catalog/products/", async (req, res) => {
  try {
    const sql = "SELECT id, seller_id, name, price, stock as quantity, category, description, image_url as imageUrl FROM products WHERE stock > 0";

    const [results] = await db.execute(sql);

    // Ensure all products have images
    const productsWithImages = results.map(product => ({
      ...product,
      imageUrl: product.imageUrl || generateProductImage(product.name, product.category)
    }));

    res.json({ products: productsWithImages });
  } catch (err) {
    console.error("MySQL Fetch Error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
});

/* =========================
   GET SINGLE PRODUCT
========================= */
app.get("/api/catalog/products/:id/", async (req, res) => {
  try {
    const productId = req.params.id;
    const sql = "SELECT id, seller_id, name, price, stock as quantity, category, description, image_url as imageUrl FROM products WHERE id = ?";

    const [results] = await db.execute(sql, [productId]);

    if (results.length === 0) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    const product = results[0];
    product.imageUrl = product.imageUrl || generateProductImage(product.name, product.category);

    res.json(product);
  } catch (err) {
    console.error("MySQL Fetch Error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
});

/* =========================
   GET CATEGORIES
========================= */
app.get("/api/catalog/categories/", (req, res) => {
  const categories = [
    { id: 1, name: 'Shoes', slug: 'shoes' },
    { id: 2, name: 'Electronics', slug: 'electronics' },
    { id: 3, name: 'Clothing', slug: 'clothing' },
    { id: 4, name: 'Accessories', slug: 'accessories' },
    { id: 5, name: 'Sports', slug: 'sports' },
    { id: 6, name: 'Books', slug: 'books' },
    { id: 7, name: 'Home', slug: 'home' },
    { id: 8, name: 'Beauty', slug: 'beauty' },
    { id: 9, name: 'Toys', slug: 'toys' },
    { id: 10, name: 'Food', slug: 'food' }
  ];
  
  res.json({ categories });
});

/* =========================
   PLACE ORDER (BUYER)
========================= */
app.post("/api/orders", (req, res) => {
  const { buyer_id, total } = req.body;

  const sql = `
    INSERT INTO orders (buyer_id, total, status)
    VALUES (?, ?, 'pending')
  `;

  db.query(sql, [buyer_id, total], (err, result) => {
    if (err) {
      console.error("Order Error:", err);
      return res.status(500).json({ success: false });
    }

    res.json({ success: true, orderId: result.insertId });
  });
});

/* =========================
   GET ORDERS (BUYER)
========================= */
app.get("/api/orders/buyer/:buyerId", (req, res) => {
  const buyerId = req.params.buyerId;

  const sql = "SELECT * FROM orders WHERE buyer_id = ?";

  db.query(sql, [buyerId], (err, results) => {
    if (err) return res.status(500).json({ success: false });
    res.json({ orders: results });
  });
});

module.exports = app;
