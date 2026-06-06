const calculateInvoiceTotal = (items) =>
  items.reduce((sum, { price, quantity }) => sum + price * quantity, 0);

describe('Invoices', () => {
  test('calculates invoice total correctly', () => {
    const items = [
      { description: 'Item A', price: 10, quantity: 2 },
      { description: 'Item B', price: 5.5, quantity: 3 },
    ];

    expect(calculateInvoiceTotal(items)).toBe(10 * 2 + 5.5 * 3);
  });

  test('returns 0 for an empty invoice', () => {
    expect(calculateInvoiceTotal([])).toBe(0);
  });
});
