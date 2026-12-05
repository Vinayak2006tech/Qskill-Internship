const mongoose = require('mongoose');

let memoryServer = null;

/**
 * Connects to MongoDB using MONGO_URI, or falls back to an in-memory MongoDB
 * instance when USE_IN_MEMORY_DB=true (useful for local development without
 * a running mongod service).
 */
async function connectDB() {
  const useMemory = process.env.USE_IN_MEMORY_DB === 'true';
  let uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/job_portal';
  let usingMemory = false;

  if (useMemory) {
    const { MongoMemoryServer } = require('mongodb-memory-server');
    memoryServer = await MongoMemoryServer.create();
    uri = memoryServer.getUri();
    usingMemory = true;
  }

  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
    console.log(
      usingMemory
        ? `MongoDB connected (in-memory): ${uri}`
        : `MongoDB connected: ${mongoose.connection.host}`
    );
    return { usingMemory };
  } catch (err) {
    if (!useMemory && process.env.NODE_ENV !== 'production') {
      console.warn(
        `Could not connect to MONGO_URI (${err.message}). Falling back to in-memory MongoDB for development.`
      );
      const { MongoMemoryServer } = require('mongodb-memory-server');
      memoryServer = await MongoMemoryServer.create();
      uri = memoryServer.getUri();
      await mongoose.connect(uri);
      console.log(`MongoDB connected (in-memory fallback): ${uri}`);
      return { usingMemory: true };
    }
    throw err;
  }
}

async function disconnectDB() {
  await mongoose.disconnect();
  if (memoryServer) {
    await memoryServer.stop();
    memoryServer = null;
  }
}

module.exports = { connectDB, disconnectDB };
