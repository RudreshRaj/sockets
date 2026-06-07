import { Server, Socket } from 'socket.io';
import chatService from '../../services/chatService';
import userService from '../../services/userService';

export default (io: Server, socket: Socket): void => {
  socket.on('chat message', (msg: string) => {
    const name = userService.getUserName(socket.id);
    const message = `${name}: ${msg}`;
    chatService.saveMessage(message);
    io.emit('chat message', message);
  });
};
