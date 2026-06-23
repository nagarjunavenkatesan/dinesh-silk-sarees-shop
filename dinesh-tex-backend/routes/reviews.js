const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { auth, optionalAuth } = require('../middleware/auth');
const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/reviews'),
  filename: (req, file, cb) => cb(null, `review-${Date.now()}${path.extname(file.originalname)}`)
});
const upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 } });

router.get('/product/:productId', async (req, res) => {
  try {
    const [reviews] = await db.query(
      `SELECT r.*, u.name as user_name, u.avatar as user_avatar FROM reviews r
      JOIN users u ON r.user_id = u.id WHERE r.product_id = ? AND r.is_approved = 1
      ORDER BY r.created_at DESC`,
      [req.params.productId]
    );
    const [stats] = await db.query(
      'SELECT AVG(rating) as avg_rating, COUNT(*) as total FROM reviews WHERE product_id = ? AND is_approved = 1',
      [req.params.productId]
    );
    res.json({ reviews, stats: stats[0] });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/', auth, upload.single('photo'), async (req, res) => {
  try {
    const { product_id, rating, comment } = req.body;
    const photo = req.file ? `/uploads/reviews/${req.file.filename}` : null;
    const [existing] = await db.query('SELECT id FROM reviews WHERE user_id = ? AND product_id = ?', [req.user.id, product_id]);
    if (existing.length) return res.status(400).json({ message: 'You already reviewed this product' });
    await db.query('INSERT INTO reviews (user_id, product_id, rating, comment, photo) VALUES (?, ?, ?, ?, ?)', [req.user.id, product_id, rating, comment, photo]);
    const [stats] = await db.query(
      'SELECT AVG(rating) as avg_rating, COUNT(*) as total FROM reviews WHERE product_id = ? AND is_approved = 1',
      [product_id]
    );
    await db.query('UPDATE products SET rating = ?, review_count = ? WHERE id = ?', [stats[0].avg_rating || 0, stats[0].total, product_id]);
    res.status(201).json({ message: 'Review submitted. Awaiting admin approval.' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
