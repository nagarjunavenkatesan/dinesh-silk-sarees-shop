const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { auth } = require('../middleware/auth');

router.get('/', auth, async (req, res) => {
  try {
    let [cart] = await db.query('SELECT * FROM cart WHERE user_id = ?', [req.user.id]);
    if (!cart.length) {
      await db.query('INSERT INTO cart (user_id) VALUES (?)', [req.user.id]);
      [cart] = await db.query('SELECT * FROM cart WHERE user_id = ?', [req.user.id]);
    }
    const [items] = await db.query(
      `SELECT ci.*, p.name, p.price, p.original_price, p.slug, p.stock,
      (SELECT image_url FROM product_images WHERE product_id = p.id AND is_primary = 1 LIMIT 1) as image
      FROM cart_items ci JOIN products p ON ci.product_id = p.id
      WHERE ci.cart_id = ? AND ci.saved_for_later = 0`,
      [cart[0].id]
    );
    const [saved] = await db.query(
      `SELECT ci.*, p.name, p.price, p.original_price, p.slug,
      (SELECT image_url FROM product_images WHERE product_id = p.id AND is_primary = 1 LIMIT 1) as image
      FROM cart_items ci JOIN products p ON ci.product_id = p.id
      WHERE ci.cart_id = ? AND ci.saved_for_later = 1`,
      [cart[0].id]
    );
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    res.json({ items, saved, subtotal, itemCount: items.reduce((sum, item) => sum + item.quantity, 0) });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

router.post('/add', auth, async (req, res) => {
  try {
    const { product_id, quantity = 1 } = req.body;
    let [cart] = await db.query('SELECT * FROM cart WHERE user_id = ?', [req.user.id]);
    if (!cart.length) {
      await db.query('INSERT INTO cart (user_id) VALUES (?)', [req.user.id]);
      [cart] = await db.query('SELECT * FROM cart WHERE user_id = ?', [req.user.id]);
    }
    const [existing] = await db.query('SELECT * FROM cart_items WHERE cart_id = ? AND product_id = ?', [cart[0].id, product_id]);
    if (existing.length) {
      await db.query('UPDATE cart_items SET quantity = quantity + ? WHERE id = ?', [quantity, existing[0].id]);
    } else {
      await db.query('INSERT INTO cart_items (cart_id, product_id, quantity) VALUES (?, ?, ?)', [cart[0].id, product_id, quantity]);
    }
    const [items] = await db.query(
      `SELECT ci.*, p.name, p.price,
      (SELECT image_url FROM product_images WHERE product_id = p.id AND is_primary = 1 LIMIT 1) as image
      FROM cart_items ci JOIN products p ON ci.product_id = p.id WHERE ci.cart_id = ? AND ci.saved_for_later = 0`,
      [cart[0].id]
    );
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    res.json({ items, subtotal, itemCount: items.reduce((sum, item) => sum + item.quantity, 0) });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

router.put('/update/:itemId', auth, async (req, res) => {
  try {
    const { quantity } = req.body;
    if (quantity < 1) {
      await db.query('DELETE FROM cart_items WHERE id = ? AND cart_id IN (SELECT id FROM cart WHERE user_id = ?)', [req.params.itemId, req.user.id]);
    } else {
      await db.query('UPDATE cart_items SET quantity = ? WHERE id = ? AND cart_id IN (SELECT id FROM cart WHERE user_id = ?)', [quantity, req.params.itemId, req.user.id]);
    }
    res.json({ message: 'Cart updated' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.delete('/remove/:itemId', auth, async (req, res) => {
  try {
    await db.query('DELETE FROM cart_items WHERE id = ? AND cart_id IN (SELECT id FROM cart WHERE user_id = ?)', [req.params.itemId, req.user.id]);
    res.json({ message: 'Item removed' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.put('/save-for-later/:itemId', auth, async (req, res) => {
  try {
    await db.query('UPDATE cart_items SET saved_for_later = NOT saved_for_later WHERE id = ? AND cart_id IN (SELECT id FROM cart WHERE user_id = ?)', [req.params.itemId, req.user.id]);
    res.json({ message: 'Item moved' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.delete('/clear', auth, async (req, res) => {
  try {
    const [cart] = await db.query('SELECT id FROM cart WHERE user_id = ?', [req.user.id]);
    if (cart.length) await db.query('DELETE FROM cart_items WHERE cart_id = ?', [cart[0].id]);
    res.json({ message: 'Cart cleared' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
