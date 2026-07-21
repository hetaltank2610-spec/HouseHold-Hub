const mongoose = require('mongoose');
require('dotenv').config();

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/homecare', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

mongoose.connection.on('connected', async () => {
  console.log('Connected to MongoDB');
  
  try {
    // List all collections
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log('\nExisting collections:');
    collections.forEach(collection => {
      console.log(`- ${collection.name}`);
    });
    
    // Import models to ensure they're registered
    const Register = require('./models/Register');
    const Login = require('./models/Login');
    
    console.log('\nModels registered:');
    console.log('- Register model ready');
    console.log('- Login model ready');
    
    console.log('\nTo see the new collections, register a user through the frontend.');
    console.log('Collections will be created automatically when first used.');
    
  } catch (error) {
    console.error('Error:', error);
  }
  
  mongoose.connection.close();
});

mongoose.connection.on('error', (err) => {
  console.error('MongoDB connection error:', err);
});