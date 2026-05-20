const express = require('express');

const router = express.Router();

const ProductController =
  require('../controllers/productController');

/*
========================
GET ALL PRODUCTS
========================
*/
router.get('/', ProductController.getAllProducts);

/*
========================
GET PRODUCT BY ID
========================
*/
router.get('/:id', ProductController.getProductById);

/*
========================
CREATE PRODUCT
========================
*/
router.post('/', ProductController.createProduct);

/*
========================
UPDATE PRODUCT
========================
*/
router.put('/:id', ProductController.updateProduct);

/*
========================
DELETE PRODUCT
========================
*/
router.delete('/:id', ProductController.deleteProduct);

module.exports = router;