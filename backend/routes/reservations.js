const express = require('express');
const router = express.Router();
const pool = require('../config/db');

// @route   GET /api/reservations/user/:user_id
// @desc    Get all reservations for a user
router.get('/user/:user_id', async (req, res) => {
  try {
    const { user_id } = req.params;
    const reservations = await pool.query(
      `SELECT r.*, rest.name as restaurant_name, rest.address as restaurant_address
       FROM reservations r
       JOIN restaurants rest ON r.restaurant_id = rest.id
       WHERE r.user_id = $1
       ORDER BY r.reservation_date DESC, r.reservation_time DESC`,
      [user_id]
    );
    res.json(reservations.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server Error' });
  }
});

// @route   POST /api/reservations
// @desc    Create a new reservation
router.post('/', async (req, res) => {
  try {
    const { user_id, restaurant_id, reservation_date, reservation_time, guests_count } = req.body;
    
    // Basic validation
    if (!user_id || !restaurant_id || !reservation_date || !reservation_time || !guests_count) {
      return res.status(400).json({ error: 'Please provide all required fields' });
    }

    const newReservation = await pool.query(
      'INSERT INTO reservations (user_id, restaurant_id, reservation_date, reservation_time, guests_count) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [user_id, restaurant_id, reservation_date, reservation_time, guests_count]
    );

    res.status(201).json(newReservation.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server Error' });
  }
});

module.exports = router;
