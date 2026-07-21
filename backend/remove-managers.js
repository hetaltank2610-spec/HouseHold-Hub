const mongoose = require('mongoose');
require('dotenv').config();

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/homecare', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

mongoose.connection.on('connected', async () => {
  console.log('Connected to MongoDB\n');
  
  const Register = require('./models/Register');
  
  // Delete all manager accounts from registers
  const result = await Register.deleteMany({ role: 'manager' });
  console.log(`✓ Deleted ${result.deletedCount} manager accounts from registers collection`);
  
  // Show remaining users
  const users = await Register.find({});
  console.log(`\n✓ Remaining users in registers collection:`);
  users.forEach(user => {
    console.log(`  - ${user.name} (${user.email})`);
  });
  
  mongoose.connection.close();
});
