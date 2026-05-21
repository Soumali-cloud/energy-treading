const express = require('express');
const { authMiddleware } = require('../middleware/authMiddleware');
const {
  getUserTransactions,
  getTransactionDetail,
  createTransaction,
  completeTransaction,
  getTransactionStats,
} = require('../controllers/transactionController');

const router = express.Router();

/**
 * Transaction Routes
 */

// GET /transaction - Get user transactions
router.get('/', authMiddleware, getUserTransactions);

// GET /transaction/stats - Get transaction statistics
router.get('/stats', authMiddleware, getTransactionStats);

// GET /transaction/:transactionId - Get transaction details
router.get('/:transactionId', authMiddleware, getTransactionDetail);

// POST /transaction/create - Create transaction
router.post('/create', authMiddleware, createTransaction);

// POST /transaction/:transactionId/complete - Complete transaction
router.post('/:transactionId/complete', authMiddleware, completeTransaction);

module.exports = router;
