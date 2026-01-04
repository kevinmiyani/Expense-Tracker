const { Server } = require('socket.io');
let io;

function initializeSocket(server) {
  io = new Server(server, {
    cors: {
      origin: '*',
    }
  });

  io.on('connection', (socket) => {
    const userId = socket?.handshake?.auth?.userId;
    console.log(`User connected: ${socket.id}, UserId: ${userId}`);

    // Join Socket
    if (typeof userId !== 'undefined') socket.join(userId);

    socket.on("join-transaction-room", async (id) => {
      await socket.leave(id);
      await socket.join(id);
    });

    socket.on("leave-transaction-room", async (id) => {
      await socket.leave(id);
    });

    socket.on('disconnect', () => {
      // Leave Socket
      if (typeof userId !== 'undefined') socket.leave(userId);
      console.log(`User disconnected: ${socket.id}, UserId: ${userId}`);
    });
  });
  return io;

}

module.exports = initializeSocket;
