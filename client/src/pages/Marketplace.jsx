import React from 'react';
import { ShoppingCart, TrendingUp } from 'lucide-react';

const Marketplace = () => {
  const [energyListings] = React.useState([
    {
      id: 1,
      seller: 'Solar Farm #1',
      amount: 50,
      price: 0.12,
      rating: 4.8,
    },
    {
      id: 2,
      seller: 'Wind Power Co',
      amount: 100,
      price: 0.10,
      rating: 4.5,
    },
    {
      id: 3,
      seller: 'Green Energy',
      amount: 25,
      price: 0.14,
      rating: 4.9,
    },
  ]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-dark to-darker p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold mb-2">Energy Marketplace</h1>
          <p className="text-text-secondary">Buy energy from verified sellers</p>
        </div>

        {/* Filters */}
        <div className="mt-8 mb-8 flex flex-wrap gap-2">
          <button className="px-4 py-2 rounded-lg bg-primary/20 text-primary border border-primary/50 font-medium">
            All
          </button>
          <button className="px-4 py-2 rounded-lg text-text-secondary hover:bg-primary/10 border border-primary/20 font-medium transition">
            Lowest Price
          </button>
          <button className="px-4 py-2 rounded-lg text-text-secondary hover:bg-primary/10 border border-primary/20 font-medium transition">
            Highest Rated
          </button>
          <button className="px-4 py-2 rounded-lg text-text-secondary hover:bg-primary/10 border border-primary/20 font-medium transition">
            Most Available
          </button>
        </div>

        {/* Listings */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {energyListings.map((listing) => (
            <div
              key={listing.id}
              className="glass p-6 rounded-lg border border-primary/20 hover:border-primary/50 transition"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold">{listing.seller}</h3>
                  <p className="text-text-secondary text-sm">⭐ {listing.rating}</p>
                </div>
                <div className="px-3 py-1 bg-accent/20 text-accent text-xs rounded-full font-medium">
                  Available
                </div>
              </div>

              <div className="mb-4">
                <p className="text-text-secondary text-sm mb-1">Energy Available</p>
                <p className="text-2xl font-bold">{listing.amount} kWh</p>
              </div>

              <div className="mb-6">
                <p className="text-text-secondary text-sm mb-1">Price Per Unit</p>
                <p className="text-2xl font-bold text-primary">${listing.price}/kWh</p>
                <p className="text-xs text-text-secondary mt-1">
                  Total: ${(listing.amount * listing.price).toFixed(2)}
                </p>
              </div>

              <button className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-primary/20 text-primary hover:bg-primary/30 transition font-medium">
                <ShoppingCart size={18} />
                Buy Energy
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Marketplace;
