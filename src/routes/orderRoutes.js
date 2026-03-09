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

// The challenge specifies URLs like http://localhost:3000/order
// We will mount this router at /order

router.post('/', protect, createOrder);

// The PDF specifies the list endpoints as /order/list
// We set this before /:id to prevent 'list' being treated as an id
router.get('/list', protect, listOrders);

// CRUD by ID (the pdf implies putting the ID in the URL structure: /order/:id)
router.get('/:id', protect, getOrder);
router.put('/:id', protect, updateOrder);
router.delete('/:id', protect, deleteOrder);

module.exports = router;
