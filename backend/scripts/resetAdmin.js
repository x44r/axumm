import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Admin from '../models/Admin.js';

dotenv.config();

const resetAdmin = async () => {
  try {
    const MONGODB_URI = process.env.MONGODB_URI || 'PASTE_YOUR_MONGODB_ATLAS_URI_HERE';
    await mongoose.connect(MONGODB_URI);
    console.log('📦 Connected to MongoDB');

    await Admin.deleteMany({});
    
    const admin = new Admin({
      username: 'admin',
      password: 'admin123'
    });

    await admin.save();
    console.log('✅ Admin reset successfully');
    console.log('Username: admin');
    console.log('Password: admin123');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
};

resetAdmin();
