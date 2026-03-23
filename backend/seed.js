require('dotenv').config();
const mongoose = require('mongoose');
const Client = require('./models/Client');
const Task = require('./models/Task');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/compliance_tracker';

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB');

    // Clear existing
    await Client.deleteMany({});
    await Task.deleteMany({});

    // Clients
    const clients = await Client.create([
      { company_name: 'Acme Corp', country: 'USA', entity_type: 'LLC' },
      { company_name: 'Global Ventures', country: 'UK', entity_type: 'Corporation' },
      { company_name: 'Stark Industries', country: 'USA', entity_type: 'Inc.' }
    ]);

    // Tasks
    const today = new Date();
    const pastDate = new Date();
    pastDate.setDate(today.getDate() - 5);
    const futureDate = new Date();
    futureDate.setDate(today.getDate() + 5);

    await Task.create([
      { client_id: clients[0]._id, title: 'Annual Tax Return', description: 'File 2025 tax returns.', category: 'Tax', due_date: pastDate, status: 'Pending', priority: 'High' },
      { client_id: clients[0]._id, title: 'Q1 Financial Audit', description: 'Internal audit preparation.', category: 'Audit', due_date: futureDate, status: 'Completed', priority: 'Medium' },
      { client_id: clients[1]._id, title: 'VAT Registration', description: 'Ensure VAT is registered correctly.', category: 'Filing', due_date: today, status: 'Pending', priority: 'High' },
      { client_id: clients[2]._id, title: 'Board Resolution', category: 'Legal', due_date: futureDate, status: 'Pending', priority: 'Low' }
    ]);

    console.log('Database seeded!');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();
