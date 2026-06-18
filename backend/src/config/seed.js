const mongoose = require('mongoose');
const Admin = require('../models/Admin');
const Category = require('../models/Category');
const connectDB = require('./db');

const seedDatabase = async () => {
  try {
    await connectDB();

    // Create default admin user
    const existingAdmin = await Admin.findOne({ email: process.env.ADMIN_EMAIL });
    if (!existingAdmin) {
      const admin = new Admin({
        email: process.env.ADMIN_EMAIL,
        password: process.env.ADMIN_PASSWORD,
        name: 'Administrator',
      });
      await admin.save();
      console.log('[Seed] Admin user created');
    } else {
      console.log('[Seed] Admin user already exists');
    }

    // Create default categories
    const defaultCategories = [
      { name: 'Commercials', slug: 'commercials' },
      { name: 'Music Videos', slug: 'music-videos' },
      { name: 'Short Films', slug: 'short-films' },
      { name: 'Fashion Films', slug: 'fashion-films' },
      { name: 'Travel Films', slug: 'travel-films' },
      { name: 'Documentaries', slug: 'documentaries' },
      { name: 'Weddings', slug: 'weddings' },
      { name: 'Brand Campaigns', slug: 'brand-campaigns' },
    ];

    for (const categoryData of defaultCategories) {
      const existingCategory = await Category.findOne({ slug: categoryData.slug });
      if (!existingCategory) {
        await Category.create(categoryData);
        console.log(`[Seed] Created category: ${categoryData.name}`);
      }
    }

    console.log('[Seed] Database seeding completed');
    process.exit(0);
  } catch (error) {
    console.error('[Seed] Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
