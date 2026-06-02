const { Server } = require("socket.io");

let io;

const onlineUsers = new Map();

const initializeSocket = (server) => {
  io = new Server(server, {
    cors: {
      origin: "*",
    },
  });

  io.on("connection", (socket) => {
    // console.log("User connected:", socket.id);

    // USER ONLINE

    socket.on("join", (userId) => {
      onlineUsers.set(userId, socket.id);

      io.emit("online-users", Array.from(onlineUsers.keys()));
    });

    // NOTIFICATIONS

    socket.on("join-notification", (userId) => {
      socket.join(userId);

      // console.log(`User joined notification room: ${userId}`);
    });

    // TYPING

    socket.on("typing", ({ receiverId, sender }) => {
      const receiverSocketId = onlineUsers.get(receiverId);

      if (receiverSocketId) {
        io.to(receiverSocketId).emit("typing", sender);
      }
    });

    // STOP TYPING

    socket.on("stop-typing", ({ receiverId }) => {
      const receiverSocketId = onlineUsers.get(receiverId);

      if (receiverSocketId) {
        io.to(receiverSocketId).emit("stop-typing");
      }
    });

    // DISCONNECT

    socket.on("disconnect", () => {
      for (const [userId, socketId] of onlineUsers.entries()) {
        if (socketId === socket.id) {
          onlineUsers.delete(userId);

          break;
        }
      }

      io.emit("online-users", Array.from(onlineUsers.keys()));

      // console.log("User disconnected");
    });
  });
};

module.exports = {
  initializeSocket,
  getIO: () => io,
  onlineUsers,
};