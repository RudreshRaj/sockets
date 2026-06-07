// 1. Import the 'fs' and 'path' modules
const fs = require("fs");
const path = require("path");

const usersFilePath = path.join(__dirname, "db/users.json");
const chatFilePath = path.join(__dirname, "db/chat.json");

const clean = () => {
  fs.writeFileSync(usersFilePath, JSON.stringify([]));
//   fs.writeFileSync(chatFilePath, JSON.stringify([]));
}

const readUsers = () =>  {
  if (!fs.existsSync(usersFilePath)) {
    fs.writeFileSync(usersFilePath, JSON.stringify([]));
  }
  const data = fs.readFileSync(usersFilePath, "utf8");
  return JSON.parse(data || "[]");
}

const readChats = () => {
  if (!fs.existsSync(chatFilePath)) {
    fs.writeFileSync(chatFilePath, JSON.stringify([]));
  }
  const data = fs.readFileSync(chatFilePath, "utf8");
  return JSON.parse(data || "[]");
}


const addChat = (message) => {
  const chats = readChats();
  chats.push(message);
  fs.writeFileSync(chatFilePath, JSON.stringify(chats, null, 2));
}


const saveUsers = (users) => {
  // The 'null, 2' arguments format the JSON nicely with indentation
  fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2));
}

const getUserName = (_id) => {
  // The 'null, 2' arguments format the JSON nicely with indentation
  let currentUsers = readUsers();
  const userIndex = currentUsers.findIndex((user) => user.id === _id);
  return currentUsers[userIndex].name;
}

const setUserName = (name, _id) => {
  let currentUsers = readUsers();
  const userIndex = currentUsers.findIndex((user) => user.id === _id);
  if (userIndex !== -1) {
    currentUsers[userIndex].name = name;
  } else {
    currentUsers.push({ id: _id, name: name });
  }
  saveUsers(currentUsers);
}

module.exports = {
  clean,
  readUsers,
  readChats,
  addChat,
  saveUsers,
  getUserName,
  setUserName
};
