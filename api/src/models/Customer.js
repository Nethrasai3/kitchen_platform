import mongoose from 'mongoose';

const CustomerSchema = new mongoose.Schema({
  name: String,
  phone: { type: String, index: true },
  loyaltyPoints: { type: Number, default: 0 },
  lastOrderAt: Date
}, { timestamps: true });

export default mongoose.model('Customer', CustomerSchema);
