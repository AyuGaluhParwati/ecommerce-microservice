const amqp = require('amqplib');

let channel;

/*
========================
CONNECT RABBITMQ
========================
*/
const connectRabbitMQ = async () => {

  try {

    const connection =
      await amqp.connect('amqp://localhost');

    channel =
      await connection.createChannel();

    // QUEUE
    await channel.assertQueue(
      'product_events'
    );

    console.log(
      '✅ RabbitMQ Connected'
    );

  } catch (error) {

    console.error(
      '❌ RabbitMQ Connection Error:',
      error.message
    );

  }
};

/*
========================
SEND EVENT
========================
*/
const sendEvent = async (
  eventType,
  data
) => {

  try {

    if (!channel) {
      await connectRabbitMQ();
    }

    const message = {
      eventType,
      data
    };

    channel.sendToQueue(
      'product_events',
      Buffer.from(
        JSON.stringify(message)
      )
    );

    console.log(
      `📤 Event Sent: ${eventType}`
    );

  } catch (error) {

    console.error(
      '❌ Send Event Error:',
      error.message
    );

  }
};

/*
========================
LISTEN EVENT
========================
*/
const listenEvent = async (
  expectedEvent,
  callback
) => {

  try {

    if (!channel) {
      await connectRabbitMQ();
    }

    channel.consume(
      'product_events',
      async (msg) => {

        if (!msg) return;

        const event =
          JSON.parse(
            msg.content.toString()
          );

        console.log(
          '📥 Event Received:',
          event
        );

        // FILTER EVENT
        if (
          event.eventType === expectedEvent
        ) {

          await callback(
            event.data
          );

        }

        channel.ack(msg);

      }
    );

    console.log(
      `👂 Listening event: ${expectedEvent}`
    );

  } catch (error) {

    console.error(
      '❌ Listen Event Error:',
      error.message
    );

  }
};

module.exports = {
  connectRabbitMQ,
  sendEvent,
  listenEvent
};