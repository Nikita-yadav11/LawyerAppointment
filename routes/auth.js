const express = require('express');
const router = express.Router();

const { registerUser, loginUser } = require('../controllers/authController');
const { forgotPassword, resetPassword } = require('../controllers/forgotPasswordController');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password/:token', resetPassword);

module.exports = router;
