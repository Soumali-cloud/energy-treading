const express = require('express');
const { authMiddleware } = require('../middleware/authMiddleware');
const {
  register,
  login,
  connectWallet,
  getCurrentUser,
} = require('../controllers/authController');

const router = express.Router();

/**
 * Authentication Routes
 */

// POST /auth/register - Register new user
router.post('/register', register);

// POST /auth/login - Login user
router.post('/login', login);

// POST /auth/wallet/connect - Connect MetaMask wallet
router.post('/wallet/connect', authMiddleware, connectWallet);

// GET /auth/me - Get current user
router.get('/me', authMiddleware, getCurrentUser);

module.exports = router;
