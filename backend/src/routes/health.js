import { Router } from 'express';
import { prisma } from '../lib/prisma.js';

const router = Router();
router.get('/', async (req, res) => {
  let db = 'down';
  try { await prisma.$queryRaw`SELECT 1`; db = 'up'; } catch { /* db down */ }
  res.json({ status: 'ok', service: 'sizzling-bites-api', db, time: new Date().toISOString() });
});
export default router;
