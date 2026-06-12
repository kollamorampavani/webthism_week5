const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Import database connection (just to ensure it connects on startup)
const pool = require('./config/db');

// Import Routes
const restaurantRoutes = require('./routes/restaurants');
const menuRoutes = require('./routes/menus');
const reservationRoutes = require('./routes/reservations');
const paymentRoutes = require('./routes/payments');

// Use Routes
app.use('/api/restaurants', restaurantRoutes);
app.use('/api/menus', menuRoutes);
app.use('/api/reservations', reservationRoutes);
app.use('/api/payments', paymentRoutes);

// Basic Route
app.get('/', (req, res) => {
  res.send('Restaurant Reservation API is running');
});

// Start Server
app.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
});
