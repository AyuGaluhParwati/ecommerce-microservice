require('dotenv').config();

console.log(
  '🚀 PRODUCT SERVICE STARTED'
);

const express = require('express');

const app = express();

/*
========================
IMPORT ROUTES
========================
*/
const productRoutes =
  require('./routes/productRoutes');

/*
========================
IMPORT MODEL
========================
*/
const ProductModel =
  require('./models/productModel');

/*
========================
IMPORT MESSAGE BROKER
========================
*/
const {
  connectRabbitMQ,
  listenEvent
} = require('./utils/messageBroker');

/*
========================
MIDDLEWARE
========================
*/
app.use(express.json());

/*
========================
LOGGER
========================
*/
app.use((req, res, next) => {

  console.log(
    `[PRODUCT SERVICE] ${req.method} ${req.originalUrl}`
  );

  next();

});

/*
========================
ROUTES
========================
*/
app.use(
  '/api/products',
  productRoutes
);

/*
========================
DEFAULT ROUTE
========================
*/
app.get('/', (req, res) => {

  res.json({
    message:
      'Product Service Running 🚀'
  });

});

/*
========================
404
========================
*/
app.use((req, res) => {

  res.status(404).json({
    message: 'Route not found'
  });

});

/*
========================
UPDATE STOCK FUNCTION
========================
*/
async function updateStock(data) {

  try {

    console.log(
      '[RABBITMQ] UPDATE_PRODUCT_STOCK:',
      data
    );

    await ProductModel.updateStock(
      data.id,
      data.stock
    );

    console.log(
      `✅ STOCK UPDATED Product ID: ${data.id}`
    );

  } catch (error) {

    console.error(
      '[UPDATE STOCK ERROR]',
      error.message
    );

  }
}

/*
========================
CONNECT RABBITMQ
========================
*/
connectRabbitMQ();

/*
========================
LISTEN EVENT
========================
*/
listenEvent(
  'UPDATE_PRODUCT_STOCK',
  updateStock
);

/*
========================
PORT
========================
*/
const PORT =
  process.env.PORT || 3003;

/*
========================
RUN SERVER
========================
*/
app.listen(PORT, () => {

  console.log(
    `🚀 Product Service running on port ${PORT}`
  );

});