import { Server, Socket } from 'socket.io';
import userService from '../../services/userService';

export default (io: Server, socket: Socket): void => {
  socket.on('set username', (name: string) => {
    const users = userService.updateUserName(socket.id, name);
    io.emit('active users', users);
  });

  socket.on('disconnect', () => {
    console.log('user disconnected', socket.id);
    const users = userService.removeUser(socket.id);
    io.emit('active users', users);
  });
};
