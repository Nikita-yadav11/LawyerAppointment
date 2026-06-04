const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const logger = require('../config/logger');
require('dotenv').config();

exports.registerUser = async (req, res) => {
  try {
    const { name, email, phone, password, confirmPassword } = req.body;

    if (!name || !email || !phone || !password || !confirmPassword) {
      logger.warn('Registration attempt with missing fields');
      return res.status(400).json({ message: 'All fields are required.' });
    }

    if (password !== confirmPassword) {
      logger.warn('Registration attempt with mismatched passwords for email: ' + email);
      return res.status(400).json({ message: 'Passwords do not match.' });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      logger.warn('Registration attempt with already registered email: ' + email);
      return res.status(400).json({ message: 'Email already registered.' });
    }

    // Password hashing is handled by User model pre-save hook
    const newUser = new User({
      name,
      email: normalizedEmail,
      phone,
      password,
    });
    await newUser.save();

    logger.info('User registered successfully: ' + email);
    res.status(201).json({ message: 'User registered successfully.' });

  } catch (err) {
    logger.error('Registration error: ' + err.message);
    res.status(500).json({ message: 'Server error.' });
  }
};

exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const normalizedEmail = String(email).trim().toLowerCase();
    const user = await User.findOne({ email: normalizedEmail });
    if (!user) {
      logger.warn('Login attempt for unregistered email: ' + normalizedEmail);
      return res.status(401).json({
        message: 'No account found with this email. Please register first.',
      });
    }
    if (!(await bcrypt.compare(password, user.password))) {
      logger.warn('Failed login attempt for email: ' + normalizedEmail);
      return res.status(401).json({ message: 'Incorrect password.' });
    }

    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    req.session.user = { id: user._id };
    logger.info('User logged in: ' + email);
    res.json({ message: 'Login successful', token });

  } catch (error) {
    logger.error('Login error: ' + error.message);
    res.status(500).json({ message: 'Server error' });
  }
};
