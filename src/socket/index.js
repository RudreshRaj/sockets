const { Server } = require("socket.io");
const chatHandler = require("./handlers/chatHandlers");
const userHandler = require("./handlers/userHandlers");
const chatService = require("../services/chatService");
const userService = require("../services/userService");

function initializeSocket(server) {
  const io = new Server(server);

  io.on("connection", (socket) => {
    console.log("a user connected", socket.id);

    // Add new user
    userService.addUser(socket.id);

    // Send initial data
    const chats = chatService.getChats();
    const users = userService.getUsers();

    io.emit("ongoing chats", chats);
    io.emit("active users", users);

    // Register event handlers
    chatHandler(io, socket);
    userHandler(io, socket);
  });

  return io;
}

module.exports = initializeSocket;
