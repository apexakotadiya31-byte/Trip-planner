require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const itineraryRoutes = require('./routes/itineraryRoutes');

connectDB();
const app = express();

// MIDDLEWARE - MUST come before routes
app.use(cors());
app.use(express.json()); // CRITICAL: This reads the form data

// ROUTES
app.use('/api/auth', authRoutes);
app.use('/api/itineraries', itineraryRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));