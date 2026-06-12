const express = require('express');
const router = express.Router();
const pool = require('../config/db');

// @route   GET /api/restaurants
// @desc    Get all restaurants
router.get('/', async (req, res) => {
  try {
    const allRestaurants = await pool.query('SELECT * FROM restaurants ORDER BY created_at DESC');
    res.json(allRestaurants.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server Error' });
  }
});

// @route   GET /api/restaurants/:id
// @desc    Get a single restaurant by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const restaurant = await pool.query('SELECT * FROM restaurants WHERE id = $1', [id]);
    
    if (restaurant.rows.length === 0) {
      return res.status(404).json({ error: 'Restaurant not found' });
    }
    
    res.json(restaurant.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server Error' });
  }
});

// @route   POST /api/restaurants
// @desc    Create a new restaurant
router.post('/', async (req, res) => {
  try {
    const { name, description, address, phone } = req.body;
    
    // Basic validation
    if (!name || !address) {
      return res.status(400).json({ error: 'Please provide name and address' });
    }

    const newRestaurant = await pool.query(
      'INSERT INTO restaurants (name, description, address, phone) VALUES ($1, $2, $3, $4) RETURNING *',
      [name, description, address, phone]
    );

    res.status(201).json(newRestaurant.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server Error' });
  }
});

module.exports = router;
