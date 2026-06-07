const userService = require('../../services/userService');

module.exports = (io, socket) => {
  socket.on('set username', (name)=>{
    const users = userService.updateUserName(socket.id, name);
    io.emit('active users', users);
  })

  socket.on('disconnect', () => {
    console.log('user disconnected', sockets.id);
    const users = userService.removeUser(socket.id);
    io.emit
  })
}