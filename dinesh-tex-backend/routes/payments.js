const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { auth } = require('../middleware/auth');
const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/payments'),
  filename: (req, file, cb) => cb(null, `payment-${Date.now()}${path.extname(file.originalname)}`)
});
const upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 } });

router.get('/qr-codes', async (req, res) => {
  try {
    const [qrs] = await db.query('SELECT * FROM qr_codes WHERE is_active = 1');
    res.json(qrs);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/submit', auth, upload.single('screenshot'), async (req, res) => {
  try {
    const { order_id, qr_used } = req.body;
    const screenshot = req.file ? `/uploads/payments/${req.file.filename}` : null;
    const [order] = await db.query('SELECT * FROM orders WHERE id = ? AND user_id = ?', [order_id, req.user.id]);
    if (!order.length) return res.status(404).json({ message: 'Order not found' });
    await db.query(
      'INSERT INTO payments (order_id, screenshot, qr_used) VALUES (?, ?, ?)',
      [order_id, screenshot, qr_used]
    );
    res.json({ message: 'Payment screenshot submitted. Awaiting verification.' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

router.get('/status/:orderId', auth, async (req, res) => {
  try {
    const [payments] = await db.query('SELECT * FROM payments WHERE order_id = ?', [req.params.orderId]);
    res.json(payments);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
