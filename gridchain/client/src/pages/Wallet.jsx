import React from 'react';
import WalletConnect from '../components/WalletConnect';
import { useWallet } from '../hooks/useWallet';
import { Copy, LogOut } from 'lucide-react';

const Wallet = () => {
  const wallet = useWallet();
  const [copied, setCopied] = React.useState(false);

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(wallet.address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-dark to-darker p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold mb-2">Wallet</h1>
          <p className="text-text-secondary">Manage your MetaMask wallet connection</p>
        </div>

        <div className="mt-8 space-y-6">
          {/* Wallet Connection */}
          <div>
            <h2 className="text-xl font-bold mb-4">Wallet Connection</h2>
            <WalletConnect onConnect={() => {}} />
          </div>

          {/* Wallet Details */}
          {wallet.connected && (
            <>
              <div className="glass p-6 rounded-lg border border-primary/20">
                <h2 className="text-xl font-bold mb-4">Wallet Address</h2>
                <div className="flex items-center justify-between p-4 bg-dark rounded-lg border border-primary/20">
                  <code className="text-primary text-sm break-all">{wallet.address}</code>
                  <button
                    onClick={handleCopyAddress}
                    className="ml-4 p-2 hover:bg-primary/10 rounded-lg transition"
                  >
                    <Copy size={18} className="text-primary" />
                  </button>
                </div>
                {copied && <p className="text-accent text-sm mt-2">✓ Copied to clipboard</p>}
              </div>

              <div className="glass p-6 rounded-lg border border-primary/20">
                <h2 className="text-xl font-bold mb-4">Wallet Balance</h2>
                <div className="text-4xl font-bold text-primary mb-2">
                  {parseFloat(wallet.balance).toFixed(4)} ETH
                </div>
                <p className="text-text-secondary">
                  ≈ ${(parseFloat(wallet.balance) * 2500).toFixed(2)} USD
                </p>
              </div>

              <div className="glass p-6 rounded-lg border border-primary/20">
                <h2 className="text-xl font-bold mb-4">Transaction History</h2>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-dark rounded-lg">
                    <div>
                      <p className="font-medium">Sent 5 ETH</p>
                      <p className="text-text-secondary text-sm">2024-06-01 10:30 AM</p>
                    </div>
                    <p className="text-red-400">-5.0 ETH</p>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-dark rounded-lg">
                    <div>
                      <p className="font-medium">Received 10 ETH</p>
                      <p className="text-text-secondary text-sm">2024-05-31 3:15 PM</p>
                    </div>
                    <p className="text-accent">+10.0 ETH</p>
                  </div>
                </div>
              </div>

              <button
                onClick={wallet.disconnectWallet}
                className="flex items-center gap-2 px-6 py-3 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition font-medium"
              >
                <LogOut size={18} />
                Disconnect Wallet
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Wallet;
