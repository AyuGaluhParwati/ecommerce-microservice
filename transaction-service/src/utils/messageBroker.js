const amqp = require('amqplib');

let connection;
let channel;

/*
========================
CONNECT RABBITMQ
========================
*/
async function connectRabbitMQ() {

  try {

    connection = await amqp.connect(
      process.env.RABBITMQ_URL
    );

    channel =
      await connection.createChannel();

    console.log(
      '✅ RabbitMQ Connected'
    );

  } catch (error) {

    console.error(
      '❌ RabbitMQ Connection Error:',
      error.message
    );

  }

}

/*
========================
PUBLISH EVENT
========================
*/
async function publishEvent(
  queueName,
  data
) {

  try {

    /*
    ========================
    CREATE QUEUE
    ========================
    */
    await channel.assertQueue(
      queueName,
      {
        durable: false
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
        JSON.stringify(data)
      )
    );

    console.log(
      `📤 Event sent: ${queueName}`
    );

  } catch (error) {

    console.error(
      '❌ Publish Error:',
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
  callback
) {

  try {

    /*
    ========================
    VERY IMPORTANT
    CREATE QUEUE FIRST
    ========================
    */
    await channel.assertQueue(
      queueName,
      {
        durable: false
      }
    );

    console.log(
      `👂 Listening: ${queueName}`
    );

    /*
    ========================
    CONSUME QUEUE
    ========================
    */
    channel.consume(
      queueName,
      async (message) => {

        if (message) {

          const data =
            JSON.parse(
              message.content.toString()
            );

          console.log(
            `📥 Event received: ${queueName}`
          );

          await callback(data);

          channel.ack(message);

        }

      }
    );

  } catch (error) {

    console.error(
      '❌ Listen Error:',
      error.message
    );

  }

}

module.exports = {

  connectRabbitMQ,
  publishEvent,
  listenEvent

};