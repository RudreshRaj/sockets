import { Server as HttpServer } from 'http';
import { Server } from 'socket.io';
import chatHandler from './handlers/chatHandlers';
import userHandler from './handlers/userHandlers';
import chatService from '../services/chatService';
import userService from '../services/userService';

function initializeSocket(server: HttpServer): Server {
  const io = new Server(server);

  io.on('connection', (socket) => {
    console.log('a user connected', socket.id);

    userService.addUser(socket.id);

    const chats = chatService.getChats();
    const users = userService.getUsers();

    io.emit('ongoing chats', chats);
    io.emit('active users', users);

    chatHandler(io, socket);
    userHandler(io, socket);
  });

  return io;
}

export default initializeSocket;
