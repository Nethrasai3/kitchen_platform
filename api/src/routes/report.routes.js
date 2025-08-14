import { Router } from 'express';
import Order from '../models/Order.js';
import Wastage from '../models/Wastage.js';
import { auth, allow } from '../middleware/auth.js';

const r = Router();

/**
 * @swagger
 * /reports/sales/summary:
 *   get:
 *     summary: Get sales summary
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: from
 *         in: query
 *         schema: { type: string, example: "2025-08-01" }
 *       - name: to
 *         in: query
 *         schema: { type: string, example: "2025-08-14" }
 *       - name: groupBy
 *         in: query
 *         schema: { type: string, enum: ["day", "month"], example: "day" }
 *     responses:
 *       200:
 *         description: Sales summary data
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   _id: { type: object, properties: { d: { type: string }, m: { type: number }, y: { type: number } } }
 *                   orders: { type: number, example: 10 }
 *                   revenue: { type: number, example: 2200 }
 *       401:
 *         description: Unauthorized
 */
r.get('/sales/summary', auth, allow('ADMIN'), async (req, res) => {
  const { from, to, groupBy = 'day' } = req.query;
  const match = {};
  if (from || to) match.createdAt = {};
  if (from) match.createdAt.$gte = new Date(from);
  if (to) match.createdAt.$lte = new Date(to);

  const pipeline = [
    { $match: match },
    { $group: {
      _id: {
        ...(groupBy === 'month' ? { m: { $month: '$createdAt' }, y: { $year: '$createdAt' } } : { d: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } } })
      },
      orders: { $sum: 1 },
      revenue: { $sum: '$grandTotal' }
    }},
    { $sort: { '_id': 1 } }
  ];

  const data = await Order.aggregate(pipeline);
  res.json(data);
});

r.get('/top-items', auth, allow('ADMIN'), async (_, res) => {
  const data = await Order.aggregate([
    { $unwind: '$items' },
    { $group: { _id: '$items.name', qty: { $sum: '$items.qty' }, revenue: { $sum: { $multiply: ['$items.qty', '$items.price'] } } } },
    { $sort: { qty: -1 } },
    { $limit: 20 }
  ]);
  res.json(data);
});

r.get('/wastage', auth, allow('ADMIN'), async (_, res) => {
  const data = await Wastage.find({}).sort('-createdAt').limit(200);
  res.json(data);
});

export default r;