const mongoose = require('mongoose');
require('dotenv').config();

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/homecare', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

mongoose.connection.on('connected', async () => {
  console.log('Connected to MongoDB\n');
  
  const Register = require('./models/Register');
  
  // Update hetal's password to plain text
  const user = await Register.findOne({ email: 'h@gmail.com' });
  if (user) {
    user.password = 'password';
    user.role = 'user';
    await user.save();
    console.log('✓ Updated h@gmail.com password to: password');
  }
  
  mongoose.connection.close();
});
