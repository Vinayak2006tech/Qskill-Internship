require('dotenv').config();
const { connectDB, disconnectDB } = require('../config/db');
const { seedDatabase } = require('./seedData');

async function run() {
  try {
    await connectDB();
    const summary = await seedDatabase({ reset: true });
    console.log('Seed complete:', summary);
    console.log('Demo Admin -> admin@kindred.jobs / Password123!');
    console.log('Demo User  -> alex@kindred.jobs / Password123!');
    await disconnectDB();
    process.exit(0);
  } catch (err) {
    console.error('Seed failed:', err);
    process.exit(1);
  }
}

run();
