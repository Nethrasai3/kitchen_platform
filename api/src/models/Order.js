import mongoose from 'mongoose';

const OrderSchema = new mongoose.Schema({
  orderType: { type: String, enum: ['DINE_IN', 'TAKEAWAY', 'DELIVERY'], required: true },
  items: [{
    menuItemId: { type: mongoose.Schema.Types.ObjectId, ref: 'MenuItem' },
    name: String,
    qty: Number,
    price: Number,
    notes: String
  }],
  subTotal: Number,
  tax: Number,
  discount: Number,
  grandTotal: Number,
  status: { type: String, enum: ['PLACED', 'KITCHEN', 'READY', 'DISPATCHED', 'COMPLETED', 'CANCELLED'], default: 'PLACED' },
  kotNumber: String,
  tableNumber: String,
  delivery:
  {
    partner: { type: String, enum: ['INHOUSE', 'SWIGGY', 'ZOMATO', 'DUNZO'], default: 'INHOUSE' },
    partnerOrderId: String,
    deliveryAddress: String
  },
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer' },
  paid: { type: Boolean, default: false },
  paymentMethod: { type: String, enum: ['CASH', 'UPI', 'CARD', 'ONLINE'], default: 'CASH' }
}, { timestamps: true });

export default mongoose.model('Order', OrderSchema);
