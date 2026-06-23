const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { auth } = require('../middleware/auth');
const { v4: uuidv4 } = require('uuid');

router.get('/', auth, async (req, res) => {
  try {
    const [orders] = await db.query(
      `SELECT o.*, GROUP_CONCAT(oi.product_name) as product_names
      FROM orders o LEFT JOIN order_items oi ON o.id = oi.order_id
      WHERE o.user_id = ? GROUP BY o.id ORDER BY o.created_at DESC`,
      [req.user.id]
    );
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

router.get('/:id', auth, async (req, res) => {
  try {
    const [orders] = await db.query('SELECT * FROM orders WHERE id = ? AND user_id = ?', [req.params.id, req.user.id]);
    if (!orders.length) return res.status(404).json({ message: 'Order not found' });
    const [items] = await db.query(
      `SELECT oi.*, p.slug,
      (SELECT image_url FROM product_images WHERE product_id = p.id AND is_primary = 1 LIMIT 1) as image
      FROM order_items oi JOIN products p ON oi.product_id = p.id WHERE oi.order_id = ?`,
      [req.params.id]
    );
    const [payments] = await db.query('SELECT * FROM payments WHERE order_id = ?', [req.params.id]);
    res.json({ ...orders[0], items, payments });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

router.post('/create', auth, async (req, res) => {
  try {
    const { address_id, shipping_address, notes } = req.body;
    const [cart] = await db.query('SELECT * FROM cart WHERE user_id = ?', [req.user.id]);
    if (!cart.length) return res.status(400).json({ message: 'Cart is empty' });
    const [cartItems] = await db.query(
      `SELECT ci.*, p.name, p.price, p.slug,
      (SELECT image_url FROM product_images WHERE product_id = p.id AND is_primary = 1 LIMIT 1) as image
      FROM cart_items ci JOIN products p ON ci.product_id = p.id WHERE ci.cart_id = ? AND ci.saved_for_later = 0`,
      [cart[0].id]
    );
    if (!cartItems.length) return res.status(400).json({ message: 'Cart is empty' });
    const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shipping_cost = subtotal > 5000 ? 0 : 150;
    const tax = Math.round(subtotal * 0.03);
    const total = subtotal + shipping_cost + tax;
    const order_number = `DT${Date.now()}${Math.random().toString(36).substr(2, 4).toUpperCase()}`;
    const [orderResult] = await db.query(
      'INSERT INTO orders (user_id, order_number, address_id, subtotal, shipping_cost, tax, total, notes, shipping_address) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [req.user.id, order_number, address_id || null, subtotal, shipping_cost, tax, total, notes, JSON.stringify(shipping_address)]
    );
    for (const item of cartItems) {
      await db.query(
        'INSERT INTO order_items (order_id, product_id, quantity, price, product_name, product_image) VALUES (?, ?, ?, ?, ?, ?)',
        [orderResult.insertId, item.product_id, item.quantity, item.price, item.name, item.image]
      );
      await db.query('UPDATE products SET stock = stock - ? WHERE id = ?', [item.quantity, item.product_id]);
    }
    await db.query('DELETE FROM cart_items WHERE cart_id = ?', [cart[0].id]);
    res.status(201).json({ order_id: orderResult.insertId, order_number, total });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
