import React from 'react';
import { Zap, TrendingUp, TrendingDown } from 'lucide-react';

const EnergyCard = ({ label, value, unit = 'kWh', trend, icon: Icon = Zap }) => {
  const trendColor = trend > 0 ? 'text-accent' : 'text-red-400';
  const trendIcon = trend > 0 ? TrendingUp : TrendingDown;

  return (
    <div className="glass p-6 rounded-lg border border-primary/20 hover:border-primary/50 transition">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-text-secondary text-sm mb-2">{label}</p>
          <h3 className="text-3xl font-bold">
            {typeof value === 'number' ? value.toFixed(2) : value}
          </h3>
          <p className="text-text-secondary text-xs mt-1">{unit}</p>
        </div>
        <div className="p-3 bg-primary/20 rounded-lg">
          <Icon size={24} className="text-primary" />
        </div>
      </div>

      {trend !== undefined && (
        <div className={`flex items-center gap-1 mt-4 text-sm ${trendColor}`}>
          {React.createElement(trendIcon, { size: 16 })}
          <span>{Math.abs(trend)}% vs last hour</span>
        </div>
      )}
    </div>
  );
};

export default EnergyCard;
