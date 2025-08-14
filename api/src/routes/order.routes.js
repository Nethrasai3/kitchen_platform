import { Router } from 'express';
import Order from '../models/Order.js';
import Recipe from '../models/Recipe.js';
import InventoryItem from '../models/InventoryItem.js';
import { auth } from '../middleware/auth.js';

const r = Router();

/**
 * @swagger
 * /orders:
 *   get:
 *     summary: Get recent orders
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of recent orders
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   _id: { type: string, example: "507f1f77bcf86cd799439011" }
 *                   orderType: { type: string, example: "TAKEAWAY" }
 *                   grandTotal: { type: number, example: 250 }
 *                   status: { type: string, example: "PLACED" }
 *       401:
 *         description: Unauthorized
 */
r.get('/', auth, async (req, res) => {
  const orders = await Order.find({}).sort('-createdAt').limit(200);
  res.json(orders);
});

/**
 * @swagger
 * /orders:
 *   post:
 *     summary: Create a new order and deduct inventory
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - orderType
 *               - items
 *               - subTotal
 *               - tax
 *               - discount
 *               - grandTotal
 *             properties:
 *               orderType: { type: string, enum: ["DINE_IN", "TAKEAWAY", "DELIVERY"], example: "TAKEAWAY" }
 *               items: { type: array, items: { type: object, properties: { menuItemId: { type: string }, qty: { type: number } } }, example: [{ menuItemId: "507f1f77bcf86cd799439011", qty: 1 }] }
 *               subTotal: { type: number, example: 200 }
 *               tax: { type: number, example: 10 }
 *               discount: { type: number, example: 0 }
 *               grandTotal: { type: number, example: 210 }
 *     responses:
 *       200:
 *         description: Order created
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 _id: { type: string, example: "507f1f77bcf86cd799439011" }
 *       401:
 *         description: Unauthorized
 */
r.post('/', auth, async (req, res) => {
  const order = await Order.create(req.body);

  // Deduct inventory
  for (const line of order.items) {
    const recipe = await Recipe.findById(line.recipeId || line.menuItemId?.recipeId);
    if (!recipe) continue;
    for (const ing of recipe.ingredients) {
      await InventoryItem.findByIdAndUpdate(ing.inventoryItemId, { $inc: { qtyOnHand: -1 * (ing.qty * line.qty) } });
    }
  }

  res.json(order);
});

r.patch('/:id/status', auth, async (req, res) => {
  const { status } = req.body;
  const updated = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true });
  res.json(updated);
});

export default r;