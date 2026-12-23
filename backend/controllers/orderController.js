let orders = [];

export const getOrders = async (req, res) => {
  res.json(orders);
};

export const getOrder = async (req, res) => {
  const order = orders.find(o => o.id === req.params.id);
  if (!order) return res.status(404).json({ error: 'Order not found' });
  res.json(order);
};

export const createOrder = async (req, res) => {
  const order = { id: Date.now().toString(), ...req.body, status: 'pending' };
  orders.push(order);
  res.status(201).json(order);
};

export const updateOrderStatus = async (req, res) => {
  const order = orders.find(o => o.id === req.params.id);
  if (!order) return res.status(404).json({ error: 'Order not found' });
  order.status = req.body.status;
  res.json(order);
};
