const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { optionalAuth } = require('../middleware/auth');

router.get('/', optionalAuth, async (req, res) => {
  try {
    const { category, search, sort, featured, best_seller, new_arrival, min_price, max_price, page = 1, limit = 12 } = req.query;
    let query = `SELECT p.*, c.name as category_name,
      (SELECT image_url FROM product_images WHERE product_id = p.id AND is_primary = 1 LIMIT 1) as primary_image
      FROM products p LEFT JOIN categories c ON p.category_id = c.id WHERE p.is_active = 1`;
    const params = [];
    if (category) { query += ' AND c.slug = ?'; params.push(category); }
    if (search) { query += ' AND (p.name LIKE ? OR p.description LIKE ?)'; params.push(`%${search}%`, `%${search}%`); }
    if (featured === 'true') { query += ' AND p.is_featured = 1'; }
    if (best_seller === 'true') { query += ' AND p.is_best_seller = 1'; }
    if (new_arrival === 'true') { query += ' AND p.is_new_arrival = 1'; }
    if (min_price) { query += ' AND p.price >= ?'; params.push(min_price); }
    if (max_price) { query += ' AND p.price <= ?'; params.push(max_price); }
    if (sort === 'price_low') query += ' ORDER BY p.price ASC';
    else if (sort === 'price_high') query += ' ORDER BY p.price DESC';
    else if (sort === 'newest') query += ' ORDER BY p.created_at DESC';
    else if (sort === 'rating') query += ' ORDER BY p.rating DESC';
    else query += ' ORDER BY p.created_at DESC';
    const offset = (page - 1) * limit;
    const countQuery = query.replace(/SELECT.*FROM/, 'SELECT COUNT(*) as total FROM');
    const [countResult] = await db.query(countQuery, params);
    query += ` LIMIT ${parseInt(limit)} OFFSET ${parseInt(offset)}`;
    const [products] = await db.query(query, params);
    res.json({ products, total: countResult[0].total, page: parseInt(page), pages: Math.ceil(countResult[0].total / limit) });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

router.get('/featured', async (req, res) => {
  try {
    const [products] = await db.query(
      `SELECT p.*, c.name as category_name,
      (SELECT image_url FROM product_images WHERE product_id = p.id AND is_primary = 1 LIMIT 1) as primary_image
      FROM products p LEFT JOIN categories c ON p.category_id = c.id WHERE p.is_featured = 1 AND p.is_active = 1 ORDER BY p.created_at DESC LIMIT 8`
    );
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/best-sellers', async (req, res) => {
  try {
    const [products] = await db.query(
      `SELECT p.*, c.name as category_name,
      (SELECT image_url FROM product_images WHERE product_id = p.id AND is_primary = 1 LIMIT 1) as primary_image
      FROM products p LEFT JOIN categories c ON p.category_id = c.id WHERE p.is_best_seller = 1 AND p.is_active = 1 ORDER BY p.rating DESC LIMIT 8`
    );
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/new-arrivals', async (req, res) => {
  try {
    const [products] = await db.query(
      `SELECT p.*, c.name as category_name,
      (SELECT image_url FROM product_images WHERE product_id = p.id AND is_primary = 1 LIMIT 1) as primary_image
      FROM products p LEFT JOIN categories c ON p.category_id = c.id WHERE p.is_new_arrival = 1 AND p.is_active = 1 ORDER BY p.created_at DESC LIMIT 8`
    );
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/:slug', optionalAuth, async (req, res) => {
  try {
    const [products] = await db.query(
      `SELECT p.*, c.name as category_name, c.slug as category_slug
      FROM products p LEFT JOIN categories c ON p.category_id = c.id WHERE p.slug = ? AND p.is_active = 1`,
      [req.params.slug]
    );
    if (!products.length) return res.status(404).json({ message: 'Product not found' });
    const product = products[0];
    const [images] = await db.query('SELECT * FROM product_images WHERE product_id = ? ORDER BY sort_order', [product.id]);
    const [model3d] = await db.query('SELECT * FROM product_3d_models WHERE product_id = ?', [product.id]);
    const [reviews] = await db.query(
      `SELECT r.*, u.name as user_name, u.avatar as user_avatar FROM reviews r
      JOIN users u ON r.user_id = u.id WHERE r.product_id = ? AND r.is_approved = 1 ORDER BY r.created_at DESC`,
      [product.id]
    );
    res.json({ ...product, images, model_3d: model3d[0] || null, reviews });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
