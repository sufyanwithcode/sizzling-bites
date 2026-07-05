import { Router } from 'express';
import health from './health.js';
import categories from './categories.js';
import menu from './menu.js';
import orders from './orders.js';
import reservations from './reservations.js';
import reviews from './reviews.js';
import auth from './auth.js';

const router = Router();
router.use('/health', health);
router.use('/categories', categories);
router.use('/menu', menu);
router.use('/orders', orders);
router.use('/reservations', reservations);
router.use('/reviews', reviews);
router.use('/auth', auth);
export default router;
