import { io } from 'socket.io-client';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

let socket = null;

/**
 * Initialize Socket.io connection
 */
export const initSocket = () => {
  if (!socket) {
    socket = io(SOCKET_URL, {
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: 5,
    });

    socket.on('connect', () => {
      console.log('✓ Connected to server');
    });

    socket.on('disconnect', () => {
      console.log('✗ Disconnected from server');
    });

    socket.on('error', (error) => {
      console.error('Socket error:', error);
    });
  }

  return socket;
};

/**
 * Get socket instance
 */
export const getSocket = () => {
  if (!socket) {
    return initSocket();
  }
  return socket;
};

/**
 * Socket events for auctions
 */
export const auctionSocket = {
  joinAuction: (auctionId) => {
    getSocket().emit('join-auction', auctionId);
  },

  leaveAuction: (auctionId) => {
    getSocket().emit('leave-auction', auctionId);
  },

  placeBid: (data) => {
    getSocket().emit('place-bid', data);
  },

  onNewBid: (callback) => {
    getSocket().on('new-bid', callback);
  },

  onAuctionEnded: (callback) => {
    getSocket().on('auction-ended', callback);
  },
};

/**
 * Socket events for energy dashboard
 */
export const dashboardSocket = {
  joinDashboard: (userId) => {
    getSocket().emit('join-dashboard', userId);
  },

  sendUpdate: (data) => {
    getSocket().emit('dashboard-update', data);
  },

  onDashboardUpdate: (callback) => {
    getSocket().on('dashboard-data', callback);
  },
};

/**
 * Socket events for market
 */
export const marketSocket = {
  joinMarket: () => {
    getSocket().emit('join-market');
  },

  sendMarketUpdate: (data) => {
    getSocket().emit('market-update', data);
  },

  onMarketUpdate: (callback) => {
    getSocket().on('market-data', callback);
  },
};

export default getSocket;
