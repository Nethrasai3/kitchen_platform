import mongoose from 'mongoose';

const InventoryItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  sku: { type: String, unique: true },
  unit: { type: String, default: 'g' },
  qtyOnHand: { type: Number, default: 0 },
  reorderLevel: { type: Number, default: 0 },
  lastCostPrice: { type: Number, default: 0 },
  supplier: String
}, { timestamps: true });

export default mongoose.model('InventoryItem', InventoryItemSchema);
