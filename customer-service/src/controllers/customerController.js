const CustomerModel = require('../models/customerModel');
const axios = require('axios');
const { sendEvent } = require('../utils/messageBroker');

const USER_SERVICE_URL =
  process.env.USER_SERVICE_URL || 'http://localhost:3001';

// Helper: Get user from user-service
const getUserById = async (userId) => {
  return axios.get(`${USER_SERVICE_URL}/api/users/${userId}`, {
    timeout: 5000
  });
};

const CustomerController = {

  // CREATE CUSTOMER
  createCustomer: async (req, res) => {
    const { userId, name, email, phone, address } = req.body;

    // VALIDASI INPUT DASAR
    if (!userId || !name || !email) {
      return res.status(400).json({
        message: 'userId, name, and email are required'
      });
    }

    try {

      // CALL USER SERVICE
      let userResponse;

      try {
        userResponse = await getUserById(userId);

      } catch (axiosError) {
        console.error('[USER SERVICE ERROR]', {
          message: axiosError.message,
          code: axiosError.code,
          status: axiosError.response?.status,
          data: axiosError.response?.data
        });

        return res.status(503).json({
          message: 'User Service tidak tersedia atau endpoint salah',
          error: axiosError.message
        });
      }

      // VALIDASI RESPONSE USER
      if (!userResponse?.data) {
        return res.status(404).json({
          message: 'User tidak ditemukan di User Service'
        });
      }

      // SIMPAN CUSTOMER
      const customerId = await CustomerModel.create(
        userId,
        name,
        email,
        phone,
        address
      );

      // SEND EVENT RABBITMQ
      await sendEvent('CREATE_CUSTOMER', {
        id: customerId,
        userId,
        name,
        email
      });

      return res.status(201).json({
        message: 'Customer created successfully',
        customerId
      });

    } catch (error) {
      console.error('[CREATE CUSTOMER ERROR]', error);

      return res.status(500).json({
        message: 'Error creating customer',
        error: error.message
      });
    }
  },

  // GET CUSTOMER BY ID
  getCustomerById: async (req, res) => {
    const { id } = req.params;

    try {
      const customer = await CustomerModel.findById(id);

      if (!customer) {
        return res.status(404).json({
          message: 'Customer not found'
        });
      }

      return res.status(200).json(customer);

    } catch (error) {
      return res.status(500).json({
        message: error.message
      });
    }
  },

  // GET CUSTOMER BY USER ID
  getCustomerByUserId: async (req, res) => {
    const { userId } = req.params;

    try {
      const customer = await CustomerModel.findByUserId(userId);

      if (!customer) {
        return res.status(404).json({
          message: 'Customer not found for this user ID'
        });
      }

      return res.status(200).json(customer);

    } catch (error) {
      return res.status(500).json({
        message: error.message
      });
    }
  },

  // UPDATE CUSTOMER
  updateCustomer: async (req, res) => {
    const { id } = req.params;
    const { name, email, phone, address } = req.body;

    try {

      const affectedRows = await CustomerModel.update(
        id,
        name,
        email,
        phone,
        address
      );

      if (affectedRows === 0) {
        return res.status(404).json({
          message: 'Customer not found or no changes made'
        });
      }

      // SEND EVENT
      await sendEvent('UPDATE_CUSTOMER', {
        id,
        name,
        email
      });

      return res.status(200).json({
        message: 'Customer updated successfully'
      });

    } catch (error) {
      console.error('[UPDATE CUSTOMER ERROR]', error);

      return res.status(500).json({
        message: error.message
      });
    }
  },

  // DELETE CUSTOMER
  deleteCustomer: async (req, res) => {
    const { id } = req.params;

    try {

      const affectedRows = await CustomerModel.delete(id);

      if (affectedRows === 0) {
        return res.status(404).json({
          message: 'Customer not found'
        });
      }

      // SEND EVENT
      await sendEvent('DELETE_CUSTOMER', {
        id
      });

      return res.status(200).json({
        message: 'Customer deleted successfully'
      });

    } catch (error) {
      console.error('[DELETE CUSTOMER ERROR]', error);

      return res.status(500).json({
        message: error.message
      });
    }
  },

  // GET ALL CUSTOMERS
  getAllCustomers: async (req, res) => {
    try {

      const customers = await CustomerModel.getAll();

      return res.status(200).json(customers);

    } catch (error) {
      return res.status(500).json({
        message: error.message
      });
    }
  }
};

module.exports = CustomerController;