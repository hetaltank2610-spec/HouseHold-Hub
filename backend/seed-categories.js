const mongoose = require('mongoose');
require('dotenv').config();
const Category = require('./models/Category');

const categories = [
  {
    name: 'Cleaning Services',
    icon: '🧹',
    color: '#3b82f6',
    description: 'Professional cleaning for your home',
    services: ['House Cleaning', 'Deep Cleaning', 'Kitchen Cleaning', 'Bathroom Cleaning', 'Carpet Cleaning', 'Window Cleaning', 'Sofa Cleaning', 'Office Cleaning']
  },
  {
    name: 'Repair & Maintenance',
    icon: '🔧',
    color: '#ef4444',
    description: 'Expert repairs for your home',
    services: ['Plumbing', 'Electrical Work', 'Carpentry', 'AC Repair', 'Appliance Repair', 'Painting', 'Door/Lock Repair', 'Furniture Assembly']
  },
  {
    name: 'Care Services',
    icon: '❤️',
    color: '#ec4899',
    description: 'Caring for your loved ones',
    services: ['Babysitting', 'Elder Care', 'Pet Care', 'Pet Grooming', 'Dog Walking', 'Nursing Care', 'Physiotherapy']
  },
  {
    name: 'Kitchen & Food',
    icon: '👨🍳',
    color: '#f59e0b',
    description: 'Delicious meals at home',
    services: ['Home Chef', 'Catering', 'Meal Prep', 'Baking Service', 'Party Cooking', 'Tiffin Service']
  },
  {
    name: 'Beauty & Wellness',
    icon: '💆',
    color: '#8b5cf6',
    description: 'Pamper yourself at home',
    services: ['Salon at Home', 'Spa at Home', 'Massage Therapy', 'Yoga Training', 'Makeup Artist', 'Mehendi Artist']
  },
  {
    name: 'Pest Control',
    icon: '🐛',
    color: '#10b981',
    description: 'Keep your home pest-free',
    services: ['General Pest Control', 'Termite Control', 'Mosquito Control', 'Rodent Control', 'Cockroach Control']
  },
  {
    name: 'Gardening & Landscaping',
    icon: '🌿',
    color: '#22c55e',
    description: 'Beautiful gardens, expert care',
    services: ['Lawn Mowing', 'Garden Maintenance', 'Plant Care', 'Tree Trimming', 'Landscaping']
  },
  {
    name: 'Education & Tutoring',
    icon: '📚',
    color: '#06b6d4',
    description: 'Learn from expert tutors',
    services: ['Math Tutor', 'Science Tutor', 'English Tutor', 'Music Lessons', 'Dance Classes', 'Art Classes']
  },
  {
    name: 'Moving & Packers',
    icon: '📦',
    color: '#f97316',
    description: 'Safe and reliable moving services',
    services: ['Home Shifting', 'Office Relocation', 'Packing Services', 'Vehicle Transport']
  },
  {
    name: 'Laundry & Dry Cleaning',
    icon: '👔',
    color: '#6366f1',
    description: 'Fresh and clean clothes',
    services: ['Laundry Service', 'Dry Cleaning', 'Ironing Service', 'Shoe Cleaning']
  },
  {
    name: 'Event Services',
    icon: '🎉',
    color: '#d946ef',
    description: 'Make your events memorable',
    services: ['Event Planning', 'Decoration', 'Photography', 'DJ Services']
  },
  {
    name: 'Automotive Services',
    icon: '🚗',
    color: '#64748b',
    description: 'Car care at your doorstep',
    services: ['Car Washing', 'Car Detailing', 'Car Repair', 'Bike Service']
  }
];

async function seedCategories() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/homecare');
    console.log('✅ Connected to MongoDB\n');

    await Category.deleteMany({});
    console.log('🗑️  Cleared existing categories\n');

    await Category.insertMany(categories);
    console.log('✅ Categories seeded successfully!\n');

    const count = await Category.countDocuments();
    console.log(`📋 Total categories in database: ${count}\n`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

seedCategories();
