const mongoose = require('mongoose');

const registerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  role: {
    type: String,
    enum: ['user', 'manager'],
    default: 'user'
  },
  category: {
    type: String,
    enum: ['Cleaning', 'Repair', 'Care', 'Kitchen', 'Beauty & Wellness', 'Pest Control', 'Gardening', 'Tutoring'],
    required: false
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Register', registerSchema);