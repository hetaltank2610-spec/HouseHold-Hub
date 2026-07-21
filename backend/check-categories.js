const mongoose = require('mongoose');
require('dotenv').config();
const Category = require('./models/Category');

async function checkCategories() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/homecare');
    console.log('✅ Connected to MongoDB\n');

    const categories = await Category.find();
    
    console.log(`📋 Total Categories: ${categories.length}\n`);
    
    if (categories.length === 0) {
      console.log('❌ No categories found! Run: node seed-categories.js');
    } else {
      categories.forEach((cat, index) => {
        console.log(`${index + 1}. ${cat.name}`);
        console.log(`   Icon: ${cat.icon}`);
        console.log(`   Services: ${cat.services.length} services`);
        console.log('');
      });
    }

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

checkCategories();
