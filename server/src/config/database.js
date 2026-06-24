const mongoose = require('mongoose');

const RETRY_DELAY_MS = 5000;
const MAX_RETRIES = 3;

const connectDB = async (attempt = 1) => {
  try {
    mongoose.set('strictQuery', true);

    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 8000,
      socketTimeoutMS: 45000,
    });

    console.log(`MongoDB connected: ${conn.connection.host}`);

    mongoose.connection.on('disconnected', () => {
      console.warn('MongoDB disconnected — attempting reconnect…');
    });

    mongoose.connection.on('error', (err) => {
      console.error('MongoDB runtime error:', err.message);
    });
  } catch (error) {
    console.error(`MongoDB connection attempt ${attempt} failed: ${error.message}`);

    if (attempt < MAX_RETRIES) {
      console.log(`Retrying in ${RETRY_DELAY_MS / 1000}s…`);
      await new Promise(r => setTimeout(r, RETRY_DELAY_MS));
      return connectDB(attempt + 1);
    }

    console.error('Could not connect to MongoDB after multiple attempts. Exiting.');
    process.exit(1);
  }
};

module.exports = connectDB;
