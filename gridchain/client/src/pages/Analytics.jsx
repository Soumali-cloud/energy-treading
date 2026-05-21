import React from 'react';
import { TrendingUp, Download } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const Analytics = () => {
  const revenueData = [
    { month: 'Jan', revenue: 100, costs: 40 },
    { month: 'Feb', revenue: 130, costs: 40 },
    { month: 'Mar', revenue: 180, costs: 45 },
    { month: 'Apr', revenue: 220, costs: 50 },
    { month: 'May', revenue: 280, costs: 55 },
    { month: 'Jun', revenue: 350, costs: 60 },
  ];

  const energyData = [
    { week: 'W1', sold: 50, bought: 20 },
    { week: 'W2', sold: 65, bought: 25 },
    { week: 'W3', sold: 55, bought: 30 },
    { week: 'W4', sold: 80, bought: 40 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-dark to-darker p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold mb-2">Analytics</h1>
            <p className="text-text-secondary">Track your energy trading performance</p>
          </div>
          <button className="hidden md:flex items-center gap-2 px-4 py-2 rounded-lg border border-primary/50 text-primary hover:bg-primary/10 transition">
            <Download size={18} />
            Export
          </button>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="glass p-6 rounded-lg border border-primary/20">
            <p className="text-text-secondary text-sm mb-2">Total Revenue</p>
            <p className="text-3xl font-bold text-primary">$1,260</p>
            <p className="text-xs text-accent mt-1">+12% this month</p>
          </div>
          <div className="glass p-6 rounded-lg border border-primary/20">
            <p className="text-text-secondary text-sm mb-2">Energy Sold</p>
            <p className="text-3xl font-bold">450</p>
            <p className="text-xs text-text-secondary mt-1">kWh</p>
          </div>
          <div className="glass p-6 rounded-lg border border-primary/20">
            <p className="text-text-secondary text-sm mb-2">Energy Bought</p>
            <p className="text-3xl font-bold">115</p>
            <p className="text-xs text-text-secondary mt-1">kWh</p>
          </div>
          <div className="glass p-6 rounded-lg border border-primary/20">
            <p className="text-text-secondary text-sm mb-2">Profit Margin</p>
            <p className="text-3xl font-bold text-accent">32%</p>
            <p className="text-xs text-accent mt-1">+5% improvement</p>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Revenue Chart */}
          <div className="glass p-6 rounded-lg border border-primary/20">
            <h3 className="text-lg font-bold mb-4">Revenue Trend</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,212,255,0.1)" />
                <XAxis dataKey="month" stroke="#a0a0a0" />
                <YAxis stroke="#a0a0a0" />
                <Tooltip
                  contentStyle={{
                    background: 'rgba(5, 7, 26, 0.8)',
                    border: '1px solid rgba(0, 212, 255, 0.2)',
                  }}
                />
                <Legend />
                <Bar dataKey="revenue" fill="#00D4FF" name="Revenue" />
                <Bar dataKey="costs" fill="#FF4444" name="Costs" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Energy Chart */}
          <div className="glass p-6 rounded-lg border border-primary/20">
            <h3 className="text-lg font-bold mb-4">Energy Trade Volume</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={energyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,212,255,0.1)" />
                <XAxis dataKey="week" stroke="#a0a0a0" />
                <YAxis stroke="#a0a0a0" />
                <Tooltip
                  contentStyle={{
                    background: 'rgba(5, 7, 26, 0.8)',
                    border: '1px solid rgba(0, 212, 255, 0.2)',
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="sold"
                  stroke="#00FFA3"
                  strokeWidth={2}
                  name="Sold"
                />
                <Line
                  type="monotone"
                  dataKey="bought"
                  stroke="#6A00FF"
                  strokeWidth={2}
                  name="Bought"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="glass p-6 rounded-lg border border-primary/20">
          <h3 className="text-lg font-bold mb-4">Recent Transactions</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-primary/20">
                  <th className="text-left py-3 text-text-secondary font-medium">Date</th>
                  <th className="text-left py-3 text-text-secondary font-medium">Type</th>
                  <th className="text-left py-3 text-text-secondary font-medium">Amount</th>
                  <th className="text-left py-3 text-text-secondary font-medium">Price</th>
                  <th className="text-left py-3 text-text-secondary font-medium">Total</th>
                  <th className="text-left py-3 text-text-secondary font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-primary/10 hover:bg-primary/5">
                  <td className="py-3">2024-06-01</td>
                  <td className="py-3 text-accent">Sold</td>
                  <td className="py-3">50 kWh</td>
                  <td className="py-3">$0.12</td>
                  <td className="py-3 font-bold">$6.00</td>
                  <td className="py-3 text-accent">✓ Completed</td>
                </tr>
                <tr className="border-b border-primary/10 hover:bg-primary/5">
                  <td className="py-3">2024-06-02</td>
                  <td className="py-3 text-primary">Bought</td>
                  <td className="py-3">25 kWh</td>
                  <td className="py-3">$0.10</td>
                  <td className="py-3 font-bold">$2.50</td>
                  <td className="py-3 text-accent">✓ Completed</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
