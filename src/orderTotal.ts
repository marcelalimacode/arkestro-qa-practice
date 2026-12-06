export function orderTotal(prices: number[], discount: number): number {
  if (discount < 0 || discount > 100) {
    throw new Error('Invalid discount');
  }
  const subtotal = prices.reduce((sum, price) => sum + price, 0);
  return subtotal - (subtotal * discount) / 100;
}