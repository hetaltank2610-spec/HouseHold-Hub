const express = require('express');
const router = express.Router();
const fs = require('fs').promises;
const path = require('path');

const profilesFile = path.join(__dirname, '../data/profiles.json');

// Get user profile
router.get('/:email', async (req, res) => {
  try {
    const data = await fs.readFile(profilesFile, 'utf8');
    const profiles = JSON.parse(data);
    const profile = profiles.find(p => p.email === req.params.email);
    
    if (profile) {
      res.json(profile);
    } else {
      // Return default profile
      res.json({
        email: req.params.email,
        phone: '',
        address: '',
        memberSince: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
        notifications: {
          email: true,
          sms: false,
          marketing: true
        }
      });
    }
  } catch (error) {
    res.json({
      email: req.params.email,
      phone: '',
      address: '',
      memberSince: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
      notifications: {
        email: true,
        sms: false,
        marketing: true
      }
    });
  }
});

// Update user profile
router.put('/:email', async (req, res) => {
  try {
    let profiles = [];
    try {
      const data = await fs.readFile(profilesFile, 'utf8');
      profiles = JSON.parse(data);
    } catch (error) {
      // File doesn't exist, create new array
    }

    const index = profiles.findIndex(p => p.email === req.params.email);
    const updatedProfile = { ...req.body, email: req.params.email };

    if (index !== -1) {
      profiles[index] = updatedProfile;
    } else {
      profiles.push(updatedProfile);
    }

    await fs.writeFile(profilesFile, JSON.stringify(profiles, null, 2));
    res.json({ message: 'Profile updated successfully', profile: updatedProfile });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update profile' });
  }
});

module.exports = router;
