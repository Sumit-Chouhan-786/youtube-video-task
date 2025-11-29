const mongoose = require("mongoose");

const URL = process.env.MONGO_URL;

async function connectDb() {
  try {
    await mongoose.connect(URL);
    console.log("Database connected successfully");
  } catch (error) {
    console.log("Database Connection Error:", error.message);
  }
}

module.exports = connectDb;
