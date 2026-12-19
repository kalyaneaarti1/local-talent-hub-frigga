const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  userName: String,
  userEmail: String,
  artistName: String,
  artistEmail: String,
  eventType: String,
  eventDate: String,
  message: String,
  status: { 
    type: String, 
    default: 'Pending' 
  }
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);