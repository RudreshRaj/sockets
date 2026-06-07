import { readUsers, saveUsers, User } from '../../fs_service';

class UserService {
  addUser(socketId: string, name: string = 'anonymous'): User[] {
    const users = readUsers();
    if (!users.some((user) => user.id === socketId)) {
      users.push({ id: socketId, name });
      saveUsers(users);
    }
    return users;
  }

  removeUser(socketId: string): User[] {
    let users = readUsers();
    users = users.filter((user) => user.id !== socketId);
    saveUsers(users);
    return users;
  }

  updateUserName(socketId: string, name: string): User[] {
    const users = readUsers();
    const user = users.find((u) => u.id === socketId);
    if (user) {
      user.name = name;
      saveUsers(users);
    }
    return users;
  }

  getUsers(): User[] {
    return readUsers();
  }

  getUserName(socketId: string): string {
    const users = readUsers();
    const user = users.find((u) => u.id === socketId);
    return user ? user.name : 'anonymous';
  }
}

export default new UserService();
