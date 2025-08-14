import mongoose from 'mongoose';

const MenuItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  category: { type: String, enum: ['BAGARA_RICE', 'CHICKEN', 'MUTTON', 'NAATU_KODI', 'SIDES', 'BEVERAGE'] },
  price: { type: Number, required: true },
  sku: { type: String, unique: true },
  recipeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Recipe' },
  isAvailable: { type: Boolean, default: true }
}, { timestamps: true });

export default mongoose.model('MenuItem', MenuItemSchema);
