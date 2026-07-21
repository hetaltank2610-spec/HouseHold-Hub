const mongoose = require('mongoose');
require('dotenv').config();

const Service = require('./models/Service');

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    console.log('✅ Connected to MongoDB\n');
    
    const services = await Service.find({});
    console.log(`📋 Total Services: ${services.length}\n`);
    
    const categories = [...new Set(services.map(s => s.category))];
    
    for (const cat of categories) {
      const catServices = services.filter(s => s.category === cat);
      console.log(`\n${cat}:`);
      catServices.forEach(s => {
        console.log(`  - ${s.name} (${s.price})`);
      });
    }
    
    process.exit(0);
  })
  .catch(err => {
    console.error('❌ Error:', err);
    process.exit(1);
  });
