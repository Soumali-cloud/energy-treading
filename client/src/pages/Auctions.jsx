import React from 'react';
import { Plus } from 'lucide-react';
import { auctionAPI } from '../services/api';
import { auctionSocket } from '../services/socket';
import AuctionCard from '../components/AuctionCard';
import BidModal from '../components/BidModal';
import Loader from '../components/Loader';

const Auctions = () => {
  const [auctions, setAuctions] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);
  const [selectedAuction, setSelectedAuction] = React.useState(null);
  const [bidModalOpen, setBidModalOpen] = React.useState(false);

  React.useEffect(() => {
    fetchAuctions();

    // Subscribe to real-time bid updates
    auctionSocket.onNewBid((data) => {
      setAuctions((prev) =>
        prev.map((a) =>
          a._id === data.auctionId
            ? { ...a, bids: [...(a.bids || []), data] }
            : a
        )
      );
    });

    return () => {
      auctionSocket.onAuctionEnded(() => {});
    };
  }, []);

  const fetchAuctions = async () => {
    try {
      setLoading(true);
      const response = await auctionAPI.getActiveAuctions();
      setAuctions(response.data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handlePlaceBid = async (bidAmount) => {
    try {
      await auctionAPI.placeBid(selectedAuction._id, { bidAmount });
      auctionSocket.placeBid({
        auctionId: selectedAuction._id,
        bid: bidAmount,
        username: 'You',
      });
      fetchAuctions();
      setBidModalOpen(false);
    } catch (err) {
      throw new Error(err.response?.data?.message || err.message);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader message="Loading auctions..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-dark to-darker p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold mb-2">Energy Auctions</h1>
            <p className="text-text-secondary">Live energy trading marketplace</p>
          </div>
          <button className="hidden md:flex items-center gap-2 px-6 py-3 rounded-lg bg-primary/20 text-primary hover:bg-primary/30 transition font-medium">
            <Plus size={20} />
            Create Auction
          </button>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 p-4 bg-red-500/20 border border-red-500/50 rounded-lg">
            <p className="text-red-400">{error}</p>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="glass p-6 rounded-lg border border-primary/20">
            <p className="text-text-secondary text-sm mb-2">Active Auctions</p>
            <p className="text-3xl font-bold">{auctions.length}</p>
          </div>
          <div className="glass p-6 rounded-lg border border-primary/20">
            <p className="text-text-secondary text-sm mb-2">Total Energy</p>
            <p className="text-3xl font-bold">{auctions.reduce((sum, a) => sum + a.energyAmount, 0).toFixed(1)}</p>
            <p className="text-xs text-text-secondary mt-1">kWh</p>
          </div>
          <div className="glass p-6 rounded-lg border border-primary/20">
            <p className="text-text-secondary text-sm mb-2">Avg. Price</p>
            <p className="text-3xl font-bold">${auctions.length > 0 ? (auctions.reduce((sum, a) => sum + a.currentPrice, 0) / auctions.length).toFixed(2) : '0.00'}</p>
            <p className="text-xs text-text-secondary mt-1">per kWh</p>
          </div>
        </div>

        {/* Auctions Grid */}
        {auctions.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {auctions.map((auction) => (
              <AuctionCard
                key={auction._id}
                auction={auction}
                onBid={() => {
                  setSelectedAuction(auction);
                  setBidModalOpen(true);
                }}
                onDetails={() => {
                  // Navigate to auction details page
                }}
              />
            ))}
          </div>
        ) : (
          <div className="glass p-12 rounded-lg border border-primary/20 text-center">
            <p className="text-text-secondary">No active auctions at the moment</p>
          </div>
        )}

        {/* Bid Modal */}
        {selectedAuction && (
          <BidModal
            auction={selectedAuction}
            isOpen={bidModalOpen}
            onClose={() => setBidModalOpen(false)}
            onPlaceBid={handlePlaceBid}
          />
        )}
      </div>
    </div>
  );
};

export default Auctions;
