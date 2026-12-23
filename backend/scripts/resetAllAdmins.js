import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Admin from '../models/Admin.js';

dotenv.config();

const resetAllAdmins = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('📦 Connected to MongoDB');

    // Delete all admins
    await Admin.deleteMany({});
    console.log('🗑️  All admin users deleted');

    // Create new admin
    const admin = new Admin({
      username: 'nesuadmin',
      email: 'admin@nesumarket.com',
      password: 'Nesu2024!Admin'
    });

    await admin.save();
    console.log('✅ New admin user created successfully');
    console.log('');
    console.log('=================================');
    console.log('ADMIN CREDENTIALS:');
    console.log('=================================');
    console.log('Username: nesuadmin');
    console.log('Password: Nesu2024!Admin');
    console.log('=================================');
    console.log('');
    console.log('Login at: http://localhost:5174');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
};

resetAllAdmins();
