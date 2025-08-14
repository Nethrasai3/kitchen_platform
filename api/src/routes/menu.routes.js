import { Router } from 'express';
import MenuItem from '../models/MenuItem.js';
import { auth, allow } from '../middleware/auth.js';

const r = Router();

/**
 * @swagger
 * /menu:
 *   get:
 *     summary: Get all menu items
 *     tags: [Menu]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of menu items
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   _id: { type: string, example: "507f1f77bcf86cd799439011" }
 *                   name: { type: string, example: "Chicken Biryani" }
 *                   price: { type: number, example: 220 }
 *                   category: { type: string, example: "CHICKEN" }
 *                   isAvailable: { type: boolean, example: true }
 *       401:
 *         description: Unauthorized
 */
r.get('/', auth, async (_, res) => {
  const items = await MenuItem.find({}).sort('category name');
  res.json(items);
});

r.post('/', auth, allow('ADMIN'), async (req, res) => {
  const item = await MenuItem.create(req.body);
  res.json(item);
});

export default r;