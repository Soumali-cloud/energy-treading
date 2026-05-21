const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const dotenv = require('dotenv');

const connectDB = require('./config/db');
const { initBlockchain } = require('./config/blockchain');
const errorMiddleware = require('./middleware/errorMiddleware');

// Routes
const authRoutes = require('./routes/authRoutes');
const energyRoutes = require('./routes/energyRoutes');
const auctionRoutes = require('./routes/auctionRoutes');
const transactionRoutes = require('./routes/transactionRoutes');

// Services
const AuctionEngine = require('./services/auctionEngine');
const SmartMeterService = require('./services/smartMeterService');
const socketHandler = require('./sockets/socketHandler');

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
    methods: ['GET', 'POST'],
  },
});

/**
 * Middleware
 */
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/**
 * Routes
 */
app.use('/api/auth', authRoutes);
app.use('/api/energy', energyRoutes);
app.use('/api/auction', auctionRoutes);
app.use('/api/transaction', transactionRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running', timestamp: new Date() });
});

/**
 * Error Middleware
 */
app.use(errorMiddleware);

/**
 * Initialize Server
 */
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    // Connect to MongoDB
    await connectDB();
    console.log('✓ Connected to MongoDB');

    // Initialize Blockchain
    const blockchain = await initBlockchain();
    if (blockchain) {
      console.log('✓ Blockchain initialized');
    }

    // Initialize Services
    AuctionEngine.initializeAuctionEngine();
    console.log('✓ Auction Engine started');

    SmartMeterService.startSmartMeterSimulation();
    console.log('✓ Smart Meter Service started');

    // Socket.io Handler
    socketHandler(io);

    // Start Server
    server.listen(PORT, () => {
      console.log(`✓ GridChain Server running on port ${PORT}`);
      console.log(`✓ WebSocket server active`);
    });
  } catch (error) {
    console.error('✗ Server startup error:', error);
    process.exit(1);
  }
};

// Handle graceful shutdown
process.on('SIGINT', () => {
  console.log('\n✓ Shutting down gracefully...');
  server.close(() => {
    console.log('✓ Server closed');
    process.exit(0);
  });
});

startServer();

module.exports = { app, server, io };
