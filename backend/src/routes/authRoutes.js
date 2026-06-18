const express = require('express');

const router = express.Router();

const {
  register,
  login,
  verifyToken,
} = require('../controllers/authController');

const middleware = require("../middleware/auth")
// Register
router.post('/register', register);

// Login
router.post('/login', login);

// Verify token
router.get('/verify', middleware, verifyToken);

module.exports = router;