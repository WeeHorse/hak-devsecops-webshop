import { describe, expect, test } from 'vitest';

// Samma idé som [Theory] + [InlineData] i xUnit.
// Varje rad blir ett separat testfall i Vitest.
function calculateTotal(unitPrice, quantity) {
  if (unitPrice < 0 || quantity < 0) {
    throw new RangeError('Pris och antal får inte vara negativa');
  }
  return unitPrice * quantity;
}

describe('calculateTotal – datadrivna enhetstester', () => {
  test.each([
    [100, 2, 200],
    [49.5, 2, 99],
    [0, 5, 0],
    [75, 0, 0],
  ])('pris %s × antal %s ska ge %s', (unitPrice, quantity, expected) => {
    expect(calculateTotal(unitPrice, quantity)).toBe(expected);
  });

  test.each([
    [-1, 2],
    [100, -1],
  ])('ogiltiga värden (%s, %s) ska nekas', (unitPrice, quantity) => {
    expect(() => calculateTotal(unitPrice, quantity)).toThrow(RangeError);
  });
});
