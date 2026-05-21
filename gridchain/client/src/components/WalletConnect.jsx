import React from 'react';
import { Wallet, Check, AlertCircle } from 'lucide-react';
import BlockchainService from '../services/blockchain';

const WalletConnect = ({ onConnect }) => {
  const [connecting, setConnecting] = React.useState(false);
  const [address, setAddress] = React.useState(null);
  const [error, setError] = React.useState(null);

  React.useEffect(() => {
    checkWallet();
  }, []);

  const checkWallet = async () => {
    try {
      if (window.ethereum) {
        const accounts = await window.ethereum.request({
          method: 'eth_accounts',
        });
        if (accounts.length > 0) {
          setAddress(accounts[0]);
        }
      }
    } catch (err) {
      setError(err.message);
    }
  };

  const handleConnect = async () => {
    try {
      setConnecting(true);
      setError(null);

      const result = await BlockchainService.connectMetaMask();

      if (result.connected) {
        setAddress(result.address);
        onConnect?.(result.address);
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setConnecting(false);
    }
  };

  if (address) {
    return (
      <div className="glass p-4 rounded-lg border border-accent/50 bg-accent/10">
        <div className="flex items-center gap-3">
          <Check size={20} className="text-accent" />
          <div>
            <p className="text-sm text-text-secondary">Wallet Connected</p>
            <p className="text-sm font-mono text-accent">
              {address.slice(0, 6)}...{address.slice(-4)}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="glass p-4 rounded-lg border border-primary/20">
      {error && (
        <div className="flex items-center gap-2 mb-3 p-2 bg-red-500/20 rounded-lg">
          <AlertCircle size={16} className="text-red-400" />
          <p className="text-sm text-red-400">{error}</p>
        </div>
      )}
      <button
        onClick={handleConnect}
        disabled={connecting}
        className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-primary/20 text-primary hover:bg-primary/30 transition disabled:opacity-50"
      >
        <Wallet size={18} />
        <span>{connecting ? 'Connecting...' : 'Connect Wallet'}</span>
      </button>
    </div>
  );
};

export default WalletConnect;
