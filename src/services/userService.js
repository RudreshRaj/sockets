const {readUsers, saveUsers} = require('../../fs_service');

class UserService {
    addUser(socketId, name = 'anonymus'){
        const users = readUsers();
        if(!users.some((user) => user.id === socketId))
        {
            users.push({id: socketId, name});
            saveUsers(users);
        }
        return users;
    }

    removeUser(socketId){
        let users = readUsers();
        users = users.filter((user) => user.id !== socketId);
        saveUsers(users);
        return users;
    }

    updateUserName(socketId, name){
        const users = readUsers();
        const user = users.find((u) => u.id === socketId);
        if(user){
            user.name = name;
            saveUsers(users);
        }
        return users;
    }

    getUsers(){
        return readUsers();
    }

    getUserName(socketId){
        const users = readUsers();
        const user = users.find((u) => u.id == socketId);
        return user ? user.name : 'anonymous';
    }
}

module.exports = new UserService();