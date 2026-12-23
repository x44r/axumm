import express from 'express';
import {
  getInventory,
  adjustStock,
  setStock,
  getLogs,
  getLowStock,
  bulkRestock
} from '../controllers/inventoryController.js';

const router = express.Router();

// GET  /api/inventory            — full inventory summary + stats
router.get('/', getInventory);

// GET  /api/inventory/low-stock  — products below stock threshold
router.get('/low-stock', getLowStock);

// GET  /api/inventory/logs       — movement history logs
router.get('/logs', getLogs);

// POST /api/inventory/bulk-restock — restock multiple products
router.post('/bulk-restock', bulkRestock);

// PATCH /api/inventory/:id/adjust — add/remove stock with reason
router.patch('/:id/adjust', adjustStock);

// PATCH /api/inventory/:id/set   — set stock to exact number
router.patch('/:id/set', setStock);

export default router;
