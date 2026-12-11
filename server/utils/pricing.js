function roundMatch(value) {
  return Math.round(value * 100) / 100;
}

export function calculatePricing(orderItems) {
  const subTotal = roundMatch(
    orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
  );
  const shipping = subTotal > 0 ? 10 : 0;
  const tax = roundMatch(subTotal * 0.1);
  const totalPrice = roundMatch(subTotal + shipping + tax);

  return { subTotal, shipping, tax, totalPrice };
}
