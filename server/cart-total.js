// Pure function: no HTTP server or database needed.
export function calculateTotal(items) {
  return items.reduce((total, item) => total + item.price * item.quantity, 0);
}
