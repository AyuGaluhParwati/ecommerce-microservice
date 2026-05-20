const express = require('express'); 
const router = express.Router(); 
const UserController = require('../controllers/userController'); 

router.post('/register', UserController.registerUser); 
router.post('/login', UserController.loginUser); 

// FIX: taruh GET all di atas
router.get('/', UserController.getAllUsers); 

router.get('/:id', UserController.getUserById); 
router.put('/:id', UserController.updateUser); 
router.delete('/:id', UserController.deleteUser); 

module.exports = router;