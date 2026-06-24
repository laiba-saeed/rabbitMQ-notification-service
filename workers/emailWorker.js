const amqp = require("amqplib");

const Notification =
  require("../models/Notification");

const connectDB =
  require("../config/db");

async function startWorker() {
  await connectDB();

  const connection =
    await amqp.connect("amqp://localhost");

  const channel =
    await connection.createChannel();

  await channel.assertExchange(
    "notifications",
    "topic",
    {
      durable: true,
    }
  );

  const q =
    await channel.assertQueue(
      "email_queue",
      {
        durable: true,
      }
    );

  channel.bindQueue(
    q.queue,
    "notifications",
    "notification.email"
  );

  console.log(
    "Email Worker Listening..."
  );

  channel.consume(
    q.queue,
    async (msg) => {
      try {
        const data = JSON.parse(
          msg.content.toString()
        );

        console.log(
          "Sending Email:",
          data
        );

        await Notification.create({
          email: data.email,
          message: data.message,
          type: "email",
          status: "sent",
        });

        channel.ack(msg);
      } catch (err) {
        console.log(err);

        channel.nack(
          msg,
          false,
          false
        );
      }
    }
  );
}

startWorker();