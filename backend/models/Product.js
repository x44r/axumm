import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: {
    en: { type: String, required: true },
    am: { type: String, required: true }
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  category: {
    type: String,
    required: true
  },
  stock: {
    type: Number,
    required: true,
    min: 0,
    default: 0
  },
  image: {
    type: String,
    required: true
  },
  isOffer: {
    type: Boolean,
    default: false
  },
  offerPrice: {
    type: Number,
    min: 0
  },
  description: {
    en: String,
    am: String
  },
  // Artifact-specific fields
  origin: { type: String },
  age: { type: String },
  material: { type: String },
  condition: { type: String, enum: ['Excellent', 'Good', 'Fair', 'Restored'] },
  story: { type: String },
  region: { type: String },
  isSample: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model('Product', productSchema);
