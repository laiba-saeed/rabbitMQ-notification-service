const express = require("express");

const router = express.Router();

const { getChannel } =
  require("../rabbitmq");

const Notification =
  require("../../models/Notification");

// GET /api/notifications -> list saved notifications (browser-friendly).
router.get("/", async (req, res) => {
  const items = await Notification.find()
    .sort({ createdAt: -1 })
    .limit(50)
    .lean();

  return res.json({
    count: items.length,
    items,
  });
});

router.post("/send", async (req, res) => {
  const { email, message } =
    req.body;

  const channel = getChannel();

  channel.publish(
    "notifications",
    "notification.email",
    Buffer.from(
      JSON.stringify({
        email,
        message,
      })
    ),
    {
      persistent: true,
    }
  );

  return res.json({
    success: true,
    message:
      "Notification queued successfully",
  });
});

module.exports = router;