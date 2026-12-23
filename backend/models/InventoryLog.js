import mongoose from 'mongoose';

const inventoryLogSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  productName: { type: String },
  type: {
    type: String,
    enum: ['restock', 'sale', 'adjustment', 'damage', 'return'],
    required: true
  },
  quantityBefore: { type: Number, required: true },
  quantityChange: { type: Number, required: true }, // positive = add, negative = remove
  quantityAfter: { type: Number, required: true },
  note: { type: String },
  performedBy: { type: String, default: 'admin' }
}, { timestamps: true });

export default mongoose.model('InventoryLog', inventoryLogSchema);
