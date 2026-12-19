
const getLowStockProducts = (products) => {
  const lowStockProducts = products.filter((product) => {
    return product.quantity <= product.minStock;
  });

  return lowStockProducts.map((product) => ({
    productId: product._id,
    name: product.name,
    currentStock: product.quantity,
    minimumStock: product.minStock,
    unit: product.unit,
    suggestion: `Restock ${product.name}. Current stock is ${product.quantity} ${product.unit}.`
  }));
};

module.exports = { getLowStockProducts };
