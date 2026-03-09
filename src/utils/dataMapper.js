/**
 * Converte payload em pt-BR (numeroPedido) para schema interno (orderId)
 */
function mapPayloadToOrder(data) {
  if (!data || !data.numeroPedido) {
    throw new Error('Payload enviou requisição inválida. "numeroPedido" não encontrado.');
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
 * Converte model retornado do banco pro front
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
