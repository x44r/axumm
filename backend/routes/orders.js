import express from 'express';
import {
  createOrder,
  getOrders,
  getOrder,
  updateOrderStatus
} from '../controllers/orderController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// Public route
router.post('/', createOrder);

// Protected admin routes
router.get('/', authMiddleware, getOrders);
router.get('/:id', authMiddleware, getOrder);
router.patch('/:id/status', authMiddleware, updateOrderStatus);

export default router;
