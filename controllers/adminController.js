const Order = require('../models/Order');
const User = require('../models/User');

exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate('customer', 'name email').populate('assignedDriver', 'name email');
    res.json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.assignDriver = async (req, res) => {
  try {
    const { driverId } = req.body;
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });

    const driver = await User.findById(driverId);
    if (!driver || driver.role !== 'driver') return res.status(400).json({ message: 'Invalid driver' });

    order.assignedDriver = driver._id;
    order.status = 'Picked'; // or keep Pending until picked; set here if you prefer
    await order.save();

    res.json(order);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};