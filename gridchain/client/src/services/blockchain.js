import { ethers } from 'ethers';

/**
 * Blockchain Service for Frontend
 * Handles MetaMask wallet connection and blockchain interactions
 */

class BlockchainService {
  static provider = null;
  static signer = null;
  static contract = null;

  /**
   * Connect to MetaMask
   */
  static async connectMetaMask() {
    try {
      if (!window.ethereum) {
        throw new Error('MetaMask is not installed');
      }

      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts',
      });

      this.provider = new ethers.BrowserProvider(window.ethereum);
      this.signer = await this.provider.getSigner();

      return {
        connected: true,
        address: accounts[0],
        signer: this.signer,
      };
    } catch (error) {
      console.error('MetaMask connection error:', error);
      return {
        connected: false,
        error: error.message,
      };
    }
  }

  /**
   * Get wallet balance
   */
  static async getBalance(address) {
    try {
      if (!this.provider) {
        this.provider = new ethers.BrowserProvider(window.ethereum);
      }

      const balance = await this.provider.getBalance(address);
      return ethers.formatEther(balance);
    } catch (error) {
      console.error('Error getting balance:', error);
      return '0';
    }
  }

  /**
   * Get wallet address
   */
  static async getWalletAddress() {
    try {
      if (!this.signer) return null;
      return await this.signer.getAddress();
    } catch (error) {
      console.error('Error getting wallet address:', error);
      return null;
    }
  }

  /**
   * Listen for account changes
   */
  static onAccountsChanged(callback) {
    if (window.ethereum) {
      window.ethereum.on('accountsChanged', (accounts) => {
        callback(accounts[0] || null);
      });
    }
  }

  /**
   * Listen for network changes
   */
  static onChainChanged(callback) {
    if (window.ethereum) {
      window.ethereum.on('chainChanged', (chainId) => {
        callback(chainId);
      });
    }
  }

  /**
   * Sign message
   */
  static async signMessage(message) {
    try {
      if (!this.signer) {
        throw new Error('Signer not connected');
      }

      const signature = await this.signer.signMessage(message);
      return signature;
    } catch (error) {
      console.error('Error signing message:', error);
      return null;
    }
  }
}

export default BlockchainService;
