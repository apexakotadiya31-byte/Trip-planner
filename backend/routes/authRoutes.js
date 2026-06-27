const express = require('express');
const router = express.Router();
const { register, login, getProfile, sendOtp, verifyOtp } = require('../controllers/authController');
const protect = require('../middleware/auth'); 

// Public routes
router.post('/register', register);
router.post('/login', login);
router.post('/send-otp', sendOtp);
router.post('/verify-otp', verifyOtp);

// Protected route (This uses the 'protect' function above)
router.get('/profile', protect, getProfile); 

module.exports = router;