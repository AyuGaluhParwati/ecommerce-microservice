const pool = require('../config/db');

const CustomerModel = {

  // CREATE CUSTOMER
  create: async (
    userId,
    name,
    email,
    phone = null,
    address = null
  ) => {

    try {

      const [result] = await pool.execute(
        `
        INSERT INTO customers
        (user_id, name, email, phone, address)
        VALUES (?, ?, ?, ?, ?)
        `,
        [userId, name, email, phone, address]
      );

      return result.insertId;

    } catch (error) {

      console.error('[CUSTOMER CREATE ERROR]', error);
      throw error;

    }
  },

  // FIND CUSTOMER BY ID
  findById: async (id) => {

    try {

      const [rows] = await pool.execute(
        `
        SELECT *
        FROM customers
        WHERE id = ?
        `,
        [id]
      );

      return rows[0] || null;

    } catch (error) {

      console.error('[CUSTOMER FIND BY ID ERROR]', error);
      throw error;

    }
  },

  // FIND CUSTOMER BY USER ID
  findByUserId: async (userId) => {

    try {

      const [rows] = await pool.execute(
        `
        SELECT *
        FROM customers
        WHERE user_id = ?
        `,
        [userId]
      );

      return rows[0] || null;

    } catch (error) {

      console.error('[CUSTOMER FIND BY USER ID ERROR]', error);
      throw error;

    }
  },

  // UPDATE CUSTOMER
  update: async (
    id,
    name,
    email,
    phone = null,
    address = null
  ) => {

    try {

      const [result] = await pool.execute(
        `
        UPDATE customers
        SET
          name = ?,
          email = ?,
          phone = ?,
          address = ?
        WHERE id = ?
        `,
        [name, email, phone, address, id]
      );

      return result.affectedRows;

    } catch (error) {

      console.error('[CUSTOMER UPDATE ERROR]', error);
      throw error;

    }
  },

  // DELETE CUSTOMER
  delete: async (id) => {

    try {

      const [result] = await pool.execute(
        `
        DELETE FROM customers
        WHERE id = ?
        `,
        [id]
      );

      return result.affectedRows;

    } catch (error) {

      console.error('[CUSTOMER DELETE ERROR]', error);
      throw error;

    }
  },

  // GET ALL CUSTOMERS
  getAll: async () => {

    try {

      const [rows] = await pool.execute(
        `
        SELECT *
        FROM customers
        ORDER BY id DESC
        `
      );

      return rows;

    } catch (error) {

      console.error('[CUSTOMER GET ALL ERROR]', error);
      throw error;

    }
  }

};

module.exports = CustomerModel;