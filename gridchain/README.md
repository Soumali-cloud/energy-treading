# GridChain - Decentralized Energy Trading Platform 🌍⚡

GridChain is a comprehensive blockchain-based decentralized energy trading platform that enables peer-to-peer energy trading using smart contracts, real-time auctions, and AI-powered price predictions.

## 🎯 Project Overview

GridChain revolutionizes the energy market by:
- **Decentralized Trading**: Direct peer-to-peer energy transactions without intermediaries
- **Smart Contracts**: Secure, transparent, and automated energy transactions
- **Real-time Auctions**: Live bidding on available energy units
- **Battery Storage**: Track and manage renewable energy storage
- **AI Price Prediction**: Machine learning-based energy price forecasting
- **Blockchain Ledger**: Immutable transaction history
- **Carbon Tracking**: Monitor environmental impact

## 🏗️ Architecture

### Tech Stack

**Frontend:**
- React 18 with Vite
- Tailwind CSS (Glassmorphism UI)
- Recharts for data visualization
- Socket.io for real-time updates
- Ethers.js for blockchain interaction
- React Router for navigation

**Backend:**
- Node.js with Express.js
- MongoDB for data persistence
- Socket.io for real-time communication
- JWT for authentication
- Ethers.js for blockchain integration

**Blockchain:**
- Solidity smart contracts
- Hardhat development environment
- Ethers.js for contract interaction
- MetaMask wallet integration

**AI Engine:**
- Python Flask API
- scikit-learn for ML models
- Random Forest for price prediction
- TensorFlow for advanced analytics

## 📦 Project Structure

```
gridchain/
├── client/                 # React + Vite Frontend
│   ├── src/
│   │   ├── components/     # Reusable React components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API & blockchain services
│   │   ├── context/        # React context (Auth)
│   │   ├── hooks/          # Custom React hooks
│   │   └── styles/         # Global CSS & Tailwind
│   ├── vite.config.js
│   └── package.json
│
├── server/                 # Express Backend
│   ├── config/             # Configuration files
│   ├── controllers/        # Route handlers
│   ├── models/             # MongoDB schemas
│   ├── routes/             # API routes
│   ├── middleware/         # Auth & error handling
│   ├── services/           # Business logic
│   ├── sockets/            # Socket.io handlers
│   ├── app.js
│   └── package.json
│
├── blockchain/             # Smart Contracts
│   ├── contracts/          # Solidity contracts
│   ├── scripts/            # Deployment scripts
│   ├── test/               # Contract tests
│   ├── hardhat.config.js
│   └── package.json
│
├── ai-engine/              # AI Service
│   ├── model/              # ML models
│   ├── api/                # Flask API
│   ├── dataset/            # Training data
│   └── requirements.txt
│
├── docker-compose.yml      # Docker orchestration
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v18+)
- Python (v3.11+)
- MongoDB (local or Docker)
- Git

### Installation

1. **Clone the repository:**
```bash
git clone https://github.com/yourusername/gridchain.git
cd gridchain
```

2. **Setup Backend:**
```bash
cd server
npm install
cp .env.example .env
# Update .env with your configurations
npm run dev
```

3. **Setup Frontend:**
```bash
cd ../client
npm install
npm run dev
```

4. **Setup Blockchain:**
```bash
cd ../blockchain
npm install
npx hardhat node  # In a separate terminal
npx hardhat run scripts/deploy.js --network localhost
```

5. **Setup AI Engine:**
```bash
cd ../ai-engine
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python api/predict.py
```

## 🐳 Docker Deployment

```bash
# Build and run all services
docker-compose up --build

