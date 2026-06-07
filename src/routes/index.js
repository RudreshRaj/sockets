const express = require("express");
const path = require("path");
const logger = require('../utils/logger')

function setupRoutes(app) {
  app.use(logger);
  app.use(express.static(path.join(__dirname, "../../interface")));

  app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "../../interface/index.html"));
  });

  app.get("/health", (req, res) => {
    res.json({ status: 'ok' });
  });
}

module.exports = setupRoutes;
