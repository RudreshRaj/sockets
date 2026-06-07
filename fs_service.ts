import fs from 'fs';
import path from 'path';

export interface User {
  id: string;
  name: string;
}

const usersFilePath = path.join(__dirname, 'db/users.json');
const chatFilePath = path.join(__dirname, 'db/chat.json');

export const clean = (): void => {
  fs.writeFileSync(usersFilePath, JSON.stringify([]));
};

export const readUsers = (): User[] => {
  if (!fs.existsSync(usersFilePath)) {
    fs.writeFileSync(usersFilePath, JSON.stringify([]));
  }
  const data = fs.readFileSync(usersFilePath, 'utf8');
  return JSON.parse(data || '[]');
};

export const readChats = (): string[] => {
  if (!fs.existsSync(chatFilePath)) {
    fs.writeFileSync(chatFilePath, JSON.stringify([]));
  }
  const data = fs.readFileSync(chatFilePath, 'utf8');
  return JSON.parse(data || '[]');
};

export const addChat = (message: string): void => {
  const chats = readChats();
  chats.push(message);
  fs.writeFileSync(chatFilePath, JSON.stringify(chats, null, 2));
};

export const saveUsers = (users: User[]): void => {
  fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2));
};

export const getUserName = (_id: string): string => {
  const currentUsers = readUsers();
  const user = currentUsers.find((u) => u.id === _id);
  return user ? user.name : 'anonymous';
};

export const setUserName = (name: string, _id: string): void => {
  const currentUsers = readUsers();
  const userIndex = currentUsers.findIndex((u) => u.id === _id);
  if (userIndex !== -1) {
    currentUsers[userIndex].name = name;
  } else {
    currentUsers.push({ id: _id, name });
  }
  saveUsers(currentUsers);
};
