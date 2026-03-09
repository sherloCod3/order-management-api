const express = require('express');
const router = express.Router();
const {
  createOrder,
  getOrder,
  listOrders,
  updateOrder,
  deleteOrder
} = require('../controllers/orderController');
const { protect } = require('../middlewares/authMiddleware');

router.post('/', protect, createOrder);

router.get('/list', protect, listOrders);

router.get('/:id', protect, getOrder);
router.put('/:id', protect, updateOrder);
router.delete('/:id', protect, deleteOrder);

module.exports = router;
