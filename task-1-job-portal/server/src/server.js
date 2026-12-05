require('dotenv').config();
const app = require('./app');
const { connectDB } = require('./config/db');
const { seedDatabase } = require('./seed/seedData');

const PORT = process.env.PORT || 5001;

async function start() {
  try {
    const { usingMemory } = await connectDB();
    if (usingMemory) {
      const summary = await seedDatabase({ reset: false });
      console.log(`Seeded in-memory DB with ${summary.jobsCount} sample jobs.`);
    }

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
}

start();
