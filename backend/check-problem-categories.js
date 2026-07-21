const mongoose = require('mongoose');
require('dotenv').config();
const Service = require('./models/Service');

const problemCategories = [
  'Repair & Maintenance',
  'Kitchen & Food',
  'Beauty & Wellness',
  'Gardening & Landscaping',
  'Education & Tutoring',
  'Moving & Packers',
  'Laundry & Dry Cleaning'
];

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    console.log('✅ Connected to MongoDB\n');
    console.log('🔍 Checking Problem Categories:\n');
    
    for (const cat of problemCategories) {
      const services = await Service.find({ category: cat });
      console.log(`${cat}:`);
      console.log(`  Total: ${services.length} services`);
      services.forEach(s => {
        console.log(`    - ${s.name} | ${s.price} | ${s._id}`);
      });
      console.log('');
    }
    
    process.exit(0);
  })
  .catch(err => {
    console.error('❌ Error:', err);
    process.exit(1);
  });
