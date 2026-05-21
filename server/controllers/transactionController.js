const Transaction = require('../models/Transaction');
const User = require('../models/User');
const Auction = require('../models/Auction');

/**
 * Transaction Controller for GridChain
 * Manages transaction history and blockchain interactions
 */

// Get User Transactions
exports.getUserTransactions = async (req, res) => {
  try {
    const userId = req.user.id;
    const { type, status, limit = 20 } = req.query;

    let filter = {
      $or: [{ from: userId }, { to: userId }],
    };

    if (type) filter.type = type;
    if (status) filter.status = status;

    const transactions = await Transaction.find(filter)
      .populate('from', 'username profileImage')
      .populate('to', 'username profileImage')
      .populate('auctionId')
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    res.status(200).json(transactions);
  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch transactions',
      error: error.message,
    });
  }
};

// Get Transaction Details
exports.getTransactionDetail = async (req, res) => {
  try {
    const { transactionId } = req.params;

    const transaction = await Transaction.findById(transactionId)
      .populate('from', 'username profileImage walletAddress')
      .populate('to', 'username profileImage walletAddress')
      .populate('auctionId');

    if (!transaction) {
      return res.status(404).json({ message: 'Transaction not found' });
    }

    res.status(200).json(transaction);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch transaction', error: error.message });
  }
};

// Create Transaction (Buy Energy)
exports.createTransaction = async (req, res) => {
  try {
    const buyerId = req.user.id;
    const { auctionId, pricePerUnit } = req.body;

    const auction = await Auction.findById(auctionId);

    if (!auction) {
      return res.status(404).json({ message: 'Auction not found' });
    }

    const transaction = new Transaction({
      from: auction.sellerId,
      to: buyerId,
      auctionId,
      energyAmount: auction.energyAmount,
      pricePerUnit,
      totalPrice: auction.energyAmount * pricePerUnit,
      type: 'buy',
      status: 'pending',
    });

    await transaction.save();

    res.status(201).json({
      message: 'Transaction created',
      transaction,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to create transaction', error: error.message });
  }
};

// Complete Transaction
exports.completeTransaction = async (req, res) => {
  try {
    const { transactionId } = req.params;
    const { transactionHash } = req.body;

    const transaction = await Transaction.findByIdAndUpdate(
      transactionId,
      {
        status: 'completed',
        transactionHash,
        completionTime: new Date(),
      },
      { new: true }
    );

    if (!transaction) {
      return res.status(404).json({ message: 'Transaction not found' });
    }

    res.status(200).json({
      message: 'Transaction completed',
      transaction,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to complete transaction', error: error.message });
  }
};

// Get Transaction Statistics
exports.getTransactionStats = async (req, res) => {
  try {
    const userId = req.user.id;

    const stats = await Transaction.aggregate([
      {
        $match: {
          $or: [{ from: userId }, { to: userId }],
          status: 'completed',
        },
      },
      {
        $group: {
          _id: null,
          totalTransactions: { $sum: 1 },
          totalEnergyTraded: { $sum: '$energyAmount' },
          totalValue: { $sum: '$totalPrice' },
          averagePrice: { $avg: '$pricePerUnit' },
        },
      },
    ]);

    res.status(200).json(stats[0] || {});
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch statistics', error: error.message });
  }
};
