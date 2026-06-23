const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { adminAuth } = require('../middleware/auth');
const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/products'),
  filename: (req, file, cb) => cb(null, `product-${Date.now()}${path.extname(file.originalname)}`)
});
const upload = multer({ storage, limits: { fileSize: 10 * 1024 * 1024 } });

router.get('/dashboard', adminAuth, async (req, res) => {
  try {
    const [[{ totalProducts }]] = await db.query('SELECT COUNT(*) as totalProducts FROM products');
    const [[{ totalOrders }]] = await db.query('SELECT COUNT(*) as totalOrders FROM orders');
    const [[{ totalUsers }]] = await db.query('SELECT COUNT(*) as totalUsers FROM users WHERE role = "customer"');
    const [[{ totalRevenue }]] = await db.query('SELECT COALESCE(SUM(total), 0) as totalRevenue FROM orders WHERE status = "delivered"');
    const [[{ pendingPayments }]] = await db.query('SELECT COUNT(*) as pendingPayments FROM payments WHERE status = "pending"');
    const [[{ pendingReviews }]] = await db.query('SELECT COUNT(*) as pendingReviews FROM reviews WHERE is_approved = 0');
    const [recentOrders] = await db.query('SELECT o.*, u.name as customer_name FROM orders o JOIN users u ON o.user_id = u.id ORDER BY o.created_at DESC LIMIT 10');
    const [monthlyRevenue] = await db.query(
      `SELECT DATE_FORMAT(created_at, '%Y-%m') as month, SUM(total) as revenue
      FROM orders WHERE status = 'delivered' GROUP BY month ORDER BY month DESC LIMIT 12`
    );
    res.json({ totalProducts, totalOrders, totalUsers, totalRevenue, pendingPayments, pendingReviews, recentOrders, monthlyRevenue });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

router.post('/products', adminAuth, upload.array('images', 10), async (req, res) => {
  try {
    const { name, description, long_description, price, original_price, category_id, fabric, color, border_type, blouse_color, length, width, weight, stock, is_featured, is_best_seller, is_new_arrival } = req.body;
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const sku = `DT${Date.now()}`;
    const [result] = await db.query(
      `INSERT INTO products (name, slug, description, long_description, price, original_price, category_id, fabric, color, border_type, blouse_color, length, width, weight, sku, stock, is_featured, is_best_seller, is_new_arrival)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [name, slug, description, long_description, price, original_price || null, category_id, fabric, color, border_type, blouse_color, length, width, weight, sku, stock || 0, is_featured || false, is_best_seller || false, is_new_arrival || false]
    );
    if (req.files && req.files.length > 0) {
      for (let i = 0; i < req.files.length; i++) {
        await db.query(
          'INSERT INTO product_images (product_id, image_url, sort_order, is_primary) VALUES (?, ?, ?, ?)',
          [result.insertId, `/uploads/products/${req.files[i].filename}`, i, i === 0]
        );
      }
    }
    res.status(201).json({ id: result.insertId, slug, message: 'Product created' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

router.put('/products/:id', adminAuth, upload.array('images', 10), async (req, res) => {
  try {
    const { name, description, long_description, price, original_price, category_id, fabric, color, border_type, blouse_color, length, width, weight, stock, is_featured, is_best_seller, is_new_arrival, is_active } = req.body;
    await db.query(
      `UPDATE products SET name=COALESCE(?,name), description=COALESCE(?,description), long_description=COALESCE(?,long_description),
      price=COALESCE(?,price), original_price=COALESCE(?,original_price), category_id=COALESCE(?,category_id),
      fabric=COALESCE(?,fabric), color=COALESCE(?,color), border_type=COALESCE(?,border_type), blouse_color=COALESCE(?,blouse_color),
      length=COALESCE(?,length), width=COALESCE(?,width), weight=COALESCE(?,weight),
      stock=COALESCE(?,stock), is_featured=COALESCE(?,is_featured), is_best_seller=COALESCE(?,is_best_seller),
      is_new_arrival=COALESCE(?,is_new_arrival), is_active=COALESCE(?,is_active) WHERE id=?`,
      [name, description, long_description, price, original_price, category_id, fabric, color, border_type, blouse_color, length, width, weight, stock, is_featured, is_best_seller, is_new_arrival, is_active, req.params.id]
    );
    if (req.files && req.files.length > 0) {
      for (let i = 0; i < req.files.length; i++) {
        await db.query(
          'INSERT INTO product_images (product_id, image_url, sort_order, is_primary) VALUES (?, ?, ?, ?)',
          [req.params.id, `/uploads/products/${req.files[i].filename}`, i, i === 0]
        );
      }
    }
    res.json({ message: 'Product updated' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

router.delete('/products/:id', adminAuth, async (req, res) => {
  try {
    await db.query('DELETE FROM products WHERE id = ?', [req.params.id]);
    res.json({ message: 'Product deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/orders', adminAuth, async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    let query = `SELECT o.*, u.name as customer_name, u.email as customer_email, u.phone as customer_phone
      FROM orders o JOIN users u ON o.user_id = u.id`;
    const params = [];
    if (status) { query += ' WHERE o.status = ?'; params.push(status); }
    query += ' ORDER BY o.created_at DESC';
    const offset = (page - 1) * limit;
    query += ` LIMIT ${parseInt(limit)} OFFSET ${parseInt(offset)}`;
    const [orders] = await db.query(query, params);
    const [countResult] = await db.query('SELECT COUNT(*) as total FROM orders' + (status ? ' WHERE status = ?' : ''), status ? [status] : []);
    res.json({ orders, total: countResult[0].total, page: parseInt(page), pages: Math.ceil(countResult[0].total / limit) });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

router.put('/orders/:id/status', adminAuth, async (req, res) => {
  try {
    const { status } = req.body;
    await db.query('UPDATE orders SET status = ? WHERE id = ?', [status, req.params.id]);
    res.json({ message: 'Order status updated' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/payments', adminAuth, async (req, res) => {
  try {
    const { status } = req.query;
    let query = `SELECT p.*, o.order_number, o.total as order_total, u.name as customer_name, u.email as customer_email
      FROM payments p JOIN orders o ON p.order_id = o.id JOIN users u ON o.user_id = u.id`;
    const params = [];
    if (status) { query += ' WHERE p.status = ?'; params.push(status); }
    query += ' ORDER BY p.created_at DESC';
    const [payments] = await db.query(query, params);
    res.json(payments);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

router.put('/payments/:id/verify', adminAuth, async (req, res) => {
  try {
    const { status, transaction_id } = req.body;
    await db.query('UPDATE payments SET status = ?, verified_by = ?, verified_at = NOW(), transaction_id = ? WHERE id = ?', [status, req.user.id, transaction_id || null, req.params.id]);
    if (status === 'verified') {
      const [payment] = await db.query('SELECT order_id FROM payments WHERE id = ?', [req.params.id]);
      if (payment.length) await db.query('UPDATE orders SET status = "payment_verified" WHERE id = ?', [payment[0].order_id]);
    }
    res.json({ message: `Payment ${status}` });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

router.get('/reviews', adminAuth, async (req, res) => {
  try {
    const { approved } = req.query;
    let query = `SELECT r.*, u.name as user_name, p.name as product_name
      FROM reviews r JOIN users u ON r.user_id = u.id JOIN products p ON r.product_id = p.id`;
    const params = [];
    if (approved !== undefined) { query += ' WHERE r.is_approved = ?'; params.push(approved === 'true' ? 1 : 0); }
    query += ' ORDER BY r.created_at DESC';
    const [reviews] = await db.query(query, params);
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

router.put('/reviews/:id/approve', adminAuth, async (req, res) => {
  try {
    await db.query('UPDATE reviews SET is_approved = 1 WHERE id = ?', [req.params.id]);
    res.json({ message: 'Review approved' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.delete('/reviews/:id', adminAuth, async (req, res) => {
  try {
    await db.query('DELETE FROM reviews WHERE id = ?', [req.params.id]);
    res.json({ message: 'Review deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/users', adminAuth, async (req, res) => {
  try {
    const [users] = await db.query('SELECT id, name, email, phone, role, avatar, created_at FROM users ORDER BY created_at DESC');
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.put('/users/:id/role', adminAuth, async (req, res) => {
  try {
    const { role } = req.body;
    if (parseInt(req.params.id) === req.user.id) return res.status(400).json({ message: 'Cannot change your own role' });
    await db.query('UPDATE users SET role = ? WHERE id = ?', [role, req.params.id]);
    res.json({ message: 'Role updated' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.delete('/users/:id', adminAuth, async (req, res) => {
  try {
    if (parseInt(req.params.id) === req.user.id) return res.status(400).json({ message: 'Cannot delete yourself' });
    await db.query('DELETE FROM users WHERE id = ?', [req.params.id]);
    res.json({ message: 'User deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.delete('/orders/:id', adminAuth, async (req, res) => {
  try {
    await db.query('DELETE FROM order_items WHERE order_id = ?', [req.params.id]);
    await db.query('DELETE FROM payments WHERE order_id = ?', [req.params.id]);
    await db.query('DELETE FROM orders WHERE id = ?', [req.params.id]);
    res.json({ message: 'Order deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/qr-codes', adminAuth, upload.single('qr_image'), async (req, res) => {
  try {
    const { provider, upi_id } = req.body;
    const qr_image = req.file ? `/uploads/products/${req.file.filename}` : null;
    const [result] = await db.query('INSERT INTO qr_codes (provider, qr_image, upi_id) VALUES (?, ?, ?)', [provider, qr_image, upi_id]);
    res.status(201).json({ id: result.insertId, message: 'QR code added' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

router.get('/qr-codes', adminAuth, async (req, res) => {
  try {
    const [qrs] = await db.query('SELECT * FROM qr_codes ORDER BY created_at DESC');
    res.json(qrs);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.delete('/qr-codes/:id', adminAuth, async (req, res) => {
  try {
    await db.query('DELETE FROM qr_codes WHERE id = ?', [req.params.id]);
    res.json({ message: 'QR code deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
