const mongoose = require("mongoose");

const connectDB = async () => {
  await mongoose.connect(
    "mongodb://localhost:27017/notifications"
  );

  console.log("Mongo Connected");
};

module.exports = connectDB;