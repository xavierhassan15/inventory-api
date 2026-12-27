function calculateStock(quantity, sold) {
  if (!Number.isInteger(quantity) || !Number.isInteger(sold) || quantity < 0 || sold < 0) {
    throw new Error('quantity and sold must be non-negative integers');
  }
  if (sold > quantity) {
    throw new Error('sold cannot exceed quantity');
  }
  return quantity - sold;
}

module.exports = { calculateStock };
