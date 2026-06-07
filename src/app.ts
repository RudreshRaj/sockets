import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import setupRoutes from './routes';
import initializeSocket from './socket';
import { clean } from '../fs_service';

interface AppInstance {
  app: express.Application;
  server: http.Server;
  io: Server;
}

function createApp(): AppInstance {
  const app = express();
  const server = http.createServer(app);

  clean();
  setupRoutes(app);

  const io = initializeSocket(server);

  return { app, server, io };
}

export default createApp;
