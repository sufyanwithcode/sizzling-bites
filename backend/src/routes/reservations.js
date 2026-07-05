import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../lib/prisma.js';
import { authRequired, requireRole } from '../middleware/auth.js';

const router = Router();

const schema = z.object({
  name: z.string().min(1),
  phone: z.string().min(6),
  date: z.string().min(4),
  time: z.string().min(3),
  guests: z.number().int().min(1).max(20).default(2),
  notes: z.string().optional(),
});

router.post('/', async (req, res, next) => {
  try {
    const data = schema.parse(req.body);
    res.status(201).json(await prisma.reservation.create({ data }));
  } catch (e) {
    if (e.name === 'ZodError') return res.status(400).json({ error: 'Invalid reservation', details: e.errors });
    next(e);
  }
});

router.get('/', authRequired, requireRole('STAFF', 'ADMIN'), async (req, res, next) => {
  try {
    res.json(await prisma.reservation.findMany({ orderBy: { createdAt: 'desc' }, take: 100 }));
  } catch (e) { next(e); }
});

export default router;
