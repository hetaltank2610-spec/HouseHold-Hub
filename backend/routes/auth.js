const express = require('express');
const jwt = require('jsonwebtoken');
const Register = require('../models/Register');
const Login = require('../models/Login');

const router = express.Router();

// Hardcoded category managers - matching database category names
const categoryManagers = [
  { name: 'Cleaning Manager', email: 'cleaning@gmail.com', password: 'password', role: 'manager', category: 'Cleaning Services' },
  { name: 'Repair Manager', email: 'repair@gmail.com', password: 'password', role: 'manager', category: 'Repair & Maintenance' },
  { name: 'Care Manager', email: 'care@gmail.com', password: 'password', role: 'manager', category: 'Care Services' },
  { name: 'Kitchen Manager', email: 'kitchen@gmail.com', password: 'password', role: 'manager', category: 'Kitchen & Food' },
  { name: 'Beauty Manager', email: 'beauty@gmail.com', password: 'password', role: 'manager', category: 'Beauty & Wellness' },
  { name: 'Pest Control Manager', email: 'pestcontrol@gmail.com', password: 'password', role: 'manager', category: 'Pest Control' },
  { name: 'Gardening Manager', email: 'gardening@gmail.com', password: 'password', role: 'manager', category: 'Gardening & Landscaping' },
  { name: 'Tutoring Manager', email: 'tutoring@gmail.com', password: 'password', role: 'manager', category: 'Education & Tutoring' },
  { name: 'Moving Manager', email: 'moving@gmail.com', password: 'password', role: 'manager', category: 'Moving & Packers' },
  { name: 'Laundry Manager', email: 'laundry@gmail.com', password: 'password', role: 'manager', category: 'Laundry & Dry Cleaning' },
  { name: 'Event Manager', email: 'event@gmail.com', password: 'password', role: 'manager', category: 'Event Services' },
  { name: 'Automotive Manager', email: 'automotive@gmail.com', password: 'password', role: 'manager', category: 'Automotive Services' }
];

// Register route - only for users
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, confirmPassword } = req.body;

    if (!name || !email || !password || !confirmPassword) {
      return res.status(400).json({ message: 'Please fill in all fields' });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ message: 'Passwords do not match' });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }

    const existingUser = await Register.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists with this email' });
    }

    const user = new Register({ 
      name, 
      email, 
      password,
      role: 'user'
    });
    await user.save();

    res.status(201).json({
      message: 'User registered successfully. Please login.',
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Server error during registration' });
  }
});

// Login route - checks hardcoded managers first, then database
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Please provide email and password' });
    }

    // Check if it's a category manager (hardcoded)
    const manager = categoryManagers.find(m => m.email === email && m.password === password);
    
    if (manager) {
      // Manager login
      const token = jwt.sign(
        { email: manager.email, role: manager.role, category: manager.category },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
      );

      const loginRecord = new Login({
        email: manager.email,
        userId: null,
        token: token,
        role: manager.role
      });
      await loginRecord.save();

      return res.json({
        message: 'Login successful',
        token,
        user: {
          id: manager.email,
          name: manager.name,
          email: manager.email,
          role: manager.role,
          category: manager.category
        }
      });
    }

    // Check regular user in database
    const user = await Register.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    if (user.password !== password) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const token = jwt.sign(
      { userId: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    const loginRecord = new Login({
      email: user.email,
      userId: user._id,
      token: token,
      role: user.role || 'user'
    });
    await loginRecord.save();

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role || 'user',
        category: null
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error during login' });
  }
});

module.exports = router;
