const mongoose = require('mongoose');
require('dotenv').config();

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/homecare', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

mongoose.connection.on('connected', async () => {
  console.log('Connected to MongoDB\n');
  
  const Register = require('./models/Register');
  
  // Check all users
  const users = await Register.find({});
  console.log('All registered users:');
  users.forEach(user => {
    console.log(`- ${user.name} (${user.email}) - Role: ${user.role} - Category: ${user.category || 'N/A'}`);
    console.log(`  Password: ${user.password}`);
  });
  
  mongoose.connection.close();
});
