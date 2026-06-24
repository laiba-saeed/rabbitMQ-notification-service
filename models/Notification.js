const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema(
  {
    email: String,
    type: String,
    message: String,
    status: String,
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Notification",
  notificationSchema
);