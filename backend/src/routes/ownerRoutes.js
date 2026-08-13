import express from 'express';
import { getOwnerDashboard, getOwnerRatings } from '../controllers/ownerController.js';
import { authenticateToken, authorizeRole } from '../middleware/auth.js';

const router = express.Router();

router.use(authenticateToken);
router.use(authorizeRole(['store_owner']));

router.get('/dashboard', getOwnerDashboard);
router.get('/ratings', getOwnerRatings);

export default router;
