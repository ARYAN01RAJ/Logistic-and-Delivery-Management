const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  pickup: {
    name: String,
    address: String,
    phone: String,
  },
  drop: {
    name: String,
    address: String,
    phone: String,
  },
  package: {
    weight: Number,
    description: String,
  },
  price: { type: Number, default: 0 },
  assignedDriver: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  status: {
    type: String,
    enum: ['Pending', 'Picked', 'In-Transit', 'Delivered', 'Cancelled'],
    default: 'Pending',
  },
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);