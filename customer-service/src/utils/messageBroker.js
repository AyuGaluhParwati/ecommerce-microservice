const amqp = require('amqplib');

let channel;

// CONNECT RABBITMQ
const connectRabbitMQ = async () => {
  try {

    const connection = await amqp.connect(
      'amqp://localhost'
    );

    channel = await connection.createChannel();

    await channel.assertQueue('customer_events');

    console.log('RabbitMQ Connected');

  } catch (error) {
    console.error(
      'RabbitMQ Connection Error:',
      error
    );
  }
};

// SEND EVENT
const sendEvent = async (
  eventType,
  data
) => {

  if (!channel) {
    throw new Error(
      'RabbitMQ channel not initialized'
    );
  }

  const message = {
    eventType,
    data
  };

  channel.sendToQueue(
    'customer_events',
    Buffer.from(JSON.stringify(message))
  );

  console.log(
    `Event sent: ${eventType}`
  );
};

module.exports = {
  connectRabbitMQ,
  sendEvent
};