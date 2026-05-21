const User = require('../models/User');
const Auction = require('../models/Auction');
const Transaction = require('../models/Transaction');

/**
 * Storage Service for GridChain
 * Handles data persistence and caching
 */

class StorageService {
  /**
   * Cache storage
   */
  static cache = new Map();

  /**
   * Set cache value
   */
  static setCache(key, value, ttl = 3600) {
    this.cache.set(key, {
      data: value,
      expires: Date.now() + ttl * 1000,
    });
  }

  /**
   * Get cache value
   */
  static getCache(key) {
    const item = this.cache.get(key);

    if (!item) return null;

    if (Date.now() > item.expires) {
      this.cache.delete(key);
      return null;
    }

    return item.data;
  }

  /**
   * Clear cache
   */
  static clearCache(key) {
    if (key) {
      this.cache.delete(key);
    } else {
      this.cache.clear();
    }
  }

  /**
   * Backup user data
   */
  static async backupUserData(userId) {
    try {
      const user = await User.findById(userId);
      const userAuctions = await Auction.find({ sellerId: userId });
      const userTransactions = await Transaction.find({
        $or: [{ from: userId }, { to: userId }],
      });

      return {
        user,
        auctions: userAuctions,
        transactions: userTransactions,
        timestamp: new Date(),
      };
    } catch (error) {
      console.error('Error backing up user data:', error);
      return null;
    }
  }

  /**
   * Get storage statistics
   */
  static async getStorageStats() {
    try {
      const userCount = await User.countDocuments();
      const auctionCount = await Auction.countDocuments();
      const transactionCount = await Transaction.countDocuments();

      return {
        users: userCount,
        auctions: auctionCount,
        transactions: transactionCount,
        cacheSize: this.cache.size,
      };
    } catch (error) {
      console.error('Error getting storage stats:', error);
      return null;
    }
  }
}

module.exports = StorageService;
