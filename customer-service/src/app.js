require('dotenv').config({
  path: __dirname + '/../.env'
});

const express = require('express');
const cors = require('cors');

const app = express();

// IMPORT ROUTES
const customerRoutes =
  require('./routes/customerRoutes');

// IMPORT RABBITMQ
const {
  connectRabbitMQ
} = require('./utils/messageBroker');

// MIDDLEWARE
app.use(cors());

app.use(express.json());

// ROUTES
app.use(
  '/api/customers',
  customerRoutes
);

// DEFAULT ROUTE
app.get('/api', (req, res) => {
  res.send(
    'Customer Service API is Running 🚀'
  );
});

// PORT
const PORT =
  process.env.PORT || 3002;

// CONNECT RABBITMQ
connectRabbitMQ();

// RUN SERVER
app.listen(PORT, () => {

  console.log(
    `=============================================`
  );

  console.log(
    `🚀 Customer Service running on port ${PORT}`
  );

  console.log(
    `=============================================`
  );

});