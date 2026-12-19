const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['user', 'artist'],
    default: 'user'
  },

  // 👇 हे नवीन Fields जोडले आहेत (Artist Profile Data सेव्ह होण्यासाठी)
  category: {
    type: String,
    default: ''
  },
  skills: {
    type: String,
    default: ''
  },
  experience: {
    type: String,
    default: ''
  },
  price: {
    type: Number,
    default: 0
  },
  phone: {
    type: String,
    default: ''
  },
  bio: {
    type: String,
    default: ''
  }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);