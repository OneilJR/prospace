const express = require('express');
const router = express.Router(); // Using express.Router() ensures this is a function, not an empty {}
const { registerUser, loginUser } = require('../controllers/authController');

router.post('/register', registerUser);
router.post('/login', loginUser);

module.exports = router;