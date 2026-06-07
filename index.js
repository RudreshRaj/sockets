const express = require("express");
const app = express();
const http = require("http");
const server = http.createServer(app);

const { Server } = require("socket.io");
const io = new Server(server);
const path = require("path");
const { clean, readUsers, readChats, addChat, saveUsers, getUserName, setUserName } = require('./fs_service');
clean();

// Serve static files from the 'interface' directory
app.use(express.static(path.join(__dirname, "interface")));

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/interface/index.html");
});

io.on("connection", (socket) => {
  console.log("a user connected", socket.id);

  const chats = readChats();
  const users = readUsers();
  if (!users.some((user) => user.id === socket.id)) {
    users.push({ id: socket.id, name: 'anonymous' });
    saveUsers(users);
  }

  io.emit("ongoing chats", chats);

  const newusers = readUsers();
  io.emit("active users", newusers);


  socket.on("set username", (name) => {
    setUserName(name, socket.id);
    const newusers = readUsers();
    io.emit("active users", newusers);
  })

  socket.on("chat message", (msg) => {
    // io.emit('chat message', msg);

    if (socket.currentRoom) {
      // Send message ONLY to the current room
      io.to(socket.currentRoom).emit(
        "chat message",
        `${socket.currentRoom}: ${msg}`
      );
    } else {
      // Fallback: Send to everyone if no room is joined
      const name = getUserName(socket.id);
      const message = `${name}: ${msg}`;
      addChat(message)
      io.emit("chat message", message);
    }
  });

  socket.on("disconnect", () => {
    console.log("user disconnected", socket.id);
    let currentUsers = readUsers();
    // Filter out the user who just disconnected
    currentUsers = currentUsers.filter((user) => user.id !== socket.id);
    saveUsers(currentUsers);
    io.emit("active users", currentUsers);
  });
});

server.listen(3000, () => {
  console.log("listening on *:3000");
});
