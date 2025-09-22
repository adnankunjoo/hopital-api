const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema({
  name: { type: String, required: true },
  dob: { type: Date },
  contact: {
    phone: { type: String, required: true },
    email: { type: String }
  },
  medicalHistory: [{ condition: String, notes: String, diagnosedAt: Date }],
  status: { type: String, enum: ['active','discharged','deleted'], default: 'active' }
}, { timestamps: true, optimisticConcurrency: true });

module.exports = mongoose.model('Patient', patientSchema);
