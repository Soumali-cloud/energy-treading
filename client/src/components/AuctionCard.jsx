import React from 'react';
import { Gavel, Users, Clock, TrendingUp } from 'lucide-react';

const AuctionCard = ({ auction, onBid, onDetails }) => {
  const timeRemaining = Math.max(
    0,
    Math.floor((new Date(auction.endTime) - new Date()) / 1000)
  );
  const hours = Math.floor(timeRemaining / 3600);
  const minutes = Math.floor((timeRemaining % 3600) / 60);

  const priceIncrease =
    auction.bids.length > 0
      ? (((auction.currentPrice - auction.startPrice) / auction.startPrice) * 100).toFixed(1)
      : 0;

  return (
    <div className="glass p-6 rounded-lg border border-primary/20 hover:border-primary/50 transition hover:shadow-glow">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-bold mb-1">{auction.energyAmount} kWh</h3>
          <p className="text-text-secondary text-sm">{auction.description}</p>
        </div>
        <span className="px-3 py-1 bg-accent/20 text-accent text-xs rounded-full font-medium">
          {auction.quality}
        </span>
      </div>

      {/* Pricing Info */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-text-secondary text-xs">Current Price</p>
          <p className="text-xl font-bold text-primary">${auction.currentPrice.toFixed(2)}</p>
        </div>
        <div>
          <p className="text-text-secondary text-xs">Start Price</p>
          <p className="text-sm text-text-secondary">${auction.startPrice.toFixed(2)}</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
        <div className="flex items-center gap-2">
          <Users size={16} className="text-accent" />
          <span className="text-text-secondary">{auction.bids.length} bids</span>
        </div>
        <div className="flex items-center gap-2">
          <TrendingUp size={16} className="text-accent" />
          <span className="text-text-secondary">+{priceIncrease}%</span>
        </div>
      </div>

      {/* Time Remaining */}
      <div className="flex items-center gap-2 mb-4 px-3 py-2 bg-primary/10 rounded-lg">
        <Clock size={16} className="text-primary" />
        <span className="text-sm font-medium">
          {hours}h {minutes}m remaining
        </span>
      </div>

      {/* Buttons */}
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={onDetails}
          className="px-4 py-2 rounded-lg border border-primary/50 text-primary hover:bg-primary/10 transition text-sm font-medium"
        >
          Details
        </button>
        <button
          onClick={onBid}
          className="px-4 py-2 rounded-lg bg-primary/20 text-primary hover:bg-primary/30 transition text-sm font-medium flex items-center justify-center gap-2"
        >
          <Gavel size={16} />
          Bid
        </button>
      </div>
    </div>
  );
};

export default AuctionCard;
