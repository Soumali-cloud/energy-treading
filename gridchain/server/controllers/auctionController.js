const Auction = require('../models/Auction');
const User = require('../models/User');
const Transaction = require('../models/Transaction');

/**
 * Auction Controller for GridChain
 * Manages energy auctions and bidding
 */

// Create Auction
exports.createAuction = async (req, res) => {
  try {
    const sellerId = req.user.id;
    const { energyAmount, startPrice, duration, description, quality, location } = req.body;

    if (!energyAmount || !startPrice) {
      return res.status(400).json({ message: 'Energy amount and start price are required' });
    }

    const endTime = new Date(Date.now() + duration * 60 * 1000); // duration in minutes

    const auction = new Auction({
      sellerId,
      energyAmount,
      startPrice,
      currentPrice: startPrice,
      endTime,
      description: description || `Energy Auction - ${energyAmount} kWh`,
      quality: quality || 'standard',
      location: location || 'Unknown',
    });

    await auction.save();

    // Update user stats
    await User.findByIdAndUpdate(sellerId, {
      $inc: { 'stats.auctionsCreated': 1 },
    });

    res.status(201).json({
      message: 'Auction created successfully',
      auction,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to create auction', error: error.message });
  }
};

// Get All Active Auctions
exports.getActiveAuctions = async (req, res) => {
  try {
    const auctions = await Auction.find({
      status: 'active',
      endTime: { $gt: new Date() },
    })
      .populate('sellerId', 'username profileImage location')
      .populate('winner', 'username')
      .sort({ createdAt: -1 });

    res.status(200).json(auctions);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch auctions', error: error.message });
  }
};

// Get Auction Details
exports.getAuctionDetail = async (req, res) => {
  try {
    const { auctionId } = req.params;

    const auction = await Auction.findById(auctionId)
      .populate('sellerId', 'username profileImage walletAddress location')
      .populate('bids.bidderId', 'username profileImage')
      .populate('winner', 'username');

    if (!auction) {
      return res.status(404).json({ message: 'Auction not found' });
    }

    res.status(200).json(auction);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch auction', error: error.message });
  }
};

// Place Bid on Auction
exports.placeBid = async (req, res) => {
  try {
    const bidderId = req.user.id;
    const { auctionId, bidAmount } = req.body;

    const auction = await Auction.findById(auctionId);

    if (!auction) {
      return res.status(404).json({ message: 'Auction not found' });
    }

    if (auction.status !== 'active' || auction.endTime < new Date()) {
      return res.status(400).json({ message: 'Auction is not active' });
    }

    if (bidAmount <= auction.currentPrice) {
      return res.status(400).json({
        message: 'Bid must be higher than current price',
        currentPrice: auction.currentPrice,
      });
    }

    // Add bid
    auction.bids.push({
      bidderId,
      bidAmount,
      timestamp: new Date(),
    });

    auction.currentPrice = bidAmount;

    await auction.save();

    res.status(200).json({
      message: 'Bid placed successfully',
      auction,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to place bid', error: error.message });
  }
};

// Close Auction (Auto or Manual)
exports.closeAuction = async (req, res) => {
  try {
    const { auctionId } = req.params;
    const { isAutoClose = true } = req.body;

    const auction = await Auction.findById(auctionId);

    if (!auction) {
      return res.status(404).json({ message: 'Auction not found' });
    }

    // Get highest bidder
    if (auction.bids.length > 0) {
      const winningBid = auction.bids.reduce((max, bid) =>
        bid.bidAmount > max.bidAmount ? bid : max
      );

      auction.winner = winningBid.bidderId;

      // Create transaction
      const transaction = new Transaction({
        from: auction.sellerId,
        to: winningBid.bidderId,
        auctionId,
        energyAmount: auction.energyAmount,
        pricePerUnit: winningBid.bidAmount / auction.energyAmount,
        totalPrice: winningBid.bidAmount,
        type: 'sell',
        status: 'completed',
      });

      await transaction.save();

      // Update user stats
      await User.findByIdAndUpdate(auction.sellerId, {
        $inc: {
          'stats.totalEnergySold': auction.energyAmount,
          'stats.totalRevenue': winningBid.bidAmount,
        },
      });

      await User.findByIdAndUpdate(winningBid.bidderId, {
        $inc: {
          'stats.auctionsWon': 1,
          'stats.totalEnergyBought': auction.energyAmount,
        },
      });
    }

    auction.status = 'closed';

    await auction.save();

    res.status(200).json({
      message: 'Auction closed successfully',
      auction,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to close auction', error: error.message });
  }
};

// Cancel Auction
exports.cancelAuction = async (req, res) => {
  try {
    const { auctionId } = req.params;
    const userId = req.user.id;

    const auction = await Auction.findById(auctionId);

    if (!auction) {
      return res.status(404).json({ message: 'Auction not found' });
    }

    if (auction.sellerId.toString() !== userId) {
      return res.status(403).json({ message: 'Only seller can cancel auction' });
    }

    auction.status = 'cancelled';
    await auction.save();

    res.status(200).json({
      message: 'Auction cancelled successfully',
      auction,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to cancel auction', error: error.message });
  }
};
