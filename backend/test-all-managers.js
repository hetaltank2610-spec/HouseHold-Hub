const axios = require('axios');

const API_URL = 'http://localhost:3000/api';

const managers = [
  { email: 'cleaning@gmail.com', password: 'password', category: 'Cleaning Services' },
  { email: 'repair@gmail.com', password: 'password', category: 'Repair & Maintenance' },
  { email: 'care@gmail.com', password: 'password', category: 'Care Services' },
  { email: 'kitchen@gmail.com', password: 'password', category: 'Kitchen & Food' },
  { email: 'beauty@gmail.com', password: 'password', category: 'Beauty & Wellness' },
  { email: 'pestcontrol@gmail.com', password: 'password', category: 'Pest Control' },
  { email: 'gardening@gmail.com', password: 'password', category: 'Gardening & Landscaping' },
  { email: 'tutoring@gmail.com', password: 'password', category: 'Education & Tutoring' },
  { email: 'moving@gmail.com', password: 'password', category: 'Moving & Packers' },
  { email: 'laundry@gmail.com', password: 'password', category: 'Laundry & Dry Cleaning' },
  { email: 'event@gmail.com', password: 'password', category: 'Event Services' },
  { email: 'automotive@gmail.com', password: 'password', category: 'Automotive Services' }
];

async function testAllManagers() {
  console.log('🧪 Testing All Category Managers\n');
  
  for (const manager of managers) {
    try {
      // Login
      const loginRes = await axios.post(`${API_URL}/auth/login`, {
        email: manager.email,
        password: manager.password
      });
      
      const token = loginRes.data.token;
      const user = loginRes.data.user;
      
      // Get services
      const servicesRes = await axios.get(`${API_URL}/services?category=${encodeURIComponent(manager.category)}`);
      const services = servicesRes.data;
      
      console.log(`✅ ${manager.category}`);
      console.log(`   Manager: ${user.name}`);
      console.log(`   Services: ${services.length}`);
      console.log(`   Token: ${token ? 'Valid' : 'Invalid'}\n`);
      
    } catch (error) {
      console.log(`❌ ${manager.category}`);
      console.log(`   Error: ${error.message}\n`);
    }
  }
}

testAllManagers();
