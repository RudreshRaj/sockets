import { readChats, addChat } from '../../fs_service';

class ChatService {
  getChats(): string[] {
    return readChats();
  }

  saveMessage(message: string): string {
    addChat(message);
    return message;
  }
}

export default new ChatService();
