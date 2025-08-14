import { Router } from 'express';
import InventoryItem from '../models/InventoryItem.js';
import Wastage from '../models/Wastage.js';
import { auth, allow } from '../middleware/auth.js';

const r = Router();

/**
 * @swagger
 * /inventory:
 *   get:
 *     summary: Get all inventory items
 *     tags: [Inventory]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of inventory items
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   _id: { type: string, example: "507f1f77bcf86cd799439011" }
 *                   name: { type: string, example: "Rice" }
 *                   qtyOnHand: { type: number, example: 500 }
 *                   unit: { type: string, example: "g" }
 *       401:
 *         description: Unauthorized
 */
r.get('/', auth, async (_, res) => {
  const items = await InventoryItem.find({}).sort('name');
  res.json(items);
});

/**
 * @swagger
 * /inventory:
 *   post:
 *     summary: Create a new inventory item
 *     tags: [Inventory]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name: { type: string, example: "Rice" }
 *               qtyOnHand: { type: number, example: 500 }
 *               unit: { type: string, example: "g" }
 *     responses:
 *       200:
 *         description: Inventory item created
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 _id: { type: string, example: "507f1f77bcf86cd799439011" }
 *       401:
 *         description: Unauthorized
 */
r.post('/', auth, allow('ADMIN'), async (req, res) => {
  const item = await InventoryItem.create(req.body);
  res.json(item);
});

r.post('/wastage', auth, allow('ADMIN', 'CHEF'), async (req, res) => {
  const record = await Wastage.create(req.body);
  res.json(record);
});

export default r;