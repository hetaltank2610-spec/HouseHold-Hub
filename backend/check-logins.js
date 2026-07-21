const mongoose = require('mongoose');
require('dotenv').config();

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/homecare', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

mongoose.connection.on('connected', async () => {
  console.log('Connected to MongoDB\n');
  
  const Login = require('./models/Login');
  
  const logins = await Login.find({}).sort({ loginTime: -1 }).limit(10);
  console.log(`Total login records: ${await Login.countDocuments()}\n`);
  console.log('Recent login records:');
  logins.forEach(login => {
    console.log(`- ${login.email} - Role: ${login.role} - Time: ${login.loginTime}`);
  });
  
  mongoose.connection.close();
});
