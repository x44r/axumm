import Product from '../models/Product.js';
import InventoryLog from '../models/InventoryLog.js';

// GET /api/inventory — full inventory summary
export const getInventory = async (req, res) => {
  try {
    const products = await Product.find().select('name category stock image condition origin');
    const summary = products.map(p => ({
      _id: p._id,
      name: p.name,
      category: p.category,
      stock: p.stock,
      image: p.image,
      condition: p.condition,
      origin: p.origin,
      status: p.stock === 0 ? 'out_of_stock' : p.stock < 3 ? 'low_stock' : 'in_stock'
    }));

    const totalItems   = products.length;
    const outOfStock   = products.filter(p => p.stock === 0).length;
    const lowStock     = products.filter(p => p.stock > 0 && p.stock < 3).length;
    const inStock      = products.filter(p => p.stock >= 3).length;
    const totalUnits   = products.reduce((s, p) => s + p.stock, 0);

    res.json({ summary, stats: { totalItems, outOfStock, lowStock, inStock, totalUnits } });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// PATCH /api/inventory/:id/adjust — adjust stock for a product
export const adjustStock = async (req, res) => {
  try {
    const { type, quantity, note } = req.body;

    if (!type || quantity === undefined) {
      return res.status(400).json({ error: 'type and quantity are required' });
    }

    const validTypes = ['restock', 'sale', 'adjustment', 'damage', 'return'];
    if (!validTypes.includes(type)) {
      return res.status(400).json({ error: `type must be one of: ${validTypes.join(', ')}` });
    }

    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });

    const quantityBefore = product.stock;
    // sale and damage reduce stock; restock, return, adjustment can be + or -
    const change = ['sale', 'damage'].includes(type) ? -Math.abs(quantity) : Number(quantity);
    const quantityAfter = Math.max(0, quantityBefore + change);

    product.stock = quantityAfter;
    await product.save();

    await InventoryLog.create({
      product: product._id,
      productName: product.name.en,
      type,
      quantityBefore,
      quantityChange: change,
      quantityAfter,
      note: note || '',
    });

    res.json({
      message: 'Stock updated',
      product: { _id: product._id, name: product.name, stock: product.stock },
      change: { type, quantityBefore, quantityChange: change, quantityAfter }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// PATCH /api/inventory/:id/set — set stock to exact value
export const setStock = async (req, res) => {
  try {
    const { stock, note } = req.body;
    if (stock === undefined || stock < 0) {
      return res.status(400).json({ error: 'Valid stock value required' });
    }

    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });

    const quantityBefore = product.stock;
    const change = stock - quantityBefore;
    product.stock = stock;
    await product.save();

    await InventoryLog.create({
      product: product._id,
      productName: product.name.en,
      type: 'adjustment',
      quantityBefore,
      quantityChange: change,
      quantityAfter: stock,
      note: note || 'Manual stock set',
    });

    res.json({ message: 'Stock set', product: { _id: product._id, name: product.name, stock: product.stock } });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET /api/inventory/logs — all inventory movement logs
export const getLogs = async (req, res) => {
  try {
    const { productId, type, limit = 50 } = req.query;
    const filter = {};
    if (productId) filter.product = productId;
    if (type) filter.type = type;

    const logs = await InventoryLog.find(filter)
      .sort({ createdAt: -1 })
      .limit(Number(limit))
      .populate('product', 'name image category');

    res.json({ logs, total: logs.length });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET /api/inventory/low-stock — products with stock < threshold
export const getLowStock = async (req, res) => {
  try {
    const threshold = Number(req.query.threshold) || 3;
    const products = await Product.find({ stock: { $lt: threshold } })
      .select('name category stock image condition origin');

    res.json({
      products,
      count: products.length,
      threshold
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// POST /api/inventory/bulk-restock — restock multiple products at once
export const bulkRestock = async (req, res) => {
  try {
    const { items } = req.body; // [{ productId, quantity, note }]
    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'items array required' });
    }

    const results = [];
    for (const item of items) {
      const product = await Product.findById(item.productId);
      if (!product) { results.push({ productId: item.productId, error: 'Not found' }); continue; }

      const quantityBefore = product.stock;
      const quantityAfter  = quantityBefore + Math.abs(item.quantity);
      product.stock = quantityAfter;
      await product.save();

      await InventoryLog.create({
        product: product._id,
        productName: product.name.en,
        type: 'restock',
        quantityBefore,
        quantityChange: Math.abs(item.quantity),
        quantityAfter,
        note: item.note || 'Bulk restock',
      });

      results.push({ productId: item.productId, name: product.name.en, quantityBefore, quantityAfter });
    }

    res.json({ message: 'Bulk restock complete', results });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
