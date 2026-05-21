import React from 'react';
import { Zap } from 'lucide-react';

const BatteryStatus = ({ current, total, percentage, status }) => {
  const getStatusColor = () => {
    if (percentage >= 75) return 'bg-accent';
    if (percentage >= 50) return 'bg-primary';
    if (percentage >= 25) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getStatusLabel = () => {
    if (status === 'charging') return 'Charging';
    if (status === 'discharging') return 'Discharging';
    return 'Idle';
  };

  return (
    <div className="glass p-6 rounded-lg border border-primary/20">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold flex items-center gap-2">
          <Zap size={20} className="text-primary" />
          Battery Storage
        </h3>
        <span className="text-sm text-text-secondary">{getStatusLabel()}</span>
      </div>

      {/* Battery Visual */}
      <div className="mb-4">
        <div className="h-4 bg-dark rounded-full overflow-hidden border border-primary/20">
          <div
            className={`h-full ${getStatusColor()} transition-all duration-500`}
            style={{ width: `${percentage}%` }}
          />
        </div>
        <div className="flex justify-between mt-2 text-xs text-text-secondary">
          <span>0 kWh</span>
          <span>{percentage.toFixed(1)}%</span>
          <span>{total} kWh</span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="p-2 bg-primary/10 rounded-lg">
          <p className="text-xs text-text-secondary mb-1">Current</p>
          <p className="font-bold text-primary">{current.toFixed(1)}</p>
        </div>
        <div className="p-2 bg-primary/10 rounded-lg">
          <p className="text-xs text-text-secondary mb-1">Capacity</p>
          <p className="font-bold text-primary">{total}</p>
        </div>
        <div className="p-2 bg-primary/10 rounded-lg">
          <p className="text-xs text-text-secondary mb-1">Free</p>
          <p className="font-bold text-accent">{(total - current).toFixed(1)}</p>
        </div>
      </div>
    </div>
  );
};

export default BatteryStatus;
