/**
 * Maps the incoming Portuguese JSON payload to the corresponding Prisma/Database schema.
 * 
 * @param {Object} data - The payload containing Portuguese fields.
 * @returns {Object} The mapped object ready to be inserted using Prisma.
 */
function mapPayloadToOrder(data) {
  if (!data || !data.numeroPedido) {
    throw new Error('Payload is missing requirement fields like "numeroPedido".');
  }

  const mappedOrder = {
    orderId: data.numeroPedido,
    value: typeof data.valorTotal === 'number' ? data.valorTotal : parseFloat(data.valorTotal),
    creationDate: new Date(data.dataCriacao),
    items: {
      create: []
    }
  };

  if (Array.isArray(data.items)) {
    mappedOrder.items.create = data.items.map(item => ({
      productId: typeof item.idItem === 'string' ? parseInt(item.idItem, 10) : item.idItem,
      quantity: typeof item.quantidadeItem === 'string' ? parseInt(item.quantidadeItem, 10) : item.quantidadeItem,
      price: typeof item.valorItem === 'number' ? item.valorItem : parseFloat(item.valorItem)
    }));
  }

  return mappedOrder;
}

/**
 * Maps the database English schema back to the Portuguese JSON response if needed.
 * Although the requirement mentions transforming input strictly, it is good practice
 * to return a consistent representation. Here we format it matching the document example.
 * 
 * @param {Object} order - The Order object from the database
 * @returns {Object} The formatted JSON representation
 */
function formatOrderResponse(order) {
  if (!order) return null;

  return {
    orderId: order.orderId,
    value: order.value,
    creationDate: order.creationDate,
    items: order.items ? order.items.map(item => ({
      productId: item.productId,
      quantity: item.quantity,
      price: item.price
    })) : []
  };
}

module.exports = {
  mapPayloadToOrder,
  formatOrderResponse
};
