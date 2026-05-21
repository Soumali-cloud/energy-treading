const express = require('express');
const { authMiddleware } = require('../middleware/authMiddleware');
const {
  getEnergyDashboard,
  updateEnergyGeneration,
  getEnergyHistory,
  getBatteryStatus,
  chargeBattery,
  dischargeBattery,
} = require('../controllers/energyController');

const router = express.Router();

/**
 * Energy Routes
 */

// GET /energy/dashboard - Get energy dashboard data
router.get('/dashboard', authMiddleware, getEnergyDashboard);

// POST /energy/update - Update energy generation (called by smart meter)
router.post('/update', updateEnergyGeneration);

// GET /energy/history - Get energy history
router.get('/history', authMiddleware, getEnergyHistory);

// GET /energy/battery - Get battery status
router.get('/battery', authMiddleware, getBatteryStatus);

// POST /energy/battery/charge - Charge battery
router.post('/battery/charge', chargeBattery);

// POST /energy/battery/discharge - Discharge battery
router.post('/battery/discharge', dischargeBattery);

module.exports = router;