# Run specific service
docker-compose up mongodb backend frontend ai-engine
```

Services will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- AI Engine: http://localhost:5001
- MongoDB: localhost:27017

## 🔐 Authentication

### User Registration
```bash
POST /api/auth/register
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "securepassword",
  "systemType": "solar",
  "systemCapacity": 10
}
```

### User Login
```bash
POST /api/auth/login
{
  "email": "john@example.com",
  "password": "securepassword"
}
```

### Wallet Connection
```bash
POST /api/auth/wallet/connect
{
  "walletAddress": "0x123456..."
}
```

## ⚡ API Endpoints

### Energy Management
```
GET  /api/energy/dashboard        - Get energy stats
POST /api/energy/update           - Update energy generation
GET  /api/energy/history          - Get energy history
GET  /api/energy/battery          - Get battery status
POST /api/energy/battery/charge   - Charge battery
POST /api/energy/battery/discharge - Discharge battery
```

### Auctions
```
POST /api/auction/create          - Create auction
GET  /api/auction/active          - Get active auctions
GET  /api/auction/:id             - Get auction details
POST /api/auction/:id/bid         - Place bid
POST /api/auction/:id/close       - Close auction
POST /api/auction/:id/cancel      - Cancel auction
```

### Transactions
```
GET  /api/transaction             - Get user transactions
GET  /api/transaction/:id         - Get transaction details
POST /api/transaction/create      - Create transaction
POST /api/transaction/:id/complete - Complete transaction
GET  /api/transaction/stats       - Get statistics
```

## 🤖 AI Engine

### Price Prediction
```bash
POST /api/predict
{
  "demand": 85,
  "supply": 70,
  "weather_temp": 25,
  "time_of_day": 14,
  "day_of_week": 3,
  "season": 2
}
```

### Batch Prediction
```bash
POST /api/predict-batch
{
  "scenarios": [
    {"demand": 85, "supply": 70, ...},
    {"demand": 90, "supply": 65, ...}
  ]
}
```

### Market Insights
```bash
GET /api/market-insights
```

## 📊 Database Schema

### User Model
```javascript
{
  username: String,
  email: String,
  password: String (hashed),
  walletAddress: String,
  role: String,
  stats: {
    totalEnergyGenerated: Number,
    totalEnergySold: Number,
    totalRevenue: Number,
    auctionsCreated: Number
  }
}
```

### Energy Model
```javascript
{
  userId: ObjectId,
  generated: Number,
  consumed: Number,
  available: Number,
  stored: Number,
  status: String,
  historicalData: Array
}
```

### Auction Model
```javascript
{
  sellerId: ObjectId,
  energyAmount: Number,
  startPrice: Number,
  currentPrice: Number,
  endTime: Date,
  status: String,
  bids: Array,
  winner: ObjectId
}
```

## 🔗 Smart Contracts

### EnergyTrading.sol
Main contract handling energy trading, auctions, and transactions.

Key functions:
- `registerUser()` - Register on blockchain
- `createTransaction()` - Create energy trade
- `createAuction()` - Create auction
- `placeBid()` - Place auction bid
- `completeTransaction()` - Finalize trade

### EnergyToken.sol
ERC20-like token for energy representation.

Key functions:
- `mint()` - Create tokens
- `burn()` - Destroy tokens
- `transfer()` - Transfer tokens
- `transferFrom()` - Approve & transfer

## 📱 Frontend Features

### Dashboard
- Real-time energy generation metrics
- Battery storage visualization
- Energy usage charts
- Revenue tracking
- System efficiency metrics

### Marketplace
- Browse available energy listings
- Filter by price, rating, location
- Direct purchase from sellers
- Transaction history

### Auctions
- View active auctions
- Real-time bidding with WebSocket updates
- Auction timer and statistics
- Historical auction data

### Analytics
- Revenue trends
- Energy trading volume
- Market insights
- Performance metrics
- Export data

### Wallet
- MetaMask integration
- Wallet balance tracking
- Transaction history
- Gas fee optimization

## 🔒 Security Features

- JWT authentication with secure tokens
- Password hashing with bcryptjs
- CORS protection
- Input validation
- Rate limiting
- SQL injection prevention
- XSS protection
- CSRF tokens
- Secure wallet integration

## 📈 Performance Optimization

- Response caching with Redis
- Database indexing
- Query optimization
- Frontend code splitting
- Image optimization
- Lazy loading
- Production builds
- CDN integration ready

## 🧪 Testing

### Backend Tests
```bash
cd server
npm test
```

### Blockchain Tests
```bash
cd blockchain
npx hardhat test
```

### Frontend Tests
```bash
cd client
npm test
```

## 📚 API Documentation

Full API documentation available at: `/docs/api-docs.md`

## 🌐 Deployment

### Production Checklist
- [ ] Set production environment variables
- [ ] Enable HTTPS/SSL
- [ ] Configure MongoDB Atlas
- [ ] Deploy smart contracts to testnet/mainnet
- [ ] Setup monitoring and logging
- [ ] Configure backup strategy
- [ ] Setup CI/CD pipeline
- [ ] Configure DNS and CDN
- [ ] Load testing and optimization
- [ ] Security audit

### Vercel (Frontend)
```bash
vercel deploy
```

### Heroku (Backend)
```bash
heroku create gridchain-api
git push heroku main
```

### AWS (Full Stack)
Terraform scripts available in `/docs/terraform/`

## 📊 Dashboard Preview

The dashboard includes:
- Real-time energy generation chart
- Battery charge visualization
- Active auctions feed
- Recent transactions
- Revenue metrics
- System health indicators

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see LICENSE.md for details.

## 👥 Team

- **Full-Stack Developer**: [Your Name]
- **Smart Contract Engineer**: [Your Name]
- **ML Engineer**: [Your Name]

## 🙏 Acknowledgments

- OpenZeppelin for smart contract security
- Recharts for visualization
- Tailwind CSS for styling
- The web3 community

## 📞 Support

For support, email support@gridchain.io or open an issue on GitHub.

## 🗺️ Roadmap

- [ ] Mobile application (React Native)
- [ ] Advanced ML models
- [ ] Energy derivatives market
- [ ] Carbon credit system
- [ ] IoT device integration
- [ ] Multi-chain support
- [ ] Advanced analytics dashboard
- [ ] Predictive maintenance
- [ ] Peer-to-peer lending
- [ ] DAO governance

## 📈 Future Enhancements

### Phase 2
- [ ] Multi-chain support (Polygon, Ethereum, BSC)
- [ ] Advanced reporting
- [ ] Mobile app
- [ ] IoT integration

### Phase 3
- [ ] Energy derivatives
- [ ] Insurance products
- [ ] Carbon credits
- [ ] Yield farming

### Phase 4
- [ ] DAO governance
- [ ] Decentralized oracle
- [ ] Advanced AI models
- [ ] Enterprise features

---

**Built with ❤️ for a sustainable future** ⚡🌍

Last Updated: June 2024
