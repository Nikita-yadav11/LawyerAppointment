const Contact = require('../models/Contact');
const logger = require('../config/logger');

exports.submitContact = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      logger.warn('Contact form submitted with missing fields');
      return res.status(400).json({ message: 'All fields are required.' });
    }

    const newContact = new Contact({ name, email, message });
    await newContact.save();

    logger.info('Contact form submitted by: ' + email);
    res.status(201).json({ message: 'Thank you for contacting us!' });
  } catch (error) {
    logger.error('Contact form error: ' + error.message);
    res.status(500).json({ message: 'Something went wrong. Please try again later.' });
  }
};
