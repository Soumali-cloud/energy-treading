# GridChain Quick Start Guide ⚡

## 5-Minute Setup

### Step 1: Prerequisites
```bash
# Ensure you have:
node --version  # v18+
python --version  # v3.11+
docker --version  # Latest
```

### Step 2: Clone & Setup
```bash
cd gridchain

# Frontend
cd client && npm install && cd ..

# Backend
cd server && npm install && cd ..

# Blockchain
cd blockchain && npm install && cd ..

# AI Engine
cd ai-engine && python -m venv venv && pip install -r requirements.txt && cd ..
```

### Step 3: Environment Files
```bash
# Copy environment templates
cp server/.env.example server/.env
cp client/.env.example client/.env
cp blockchain/.env.example blockchain/.env
cp ai-engine/.env.example ai-engine/.env
```

### Step 4: Start MongoDB
```bash
# Option 1: Local MongoDB
mongod

# Option 2: Docker
docker run -d -p 27017:27017 -e MONGO_INITDB_ROOT_USERNAME=admin -e MONGO_INITDB_ROOT_PASSWORD=password123 mongo:6.0
```

### Step 5: Start Services (In Separate Terminals)

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
# Runs on http://localhost:5000
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
# Runs on http://localhost:3000
```

**Terminal 3 - Blockchain (Optional):**
```bash
cd blockchain
npx hardhat node
# In another terminal: npx hardhat run scripts/deploy.js --network localhost
```

**Terminal 4 - AI Engine:**
```bash
cd ai-engine
source venv/bin/activate  # Windows: venv\Scripts\activate
python api/predict.py
# Runs on http://localhost:5001
```

### Step 6: Access Application
- Open http://localhost:3000 in your browser
- Register a new account
- Connect your MetaMask wallet
- Start trading energy!

## Common Commands

### Backend
```bash
npm run dev      # Start development server
npm test         # Run tests
npm run build    # Build for production
```

### Frontend
```bash
npm run dev      # Start dev server
npm run build    # Build for production
npm run preview  # Preview production build
```

### Blockchain
```bash
npx hardhat compile    # Compile contracts
npx hardhat test       # Run contract tests
npx hardhat deploy     # Deploy to local network
```

### AI Engine
```bash
python api/predict.py  # Start API server
python -m pytest       # Run tests
```

## Docker Compose (All-in-One)

```bash
# Start all services
docker-compose up

# Stop all services
docker-compose down

# View logs
docker-compose logs -f

# Rebuild images
docker-compose up --build
```

## Troubleshooting

### Port Already in Use
```bash
# Find process using port
lsof -i :3000  # macOS/Linux
netstat -ano | findstr :3000  # Windows

# Kill process
kill -9 PID  # macOS/Linux
taskkill /PID PID /F  # Windows
```

### MongoDB Connection Issues
```bash
# Check connection
mongosh "mongodb://admin:password123@localhost:27017/gridchain"

# Reset database
mongo
use gridchain
db.dropDatabase()
```

### Node Modules Issues
```bash
# Clear cache
rm -rf node_modules package-lock.json
npm install
```

## First Time Setup Checklist

- [ ] Install Node.js v18+
- [ ] Install Python 3.11+
- [ ] Install Docker
- [ ] Clone repository
- [ ] Run `npm install` in each service
- [ ] Copy `.env.example` to `.env` files
- [ ] Update environment variables
- [ ] Start MongoDB
- [ ] Start backend server
- [ ] Start frontend
- [ ] Open http://localhost:3000
- [ ] Create test account
- [ ] Connect MetaMask wallet
- [ ] Test auction creation

## Development Workflow

1. **Create Feature Branch**
```bash
git checkout -b feature/new-feature
```

2. **Make Changes**
- Edit code
- Test locally

3. **Commit Changes**
```bash
git add .
git commit -m "Add new feature"
```

4. **Push & Create PR**
```bash
git push origin feature/new-feature
```

## Testing Features

### Test User Registration
```bash
# POST http://localhost:5000/api/auth/register
{
  "username": "testuser",
  "email": "test@example.com",
  "password": "testpass123",
  "systemType": "solar",
  "systemCapacity": 10
}
```

### Test Wallet Connection
```bash
# Use MetaMask with localhost:8545 (Hardhat network)
# Or connect to testnet (Sepolia)
```

### Test Energy Auction
1. Login
2. Go to Auctions
3. Create Auction (requires energy tokens)
4. Place Bid
5. Wait for timer
6. View results

### Test Price Prediction
```bash
# POST http://localhost:5001/api/predict
{
  "demand": 85,
  "supply": 70,
  "weather_temp": 25,
  "time_of_day": 14,
  "day_of_week": 3,
  "season": 2
}
```

## VS Code Extensions (Recommended)

- ES7+ React/Redux/React-Native snippets
- Solidity
- Python
- Docker
- MongoDB for VS Code
- REST Client
- Thunder Client

## Database Schema Inspection

```bash
# View database
mongosh

use gridchain
show collections
db.users.findOne()
db.auctions.find().pretty()
db.transactions.count()
```

## Performance Tips

- Enable CORS caching
- Use Redis for session storage
- Implement database query optimization
- Enable frontend code splitting
- Use lazy loading for images
- Implement pagination for lists

## Next Steps

After setup, explore:
1. Dashboard - View energy metrics
2. Marketplace - Browse listings
3. Auctions - Participate in bidding
4. Analytics - Track performance
5. Wallet - Manage blockchain account
6. Admin Panel - Manage platform (admin only)

## Support & Resources

- [Full Documentation](../README.md)
- [API Documentation](./api-docs.md)
- [Deployment Guide](./deployment.md)
- [GitHub Issues](https://github.com/yourusername/gridchain/issues)
- [Discord Community](https://discord.gg/gridchain)

## Advanced Setup

### Enable Debugging

**Backend:**
```bash
NODE_ENV=development DEBUG=* npm run dev
```

**Frontend:**
```bash
VITE_DEBUG=true npm run dev
```

### Enable Hot Reload

All services have hot reload enabled by default:
- Frontend: Vite HMR
- Backend: Nodemon
- Smart Contracts: Hardhat

### Custom Configuration

Edit `.env` files in each service directory:
- Frontend: `client/.env`
- Backend: `server/.env`
- Blockchain: `blockchain/.env`
- AI: `ai-engine/.env`

---

🎉 Ready to start? Just run `npm run dev` in each terminal!

For more help: support@gridchain.io
