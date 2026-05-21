import React from 'react';
import { X } from 'lucide-react';

const BidModal = ({ auction, isOpen, onClose, onPlaceBid }) => {
  const [bidAmount, setBidAmount] = React.useState(auction?.currentPrice || 0);
  const [error, setError] = React.useState(null);
  const [loading, setLoading] = React.useState(false);

  const minBid = (auction?.currentPrice || 0) + (auction?.minIncrement || 0.01);

  const handlePlaceBid = async () => {
    try {
      if (bidAmount < minBid) {
        setError(`Bid must be at least $${minBid.toFixed(2)}`);
        return;
      }

      setLoading(true);
      await onPlaceBid(bidAmount);
      setBidAmount(minBid);
      setError(null);
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen || !auction) return null;

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
      <div className="glass rounded-lg p-6 max-w-md w-full mx-4 border border-primary/20">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Place Bid</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-primary/10 rounded-lg transition"
          >
            <X size={20} />
          </button>
        </div>

        {/* Auction Info */}
        <div className="mb-6 p-4 bg-primary/10 rounded-lg border border-primary/20">
          <p className="text-sm text-text-secondary mb-1">Energy Amount</p>
          <p className="text-xl font-bold text-primary">{auction.energyAmount} kWh</p>
          <p className="text-xs text-text-secondary mt-2">Current Price: ${auction.currentPrice.toFixed(2)}</p>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded-lg">
            <p className="text-sm text-red-400">{error}</p>
          </div>
        )}

        {/* Bid Input */}
        <div className="mb-6">
          <label className="block text-sm text-text-secondary mb-2">
            Your Bid (Min: ${minBid.toFixed(2)})
          </label>
          <input
            type="number"
            value={bidAmount}
            onChange={(e) => setBidAmount(parseFloat(e.target.value) || 0)}
            min={minBid}
            step="0.01"
            className="w-full px-4 py-2 bg-dark border border-primary/30 rounded-lg text-white focus:outline-none focus:border-primary"
          />
        </div>

        {/* Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-primary/50 text-primary hover:bg-primary/10 transition"
          >
            Cancel
          </button>
          <button
            onClick={handlePlaceBid}
            disabled={loading}
            className="px-4 py-2 rounded-lg bg-primary/20 text-primary hover:bg-primary/30 transition disabled:opacity-50"
          >
            {loading ? 'Placing...' : 'Place Bid'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BidModal;
