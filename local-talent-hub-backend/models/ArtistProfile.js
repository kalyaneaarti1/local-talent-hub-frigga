const mongoose = require('mongoose');

const artistProfileSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: String,
  email: String,
  category: String,
  skills: String,
  experience: String,
  price: String,
  phone: String,
  bio: String
}, { timestamps: true });

module.exports = mongoose.model('ArtistProfile', artistProfileSchema);