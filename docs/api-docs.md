# API Documentation - GridChain

## Base URL
```
Development: http://localhost:5000/api
Production: https://api.gridchain.io/api
```

## Authentication
All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

## Response Format
Success:
```json
{
  "data": {},
  "message": "Success",
  "status": 200
}
```

Error:
```json
{
  "error": "Error message",
  "status": 400
}
```

## Endpoints

### Authentication

#### Register User
**POST** `/auth/register`

Request:
```json
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "securepass123",
  "systemType": "solar",
  "systemCapacity": 10
}
```

Response:
```json
{
  "token": "eyJhbGc...",
  "user": {
    "id": "userId",
    "username": "john_doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

#### Login
**POST** `/auth/login`

Request:
```json
{
  "email": "john@example.com",
  "password": "securepass123"
}
```

#### Get Current User
**GET** `/auth/me`
Protected: Yes

Response:
```json
{
  "id": "userId",
  "username": "john_doe",
  "email": "john@example.com",
  "walletAddress": "0x123...",
  "stats": {
    "totalEnergyGenerated": 1250,
    "totalEnergySold": 800,
    "totalRevenue": 120.50
  }
}
```

#### Connect Wallet
**POST** `/auth/wallet/connect`
Protected: Yes

Request:
```json
{
  "walletAddress": "0x1234567890abcdef"
}
```

### Energy Management

#### Get Energy Dashboard
**GET** `/energy/dashboard`
Protected: Yes

Response:
```json
{
  "energy": {
    "generated": 25.5,
    "consumed": 10.2,
    "available": 15.3,
    "stored": 8.5,
    "status": "generating"
  },
  "battery": {
    "currentCharge": 8.5,
    "totalCapacity": 10,
    "chargePercentage": 85,
    "status": "idle"
  },
  "stats": {
    "totalEnergyGenerated": 1250,
    "totalEnergySold": 800
  }
}
```

#### Get Energy History
**GET** `/energy/history?days=7`
Protected: Yes

Response:
```json
{
  "days": 7,
  "data": [
    {
      "timestamp": "2024-06-01T10:00:00Z",
      "generated": 25.5,
      "consumed": 10.2,
      "available": 15.3,
      "stored": 8.5
    }
  ]
}
```

#### Get Battery Status
**GET** `/energy/battery`
Protected: Yes

#### Charge Battery
**POST** `/energy/battery/charge`
Protected: No

Request:
```json
{
  "userId": "userId",
  "energyAmount": 2.5
}
```

### Auctions

#### Create Auction
**POST** `/auction/create`
Protected: Yes

Request:
```json
{
  "energyAmount": 50,
  "startPrice": 0.12,
  "duration": 3600,
  "description": "High-quality solar energy",
  "quality": "premium",
  "location": "New York, NY"
}
```

Response:
```json
{
  "message": "Auction created successfully",
  "auction": {
    "_id": "auctionId",
    "sellerId": "userId",
    "energyAmount": 50,
    "startPrice": 0.12,
    "currentPrice": 0.12,
    "endTime": "2024-06-02T10:00:00Z",
    "status": "active"
  }
}
```

#### Get Active Auctions
**GET** `/auction/active`
Protected: No

Response:
```json
[
  {
    "_id": "auctionId",
    "energyAmount": 50,
    "currentPrice": 0.15,
    "bids": 5,
    "timeRemaining": 1800,
    "seller": {
      "username": "john_doe",
      "rating": 4.8
    }
  }
]
```

#### Get Auction Details
**GET** `/auction/:auctionId`
Protected: No

#### Place Bid
**POST** `/auction/:auctionId/bid`
Protected: Yes

Request:
```json
{
  "bidAmount": 0.18
}
```

#### Close Auction
**POST** `/auction/:auctionId/close`
Protected: Yes

### Transactions

#### Get User Transactions
**GET** `/transaction?type=sell&status=completed&limit=20`
Protected: Yes

Response:
```json
[
  {
    "_id": "transactionId",
    "from": {
      "id": "sellerId",
      "username": "seller"
    },
    "to": {
      "id": "buyerId",
      "username": "buyer"
    },
    "energyAmount": 50,
    "pricePerUnit": 0.15,
    "totalPrice": 7.50,
    "type": "sell",
    "status": "completed",
    "createdAt": "2024-06-01T10:00:00Z"
  }
]
```

#### Get Transaction Statistics
**GET** `/transaction/stats`
Protected: Yes

Response:
```json
{
  "totalTransactions": 125,
  "totalEnergyTraded": 2500,
  "totalValue": 350.50,
  "averagePrice": 0.14
}
```

## Error Codes

| Code | Message |
|------|---------|
| 400 | Bad Request - Invalid parameters |
| 401 | Unauthorized - Invalid credentials |
| 403 | Forbidden - Insufficient permissions |
| 404 | Not Found - Resource not found |
| 500 | Internal Server Error |

## Rate Limiting

- API calls limited to 1000 requests per hour per IP
- WebSocket connections limited to 100 per user

## Webhooks

Subscribe to events:
```
POST /webhook
{
  "event": "auction.created",
  "url": "https://yoursite.com/webhook"
}
```

Events:
- `auction.created`
- `auction.ended`
- `transaction.completed`
- `bid.placed`
- `energy.updated`
