const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  address: String,
  datetime: Date,
  lawyerName: String,
  specialization: String
}, { timestamps: true });

module.exports = mongoose.model('Appointment', appointmentSchema);
