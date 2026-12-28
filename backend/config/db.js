const mongoose = require("mongoose");

let connectionPromise;

const connectDB = () => {
  // Reuse the same connection across requests
  if (!connectionPromise) {
    connectionPromise = mongoose
      .connect(process.env.MONGO_URI)
      .then((connection) => {
        console.log(`MongoDB Connected: ${connection.connection.host}`);
        return connection;
      })
      .catch((error) => {
        connectionPromise = null; // try again on the next request
        console.error("MongoDB connection failed:", error.message);
        throw error;
      });
  }
  return connectionPromise;
};

module.exports = connectDB;