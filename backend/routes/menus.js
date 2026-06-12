const express = require('express');
const router = express.Router();
const pool = require('../config/db');

// @route   GET /api/menus/restaurant/:restaurant_id
// @desc    Get all menus for a specific restaurant
router.get('/restaurant/:restaurant_id', async (req, res) => {
  try {
    const { restaurant_id } = req.params;
    const menus = await pool.query('SELECT * FROM menus WHERE restaurant_id = $1 ORDER BY category, name', [restaurant_id]);
    
    res.json(menus.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server Error' });
  }
});

// @route   POST /api/menus
// @desc    Create a new menu item
router.post('/', async (req, res) => {
  try {
    const { restaurant_id, name, description, price, category } = req.body;
    
    // Basic validation
    if (!restaurant_id || !name || !price) {
      return res.status(400).json({ error: 'Please provide restaurant_id, name, and price' });
    }

    const newMenu = await pool.query(
      'INSERT INTO menus (restaurant_id, name, description, price, category) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [restaurant_id, name, description, price, category]
    );

    res.status(201).json(newMenu.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server Error' });
  }
});

module.exports = router;
