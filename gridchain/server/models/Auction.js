const mongoose = require('mongoose');

/**
 * Auction Model for GridChain Platform
 * Manages energy auction listings and bidding
 */
const auctionSchema = new mongoose.Schema(
  {
    sellerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    energyAmount: {
      // kWh being auctioned
      type: Number,
      required: true,
      min: 0.1,
    },
    startPrice: {
      // Starting bid price in USD per kWh
      type: Number,
      required: true,
    },
    currentPrice: {
      type: Number,
      default: 0,
    },
    minIncrement: {
      // Minimum bid increment
      type: Number,
      default: 0.01,
    },
    startTime: {
      type: Date,
      default: Date.now,
    },
    endTime: {
      type: Date,
      required: true,
    },
    status: {
      type: String,
      enum: ['active', 'closed', 'cancelled', 'completed'],
      default: 'active',
    },
    winner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    bids: [
      {
        bidderId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User',
        },
        bidAmount: Number,
        timestamp: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    transactionHash: String,
    contractAddress: String,
    location: String,
    description: String,
    quality: {
      type: String,
      enum: ['premium', 'standard', 'basic'],
      default: 'standard',
    },
  },
  { timestamps: true }
);

// Index for efficient querying
auctionSchema.index({ status: 1, endTime: 1 });
auctionSchema.index({ sellerId: 1 });
auctionSchema.index({ winner: 1 });

module.exports = mongoose.model('Auction', auctionSchema);
