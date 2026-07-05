import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../lib/prisma.js';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    res.json(await prisma.review.findMany({
      where: { approved: true }, orderBy: { createdAt: 'desc' }, take: 50,
    }));
  } catch (e) { next(e); }
});

const schema = z.object({
  name: z.string().min(1),
  rating: z.number().int().min(1).max(5),
  comment: z.string().min(1),
});

router.post('/', async (req, res, next) => {
  try {
    const data = schema.parse(req.body);
    res.status(201).json(await prisma.review.create({ data: { ...data, approved: true } }));
  } catch (e) {
    if (e.name === 'ZodError') return res.status(400).json({ error: 'Invalid review', details: e.errors });
    next(e);
  }
});

export default router;
