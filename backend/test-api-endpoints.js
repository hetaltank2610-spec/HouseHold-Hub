const http = require('http');

const categories = [
  'Repair & Maintenance',
  'Kitchen & Food',
  'Beauty & Wellness',
  'Gardening & Landscaping',
  'Education & Tutoring',
  'Moving & Packers',
  'Laundry & Dry Cleaning'
];

console.log('🧪 Testing API Endpoints:\n');

categories.forEach(cat => {
  const encodedCat = encodeURIComponent(cat);
  const options = {
    hostname: 'localhost',
    port: 3000,
    path: `/api/services?category=${encodedCat}`,
    method: 'GET'
  };

  const req = http.request(options, (res) => {
    let data = '';
    res.on('data', (chunk) => { data += chunk; });
    res.on('end', () => {
      try {
        const services = JSON.parse(data);
        console.log(`${res.statusCode === 200 ? '✅' : '❌'} ${cat}: ${services.length} services`);
      } catch (e) {
        console.log(`❌ ${cat}: Parse error`);
      }
    });
  });

  req.on('error', (e) => {
    console.log(`❌ ${cat}: ${e.message}`);
  });

  req.end();
});
