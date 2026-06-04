const Appointment = require('../models/Appointment');
const logger = require('../config/logger');

exports.createAppointment = async (req, res) => {
  try {
    const newAppt = new Appointment(req.body);
    await newAppt.save();
    logger.info('Appointment booked for: ' + req.body.name + ' with lawyer: ' + req.body.lawyerName);
    res.status(201).json({ message: 'Appointment booked successfully' });
  } catch (err) {
    logger.error('Appointment booking error: ' + err.message);
    res.status(500).json({ message: 'Server error' });
  }
};
