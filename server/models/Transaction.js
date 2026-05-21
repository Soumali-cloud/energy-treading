const mongoose = require('mongoose');

/**
 * Transaction Model for GridChain Platform
 * Records all energy transactions and blockchain interactions
 */
const transactionSchema = new mongoose.Schema(
  {
    from: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    to: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    auctionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Auction',
    },
    energyAmount: {
      // kWh
      type: Number,
      required: true,
    },
    pricePerUnit: {
      // USD per kWh
      type: Number,
      required: true,
    },
    totalPrice: {
      // Total transaction value
      type: Number,
      required: true,
    },
    type: {
      type: String,
      enum: ['buy', 'sell', 'exchange'],
      required: true,
    },
    status: {
      type: String,
      enum: ['pending', 'completed', 'failed', 'cancelled'],
      default: 'pending',
    },
    transactionHash: {
      // Blockchain transaction hash
      type: String,
      unique: true,
      sparse: true,
    },
    contractAddress: String,
    paymentMethod: {
      type: String,
      enum: ['wallet', 'card', 'bank_transfer'],
      default: 'wallet',
    },
    location: String,
    deliveryTime: Date,
    completionTime: Date,
    notes: String,
    carbonOffset: {
      // kg of CO2
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

// Index for efficient querying
transactionSchema.index({ from: 1, to: 1 });
transactionSchema.index({ status: 1, createdAt: -1 });
transactionSchema.index({ transactionHash: 1 });

module.exports = mongoose.model('Transaction', transactionSchema);
