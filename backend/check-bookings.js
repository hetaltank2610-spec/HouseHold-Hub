const mongoose = require('mongoose');
require('dotenv').config();

const Booking = require('./models/Booking');

async function checkBookings() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/homecare');
    console.log('✅ Connected to MongoDB\n');

    const bookings = await Booking.find().sort({ createdAt: -1 });
    
    console.log(`📋 Total Bookings: ${bookings.length}\n`);
    
    if (bookings.length === 0) {
      console.log('No bookings found in database.');
    } else {
      bookings.forEach((booking, index) => {
        console.log(`${index + 1}. ${booking.name}`);
        console.log(`   Mobile: ${booking.mobile}`);
        console.log(`   Service: ${booking.serviceType}`);
        console.log(`   Date: ${booking.date} at ${booking.time}`);
        console.log(`   Address: ${booking.address}`);
        console.log(`   Status: ${booking.status}`);
        console.log(`   Created: ${booking.createdAt}`);
        console.log('');
      });
    }

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

checkBookings();
