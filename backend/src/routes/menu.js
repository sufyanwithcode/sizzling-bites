import { Router } from 'express';
import { prisma } from '../lib/prisma.js';

const router = Router();

// GET /api/menu?category=chicken&veg=true&spicy=true&q=zinger
router.get('/', async (req, res, next) => {
  try {
    const { category, veg, spicy, q } = req.query;
    const where = { isAvailable: true };
    if (category) where.category = { slug: String(category) };
    if (veg === 'true') where.isVeg = true;
    if (spicy === 'true') where.isSpicy = true;
    if (q) {
      where.OR = [
        { name: { contains: String(q), mode: 'insensitive' } },
        { description: { contains: String(q), mode: 'insensitive' } },
      ];
    }
    const items = await prisma.menuItem.findMany({
      where, include: { category: true }, orderBy: { id: 'asc' },
    });
    res.json(items);
  } catch (e) { next(e); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const item = await prisma.menuItem.findUnique({
      where: { id: Number(req.params.id) }, include: { category: true },
    });
    if (!item) return res.status(404).json({ error: 'Menu item not found' });
    res.json(item);
  } catch (e) { next(e); }
});

export default router;
