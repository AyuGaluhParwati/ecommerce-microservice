const amqp = require("amqplib");

/*
========================
SEND EVENT
========================
*/
async function sendEvent(
  queueName,
  message
) {

  try {

    const connection =
      await amqp.connect(
        process.env.QUEUE_SERVICE_URL
      );

    const channel =
      await connection.createChannel();

    /*
    ========================
    CREATE QUEUE
    ========================
    */
    await channel.assertQueue(
      queueName,
      {
        durable: true
      }
    );

    /*
    ========================
    SEND MESSAGE
    ========================
    */
    channel.sendToQueue(
      queueName,
      Buffer.from(
        JSON.stringify(message)
      )
    );

    console.log(
      `📤 Event sent: ${queueName}`
    );

    /*
    ========================
    CLOSE CONNECTION
    ========================
    */
    await channel.close();

    await connection.close();

  } catch (error) {

    console.error(
      "❌ Error sending message:",
      error.message
    );

  }

}

/*
========================
LISTEN EVENT
========================
*/
async function listenEvent(
  queueName,
  onProcess
) {

  try {

    const connection =
      await amqp.connect(
        process.env.QUEUE_SERVICE_URL
      );

    const channel =
      await connection.createChannel();

    /*
    ========================
    VERY IMPORTANT
    CREATE QUEUE FIRST
    ========================
    */
    await channel.assertQueue(
      queueName,
      {
        durable: true
      }
    );

    console.log(
      `👂 Listening queue: ${queueName}`
    );

    /*
    ========================
    CONSUME MESSAGE
    ========================
    */
    channel.consume(
      queueName,
      async (data) => {

        if (data) {

          const message =
            JSON.parse(
              data.content.toString()
            );

          console.log(
            `📥 Event received: ${queueName}`
          );

          await onProcess(
            message
          );

          channel.ack(data);

        }

      }
    );

  } catch (error) {

    console.error(
      "❌ Error listening message:",
      error.message
    );

  }

}

module.exports = {
  sendEvent,
  listenEvent
};