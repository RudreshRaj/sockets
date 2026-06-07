const {readChat , addChat} = require('../../fs_service')

class chatService {
    getChats() {
        return readChat();
    }

    saveMessage(message){
        addChat(message);
        return message;
    }
}

module.exports = new chatService();