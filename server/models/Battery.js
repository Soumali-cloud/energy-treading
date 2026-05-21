const mongoose = require('mongoose');

/**
 * Battery Storage Model for GridChain Platform
 * Manages battery storage simulation and capacity tracking
 */
const batterySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    totalCapacity: {
      // kWh - Total battery capacity
      type: Number,
      required: true,
      default: 10,
    },
    currentCharge: {
      // kWh - Current stored energy
      type: Number,
      default: 0,
    },
    chargePercentage: {
      // 0-100%
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ['charging', 'discharging', 'idle', 'maintenance'],
      default: 'idle',
    },
    chargeRate: {
      // kW - Charging rate
      type: Number,
      default: 2,
    },
    dischargeRate: {
      // kW - Discharging rate
      type: Number,
      default: 2,
    },
    efficiency: {
      // Round-trip efficiency percentage
      type: Number,
      default: 92,
    },
    health: {
      // Battery health percentage
      type: Number,
      default: 100,
    },
    cycleCount: {
      // Number of charge cycles
      type: Number,
      default: 0,
    },
    lastChargeTime: Date,
    lastDischargeTime: Date,
    installationDate: {
      type: Date,
      default: Date.now,
    },
    chargingHistory: [
      {
        timestamp: Date,
        energyAdded: Number,
        duration: Number, // minutes
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Battery', batterySchema);
