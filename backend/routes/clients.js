const express = require('express');
const router = express.Router();
const Client = require('../models/Client');

// GET /api/clients
router.get('/', async (req, res) => {
  try {
    const clients = await Client.find().sort({ company_name: 1 });
    res.json(clients);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/clients (for seeding/testing easily)
router.post('/', async (req, res) => {
  try {
    const client = new Client(req.body);
    const savedClient = await client.save();
    res.status(201).json(savedClient);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
