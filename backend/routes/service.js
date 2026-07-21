const express = require('express');
const router = express.Router();
const Service = require('../models/Service');
const Category = require('../models/Category');

// Get services by category
router.get('/', async (req, res) => {
  try {
    const { category } = req.query;
    const services = await Service.find(category ? { category } : {});
    res.json(services);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create service
router.post('/', async (req, res) => {
  try {
    console.log('Creating service:', req.body.name, 'for category:', req.body.category);
    
    const service = new Service(req.body);
    await service.save();
    
    // Update category services array
    const categoryUpdate = await Category.findOneAndUpdate(
      { name: req.body.category },
      { $addToSet: { services: req.body.name } }
    );
    
    if (!categoryUpdate) {
      console.warn('Category not found:', req.body.category);
    }
    
    console.log('Service created successfully:', service._id);
    res.status(201).json(service);
  } catch (error) {
    console.error('Error creating service:', error);
    res.status(400).json({ message: error.message });
  }
});

// Update service
router.put('/:id', async (req, res) => {
  try {
    const oldService = await Service.findById(req.params.id);
    const service = await Service.findByIdAndUpdate(req.params.id, req.body, { new: true });
    
    // Update category if service name changed
    if (oldService.name !== req.body.name) {
      await Category.findOneAndUpdate(
        { name: req.body.category },
        { $pull: { services: oldService.name } }
      );
      await Category.findOneAndUpdate(
        { name: req.body.category },
        { $addToSet: { services: req.body.name } }
      );
    }
    
    res.json(service);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete service
router.delete('/:id', async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    await Service.findByIdAndDelete(req.params.id);
    
    // Remove from category services array
    await Category.findOneAndUpdate(
      { name: service.category },
      { $pull: { services: service.name } }
    );
    
    res.json({ message: 'Service deleted' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
