import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  name: String,
  phone: { type: String, unique: true },
  passwordHash: String,
  role: { type: String, enum: ['ADMIN', 'CASHIER', 'CHEF', 'DELIVERY'], default: 'CASHIER' }
}, { timestamps: true });

export default mongoose.model('User', UserSchema);
