const mongoose = require('mongoose');
require('dotenv').config();

const Booking = require('./models/Booking');

async function setupBookings() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/homecare');
    console.log('✅ Connected to MongoDB');

    // Create a test booking to ensure collection exists
    const testBooking = new Booking({
      name: 'Test User',
      mobile: '1234567890',
      serviceType: 'House Cleaning',
      date: '2024-01-20',
      time: '10:00',
      address: 'Test Address'
    });

    await testBooking.save();
    console.log('✅ Bookings collection created successfully');
    console.log('✅ Test booking added:', testBooking);

    // Delete test booking
    await Booking.deleteOne({ _id: testBooking._id });
    console.log('✅ Test booking removed');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

setupBookings();
