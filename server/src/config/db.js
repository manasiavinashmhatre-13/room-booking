const mongoose = require('mongoose');

const connectDB = () => {
  if (!process.env.MONGO_URI) {
    return Promise.reject(new Error('MONGO_URI is missing. Create server/.env (see .env.example).'));
  }
  return mongoose.connect(process.env.MONGO_URI);
};

module.exports = connectDB;
