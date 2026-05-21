const Energy = require('../models/Energy');
const Battery = require('../models/Battery');
const User = require('../models/User');

/**
 * Smart Meter Service
 * Simulates smart meter readings and energy generation/consumption
 */

class SmartMeterService {
  /**
   * Start smart meter simulation
   * Generates realistic energy data every 5 minutes
   */
  static startSmartMeterSimulation() {
    console.log('✓ Smart Meter Simulation Started');

    // Update every 5 minutes
    setInterval(() => {
      this.generateEnergyReadings();
    }, 5 * 60 * 1000);

    // Initial reading
    this.generateEnergyReadings();
  }

  /**
   * Generate energy readings for all users
   */
  static async generateEnergyReadings() {
    try {
      const users = await User.find();

      for (const user of users) {
        await this.generateUserReading(user._id);
      }

      console.log(`✓ Generated readings for ${users.length} users`);
    } catch (error) {
      console.error('Error generating readings:', error);
    }
  }

  /**
   * Generate reading for specific user
   */
  static async generateUserReading(userId) {
    try {
      let energy = await Energy.findOne({ userId });

      if (!energy) {
        energy = new Energy({
          userId,
          generated: 0,
          consumed: 0,
          available: 0,
        });
      }

      // Simulate generation (varies by time of day)
      const hour = new Date().getHours();
      const generatedVariance = this.getTimeBasedVariance(hour);
      const generated = Math.random() * 5 * generatedVariance; // 0-5 kWh variance

      // Simulate consumption
      const consumed = Math.random() * 3; // 0-3 kWh

      // Update energy
      energy.generated += generated;
      energy.consumed += consumed;

      // Update battery
      let battery = await Battery.findOne({ userId });
      if (!battery) {
        battery = new Battery({
          userId,
          totalCapacity: 10,
          currentCharge: 5,
        });
      }

      // Calculate available energy
      let available = generated - consumed;

      if (available > 0) {
        // Store in battery if available
        const canStore = Math.min(
          available,
          battery.totalCapacity - battery.currentCharge
        );
        battery.currentCharge += canStore;
        energy.stored = battery.currentCharge;
        available -= canStore;
      } else if (available < 0) {
        // Discharge battery if needed
        const needsEnergy = Math.abs(available);
        const canDischarge = Math.min(needsEnergy, battery.currentCharge);
        battery.currentCharge -= canDischarge;
        energy.stored = battery.currentCharge;
        available = canDischarge - needsEnergy;
      }

      energy.available = available;
      battery.chargePercentage = (battery.currentCharge / battery.totalCapacity) * 100;

      // Add to historical data
      energy.historicalData.push({
        timestamp: new Date(),
        generated,
        consumed,
        available: energy.available,
        stored: energy.stored,
      });

      // Keep last 30 days of data
      if (energy.historicalData.length > 8640) {
        // ~30 days of 5-minute readings
        energy.historicalData.shift();
      }

      await energy.save();
      await battery.save();
    } catch (error) {
      console.error('Error generating user reading:', error);
    }
  }

  /**
   * Get variance based on time of day
   * Peak generation during daylight hours (6 AM - 6 PM)
   */
  static getTimeBasedVariance(hour) {
    if (hour >= 6 && hour <= 18) {
      // Daylight hours
      return 1 + Math.sin((hour - 6) / 12 * Math.PI) * 0.5; // Peak at noon
    }
    return 0.1; // Minimal generation at night
  }

  /**
   * Get simulated meter data for user
   */
  static async getUserMeterData(userId) {
    try {
      const energy = await Energy.findOne({ userId });
      const battery = await Battery.findOne({ userId });

      return {
        energy: energy || {},
        battery: battery || {},
        timestamp: new Date(),
      };
    } catch (error) {
      console.error('Error fetching meter data:', error);
      return null;
    }
  }
}

module.exports = SmartMeterService;
