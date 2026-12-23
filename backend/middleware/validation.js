export const validateProduct = (req, res, next) => {
  const { name, price, category, stock, image } = req.body;

  if (!name?.en || !name?.am) {
    return res.status(400).json({ error: 'Product name required in both languages' });
  }

  if (!price || price < 0) {
    return res.status(400).json({ error: 'Valid price required' });
  }

  if (!category) {
    return res.status(400).json({ error: 'Category required' });
  }

  if (stock === undefined || stock < 0) {
    return res.status(400).json({ error: 'Valid stock quantity required' });
  }

  if (!image) {
    return res.status(400).json({ error: 'Product image required' });
  }

  next();
};

export const validateOrder = (req, res, next) => {
  const { customerName, customerPhone, customerAddress, items, total } = req.body;

  if (!customerName || !customerPhone || !customerAddress) {
    return res.status(400).json({ error: 'Customer information required' });
  }

  if (!items || items.length === 0) {
    return res.status(400).json({ error: 'Order must contain at least one item' });
  }

  if (!total || total <= 0) {
    return res.status(400).json({ error: 'Valid total amount required' });
  }

  next();
};
