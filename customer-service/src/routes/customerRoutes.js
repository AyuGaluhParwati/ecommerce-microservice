const express = require('express');
const router = express.Router();

const CustomerController =
  require('../controllers/customerController');

// =====================
// CREATE
// =====================
router.post('/', CustomerController.createCustomer);

// =====================
// GET ALL
// =====================
router.get('/', CustomerController.getAllCustomers);

// =====================
// SPECIFIC ROUTES (PALING SPESIFIK HARUS DI ATAS)
// =====================

// GET BY USER ID
router.get(
  '/user/:userId',
  CustomerController.getCustomerByUserId
);

// GET BY ID
router.get(
  '/:id',
  CustomerController.getCustomerById
);

// =====================
// UPDATE
// =====================
router.put('/:id', CustomerController.updateCustomer);

// =====================
// DELETE
// =====================
router.delete('/:id', CustomerController.deleteCustomer);

module.exports = router;