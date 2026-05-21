const { ethers } = require('ethers');
const { getProvider, getSigner } = require('../config/blockchain');

/**
 * Blockchain Service for GridChain
 * Handles smart contract interactions and blockchain transactions
 */

class BlockchainService {
  /**
   * Execute energy transfer on blockchain
   */
  static async executeEnergyTransfer(from, to, amount, pricePerUnit) {
    try {
      const signer = getSigner();

      // Create transaction data
      const txData = {
        to: to,
        from: from,
        value: ethers.parseEther((amount * pricePerUnit).toString()),
        data: this.encodeTransferData(amount, pricePerUnit),
        gasLimit: 100000,
      };

      // Send transaction
      const tx = await signer.sendTransaction(txData);
      const receipt = await tx.wait();

      return {
        success: true,
        hash: receipt.hash,
        blockNumber: receipt.blockNumber,
        gasUsed: receipt.gasUsed.toString(),
      };
    } catch (error) {
      console.error('Blockchain transfer error:', error);
      return {
        success: false,
        error: error.message,
      };
    }
  }

  /**
   * Record transaction on blockchain
   */
  static async recordTransaction(transactionData) {
    try {
      const signer = getSigner();

      // Encode transaction data
      const encoded = this.encodeTransactionData(transactionData);

      // Send to blockchain
      const tx = await signer.sendTransaction({
        to: process.env.CONTRACT_ADDRESS,
        data: encoded,
        gasLimit: 150000,
      });

      const receipt = await tx.wait();

      return {
        success: true,
        transactionHash: receipt.hash,
        blockNumber: receipt.blockNumber,
      };
    } catch (error) {
      console.error('Error recording transaction:', error);
      return {
        success: false,
        error: error.message,
      };
    }
  }

  /**
   * Verify transaction on blockchain
   */
  static async verifyTransaction(transactionHash) {
    try {
      const provider = getProvider();
      const receipt = await provider.getTransactionReceipt(transactionHash);

      if (!receipt) {
        return {
          verified: false,
          status: 'pending',
        };
      }

      return {
        verified: true,
        status: receipt.status === 1 ? 'confirmed' : 'failed',
        blockNumber: receipt.blockNumber,
        confirmations: (await provider.getBlockNumber()) - receipt.blockNumber,
      };
    } catch (error) {
      console.error('Error verifying transaction:', error);
      return {
        verified: false,
        error: error.message,
      };
    }
  }

  /**
   * Get wallet balance
   */
  static async getWalletBalance(walletAddress) {
    try {
      const provider = getProvider();
      const balance = await provider.getBalance(walletAddress);
      return ethers.formatEther(balance);
    } catch (error) {
      console.error('Error getting balance:', error);
      return '0';
    }
  }

  /**
   * Encode transfer data for smart contract
   */
  static encodeTransferData(amount, pricePerUnit) {
    // Simplified encoding - in production, use proper ABI encoding
    const amountHex = ethers.toBeHex(Math.floor(amount * 1000000));
    const priceHex = ethers.toBeHex(Math.floor(pricePerUnit * 1000000));
    return `0x${amountHex.slice(2).padStart(64, '0')}${priceHex.slice(2).padStart(64, '0')}`;
  }

  /**
   * Encode transaction data for blockchain recording
   */
  static encodeTransactionData(data) {
    // Simplified encoding
    return `0x${Buffer.from(JSON.stringify(data)).toString('hex')}`;
  }
}

module.exports = BlockchainService;
