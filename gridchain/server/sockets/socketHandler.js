/**
 * Socket.io Handler for GridChain
 * Real-time updates for auctions, bidding, and energy data
 */

module.exports = (io) => {
  io.on('connection', (socket) => {
    console.log(`✓ User connected: ${socket.id}`);

    // Join auction room
    socket.on('join-auction', (auctionId) => {
      socket.join(`auction-${auctionId}`);
      console.log(`User ${socket.id} joined auction ${auctionId}`);
    });

    // Leave auction room
    socket.on('leave-auction', (auctionId) => {
      socket.leave(`auction-${auctionId}`);
    });

    // Broadcast new bid
    socket.on('place-bid', (data) => {
      const { auctionId, bid, bidderId, username } = data;
      io.to(`auction-${auctionId}`).emit('new-bid', {
        auctionId,
        bid,
        bidderId,
        username,
        timestamp: new Date(),
      });
    });

    // Broadcast energy update
    socket.on('energy-update', (data) => {
      socket.broadcast.emit('energy-data', {
        userId: data.userId,
        energy: data.energy,
        battery: data.battery,
        timestamp: new Date(),
      });
    });

    // Join energy dashboard room
    socket.on('join-dashboard', (userId) => {
      socket.join(`dashboard-${userId}`);
      console.log(`User joined dashboard: ${userId}`);
    });

    // Broadcast dashboard updates
    socket.on('dashboard-update', (data) => {
      io.to(`dashboard-${data.userId}`).emit('dashboard-data', {
        energy: data.energy,
        battery: data.battery,
        auctions: data.auctions,
        transactions: data.transactions,
        timestamp: new Date(),
      });
    });

    // Broadcast auction closed
    socket.on('auction-closed', (data) => {
      const { auctionId, winner, finalPrice } = data;
      io.emit('auction-ended', {
        auctionId,
        winner,
        finalPrice,
        timestamp: new Date(),
      });
    });

    // Real-time market data
    socket.on('join-market', () => {
      socket.join('market');
    });

    socket.on('market-update', (data) => {
      io.to('market').emit('market-data', {
        averagePrice: data.averagePrice,
        totalVolume: data.totalVolume,
        activeAuctions: data.activeAuctions,
        timestamp: new Date(),
      });
    });

    // Disconnect
    socket.on('disconnect', () => {
      console.log(`✗ User disconnected: ${socket.id}`);
    });

    // Error handling
    socket.on('error', (error) => {
      console.error(`Socket error for ${socket.id}:`, error);
    });
  });
};
