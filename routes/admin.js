const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/roles');
const { getAllOrders, assignDriver } = require('../controllers/adminController');

router.get('/orders/all', protect, authorize('admin'), getAllOrders);
router.post('/orders/:id/assign', protect, authorize('admin'), assignDriver);

module.exports = router;