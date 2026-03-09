const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const { mapPayloadToOrder, formatOrderResponse } = require('../utils/dataMapper');
const { AppError } = require('../middlewares/errorMiddleware');

/**
 * Creates a new order.
 * Expected JSON payload receives Portuguese fields.
 */
async function createOrder(req, res, next) {
  try {
    const rawData = req.body;
    
    // Map input to internal DB schema
    const mappedData = mapPayloadToOrder(rawData);

    // Check if order already exists
    const existing = await prisma.order.findUnique({
      where: { orderId: mappedData.orderId }
    });

    if (existing) {
      return next(new AppError('Order already exists.', 409));
    }

    // Save transaction
    const order = await prisma.order.create({
      data: mappedData,
      include: {
        items: true
      }
    });

    res.status(201).json({
      success: true,
      data: formatOrderResponse(order)
    });
  } catch (error) {
    next(new AppError(error.message, 400));
  }
}

/**
 * Gets a specific order by ID.
 */
async function getOrder(req, res, next) {
  try {
    const { id } = req.params;

    const order = await prisma.order.findUnique({
      where: { orderId: id },
      include: { items: true }
    });

    if (!order) {
      return next(new AppError('Order not found.', 404));
    }

    res.status(200).json({
      success: true,
      data: formatOrderResponse(order)
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Lists all orders.
 */
async function listOrders(req, res, next) {
  try {
    const orders = await prisma.order.findMany({
      include: { items: true }
    });

    res.status(200).json({
      success: true,
      data: orders.map(formatOrderResponse)
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Updates an existing order.
 */
async function updateOrder(req, res, next) {
  try {
    const { id } = req.params;
    const updateData = mapPayloadToOrder(req.body);

    const existing = await prisma.order.findUnique({
      where: { orderId: id }
    });

    if (!existing) {
      return next(new AppError('Order not found.', 404));
    }

    // Delete existing items to replace with new ones
    await prisma.item.deleteMany({
      where: { orderId: id }
    });

    const updatedOrder = await prisma.order.update({
      where: { orderId: id },
      data: updateData,
      include: { items: true }
    });

    res.status(200).json({
      success: true,
      data: formatOrderResponse(updatedOrder)
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Deletes an order by ID.
 */
async function deleteOrder(req, res, next) {
  try {
    const { id } = req.params;

    const existing = await prisma.order.findUnique({
      where: { orderId: id }
    });

    if (!existing) {
      return next(new AppError('Order not found.', 404));
    }

    await prisma.order.delete({
      where: { orderId: id }
    });

    res.status(200).json({
      success: true,
      message: 'Order deleted successfully'
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  createOrder,
  getOrder,
  listOrders,
  updateOrder,
  deleteOrder
};
