const mongoose = require('mongoose');
require('dotenv').config();
const Service = require('./models/Service');
const Category = require('./models/Category');

const managers = [
  { category: 'Cleaning Services' },
  { category: 'Repair & Maintenance' },
  { category: 'Care Services' },
  { category: 'Kitchen & Food' },
  { category: 'Beauty & Wellness' },
  { category: 'Pest Control' },
  { category: 'Gardening & Landscaping' },
  { category: 'Education & Tutoring' },
  { category: 'Moving & Packers' },
  { category: 'Laundry & Dry Cleaning' },
  { category: 'Event Services' },
  { category: 'Automotive Services' }
];

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    console.log('✅ Connected to MongoDB\n');
    console.log('📊 Category Dashboard Status:\n');
    
    for (const manager of managers) {
      const services = await Service.find({ category: manager.category });
      const category = await Category.findOne({ name: manager.category });
      
      console.log(`${manager.category}:`);
      console.log(`  Services in DB: ${services.length}`);
      console.log(`  Category exists: ${category ? 'Yes' : 'No'}`);
      console.log(`  Category services array: ${category ? category.services.length : 0}`);
      console.log('');
    }
    
    process.exit(0);
  })
  .catch(err => {
    console.error('❌ Error:', err);
    process.exit(1);
  });
