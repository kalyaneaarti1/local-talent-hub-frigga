const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');

// 1. Create Booking Request
router.post('/create', async (req, res) => {
  try {
    const newBooking = new Booking(req.body);
    await newBooking.save();
    res.status(201).json({ message: 'Booking request sent successfully!', booking: newBooking });
  } catch (error) {
    console.error('Error creating booking:', error);
    res.status(500).json({ message: 'Failed to send booking request', error: error.message });
  }
});

// 2. Fetch Bookings for a Specific Artist
router.get('/artist/:email', async (req, res) => {
  try {
    const bookings = await Booking.find({ artistEmail: req.params.email });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching bookings', error: error.message });
  }
});

// 3. Fetch Bookings for a Specific User (नवीन Route)
router.get('/user/:email', async (req, res) => {
  try {
    const bookings = await Booking.find({ userEmail: req.params.email });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching user bookings', error: error.message });
  }
});

// 4. Update Status (Accept / Reject)
router.put('/status/:id', async (req, res) => {
  try {
    const { status } = req.body;
    const updatedBooking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    res.json(updatedBooking);
  } catch (error) {
    res.status(500).json({ message: 'Error updating booking status', error: error.message });
  }
});

module.exports = router;