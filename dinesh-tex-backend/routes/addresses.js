const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { auth } = require('../middleware/auth');

router.get('/', auth, async (req, res) => {
  try {
    const [addresses] = await db.query('SELECT * FROM addresses WHERE user_id = ? ORDER BY is_default DESC', [req.user.id]);
    res.json(addresses);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/', auth, async (req, res) => {
  try {
    const { full_name, phone, street, city, state, pincode, country = 'India', is_default } = req.body;
    if (is_default) await db.query('UPDATE addresses SET is_default = 0 WHERE user_id = ?', [req.user.id]);
    const [result] = await db.query(
      'INSERT INTO addresses (user_id, full_name, phone, street, city, state, pincode, country, is_default) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [req.user.id, full_name, phone, street, city, state, pincode, country, is_default || false]
    );
    res.status(201).json({ id: result.insertId, message: 'Address saved' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

router.put('/:id', auth, async (req, res) => {
  try {
    const { full_name, phone, street, city, state, pincode, country, is_default } = req.body;
    if (is_default) await db.query('UPDATE addresses SET is_default = 0 WHERE user_id = ?', [req.user.id]);
    await db.query(
      'UPDATE addresses SET full_name = ?, phone = ?, street = ?, city = ?, state = ?, pincode = ?, country = ?, is_default = ? WHERE id = ? AND user_id = ?',
      [full_name, phone, street, city, state, pincode, country, is_default || false, req.params.id, req.user.id]
    );
    res.json({ message: 'Address updated' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    await db.query('DELETE FROM addresses WHERE id = ? AND user_id = ?', [req.params.id, req.user.id]);
    res.json({ message: 'Address deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
