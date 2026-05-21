const Auction = require('../models/Auction');

/**
 * Auction Engine Service
 * Manages auction lifecycle, auto-closing, and winner determination
 */

class AuctionEngine {
  /**
   * Initialize auction engine - run auto-close checks periodically
   */
  static initializeAuctionEngine() {
    // Check every minute for auctions that need to be closed
    setInterval(() => {
      this.checkAndCloseExpiredAuctions();
    }, 60000);
  }

  /**
   * Check and auto-close expired auctions
   */
  static async checkAndCloseExpiredAuctions() {
    try {
      const now = new Date();
      const expiredAuctions = await Auction.find({
        status: 'active',
        endTime: { $lt: now },
      });

      for (const auction of expiredAuctions) {
        await this.closeAuction(auction._id);
      }

      if (expiredAuctions.length > 0) {
        console.log(`✓ Auto-closed ${expiredAuctions.length} expired auctions`);
      }
    } catch (error) {
      console.error('Error checking expired auctions:', error);
    }
  }

  /**
   * Close an auction and determine winner
   */
  static async closeAuction(auctionId) {
    try {
      const auction = await Auction.findById(auctionId);

      if (!auction || auction.status !== 'active') {
        return;
      }

      if (auction.bids.length > 0) {
        // Get highest bid
        const winningBid = auction.bids.reduce((max, bid) =>
          bid.bidAmount > max.bidAmount ? bid : max
        );

        auction.winner = winningBid.bidderId;
      }

      auction.status = 'closed';
      await auction.save();

      return auction;
    } catch (error) {
      console.error('Error closing auction:', error);
    }
  }

  /**
   * Get auction time remaining
   */
  static getTimeRemaining(endTime) {
    const now = new Date();
    const remaining = new Date(endTime) - now;
    return Math.max(0, Math.floor(remaining / 1000)); // seconds
  }

  /**
   * Calculate winning bid statistics
   */
  static calculateAuctionStats(auction) {
    if (auction.bids.length === 0) {
      return {
        totalBids: 0,
        highestBid: auction.startPrice,
        averageBid: auction.startPrice,
        bidIncrement: 0,
      };
    }

    const bids = auction.bids.map((b) => b.bidAmount);
    const highestBid = Math.max(...bids);
    const averageBid = bids.reduce((a, b) => a + b, 0) / bids.length;
    const increment = highestBid - auction.startPrice;

    return {
      totalBids: auction.bids.length,
      highestBid,
      averageBid,
      bidIncrement: increment,
    };
  }
}

module.exports = AuctionEngine;
