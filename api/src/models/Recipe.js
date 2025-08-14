import mongoose from 'mongoose';

const RecipeSchema = new mongoose.Schema({
  name: String,
  ingredients: [{
    inventoryItemId: { type: mongoose.Schema.Types.ObjectId, ref: 'InventoryItem' },
    qty: Number,               // base unit (e.g., grams)
    unit: String
  }],
  yieldQty: Number,
  yieldUnit: String,
  notes: String,
  foodCost: Number            // computed
}, { timestamps: true });

export default mongoose.model('Recipe', RecipeSchema);
