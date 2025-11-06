// Run this script once to create admin from env variables
require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');

const seed = async () => {
  try {
    await connectDB();
    const email = process.env.ADMIN_EMAIL;
    const pwd = process.env.ADMIN_PASSWORD;
    if (!email || !pwd) return console.log('Set ADMIN_EMAIL and ADMIN_PASSWORD in .env');

    let admin = await User.findOne({ email });
    if (admin) {
      console.log('Admin already exists');
      process.exit(0);
    }

    admin = await User.create({ name: 'Admin', email, password: pwd, role: 'admin' });
    console.log('Admin created:', admin.email);
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seed();