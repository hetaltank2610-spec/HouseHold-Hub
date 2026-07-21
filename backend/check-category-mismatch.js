const mongoose = require('mongoose');
require('dotenv').config();
const Service = require('./models/Service');
const Category = require('./models/Category');

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    console.log('✅ Connected to MongoDB\n');
    console.log('🔍 Checking Each Category:\n');
    
    const categories = await Category.find({});
    
    for (const cat of categories) {
      const services = await Service.find({ category: cat.name });
      const mismatch = cat.services.length !== services.length;
      
      console.log(`${mismatch ? '❌' : '✅'} ${cat.name}`);
      console.log(`   Category.services array: ${cat.services.length}`);
      console.log(`   Actual services in DB: ${services.length}`);
      
      if (mismatch) {
        console.log(`   ⚠️ MISMATCH DETECTED!`);
        console.log(`   Category array has: ${cat.services.join(', ')}`);
        console.log(`   Database has: ${services.map(s => s.name).join(', ')}`);
      }
      console.log('');
    }
    
    process.exit(0);
  })
  .catch(err => {
    console.error('❌ Error:', err);
    process.exit(1);
  });
