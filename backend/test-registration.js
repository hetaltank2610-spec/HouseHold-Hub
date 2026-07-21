const axios = require('axios');

async function testRegistration() {
  try {
    const response = await axios.post('http://localhost:3000/api/auth/register', {
      name: 'Test User',
      email: 'test@gmail.com',
      password: 'password',
      confirmPassword: 'password'
    });
    
    console.log('✓ Registration successful!');
    console.log('Response:', response.data);
  } catch (error) {
    console.log('✗ Registration failed!');
    console.log('Error:', error.response?.data || error.message);
  }
}

testRegistration();
