import React from 'react';
import { Zap, Battery, TrendingUp, BarChart3 } from 'lucide-react';
import { energyAPI } from '../services/api';
import { dashboardSocket } from '../services/socket';
import EnergyCard from '../components/EnergyCard';
import BatteryStatus from '../components/BatteryStatus';
import EnergyGraph from '../components/EnergyGraph';
import Loader from '../components/Loader';
import { useAuth } from '../hooks/useAuth';

const Dashboard = () => {
  const [energyData, setEnergyData] = React.useState(null);
  const [batteryData, setBatteryData] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);
  const { user } = useAuth();

  const mockChartData = [
    { time: '00:00', value: 2.5 },
    { time: '04:00', value: 1.2 },
    { time: '08:00', value: 4.8 },
    { time: '12:00', value: 8.5 },
    { time: '16:00', value: 7.2 },
    { time: '20:00', value: 3.1 },
    { time: '24:00', value: 0.5 },
  ];

  React.useEffect(() => {
    fetchDashboardData();

    // Subscribe to real-time updates
    if (user?.id) {
      dashboardSocket.joinDashboard(user.id);
      dashboardSocket.onDashboardUpdate((data) => {
        setEnergyData(data.energy);
        setBatteryData(data.battery);
      });
    }
  }, [user?.id]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const response = await energyAPI.getEnergyDashboard();
      setEnergyData(response.data.energy);
      setBatteryData(response.data.battery);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader message="Loading dashboard..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-dark to-darker p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold mb-2">Energy Dashboard</h1>
          <p className="text-text-secondary">Welcome back, {user?.username}!</p>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 p-4 bg-red-500/20 border border-red-500/50 rounded-lg">
            <p className="text-red-400">{error}</p>
          </div>
        )}

        {/* Energy Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <EnergyCard
            label="Energy Generated"
            value={energyData?.generated || 0}
            unit="kWh"
            icon={Zap}
            trend={5.2}
          />
          <EnergyCard
            label="Energy Consumed"
            value={energyData?.consumed || 0}
            unit="kWh"
            icon={TrendingUp}
            trend={-2.1}
          />
          <EnergyCard
            label="Available for Sale"
            value={energyData?.available || 0}
            unit="kWh"
            icon={Zap}
            trend={3.5}
          />
          <EnergyCard
            label="Stored in Battery"
            value={energyData?.stored || 0}
            unit="kWh"
            icon={Battery}
            trend={1.2}
          />
        </div>

        {/* Battery and Graph */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {batteryData && (
            <div className="lg:col-span-1">
              <BatteryStatus
                current={batteryData.currentCharge}
                total={batteryData.totalCapacity}
                percentage={batteryData.chargePercentage}
                status={batteryData.status}
              />
            </div>
          )}

          <div className="lg:col-span-2">
            <EnergyGraph
              data={mockChartData}
              title="Energy Generation Trend"
              height={300}
            />
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="glass p-6 rounded-lg border border-primary/20">
            <p className="text-text-secondary text-sm mb-2">Total Generated</p>
            <p className="text-2xl font-bold">{(energyData?.generated * 30).toFixed(1)}</p>
            <p className="text-xs text-text-secondary mt-1">This month</p>
          </div>

          <div className="glass p-6 rounded-lg border border-primary/20">
            <p className="text-text-secondary text-sm mb-2">Total Revenue</p>
            <p className="text-2xl font-bold text-accent">$245.50</p>
            <p className="text-xs text-text-secondary mt-1">From sales</p>
          </div>

          <div className="glass p-6 rounded-lg border border-primary/20">
            <p className="text-text-secondary text-sm mb-2">CO₂ Offset</p>
            <p className="text-2xl font-bold text-accent">2.4T</p>
            <p className="text-xs text-text-secondary mt-1">This month</p>
          </div>

          <div className="glass p-6 rounded-lg border border-primary/20">
            <p className="text-text-secondary text-sm mb-2">Efficiency</p>
            <p className="text-2xl font-bold">94.2%</p>
            <p className="text-xs text-text-secondary mt-1">System health</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
