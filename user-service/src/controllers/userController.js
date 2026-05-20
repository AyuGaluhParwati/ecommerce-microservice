const UserModel = require('../models/userModel');

const UserController = {

    // Register User
    registerUser: async (req, res) => {
        const { username, password, role } = req.body;

        if (!username || !password) {
            return res.status(400).json({
                message: 'Username and password are required'
            });
        }

        try {
            const userId = await UserModel.create(
                username,
                password,
                role || 'customer'
            );

            return res.status(201).json({
                message: 'User registered successfully',
                userId
            });

        } catch (error) {
            console.error('Error registering user:', error);
            return res.status(500).json({
                message: 'Error registering user'
            });
        }
    },

    // Login User
    loginUser: async (req, res) => {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({
                message: 'Username and password are required'
            });
        }

        try {
            const user = await UserModel.findByUsername(username);

            if (!user) {
                return res.status(404).json({
                    message: 'User not found'
                });
            }

            if (user.password !== password) {
                return res.status(401).json({
                    message: 'Invalid credentials'
                });
            }

            return res.status(200).json({
                message: 'Login successful',
                user: {
                    id: user.id,
                    username: user.username,
                    role: user.role
                }
            });

        } catch (error) {
            console.error('Error logging in user:', error);
            return res.status(500).json({
                message: 'Error logging in user'
            });
        }
    },

    // Get User By ID (SUDAH DI-FIX AGAR MENGIRIM OBJEK BERSIH)
    getUserById: async (req, res) => {
        const { id } = req.params;

        try {
            const user = await UserModel.findById(id);

            // Cek jika data kosong, atau berbentuk array kosong
            if (!user || (Array.isArray(user) && user.length === 0)) {
                return res.status(404).json({
                    message: 'User not found'
                });
            }

            // Ekstrak data jika mysql mengembalikan bungkusan array [ {id, username} ]
            const resultData = Array.isArray(user) ? user[0] : user;

            // Kirim data objek bersih langsung ke customer-service
            return res.status(200).json(resultData);

        } catch (error) {
            console.error('Error getting user by ID:', error);
            return res.status(500).json({
                message: 'Error getting user'
            });
        }
    },

    // Update User
    updateUser: async (req, res) => {
        const { id } = req.params;
        const { username, password, role } = req.body;

        try {
            const affectedRows = await UserModel.update(
                id,
                username,
                password,
                role
            );

            if (affectedRows === 0) {
                return res.status(404).json({
                    message: 'User not found or no changes made'
                });
            }

            return res.status(200).json({
                message: 'User updated successfully'
            });

        } catch (error) {
            console.error('Error updating user:', error);
            return res.status(500).json({
                message: 'Error updating user'
            });
        }
    },

    // Delete User
    deleteUser: async (req, res) => {
        const { id } = req.params;

        try {
            const affectedRows = await UserModel.delete(id);

            if (affectedRows === 0) {
                return res.status(404).json({
                    message: 'User not found'
                });
            }

            return res.status(200).json({
                message: 'User deleted successfully'
            });

        } catch (error) {
            console.error('Error deleting user:', error);
            return res.status(500).json({
                message: 'Error deleting user'
            });
        }
    },

    // Get All Users
    getAllUsers: async (req, res) => {
        try {
            const users = await UserModel.getAll();
            return res.status(200).json(users);

        } catch (error) {
            console.error('Error getting all users:', error);
            return res.status(500).json({
                message: 'Error getting all users'
            });
        }
    }
};

// 🔥 EKSPOR UTAMA AGAR ROUTER TIDAK CRASH LAGI
module.exports = UserController;