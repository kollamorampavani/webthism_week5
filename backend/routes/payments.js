const express = require('express');
const router = express.Router();
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY || 'sk_test_mock'); // We use a mock or real test key
const { sendReservationConfirmation } = require('../utils/emailService');
const pool = require('../config/db');

// @route   POST /api/payments/create-payment-intent
// @desc    Create a Stripe payment intent for reservation fee
router.post('/create-payment-intent', async (req, res) => {
  try {
    const { amount } = req.body;
    
    // Create a PaymentIntent with the order amount and currency
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amount, // e.g., 1000 for $10.00
      currency: 'usd',
      automatic_payment_methods: {
        enabled: true,
      },
    });

    res.send({
      clientSecret: paymentIntent.client_secret,
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server Error creating payment intent' });
  }
});

// @route   POST /api/payments/confirm
// @desc    Confirm payment success and send email
router.post('/confirm', async (req, res) => {
  try {
    const { reservation_id, user_email } = req.body;

    // 1. Update reservation status to 'confirmed'
    const updatedReservation = await pool.query(
      `UPDATE reservations SET status = 'confirmed' WHERE id = $1 RETURNING *`,
      [reservation_id]
    );

    if (updatedReservation.rows.length === 0) {
      return res.status(404).json({ error: 'Reservation not found' });
    }

    const resData = updatedReservation.rows[0];

    // Get restaurant name for the email
    const restData = await pool.query('SELECT name FROM restaurants WHERE id = $1', [resData.restaurant_id]);

    // 2. Send Email Notification
    const previewUrl = await sendReservationConfirmation(user_email || 'test@example.com', {
      restaurant_name: restData.rows[0].name,
      date: new Date(resData.reservation_date).toLocaleDateString(),
      time: resData.reservation_time,
      guests: resData.guests_count
    });

    res.json({ 
      success: true, 
      message: 'Payment confirmed and email sent!',
      emailPreview: previewUrl // We return this so the frontend can show the test email link
    });

  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server Error confirming payment' });
  }
});

module.exports = router;
