// Quick helper: prints the most recent notifications saved by the worker.
// Usage: node check-db.js
const mongoose = require("mongoose");
const Notification = require("./models/Notification");

(async () => {
  await mongoose.connect("mongodb://localhost:27017/notifications");
  console.log("Total notifications:", await Notification.countDocuments());
  const docs = await Notification.find().sort({ createdAt: -1 }).limit(10).lean();
  console.table(
    docs.map((d) => ({
      email: d.email,
      message: d.message,
      status: d.status,
      at: d.createdAt,
    }))
  );
  await mongoose.disconnect();
})();
