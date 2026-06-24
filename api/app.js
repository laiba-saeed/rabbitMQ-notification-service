const express = require("express");

const connectDB =
  require("../config/db");

const {
  connectRabbitMQ,
} = require("./rabbitmq");

const notificationRoutes =
  require("./routes/notification");

const app = express();

app.use(express.json());

// Root health route — handy to confirm the server is up from a browser.
app.get("/", (req, res) => {
  res.json({
    status: "ok",
    message: "Notification API is running",
    endpoints: {
      "POST /api/notifications/send": "queue a notification { email, message }",
      "GET /api/notifications": "list saved notifications",
    },
  });
});

app.use(
  "/api/notifications",
  notificationRoutes
);

async function start() {
  await connectDB();

  await connectRabbitMQ();

  app.listen(5000, () => {
    console.log(
      "Server running on port 5000"
    );
  });
}

start();