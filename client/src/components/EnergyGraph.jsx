import React from 'react';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const EnergyGraph = ({ data, title = 'Energy Over Time', height = 300 }) => {
  if (!data || data.length === 0) {
    return (
      <div className="glass p-6 rounded-lg border border-primary/20">
        <h3 className="text-lg font-bold mb-4">{title}</h3>
        <div className="flex items-center justify-center h-64 text-text-secondary">
          No data available
        </div>
      </div>
    );
  }

  return (
    <div className="glass p-6 rounded-lg border border-primary/20">
      <h3 className="text-lg font-bold mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height={height}>
        <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorEnergy" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#00D4FF" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#00D4FF" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,212,255,0.1)" />
          <XAxis dataKey="time" stroke="#a0a0a0" />
          <YAxis stroke="#a0a0a0" />
          <Tooltip
            contentStyle={{
              background: 'rgba(5, 7, 26, 0.8)',
              border: '1px solid rgba(0, 212, 255, 0.2)',
              borderRadius: '8px',
            }}
            labelStyle={{ color: '#00D4FF' }}
          />
          <Area
            type="monotone"
            dataKey="value"
            stroke="#00D4FF"
            fillOpacity={1}
            fill="url(#colorEnergy)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default EnergyGraph;
