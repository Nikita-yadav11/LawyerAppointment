const mongoose = require('mongoose');
const logger = require('./logger');

const connectDB = async () => {
  const uri =
    process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/lawyerManagement';

  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 10000,
    });
    logger.info(`MongoDB Connected (${mongoose.connection.name})`);
  } catch (error) {
    logger.error('MongoDB connection failed: ' + error.message);
    logger.error(
      'Ensure MongoDB is running (Windows: Start-Service MongoDB) and MONGO_URI uses 127.0.0.1'
    );
    process.exit(1);
  }
};

module.exports = connectDB;
