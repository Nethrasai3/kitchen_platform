import { Router } from 'express';
import Customer from '../models/Customer.js';
import { auth } from '../middleware/auth.js';

const r = Router();

r.post('/', auth, async (req, res) => {
  const c = await Customer.create(req.body);
  res.json(c);
});

r.get('/', auth, async (_, res) => {
  res.json(await Customer.find({}).sort('-updatedAt').limit(200));
});

r.post('/loyalty/:id/add', auth, async (req, res) => {
  const { points } = req.body;
  const c = await Customer.findByIdAndUpdate(req.params.id, { $inc: { loyaltyPoints: points } }, { new: true });
  res.json(c);
});

export default r;
