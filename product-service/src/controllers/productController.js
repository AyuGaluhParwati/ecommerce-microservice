const ProductModel = require('../models/productModel');
const { sendEvent } = require('../utils/messageBroker');

const ProductController = {

    // CREATE PRODUCT
    createProduct: async (req, res) => {

        try {

            let { name, description, price, stock, imageUrl } = req.body;

            description = description ?? null;
            imageUrl = imageUrl ?? null;
            stock = stock ?? 0;

            if (!name || price == null) {
                return res.status(400).json({
                    message: 'Name and price are required'
                });
            }

            const productId = await ProductModel.create(
                name,
                description,
                price,
                stock,
                imageUrl
            );

            // SEND EVENT
            await sendEvent('CREATE_PRODUCT', {
                id: productId,
                name,
                price,
                stock,
                imageUrl
            });

            return res.status(201).json({
                message: 'Product created successfully',
                productId
            });

        } catch (error) {

            console.error(error);

            return res.status(500).json({
                message: 'Internal server error',
                error: error.message
            });
        }
    },

    // GET PRODUCT BY ID
    getProductById: async (req, res) => {

        try {

            const { id } = req.params;

            const product = await ProductModel.findById(id);

            if (!product) {
                return res.status(404).json({
                    message: 'Product not found'
                });
            }

            return res.status(200).json(product);

        } catch (error) {

            console.error(error);

            return res.status(500).json({
                message: 'Internal server error'
            });
        }
    },

    // UPDATE PRODUCT
    updateProduct: async (req, res) => {

        try {

            const { id } = req.params;

            let { name, description, price, stock, imageUrl } = req.body;

            description = description ?? null;
            imageUrl = imageUrl ?? null;
            stock = stock ?? 0;

            // cek product ada atau tidak
            const existingProduct = await ProductModel.findById(id);

            if (!existingProduct) {
                return res.status(404).json({
                    message: 'Product not found'
                });
            }

            const result = await ProductModel.update(
                id,
                name,
                description,
                price,
                stock,
                imageUrl
            );

            // SEND EVENT
            await sendEvent('UPDATE_PRODUCT', {
                id,
                name,
                price,
                stock,
                imageUrl
            });

            return res.status(200).json({
                message: 'Product updated successfully',
                affectedRows: result.affectedRows,
                changedRows: result.changedRows
            });

        } catch (error) {

            console.error(error);

            return res.status(500).json({
                message: 'Internal server error',
                error: error.message
            });
        }
    },

    // DELETE PRODUCT
    deleteProduct: async (req, res) => {

        try {

            const { id } = req.params;

            const affectedRows = await ProductModel.delete(id);

            if (affectedRows === 0) {
                return res.status(404).json({
                    message: 'Product not found'
                });
            }

            // SEND EVENT
            await sendEvent('DELETE_PRODUCT', {
                id
            });

            return res.status(200).json({
                message: 'Product deleted successfully'
            });

        } catch (error) {

            console.error(error);

            return res.status(500).json({
                message: 'Internal server error',
                error: error.message
            });
        }
    },

    // GET ALL PRODUCTS
    getAllProducts: async (req, res) => {

        try {

            const products = await ProductModel.getAll();

            return res.status(200).json(products);

        } catch (error) {

            console.error(error);

            return res.status(500).json({
                message: 'Internal server error'
            });
        }
    }
};

module.exports = ProductController;