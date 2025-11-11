const mongoose = require("mongoose");

/**
 * Safe DB connection helper.
 * - If DB_URI is not set, it throws to fail fast instead of letting queries buffer and timeout.
 * - If connection fails, the error is logged and rethrown so callers can decide how to handle it.
 */
const dbConnection = async () => {
  // Prevent mongoose from buffering model operations before a connection is established
  mongoose.set("bufferCommands", false);

  const uri = process.env.DB_URI;
  if (!uri) {
    const err = new Error("DB_URI is not set. Define it in config.env to enable MongoDB.");
    console.error(err.message);
    throw err;
  }

  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 10000,
    });
    console.log(`Database Connected : ${conn.connection.host}`);
    return conn;
  } catch (err) {
    console.error("❌ MongoDB connection error:", err);
    // rethrow so callers (like a long-running server) can handle shutdown if desired
    throw err;
  }
};

module.exports = dbConnection;
