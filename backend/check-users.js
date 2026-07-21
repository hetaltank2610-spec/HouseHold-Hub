const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/homecare', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

mongoose.connection.on('connected', async () => {
  console.log('✓ Connected to MongoDB');
  
  try {
    const Register = require('./models/Register');
    
    // Check if registers collection exists
    const users = await Register.find({});
    console.log(`\n✓ Found ${users.length} users in 'registers' collection:`);
    
    users.forEach(user => {
      console.log(`  - ${user.name} (${user.email})`);
    });
    
    if (users.length > 0) {
      console.log('\n✓ You can login with any of the above emails');
      console.log('✓ Make sure your backend server is running: npm start');
      console.log('✓ Backend should be on: http://localhost:3000');
    } else {
      console.log('\n⚠ No users found. Please register first!');
    }
    
  } catch (error) {
    console.error('✗ Error:', error.message);
  }
  
  mongoose.connection.close();
});

mongoose.connection.on('error', (err) => {
  console.error('✗ MongoDB connection error:', err);
  process.exit(1);
});