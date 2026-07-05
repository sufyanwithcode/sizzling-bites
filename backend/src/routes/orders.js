import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../lib/prisma.js';
import { authRequired, requireRole } from '../middleware/auth.js';

const router = Router();

const orderSchema = z.object({
  type: z.enum(['DELIVERY', 'TAKEAWAY']).default('DELIVERY'),
  customerName: z.string().min(1),
  phone: z.string().min(6),
  address: z.string().optional(),
  notes: z.string().optional(),
  items: z.array(z.object({
    menuItemId: z.number().int().positive(),
    quantity: z.number().int().positive(),
  })).min(1),
});

// POST /api/orders — guest checkout allowed. Totals are computed server-side
// from database prices; client-sent prices are never trusted.
router.post('/', async (req, res, next) => {
  try {
    const data = orderSchema.parse(req.body);
    const ids = data.items.map((i) => i.menuItemId);
    const menuItems = await prisma.menuItem.findMany({ where: { id: { in: ids } } });
    const byId = Object.fromEntries(menuItems.map((m) => [m.id, m]));

    let subtotal = 0;
    const orderItems = [];
    for (const line of data.items) {
      const m = byId[line.menuItemId];
      if (!m) return res.status(400).json({ error: `Unknown menu item ${line.menuItemId}` });
      subtotal += m.price * line.quantity;
      orderItems.push({ menuItemId: m.id, name: m.name, price: m.price, quantity: line.quantity });
    }
    const deliveryFee = data.type === 'DELIVERY' && subtotal < 1500 ? 99 : 0;
    const total = subtotal + deliveryFee;

    const order = await prisma.order.create({
      data: {
        type: data.type, customerName: data.customerName, phone: data.phone,
        address: data.address, notes: data.notes, subtotal, deliveryFee, total,
        items: { create: orderItems },
      },
      include: { items: true },
    });
    res.status(201).json(order);
  } catch (e) {
    if (e.name === 'ZodError') return res.status(400).json({ error: 'Invalid order', details: e.errors });
    next(e);
  }
});

// GET /api/orders — staff/admin only.
router.get('/', authRequired, requireRole('STAFF', 'ADMIN'), async (req, res, next) => {
  try {
    const orders = await prisma.order.findMany({
      include: { items: true }, orderBy: { createdAt: 'desc' }, take: 100,
    });
    res.json(orders);
  } catch (e) { next(e); }
});

// GET /api/orders/:id — public lookup for order tracking.
router.get('/:id', async (req, res, next) => {
  try {
    const order = await prisma.order.findUnique({
      where: { id: Number(req.params.id) }, include: { items: true },
    });
    if (!order) return res.status(404).json({ error: 'Order not found' });
    res.json(order);
  } catch (e) { next(e); }
});

export default router;
