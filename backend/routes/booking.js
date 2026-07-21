const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');

// Create booking
router.post('/', async (req, res) => {
  try {
    const { name, mobile, category, serviceType, date, time, address } = req.body;

    if (!name || !mobile || !category || !serviceType || !date || !time || !address) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const booking = new Booking({ name, mobile, category, serviceType, date, time, address });
    await booking.save();

    res.status(201).json({ message: 'Booking created successfully', booking });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get all bookings
router.get('/', async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
