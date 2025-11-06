const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/roles');
const { updateStatusByDriver } = require('../controllers/orderController');
const Order = require('../models/Order');

// view assigned
router.get('/orders', protect, authorize('driver'), async (req, res) => {
  try {
    const orders = await Order.find({ assignedDriver: req.user._id });
    res.json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// update status
router.patch('/orders/:id/status', protect, authorize('driver'), updateStatusByDriver);

module.exports = router;