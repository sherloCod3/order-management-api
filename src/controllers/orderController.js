const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const { mapPayloadToOrder, formatOrderResponse } = require('../utils/dataMapper');
const { AppError } = require('../middlewares/errorMiddleware');

/**
 * Cria um pedido usando o payload pt-BR
 */
async function createOrder(req, res, next) {
  try {
    const rawData = req.body;
    const mappedData = mapPayloadToOrder(rawData);

    const existing = await prisma.order.findUnique({
      where: { orderId: mappedData.orderId }
    });

    if (existing) {
      return next(new AppError('Pedido já existe', 409));
    }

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
 * Busca pedido por orderId
 */
async function getOrder(req, res, next) {
  try {
    const { id } = req.params;

    const order = await prisma.order.findUnique({
      where: { orderId: id },
      include: { items: true }
    });

    if (!order) {
      return next(new AppError('Pedido não encontrado', 404));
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
 * Retorna todos os pedidos da base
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
 * Atualiza request completo de um pedido existente
 */
async function updateOrder(req, res, next) {
  try {
    const { id } = req.params;
    const updateData = mapPayloadToOrder(req.body);

    const existing = await prisma.order.findUnique({
      where: { orderId: id }
    });

    if (!existing) {
      return next(new AppError('Pedido não encontrado', 404));
    }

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
 * Remove o pedido e seus itens pelo id
 */
async function deleteOrder(req, res, next) {
  try {
    const { id } = req.params;

    const existing = await prisma.order.findUnique({
      where: { orderId: id }
    });

    if (!existing) {
      return next(new AppError('Pedido não encontrado', 404));
    }

    await prisma.order.delete({
      where: { orderId: id }
    });

    res.status(200).json({
      success: true,
      message: 'Pedido deletado'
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
