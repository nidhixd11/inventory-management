const express = require('express');
const router = express.Router();
const pool = require('../db');

router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM items ORDER BY id DESC');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error fetching items' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM items WHERE id = ?', [
      req.params.id
    ]);
    if (rows.length === 0) return res.status(404).json({ message: 'Not found' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching item' });
  }
});

router.post('/', async (req, res) => {
  try {
    const { name, sku, quantity, price, category } = req.body;
    const [result] = await pool.query(
      'INSERT INTO items (name, sku, quantity, price, category) VALUES (?, ?, ?, ?, ?)',
      [name, sku, quantity, price, category]
    );
    res.json({ id: result.insertId, name, sku, quantity, price, category });
  } catch (err) {
    res.status(500).json({ message: 'Error creating item' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { name, sku, quantity, price, category } = req.body;
    await pool.query(
      'UPDATE items SET name=?, sku=?, quantity=?, price=?, category=? WHERE id=?',
      [name, sku, quantity, price, category, req.params.id]
    );
    res.json({ id: req.params.id, name, sku, quantity, price, category });
  } catch (err) {
    res.status(500).json({ message: 'Error updating item' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM items WHERE id=?', [req.params.id]);
    res.json({ message: 'Item deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting item' });
  }
});

module.exports = router;
