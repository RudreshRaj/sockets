const express = require('express');
const http = require('http');
const setupRoutes = require('./routes')
const initializeSocket = require('./socket')
const {clean} = require('../fs_service')


function createApp() {
    const app = express();
    const server = http.createServer(app);

    clean();
    
    setupRoutes(app);

    const io = initializeSocket(server);

    return {app, server, io}
}

module.exports = createApp;