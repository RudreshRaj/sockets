import express, { Application } from 'express';
import path from 'path';
import logger from '../utils/logger';

function setupRoutes(app: Application): void {
  app.use(logger);
  app.use(express.static(path.join(__dirname, '../../interface')));

  app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../../interface/index.html'));
  });

  app.get('/health', (req, res) => {
    res.json({ status: 'ok' });
  });
}

export default setupRoutes;
