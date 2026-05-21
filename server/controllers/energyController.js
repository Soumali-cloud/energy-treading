const Energy = require('../models/Energy');
const Battery = require('../models/Battery');
const User = require('../models/User');

/**
 * Energy Controller for GridChain
 * Manages energy generation, consumption, and storage
 */

// Get User Energy Dashboard Data
exports.getEnergyDashboard = async (req, res) => {
  try {
    const userId = req.user.id;

    const energy = await Energy.findOne({ userId });
    const battery = await Battery.findOne({ userId });
    const user = await User.findById(userId);

    if (!energy) {
      return res.status(404).json({ message: 'Energy data not found' });
    }

    res.status(200).json({
      energy: {
        generated: energy.generated,
        consumed: energy.consumed,
        available: energy.available,
        stored: energy.stored,
        status: energy.status,
      },
      battery: battery
        ? {
            currentCharge: battery.currentCharge,
            totalCapacity: battery.totalCapacity,
            chargePercentage: battery.chargePercentage,
            status: battery.status,
          }
        : null,
      stats: user.stats,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch energy data', error: error.message });
  }
};

// Update Energy Generation (Simulated - Called by Smart Meter Service)
exports.updateEnergyGeneration = async (req, res) => {
  try {
    const { userId, generatedAmount, consumedAmount } = req.body;

    let energy = await Energy.findOne({ userId });

    if (!energy) {
      energy = new Energy({
        userId,
        generated: generatedAmount,
        consumed: consumedAmount,
        available: generatedAmount - consumedAmount,
      });
    } else {
      energy.generated += generatedAmount;
      energy.consumed += consumedAmount;
      energy.available = energy.stored + (energy.generated - energy.consumed);

      if (energy.available > energy.batteryCapacity) {
        energy.available = energy.batteryCapacity;
      }
    }

    await energy.save();

    // Update user stats
    await User.findByIdAndUpdate(userId, {
      $inc: { 'stats.totalEnergyGenerated': generatedAmount },
    });

    res.status(200).json({ message: 'Energy data updated', energy });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update energy', error: error.message });
  }
};

// Get Energy History
exports.getEnergyHistory = async (req, res) => {
  try {
    const userId = req.user.id;
    const { days = 7 } = req.query;

    const energy = await Energy.findOne({ userId });

    if (!energy) {
      return res.status(404).json({ message: 'Energy data not found' });
    }

    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(days));

    const history = energy.historicalData.filter((h) => h.timestamp >= startDate);

    res.status(200).json({
      days,
      data: history,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch history', error: error.message });
  }
};

// Get Battery Status
exports.getBatteryStatus = async (req, res) => {
  try {
    const userId = req.user.id;

    let battery = await Battery.findOne({ userId });

    if (!battery) {
      battery = new Battery({
        userId,
        totalCapacity: 10,
        currentCharge: 5,
        chargePercentage: 50,
      });
      await battery.save();
    }

    res.status(200).json(battery);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch battery status', error: error.message });
  }
};

// Charge Battery
exports.chargeBattery = async (req, res) => {
  try {
    const { userId, energyAmount } = req.body;

    let battery = await Battery.findOne({ userId });
    if (!battery) {
      return res.status(404).json({ message: 'Battery not found' });
    }

    const availableSpace = battery.totalCapacity - battery.currentCharge;
    const chargeAmount = Math.min(energyAmount, availableSpace);

    battery.currentCharge += chargeAmount;
    battery.chargePercentage = (battery.currentCharge / battery.totalCapacity) * 100;
    battery.status = 'charging';
    battery.lastChargeTime = new Date();

    battery.chargingHistory.push({
      timestamp: new Date(),
      energyAdded: chargeAmount,
      duration: Math.ceil((chargeAmount / battery.chargeRate) * 60), // minutes
    });

    await battery.save();

    res.status(200).json({
      message: 'Battery charging',
      battery,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to charge battery', error: error.message });
  }
};

// Discharge Battery
exports.dischargeBattery = async (req, res) => {
  try {
    const { userId, energyAmount } = req.body;

    let battery = await Battery.findOne({ userId });
    if (!battery) {
      return res.status(404).json({ message: 'Battery not found' });
    }

    const dischargeAmount = Math.min(energyAmount, battery.currentCharge);

    battery.currentCharge -= dischargeAmount;
    battery.chargePercentage = (battery.currentCharge / battery.totalCapacity) * 100;
    battery.status = 'discharging';
    battery.lastDischargeTime = new Date();
    battery.cycleCount += 1;

    await battery.save();

    res.status(200).json({
      message: 'Battery discharging',
      battery,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to discharge battery', error: error.message });
  }
};
