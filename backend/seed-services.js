const mongoose = require('mongoose');
require('dotenv').config();
const Service = require('./models/Service');
const Category = require('./models/Category');

async function seedServices() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/homecare');
    console.log('Connected to MongoDB');

    await Service.deleteMany({});
    
    const categories = await Category.find();
    const services = [];

    for (const cat of categories) {
      for (const serviceName of cat.services) {
        services.push({
          name: serviceName,
          category: cat.name,
          price: '₹500',
          description: `Professional ${serviceName} service`,
          bookings: Math.floor(Math.random() * 30)
        });
      }
    }

    await Service.insertMany(services);
    console.log(`Seeded ${services.length} services from ${categories.length} categories`);
    
    await mongoose.connection.close();
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

seedServices();
