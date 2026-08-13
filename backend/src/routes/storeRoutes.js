import express from 'express';
import { getAllStores, getStoreById, submitRating, updateRating } from '../controllers/storeController.js';
import { authenticateToken, authorizeRole } from '../middleware/auth.js';

const router = express.Router();

router.get('/', authenticateToken, getAllStores);
router.get('/:id', authenticateToken, getStoreById);
router.post('/:storeId/ratings', authenticateToken, authorizeRole(['user']), submitRating);
router.put('/:storeId/ratings', authenticateToken, authorizeRole(['user']), updateRating);

export default router;
