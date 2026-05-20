const pool = require('../config/db');

const ProductModel = {

  // CREATE PRODUCT
  create: async (
    name,
    description = null,
    price,
    stock = 0,
    imageUrl = null
  ) => {

    try {

      const [result] = await pool.execute(
        `
        INSERT INTO products
        (name, description, price, stock, image_url)
        VALUES (?, ?, ?, ?, ?)
        `,
        [name, description, price, stock, imageUrl]
      );

      return result.insertId;

    } catch (error) {

      console.error('[PRODUCT CREATE ERROR]', error);
      throw error;

    }
  },

  // FIND PRODUCT BY ID
  findById: async (id) => {

    try {

      const [rows] = await pool.execute(
        `
        SELECT *
        FROM products
        WHERE id = ?
        `,
        [id]
      );

      return rows[0] || null;

    } catch (error) {

      console.error('[PRODUCT FIND BY ID ERROR]', error);
      throw error;

    }
  },

  // UPDATE PRODUCT
  update: async (
    id,
    name,
    description = null,
    price,
    stock = 0,
    imageUrl = null
  ) => {

    try {

      const [result] = await pool.execute(
        `
        UPDATE products
        SET
          name = ?,
          description = ?,
          price = ?,
          stock = ?,
          image_url = ?
        WHERE id = ?
        `,
        [
          name,
          description,
          price,
          stock,
          imageUrl,
          id
        ]
      );

      return result;

    } catch (error) {

      console.error('[PRODUCT UPDATE ERROR]', error);
      throw error;

    }
  },

  // UPDATE STOCK
  updateStock: async (id, stock) => {

    try {

      const [result] = await pool.execute(
        `
        UPDATE products
        SET stock = ?
        WHERE id = ?
        `,
        [stock, id]
      );

      return result.affectedRows;

    } catch (error) {

      console.error('[PRODUCT UPDATE STOCK ERROR]', error);
      throw error;

    }
  },

  // DELETE PRODUCT
  delete: async (id) => {

    try {

      const [result] = await pool.execute(
        `
        DELETE FROM products
        WHERE id = ?
        `,
        [id]
      );

      return result.affectedRows;

    } catch (error) {

      console.error('[PRODUCT DELETE ERROR]', error);
      throw error;

    }
  },

  // GET ALL PRODUCTS
  getAll: async () => {

    try {

      const [rows] = await pool.execute(
        `
        SELECT *
        FROM products
        ORDER BY id DESC
        `
      );

      return rows;

    } catch (error) {

      console.error('[PRODUCT GET ALL ERROR]', error);
      throw error;

    }
  }

};

module.exports = ProductModel;