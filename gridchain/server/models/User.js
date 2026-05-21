const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

/**
 * User Model for GridChain Platform
 * Stores user information, wallet details, and authentication data
 */
const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: [true, 'Username is required'],
      unique: true,
      trim: true,
      minlength: [3, 'Username must be at least 3 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please provide valid email'],
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [6, 'Password must be at least 6 characters'],
      select: false, // Don't return password by default
    },
    walletAddress: {
      type: String,
      unique: true,
      sparse: true,
      lowercase: true,
    },
    walletBalance: {
      type: Number,
      default: 0,
    },
    role: {
      type: String,
      enum: ['user', 'admin'],
      default: 'user',
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    profileImage: {
      type: String,
      default: null,
    },
    location: {
      type: String,
      default: null,
    },
    systemCapacity: {
      // kW
      type: Number,
      default: 0,
    },
    systemType: {
      type: String,
      enum: ['solar', 'wind', 'hybrid', 'other'],
      default: 'solar',
    },
    stats: {
      totalEnergyGenerated: {
        type: Number,
        default: 0,
      },
      totalEnergySold: {
        type: Number,
        default: 0,
      },
      totalEnergyBought: {
        type: Number,
        default: 0,
      },
      totalRevenue: {
        type: Number,
        default: 0,
      },
      auctionsCreated: {
        type: Number,
        default: 0,
      },
      auctionsWon: {
        type: Number,
        default: 0,
      },
    },
    preferences: {
      notifications: {
        type: Boolean,
        default: true,
      },
      emailAlerts: {
        type: Boolean,
        default: true,
      },
    },
  },
  { timestamps: true }
);

// Hash password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();

  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Method to compare passwords
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
