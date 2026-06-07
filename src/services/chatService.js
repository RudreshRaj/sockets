const {readChats , addChat} = require('../../fs_service')

class chatService {
    getChats() {
        return readChats();
    }

    saveMessage(message){
        addChat(message);
        return message;
    }
}

module.exports = new chatService();