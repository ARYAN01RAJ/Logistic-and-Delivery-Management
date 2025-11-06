const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/roles');
const {
  createOrder,
  getCustomerOrders,
  getOrderById,
} = require('../controllers/orderController');

router.post('/', protect, authorize('customer'), createOrder);
router.get('/', protect, authorize('customer'), getCustomerOrders);
router.get('/:id', protect, getOrderById);

module.exports = router;