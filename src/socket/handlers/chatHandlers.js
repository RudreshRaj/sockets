const chatService = require('../../services/chatService');
const userService = require('../../services/userService');

module.exports = (io, socket) => {
    socket.on('chat message', (msg) => {
        const name = userService.getUserName(socket.id);
        const message = `${name}: ${msg}`;
        chatService.saveMessage(message);
        io.emit('chat message', message);
    })
}