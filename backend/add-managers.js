const mongoose = require('mongoose');
require('dotenv').config();

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/homecare', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

mongoose.connection.on('connected', async () => {
  console.log('Connected to MongoDB');
  
  const Register = require('./models/Register');
  
  const managers = [
    { name: 'Cleaning Manager', email: 'cleaning@gmail.com', password: 'password', role: 'manager', category: 'Cleaning' },
    { name: 'Repair Manager', email: 'repair@gmail.com', password: 'password', role: 'manager', category: 'Repair' },
    { name: 'Care Manager', email: 'care@gmail.com', password: 'password', role: 'manager', category: 'Care' },
    { name: 'Kitchen Manager', email: 'kitchen@gmail.com', password: 'password', role: 'manager', category: 'Kitchen' },
    { name: 'Beauty Manager', email: 'beauty@gmail.com', password: 'password', role: 'manager', category: 'Beauty & Wellness' },
    { name: 'Pest Control Manager', email: 'pestcontrol@gmail.com', password: 'password', role: 'manager', category: 'Pest Control' },
    { name: 'Gardening Manager', email: 'gardening@gmail.com', password: 'password', role: 'manager', category: 'Gardening' },
    { name: 'Tutoring Manager', email: 'tutoring@gmail.com', password: 'password', role: 'manager', category: 'Tutoring' }
  ];

  for (const manager of managers) {
    const exists = await Register.findOne({ email: manager.email });
    if (!exists) {
      await Register.create(manager);
      console.log(`✓ Added: ${manager.name} (${manager.email})`);
    } else {
      console.log(`- Already exists: ${manager.email}`);
    }
  }
  
  console.log('\n✓ All category managers added!');
  mongoose.connection.close();
});
