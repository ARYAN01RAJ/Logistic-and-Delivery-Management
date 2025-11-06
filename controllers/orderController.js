const Order = require('../models/Order');

exports.createOrder = async (req, res) => {
  try {
    const data = req.body;
    data.customer = req.user._id;
    const order = await Order.create(data);
    res.status(201).json(order);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getCustomerOrders = async (req, res) => {
  try {
    const orders = await Order.find({ customer: req.user._id }).populate('assignedDriver', 'name email');
    res.json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('assignedDriver', 'name email');
    if (!order) return res.status(404).json({ message: 'Order not found' });
    // check access for customers/drivers
    if (req.user.role === 'customer' && order.customer.toString() !== req.user._id.toString())
      return res.status(403).json({ message: 'Forbidden' });
    if (req.user.role === 'driver' && (!order.assignedDriver || order.assignedDriver._id.toString() !== req.user._id.toString()))
      return res.status(403).json({ message: 'Forbidden' });

    res.json(order);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.updateStatusByDriver = async (req, res) => {
  try {
    const { status } = req.body; // expected one of allowed statuses
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });
    if (!order.assignedDriver || order.assignedDriver.toString() !== req.user._id.toString())
      return res.status(403).json({ message: 'Not your assigned order' });

    order.status = status;
    await order.save();
    res.json(order);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};