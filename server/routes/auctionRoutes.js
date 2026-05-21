const express = require('express');
const { authMiddleware } = require('../middleware/authMiddleware');
const {
  createAuction,
  getActiveAuctions,
  getAuctionDetail,
  placeBid,
  closeAuction,
  cancelAuction,
} = require('../controllers/auctionController');

const router = express.Router();

/**
 * Auction Routes
 */

// POST /auction/create - Create new auction
router.post('/create', authMiddleware, createAuction);

// GET /auction/active - Get all active auctions
router.get('/active', getActiveAuctions);

// GET /auction/:auctionId - Get auction details
router.get('/:auctionId', getAuctionDetail);

// POST /auction/:auctionId/bid - Place bid
router.post('/:auctionId/bid', authMiddleware, placeBid);

// POST /auction/:auctionId/close - Close auction
router.post('/:auctionId/close', authMiddleware, closeAuction);

// POST /auction/:auctionId/cancel - Cancel auction
router.post('/:auctionId/cancel', authMiddleware, cancelAuction);

module.exports = router;
