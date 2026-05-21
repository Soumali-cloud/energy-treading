import { useState, useEffect } from 'react';
import BlockchainService from '../services/blockchain';

export const useWallet = () => {
  const [wallet, setWallet] = useState({
    address: null,
    balance: '0',
    connected: false,
    loading: false,
  });

  // Initialize wallet
  useEffect(() => {
    checkWalletConnection();

    // Listen for account changes
    BlockchainService.onAccountsChanged((address) => {
      if (address) {
        setWallet((prev) => ({ ...prev, address }));
      } else {
        disconnectWallet();
      }
    });

    return () => {
      if (window.ethereum) {
        window.ethereum.removeAllListeners?.('accountsChanged');
      }
    };
  }, []);

  const checkWalletConnection = async () => {
    try {
      if (window.ethereum) {
        const accounts = await window.ethereum.request({
          method: 'eth_accounts',
        });

        if (accounts.length > 0) {
          const balance = await BlockchainService.getBalance(accounts[0]);
          setWallet({
            address: accounts[0],
            balance,
            connected: true,
            loading: false,
          });
        }
      }
    } catch (error) {
      console.error('Error checking wallet:', error);
    }
  };

  const connectWallet = async () => {
    try {
      setWallet((prev) => ({ ...prev, loading: true }));

      const result = await BlockchainService.connectMetaMask();

      if (result.connected) {
        const address = await BlockchainService.getWalletAddress();
        const balance = await BlockchainService.getBalance(address);

        setWallet({
          address,
          balance,
          connected: true,
          loading: false,
        });

        return { success: true, address };
      } else {
        setWallet((prev) => ({ ...prev, loading: false }));
        return { success: false, error: result.error };
      }
    } catch (error) {
      setWallet((prev) => ({ ...prev, loading: false }));
      return { success: false, error: error.message };
    }
  };

  const disconnectWallet = () => {
    setWallet({
      address: null,
      balance: '0',
      connected: false,
      loading: false,
    });
  };

  return {
    ...wallet,
    connectWallet,
    disconnectWallet,
  };
};
